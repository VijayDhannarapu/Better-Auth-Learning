"use client"

import { auth } from "@/lib/auth"
import { useSession } from "@/lib/auth-client"
import { Button } from "./ui/button"
import Link from "next/link"
// import { headers } from "next/headers"

export default function GetStartedBtn(){
    // const session = await auth.api.getSession({
    //     headers: await headers()
    // })
    const {data, isPending} = useSession() // before using useSession() here add  useSession in auth-clinet.ts
    if(isPending){
        return <button className="bg-black p-2 rounded-md text-white opacity-50">Get Started</button>
    }

    const href = (data) ? "/profile" : "/auth/login"
    return <div className="flex flex-col justify-center items-center gap-5  ">
         <Link href={href}><button className="bg-black p-2 rounded-md text-white cursor-pointer active:opacity-40" >Get Started</button></Link>
         {data && <p>Hello, <b>{data.user.name}</b> Welcome Back</p>}
    </div>
}