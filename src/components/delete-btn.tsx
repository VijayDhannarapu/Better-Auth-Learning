"use client"
import DeleteUser from "@/actions/delete-user.action";
import { TrashIcon } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

export default function DeleteButton({ userId }: { userId: string }) {
    const [isPending, setIsPending] = useState<boolean>(false)
    const handleDeleteButton = async () => {
        try {
            setIsPending(true)
            const { error } = await DeleteUser({ userId })
            if (error)
                toast.error(error)
            else
                toast.success("Deleted Successfully");
        } catch (error) {
            console.log(error)
            if (error instanceof Error)
                toast.error(error.message)
            else toast.error("Something went wrong")
        }
        finally {
            setIsPending(false)
        }
    }
    return <div>
        <button disabled={isPending} className=" hover:text-red-500 disabled:text-red-400 cursor-pointer" onClick={handleDeleteButton}><TrashIcon /></button>
    </div>
}

export const AdminDeleteButton = () => {
    const handleDeleteButton = () => {
        toast.error("Admins Can't Delete")
    }
    return <div>
        <button className="text-gray-300 hover:text-red-200 cursor-pointer" onClick={handleDeleteButton}><TrashIcon /></button>
    </div>
}