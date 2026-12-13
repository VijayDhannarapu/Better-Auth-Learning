"use client"

import { sendVerificationEmail } from "@/lib/auth-client";
import { redirect } from "next/navigation";
import React, { useState } from "react"
import { toast } from "sonner";

export default function SendVerificationMail() {
    const [isPending, setIspending] = useState<boolean>(false);
    const handleSubmit = async (evt: React.FormEvent<HTMLFormElement>) => {
        evt.preventDefault()
        const formData = new FormData(evt.target as HTMLFormElement)
        const email = String(formData.get("email"))
        if(!email) 
            return toast.error("Please Enter Mail")
        await sendVerificationEmail({
            email,
            fetchOptions: {
                onRequest(context) {
                    setIspending(true)
                },
                onError(context) {
                    toast.error(context.error.message)
                },
                onSuccess: () => {
                    toast.success("Email sent successfully! ")
                    redirect("/auth/verify/success")
                }
            }
            
        })
        setIspending(false)
    }

    return <div>
        <form onSubmit={handleSubmit} className="flex flex-col gap-5 w-[20%]">
            <div className="flex flex-col gap-2">
                <label htmlFor="email" className="text-sm font-semibold text-gray-700">
                    Email
                </label>

                <input
                    type="email"
                    name="email"
                    id="email"
                    placeholder="Enter your email"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
                />
            </div>
            <button
                type="submit"
                className="w-full bg-blue-600 text-white font-semibold py-3 rounded-lg hover:bg-blue-700 active:scale-[0.98] transition duration-200"
                disabled={isPending}
            >
                {isPending ? "Sending ..." : "Re-Send"}
            </button>
        </form>
    </div>
}