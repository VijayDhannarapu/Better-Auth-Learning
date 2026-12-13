"use client"

// import { requestPasswordReset } from "@/lib";
import { authClient } from "@/lib/auth-client"
import { redirect } from "next/navigation";
import React, { useState } from "react";
import { toast } from "sonner";

export default function ForgotPasswordForm() {
    const [isPending, setIsPending] = useState(false);
    const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
        setIsPending(true)
        event.preventDefault()
        const formData = new FormData(event.target as HTMLFormElement)
        const email = String(formData.get("email"))
        if (!email)
            return toast.error("Please Enter Email");
        const { error } = await authClient.requestPasswordReset({
            email,
            redirectTo: "/auth/reset-password"
        })
        if (error)
            return toast.error(error.message)
        toast.success("Email Sent Succssfully")
        redirect("/auth/forgot-password/success")
    }
    return (
        <div>
            <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                <div className="flex flex-col gap-2">
                    <label htmlFor="email" className="text-sm font-medium text-gray-700">
                        Email
                    </label>
                    <input
                        type="email"
                        name="email"
                        id="email"
                        placeholder="Enter your email"
                        className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    />
                </div>

                <button
                    type="submit"
                    className="w-full bg-blue-600 text-white font-medium py-3 rounded-lg hover:bg-blue-700 transition"
                >
                    Send Reset Link
                </button>
            </form>
        </div>
    );
}