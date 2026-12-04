import { auth } from "@/lib/auth";
import { headers } from "next/headers";

export default async function ProfileContent() {
    const session = await auth.api.getSession({
        headers: await headers()
    })
    if(!session) 
        return <h1>Un-Authorized</h1>
    return <div>
        <pre className="text-sm">
            {JSON.stringify(session, null, 2)}
        </pre>
    </div>
}