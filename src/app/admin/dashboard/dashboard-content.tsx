import { auth } from "@/lib/auth"
import { headers } from "next/headers"
import { redirect } from "next/navigation"
import UserData from "./users-data";

export default async function DashboardContent() {
    const session = await auth.api.getSession({
        headers: await headers()
    })
    if(session === null)
        return <h1>Un-Authorized</h1>
    const isAdmin = session?.user.role === "ADMIN";

    return <UserData userId = {session.user.id}/>
    return isAdmin 
    ? 
    <div>
        <div>
            <h1 className="bg-green-500 text-white p-3 rounded-md">AUTHORIZED</h1>
        </div>

        <div>
            <UserData userId = {session.user.id}/>
        </div>
    </div> 
    :
        <div>
            <div>
                <h1 className="bg-red-500 text-white p-3 rounded-md">UN-AUTHORIZED :(</h1>
            </div>
        </div>
}