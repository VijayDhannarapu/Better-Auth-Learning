"use server"

import { UserRole } from "@/generated/prisma/enums"
import { auth } from "@/lib/auth"
import { role } from "better-auth/plugins"
import { revalidatePath } from "next/cache"
import { headers } from "next/headers"

export default async function UpdateRole({ userId, role }: { userId: string, role: UserRole }) {
    if (!userId)
        return {error: "Invalid User"}

    try {
        await auth.api.adminUpdateUser({
            headers: await headers(),
            body: {
                userId,
                data: {
                    role
                }
            },
        })
        revalidatePath("/admin/dashboard")
        return {error: null}
    } catch (error) {
       if(error instanceof Error)
        return {error: error.message}
     return {error: "Something Went Wrong, Please try again"}
    }
}