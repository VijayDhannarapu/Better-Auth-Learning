import {betterAuth} from "better-auth"
import {prismaAdapter} from "better-auth/adapters/prisma"
import {prisma} from "./prisma"
import { hashPassword, verifyPassword } from "./argon2"
import { nextCookies } from "better-auth/next-js"
export const auth = betterAuth({
     database: prismaAdapter(prisma,{
        provider: "postgresql"
     }),
     emailAndPassword: { // complete emailAndPassword 1.1
      enabled: true,
      minPasswordLength: 6,
      autoSignIn: false, // 1.2
      password: {
         hash: hashPassword,
         verify: verifyPassword
      },
     },
     session: { // it is used to change the maxAge (expires time for user)
      expiresIn: 30 * 24 * 60 * 60 
     },
     plugins: [nextCookies()]
   //   advanced: { // 1.3 
   //    database: {
   //       generateId: false
   //    }
   //   }
})