"use client"

import { toast } from "sonner";
import { Button } from "./ui/button";
import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import SignUpEmailAction from "@/actions/sign-up-email.action";
export default function RegisterForm() {
  const [isPending, setIsPending] = useState(false)
  const route = useRouter();
  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const formData = new FormData(event.target as HTMLFormElement)
    setIsPending(true);
    const {error} = await SignUpEmailAction(formData);
setIsPending(false)
    if(error) {
      
      toast.error(error);
    }else{
      toast.success("Registration Completed,Now Login")
      route.push("/auth/login");
    }
    // const name = String(formData.get("username"));
    // if (!name) return toast.error("Please Enter your name");

    // const email = String(formData.get("email"))
    // if (!email) return toast.error("Please Enter Your Email");

    // const password = String(formData.get("password"))
    // if (!password) return toast.error("Please Set Password");

    // await signUp.email(
    //   {
    //     name,
    //     email,
    //     password,
    //     callbackURL: "/profile"
    //   },
    //   {
    //     onRequest: () => {
    //       setIsPending(true) //use try/finally bcz, some time with unexpected error setLoading never false
    //     },
    //     onResponse: () => { setIsPending(false) },
    //     onError: (ctx) => { toast.error(ctx.error.message) },
    //     onSuccess: () => { 
    //       toast.success("Registration Completed,Now Login"); 
    //       route.push("/profile")
    //     },
    //   }
    // )

  }

  return <form onSubmit={handleSubmit} className="flex flex-col gap-5">
    <div className="flex flex-col gap-2">
      <label htmlFor="name" className="text-sm font-semibold text-gray-700">
        Name
      </label>

      <input
        type="text"
        name="username"
        id="name"
        placeholder="Enter your name"
        className="w-full px-4 py-3 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
      />
    </div>

    <div className="flex flex-col gap-2">
      <label htmlFor="email" className="text-sm font-semibold text-gray-700">
        Email
      </label>

      <input
        type="email"
        name="email"
        id="email"
        placeholder="Enter your email"
        className="w-full px-4 py-3 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
      />
    </div>

    <div className="flex flex-col gap-2">
      <label htmlFor="password" className="text-sm font-semibold text-gray-700">
        Password
      </label>

      <input
        type="password"
        name="password"
        id="password"
        placeholder="Enter your password"
        className="w-full px-4 py-3 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
      />
    </div>

    <Button
      type="submit"
      className="w-full bg-blue-600 text-white font-semibold py-3 rounded-lg hover:bg-blue-700 active:scale-[0.98] transition duration-200"
      disabled={isPending}
    >
      {isPending ? "Creating Account..." : "Register"}
    </Button>
    <p className="text-muted-foreground">Already have an Account? {" "}
      <Link className="hover:text-foreground underline" href={"/auth/login"}>Login</Link>
    </p>
  </form>
}