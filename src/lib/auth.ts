import { betterAuth, BetterAuthOptions, date } from "better-auth"
import { prismaAdapter } from "better-auth/adapters/prisma"
import { prisma } from "./prisma"
import { hashPassword, verifyPassword } from "./argon2"
import { nextCookies } from "better-auth/next-js"
import { APIError, createAuthMiddleware } from "better-auth/api"
import { normalizeName, VALID_DOMAINS } from "./utils"
import { UserRole } from "@/generated/prisma/enums"
import { admin, customSession } from "better-auth/plugins"
import { ac, roles } from "@/lib/premission"
import { SendMailAction } from "@/actions/send-email.action"

const options = {
   database: prismaAdapter(prisma, {
      provider: "postgresql"
   }),
   emailAndPassword: { // complete emailAndPassword 1.1
      enabled: true,
      minPasswordLength: 6,
      // autoSignIn: false, // 1.2,
      password: {
         hash: hashPassword,
         verify: verifyPassword
      },
      requireEmailVerification: true, // if user is not verified unable to login
      sendResetPassword: async ({ user, url }) => {
         await SendMailAction({
            to: user.email,
            subject: "Reset Password",
            meta: {
               description: `Click the link below to Reset Password`,
               link: String(url)
            }
         })
      }
   },
   emailVerification: {
      sendOnSignUp: true,
      expiresIn: 60 * 60,
      autoSignInAfterVerification: true, // 3.5
      sendVerificationEmail: async ({ user, url }) => {
         const link = new URL(url)
         link.searchParams.set("callbackURL", "/auth/verify")
         await SendMailAction({ //send-email.action.ts imported 
            to: user.email,
            subject: "Verify your mail",
            meta: {
               description: "Please verify your email to complete registration",
               link: String(link)
            }
         })
      }
   },
   socialProviders: {
      google: {
         clientId: String(process.env.GOOGLE_CLIENT_ID),
         clientSecret: String(process.env.GOOGLE_CLIENT_SECRET)
      },
      github: {
         clientId: String(process.env.GITHUB_CLINET_ID),
         clientSecret: String(process.env.GITHUB_CLIENT_SECRET)
      }
   },
   account: {
      accountLinking: {
         enabled: false
      },
   },
   hooks: {
      before: createAuthMiddleware(async (ctx) => {
         // checking domains
         if (ctx.path === "/sign-up/email") {
            const email = String(ctx.body.email)
            const domain = email.split("@")[1]
            if (!VALID_DOMAINS().includes(domain)) {
               throw new APIError("BAD_REQUEST", {
                  message: "Please Enter Valid Email"
               })
            }

            // normalize name 
            const name = normalizeName(ctx.body.name);
            return {
               context: {
                  ...ctx,
                  body: {
                     ...ctx.body,
                     name
                  }
               }
            }

         }
      })
   },
   session: { // it is used to change the maxAge (expires time for user)
      expiresIn: 30 * 24 * 60 * 60
   },
   advanced: { // 1.3 
      database: {
         generateId: false
      }
   },
   databaseHooks: {
      user: {
         create: {
            before: async (user) => {
               const ADMIN_EMAILS = process.env.ADMIN_EMAILS?.split(";") ?? []
               if (ADMIN_EMAILS.includes(user.email)) {
                  return {
                     data: {
                        ...user,
                        role: UserRole.ADMIN
                     }
                  }
               }
               return {
                  data: user
               }
            }
         }
      }
   },
   user: {
      additionalFields: {
         role: {
            type: ["USER", "ADMIN"] as Array<UserRole>,
            input: false   // ==> incase in action/sigup will show any erro like property role is missing
         }
      }
   },
   
} satisfies BetterAuthOptions;
export const auth = betterAuth({
   ...options,
plugins: [
      nextCookies(),
      admin({ // dont forgot to add plugins in auth-client.ts 
         defaultRole: UserRole.USER,
         adminRoles: [UserRole.ADMIN],
         ac,
         roles
      }),
      customSession(async ({user,session}) => {
         return{
            session: {
               ...session,
               token: session.token,
            },
            user: {
               ...user,
               roles: user.role,
               learning: "Better-Auth"
            }
         }
      }, options)
   ]
})

export type ErrorCode = keyof typeof auth.$ERROR_CODES