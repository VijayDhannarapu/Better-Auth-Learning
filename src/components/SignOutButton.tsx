"use client"
import { signOut } from "@/lib/auth-client"
import { Button } from "./ui/button"
import { toast } from "sonner"
import { redirect, useRouter } from "next/navigation"
import { useState } from "react"
export default function SignOutButton() {
    const [isPending, setIsPending] = useState(false)
    const router = useRouter();
    async function handleClick() {
        await signOut({
            fetchOptions: {
                onRequest: () => { setIsPending(true) },
                onResponse: () => { setIsPending(false) },
                onError: (ctx) => { toast.error(ctx.error.message) },
                onSuccess: () => {
                    toast.success("Sigout Successfully")
                    redirect("/auth/login")
                }
            }
        })
    }
    return <Button onClick={handleClick} disabled={isPending}>Sign-Out</Button>
}