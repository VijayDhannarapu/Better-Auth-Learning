import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import  Link  from "next/link";
import { headers } from "next/headers";

export default async function ProfileContent() {
    const session = await auth.api.getSession({
        headers: await headers()
    })
    if(!session) 
        return <h1>Un-Authorized</h1>
    return <div>
        {
            session.user.role === "ADMIN" && 
            <Link href="/admin/dashboard"><button className="p-2 bg-blue-400 rounded-md">Admin Dashboard</button></Link>
        }
        <pre className="text-sm">
            {JSON.stringify(session, null, 2)}
        </pre>
    </div>
}