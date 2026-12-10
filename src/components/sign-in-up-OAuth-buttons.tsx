"use client"
import { auth } from "@/lib/auth";
import { signIn } from "@/lib/auth-client";
import { error } from "console";
import { useState } from "react";
import { toast } from "sonner";

type OAuthProps = {
  provider: "google" | "github";
  signUp?: boolean;
};

export default function SignInUpOAuthBtn({ provider, signUp }: OAuthProps) {
    const [isPending, setIsPending] = useState<boolean>(false)
    const handleOnClick = async () => {
        await signIn.social({
            provider,
            callbackURL: "/profile",
            newUserCallbackURL: "/", // ==> when new user signUp it redirect to this page so you can show some extra features or any other imp things to user
            errorCallbackURL: "/auth/login/error",
            fetchOptions: {
                onRequest: () => {
                    setIsPending(true)
                },
                onResponse: () => {
                    setIsPending(false)
                },
                onError: (ctx) => {
                    setIsPending(false);
                    toast.error(ctx.error.message)
                }
            }
        })

    }
  return (
    <button onClick={handleOnClick} disabled={isPending}
      type="button"
      className="w-full flex items-center justify-center gap-3 border border-gray-300 rounded-lg p-3 hover:bg-gray-100 transition hover:cursor-pointer disabled:cursor-not-allowed disabled:bg-gray-200"
    >
      {provider === "google" ? (
        <img src="/images/google.png" alt="Google" className="w-5 h-5" />
      ) : (
        <img src="/images/github.png" alt="GitHub" className="w-5 h-5" />
      )}

      <span className="text-sm font-medium text-gray-700">
        Sign {signUp ? "Up" : "In"} with {provider}
      </span>
    </button>
  );
}
