import { auth } from "@/lib/auth"
import { headers } from "next/headers"
import { redirect } from "next/navigation"
import { Suspense } from "react"
import DashboardContent from "./dashboard-content"

export default async function Dashboard(){
   
    return <div className="w-[90%] p-3 flex flex-col gap-5 mx-auto">
        <h1 className="font-bold text-2xl">Admin Dashboard</h1>
        <Suspense>
            <DashboardContent />
        </Suspense>
    </div>
}