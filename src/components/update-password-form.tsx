"use client"
import ChangePassword from "@/actions/change-password.action";
import { updateUser } from "@/lib/auth-client";
import { useRouter } from "next/navigation";
import React, { useState } from "react"
import { toast } from "sonner";

export default function UpdateUserPssword() {
    const [isPending, setIsPending] = useState(false);
    const router = useRouter()
    const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault()
        setIsPending(true);
        const formData = new FormData(event.target as HTMLFormElement);
        const {error} = await ChangePassword(formData)    
        if(error)
            toast.error(error);
        else 
            toast.success("Password Updated Successfully");
        (event.target as HTMLFormElement).reset()
        setIsPending(false);
        router.refresh();
    }
    // ...(x && { x }) adds the key only when x is truthy. 
    // Spreading a falsy value adds nothing, so the key is left out of the object.
    return <div>
        <form onSubmit={handleSubmit}  className="flex flex-col gap-5">
            <div className="flex flex-col gap-2">
                <label htmlFor="current_password" className="text-sm font-semibold text-gray-700">
                    Current Password
                </label>
                <input
                    type="text"
                    name="current_password"
                    id="current_password"
                    placeholder="Enter your current password"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
                />
            </div>
            <div className="flex flex-col gap-2">
                <label htmlFor="new_password" className="text-sm font-semibold text-gray-700">
                    New Password
                </label>

                <input
                    type="text"
                    name="new_password"
                    id="new_password"
                    placeholder="Enter your new password"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
                />
            </div>

            <button type="submit" disabled={isPending}
                className="w-full bg-red-600 text-white font-semibold py-3 rounded-lg hover:bg-red-700 active:scale-[0.98] transition duration-200 disabled:bg-red-400"
            >{isPending ? "Updating..." : "Update"}</button>
        </form>
    </div>
}