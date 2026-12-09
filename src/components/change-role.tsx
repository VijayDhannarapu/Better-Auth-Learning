"use client"
import UpdateRole from "@/actions/update-role.action";
import { UserRole } from "@/generated/prisma/enums";
import React from "react";
import { toast } from "sonner";

export default function ChangeRole({ userId }: { userId: string }) {
    const handleClick = async (role: UserRole) => {
        console.log(role);
        try {
            const { error } = await UpdateRole({ userId, role })
            if(!error)
                toast.success("Updated Succesfully")
            else toast.error(error)
        } catch (err) {
            if(err instanceof Error)
                toast.error(err.message)
        }
    }
    return <div className="flex gap-2">
        <button className="border bg-green-300 p-1 rounded-md font-semibold cursor-pointer" onClick={() => handleClick(UserRole.ADMIN)} >ADMIN</button>
        <button className="border bg-red-300 p-1 rounded-md font-semibold cursor-pointer" onClick={() => handleClick(UserRole.USER)}>USER</button>
    </div>
}