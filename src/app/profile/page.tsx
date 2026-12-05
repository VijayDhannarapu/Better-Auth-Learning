import { Suspense } from "react";
import ProfileContent from "./ProfileContent";
import SignOutButton from "@/components/SignOutButton";
import { auth } from "@/lib/auth";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
export default async function Profile() {
   /* const session = await auth.api.getSession({ headers: await headers() });
    if (!session) redirect("/auth/login"); */
    // ** IMPORTANT ** ( see proxy page NOTE)
    // ==  it is mandatory to use above after middleware it will exc what you need to do is -
    // - keep that in suspension  other wise nextjs show warning (like error)

    return <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4 py-10">
        <div className="w-full max-w-md bg-white border border-gray-200 rounded-2xl shadow-lg p-8">

            <h1 className="text-3xl font-bold text-center text-gray-800 mb-2">
                My Profile
            </h1>

            <p className="text-center text-gray-500 mb-8">
                Manage your account information
            </p>
            <SignOutButton />
            <Suspense
                fallback={
                    <p className="text-center text-gray-500 py-6">
                        Loading profile...
                    </p>
                }
            >
                <ProfileContent />
            </Suspense>

            {/* why we use  "Suspense" means  
        headers()[find in this ProfileContent] reads the incoming request headers. Those headers are different for each user, 
        so Next.js cannot produce one shared, static version of the page.
        Recommended fix: Use <Suspense>
        */}
        </div>
    </div>
}

