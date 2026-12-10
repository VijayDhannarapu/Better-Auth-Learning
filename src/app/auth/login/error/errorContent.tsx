import { ErrorProps } from "./page"
import Link from "next/link"

export default async function ErrorContent({ searchParams }: ErrorProps) {
    const { error } = await searchParams
    return <div>
        <Link href={"/auth/login"}><button className="border p-2 bg-black text-white font-bold">Login</button></Link>
        {
            error === "account_not_linked"
                ? <p className="text-red-500">You Already SignUp using other social account</p>
                : <p>Someting went wrong, please try again</p>
        }
    </div>
}





