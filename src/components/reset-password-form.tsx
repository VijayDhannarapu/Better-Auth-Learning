"use client";

import { authClient } from "@/lib/auth-client";
import { redirect, useSearchParams } from "next/navigation";
import React, { useState } from "react";
import { toast } from "sonner";

export default function ResetPasswordForm() {
    console.log("ResetPasswordForm")
    const token = useSearchParams().get("token");
    const [isPending, setIsPending] = useState(false);
    const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault()
        const formData = new FormData   (event.target as HTMLFormElement)
        const newPassword = String(formData.get("newPassword"))
        const confirmPassword = String(formData.get("confirmPassword"));
        if(!token)
            return toast.error("InValid Token")
        if(!newPassword || !confirmPassword)
            return toast.error("Enter Password")
        if(newPassword !==  confirmPassword)
            return toast.error("Both Passwords Not Matched")

        const {error} = await authClient.resetPassword({newPassword, token})
        if(error) return toast.error(error.message)
        toast.success("Password Chaged Successfully");
        redirect("/auth/login")
    }
    console.log("inside form reset-password")
    return (
        <form onSubmit={handleSubmit} className="flex flex-col gap-5">
            <div className="flex flex-col gap-2">
                <label
                    htmlFor="password"
                    className="text-sm font-medium text-gray-700"
                >
                    New Password
                </label>
                <input
                    type="password"
                    name="newPassword"
                    id="password"
                    placeholder="Enter new password"
                    required
                    className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
            </div>

            <div className="flex flex-col gap-2">
                <label
                    htmlFor="confirmPassword"
                    className="text-sm font-medium text-gray-700"
                >
                    Confirm Password
                </label>
                <input
                    type="password"
                    name="confirmPassword"
                    id="confirmPassword"
                    placeholder="Confirm new password"
                    required
                    className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
            </div>

            <button
                type="submit"
                disabled={isPending}
                className="w-full bg-blue-600 text-white font-medium py-3 rounded-lg hover:bg-blue-700 disabled:bg-blue-400 disabled:cursor-not-allowed transition"
            >
                {isPending ? "Resetting Password..." : "Reset Password"}
            </button>
        </form>
    );
}