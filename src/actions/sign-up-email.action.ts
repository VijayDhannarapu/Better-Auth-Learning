"use server"

import { auth } from "@/lib/auth";


export default async function SignUpEmailAction(formData: FormData) {
    const name = String(formData.get("username"));
    if (!name) return { error: "Please Enter Your Name" }

    const email = String(formData.get("email"))
    if (!email) return {error: "Please Enter Your Email"}

    const password = String(formData.get("password"))
    if (!password) return {error: "Please Set Password"};

    try{
        await auth.api.signUpEmail({
            body: {name,email,password},
        })
        
        return {error: null}
    }catch(error: any){
        if(error instanceof Error){
            return {error: "Oops! Something went wrong while registering"}
        }
        return {error: "Internal Error"}
    }
    
}
