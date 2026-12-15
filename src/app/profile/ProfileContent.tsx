import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import  Link  from "next/link";
import { headers } from "next/headers";
import UpdateUserForm from "@/components/update-user-form";
import UpdateUserPssword from "@/components/change-password-form";

export default async function ProfileContent() {
    const session = await auth.api.getSession({
        headers: await headers()
    })
    if(!session) 
        return <h1>Un-Authorized</h1>
    return <div >
        {
            session.user.role === "ADMIN" && 
            <Link href="/admin/dashboard"><button className="p-2 bg-blue-400 rounded-md">Admin Dashboard</button></Link>
        }
        <div className="w-12 h-12 rounded-full overflow-hidden bg-blue-100 flex items-center justify-center text-blue-700 font-semibold text-lg">
            {
                session.user.image 
                ? <img src={`${session.user.image}`} alt="" />
                : <p>{session.user.name.slice(0,2)}</p>
            }
        </div>
        <pre className="text-sm">
            {JSON.stringify(session, null, 2)}
        </pre>

        <div className="w-[90%] mt-5 space-y-4 p-4 rounded-b-md border border-t-8 border-blue-500">
            <h1 className="font-bold text-2xl">Update User</h1>
            <UpdateUserForm name = {session.user.name} image = {session.user.image}/>
        </div>

        <div className="w-[90%] mt-5 space-y-4 p-4 rounded-b-md border border-t-8 border-red-500">
            <h1 className="font-bold text-2xl">Change User</h1>
            <UpdateUserPssword />
        </div>
    </div>
}