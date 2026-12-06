import DeleteButton, { AdminDeleteButton } from "@/components/delete-btn";
import { prisma } from "@/lib/prisma";
import { table } from "console";
import { use } from "react";

export default async function UserData({userId} : {userId: string}) {
    const data = await prisma.user.findMany({
        orderBy: {
            role: "desc"
        }
    });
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
                        <th className="p-3">ACTION</th>
                    </tr>
                </thead>

                <tbody>
                    {data.map((user) => (userId !== user.id) && (
                        <tr key={user.id} className="border-t hover:bg-gray-50">
                            <td className="p-3 text-sm">{user.id.slice(8)}</td>
                            <td className="p-3 text-sm font-medium">{user.name}</td>
                            <td className="p-3 text-sm">{user.email}</td>
                            <td className="p-3 text-sm">{user.role}</td>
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