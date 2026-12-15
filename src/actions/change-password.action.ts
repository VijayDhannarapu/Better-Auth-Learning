"use server"

import { auth } from "@/lib/auth";
import { APIError } from "better-auth/api";
import { error } from "console";
import { headers } from "next/headers";

export default async function ChangePassword(formData: FormData){
    const currentPassword = String(formData.get("current_password"));
    const newPassword = String(formData.get("new_password"));

    if(!currentPassword)
        return {error: "Please Enter Current Password"};
    if(!newPassword)
        return {error: "Please Enter New Password"};

    try{
        await auth.api.changePassword({
            headers: await headers(),
            body: {
                currentPassword,
                newPassword
            }
        })
        return {error: null}
    }catch(error){
        if(error instanceof APIError)
            return {error: error.body?.message}

        return {error: "Internal Server Error"}
    }
}