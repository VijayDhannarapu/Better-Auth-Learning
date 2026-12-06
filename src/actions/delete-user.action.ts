"use server"
import { PrismaClientKnownRequestError } from "@/generated/prisma/internal/prismaNamespace"
import { auth } from "@/lib/auth"
import { prisma } from "@/lib/prisma"
import { error } from "console"
import { revalidatePath } from "next/cache"
import { headers } from "next/headers"



export default async function DeleteUser({ userId }: { userId: string }) {
    const session = await auth.api.getSession({
        headers: await headers()
    })
    if (!session)
        return { error: "Un-Authorized" }
    if (session.user.role !== "ADMIN" || session.user.id === userId)
        return { error: "Unable To delete" }
    try {
        await prisma.user.delete({
            where: {
                id: userId
            }
        })
        revalidatePath("/admin/dashboard")
        return { error: null }
    }
    catch (err) {
        if (err instanceof PrismaClientKnownRequestError)
            return { error: err.message }
        return { error: "Someting went worng, Please try again later" }
    }
}