"use server"
import { PrismaClientKnownRequestError } from "@/generated/prisma/internal/prismaNamespace"
import { auth } from "@/lib/auth"
import { prisma } from "@/lib/prisma"
import { error } from "console"
import { revalidatePath } from "next/cache"
import { headers } from "next/headers"



export default async function DeleteUser({ userId }: { userId: string }) {
    const headersList = await headers()
    const session = await auth.api.getSession({
        headers: headersList
    })
    if (!session)
        return { error: "Un-Authorized" }
    // if (session.user.role !== "ADMIN" || session.user.id === userId)
    //     return { error: "Unable To delete" }
    try {
        //for this we neet to validate 
        // await prisma.user.delete({
        //     where: {
        //         id: userId
        //     }
        // })

        //with this by using access-control it automatically work if a person is not an admin not able to delete other if admin person will delete
        if (session.user.id === userId) {
            await prisma.user.delete({
                where: {
                    id: userId
                }
            })
        }
        else {
            await auth.api.removeUser({
                headers: headersList,
                body: { userId }
            })
        }

        revalidatePath("/admin/dashboard")
        return { error: null }
    }
    catch (err) {
        if (err instanceof Error)
            return { error: err.message }
        return { error: "Someting went worng, Please try again later" }
    }
}