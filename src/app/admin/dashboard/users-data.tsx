import ChangeRole from "@/components/change-role";
import DeleteButton, { AdminDeleteButton } from "@/components/delete-btn";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { table } from "console";
import { headers } from "next/headers";
import { use } from "react";

export default async function UserData({ userId }: { userId: string }) {

    try {
        const data = await prisma.user.findMany({
            orderBy: {
                role: "asc"
            }
        });
        // const { users } = await auth.api.listUsers({  // with this users can't see users thorw an error YOU_ARE_NOT_ALLOWED_TO_LIST_USERS
        //     headers: await headers(),
        //     query: {
        //         sortBy: "role"
        //     }
        // })

        if (!data)
            return <h1>No User Found</h1>

        return (
            <div className="w-full overflow-x-auto mt-5 ">
                <table className="w-full text-left border border-gray-200 rounded-lg">
                    <thead className="bg-gray-100 text-gray-700 text-sm">
                        <tr>
                            <th className="p-3">ID</th>
                            <th className="p-3">NAME</th>
                            <th className="p-3">EMAIL</th>
                            <th className="p-3">ROLE</th>
                            <th className="p-3">CHANGE ROLE</th>
                            <th className="p-3">ACTION</th>
                        </tr>
                    </thead>

                    <tbody>
                        {data.map((user) =>  (
                            <tr key={user.id} className="border-t hover:bg-gray-50">
                                <td className="p-3 text-sm">{user.id.slice(8)}</td>
                                <td className="p-3 text-sm font-medium">{user.name}</td>
                                <td className="p-3 text-sm">{user.email}</td>
                                <td className="p-3 text-sm">{user.role}</td>
                                <td className="p-3 text-sm">{<ChangeRole userId = {user.id}/>}</td>
                                <td className="p-3">
                                    {
                                        user.role === "ADMIN" ? <AdminDeleteButton /> : <DeleteButton userId={user.id} />
                                    }
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        );

    }
    catch (error) {
        console.log(error)
        let err = "";
        if (error instanceof Error)
            err = (error.message)
        return <div>
            <p>{err}</p>
        </div>
    }

}