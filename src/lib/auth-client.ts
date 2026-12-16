import { createAuthClient } from "better-auth/react"
import {adminClient, customSessionClient, inferAdditionalFields} from "better-auth/client/plugins"
import type { auth } from "@/lib/auth";
import { ac,roles } from "./premission";
import { customSession } from "better-auth/plugins";
export const authClient = createAuthClient({
    baseURL: process.env.NEXT_PUBLIC_API_URL,
    plugins: [
        inferAdditionalFields<typeof auth>(),
        adminClient({ac, roles}),
        customSessionClient<typeof auth>()
    ],
});

export const {
    signUp,
    signOut,
    signIn,
    useSession,
    sendVerificationEmail,
    updateUser
} = authClient; 
