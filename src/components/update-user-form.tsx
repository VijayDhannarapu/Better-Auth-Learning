"use client"
import { updateUser } from "@/lib/auth-client";
import React, { useState } from "react"
import { toast } from "sonner";
type UpdateUserFormProps = {
    name: string,
    image: string | null | undefined
}
export default function UpdateUserForm({name, image}: UpdateUserFormProps) {
    const [isPending, setIsPending] = useState(false);
    const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault()
        setIsPending(true);
        const formData = new FormData(event.target as HTMLFormElement);
        const name = String(formData.get("name"));
        const image = String(formData.get("image"));

        if(!name && !image){
            return toast.error("Please Enter Name Or Email");
        }
        await updateUser({ // this updateUser by default change this both fields only
            ...(name && {name}),
            ...(image && {image}),
            fetchOptions: {
                onRequest: () => {
                    setIsPending(true);
                },
                onResponse: () => {
                    setIsPending(false);
                },
                onError: (ctx) => {
                    toast.error(ctx.error.message)
                },
                onSuccess: () => {
                    toast.success("Updated Suucessfully");
                    (event.target as HTMLFormElement).reset();
                }
            }
        })  
    }
    // ...(x && { x }) adds the key only when x is truthy. 
    // Spreading a falsy value adds nothing, so the key is left out of the object.
    return <div>
        <form onSubmit={handleSubmit}  className="flex flex-col gap-5">
            <div className="flex flex-col gap-2">
                <label htmlFor="name" className="text-sm font-semibold text-gray-700">
                    Name
                </label>
                <input
                    type="name"
                    name="name"
                    id="name"
                    placeholder="Enter your name"
                    defaultValue={name}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
                />
            </div>
            <div className="flex flex-col gap-2">
                <label htmlFor="image" className="text-sm font-semibold text-gray-700">
                    Image
                </label>

                <input
                    type="url"
                    name="image"
                    id="image"
                    placeholder="Enter your image Url"
                    defaultValue={image || ""}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
                />
            </div>

            <button type="submit" disabled={isPending}
                className="w-full bg-blue-600 text-white font-semibold py-3 rounded-lg hover:bg-blue-700 active:scale-[0.98] transition duration-200 disabled:bg-blue-400"
            >{isPending ? "Updating..." : "Update"}</button>
        </form>
    </div>
}