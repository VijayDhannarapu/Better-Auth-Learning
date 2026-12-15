import { auth } from "@/lib/auth";
import { toNextJsHandler } from "better-auth/next-js";

export const { POST, GET } = toNextJsHandler(auth);
console.log("route catch all")
// this app/api/auth/[...all]/route.ts ===>  it means this route can handle different URLs under /api/auth/

// /api/auth/sign-up/email	----    Create account
// /api/auth/sign-in/email	----    Login
// /api/auth/sign-out	----        Logout
// /api/auth/get-session	-----   Get current session
