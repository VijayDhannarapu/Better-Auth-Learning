"use client"

import { Button } from "./ui/button";
import React, { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import SignInEmailAction from "@/actions/sign-in-email.action";
import { toast } from "sonner";
export default function LoginForm() {
    const [isPending, setIsPending] = useState(false)
    const route = useRouter();
    async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
        event.preventDefault();
        const formData = new FormData(event.target as HTMLFormElement)
        setIsPending(true);
        const { error } = await SignInEmailAction(formData)
        setIsPending(false);
        if (error) {
            toast.error(error)
        }
        else {
            toast.success("Login successfully :)")
            route.push("/profile");
        }
        // const email = String(formData.get("email"));
        // if (!email)
        //     return toast.error("Please Enter Email")
        // const password = String(formData.get("password"));
        // if (!password)
        //     return toast.error("Please Enter Password")

        // await signIn.email(
        //     {
        //         email,
        //         password
        //     },
        //     {
        //         onRequest: () => { setIsPending(true) },
        //         onResponse: () => { setIsPending(false) },
        //         onError: (ctx) => { toast.error(ctx.error.message) },
        //         onSuccess: () => {
        //             toast.success("Login Succesfully")
        //             route.push("/profile")
        //         }
        //     }
        // )

    }
    return <form onSubmit={handleSubmit} className="flex flex-col gap-5">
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

        <div className="flex flex-col gap-2">
            <label htmlFor="password" className="text-sm font-semibold text-gray-700">
                Password
            </label>

            <input
                type="password"
                name="password"
                id="password"
                placeholder="Enter your password"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
            />
        </div>

        <Button
            type="submit"
            className="w-full bg-blue-600 text-white font-semibold py-3 rounded-lg hover:bg-blue-700 active:scale-[0.98] transition duration-200"
            disabled={isPending}
        >
            {isPending ? "Logging in ..." : "Login"}
        </Button>
        <p className="text-muted-foreground">
            <Link href={"/auth/forgot-password"} className="hover:text-black">Forgot Password ?</Link>
        </p>
        <p className="text-muted-foreground">Don't have an Account? {" "}
            <Link className="hover:text-foreground underline" href={"/auth/registration"}>Register</Link>
        </p>

    </form>
}