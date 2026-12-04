"use server"

import { auth } from "@/lib/auth"
import { cookies, headers } from "next/headers";
import { parseSetCookieHeader } from "better-auth/cookies";
import { error } from "console";

export default async function SignInEmailAction(formData: FormData) {
    const email = String(formData.get("email"))
    if (!email) return { error: "Please Enter Your Email" }

    const password = String(formData.get("password"))
    if (!password) return { error: "Please Set Password" };

    try {
        // ==== SETUP-COOKIES MANUALLY ======
        // const res = await auth.api.signInEmail({
        //     headers: await headers(),
        //     body: {
        //         email,
        //         password
        //     },
        //     asResponse: true
        // })
        // // --- 3.1 --
        // const setCookie = res.headers.get("set-cookie");
        // if (setCookie) {
        //     const parsed = parseSetCookieHeader(setCookie);
        //     const cookieStore = await cookies();
        //     parsed.forEach((cookie, name) => {
        //         cookieStore.set(name, decodeURIComponent(cookie.value), {
        //             path: cookie.path,
        //             maxAge: cookie["max-age"],
        //             expires: cookie.expires,
        //             httpOnly: cookie.httponly,
        //             secure: cookie.secure,
        //             sameSite: cookie.samesite,
        //         });
        //     });
        // }
        await auth.api.signInEmail({
            headers: await headers(),
            body: {
                email,
                password
            }
        })
        return { error: null }
    } catch (error) {
        if (error instanceof Error)
            return { error: "Opps!, Something went wrong while logging-in" }
        return { error: "Internal Server Error" }
    }finally{
        return {error: null}
    }

}