import RegisterForm from "@/components/RegisterForm";
import SignInUpOAuthBtn from "@/components/sign-in-up-OAuth-buttons";

export default function Registration() {
    return <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
        <div className="w-full max-w-md bg-white border border-gray-200 rounded-2xl shadow-lg p-8">
            <h1 className="text-3xl font-bold text-center text-gray-800 mb-2">
                Registration
            </h1>

            <p className="text-center text-gray-500 mb-8">
                Create your account
            </p>

            <RegisterForm />
            <hr />
            <div className="mt-5 flex flex-col gap-2">
                <SignInUpOAuthBtn signUp provider="google" />
                <SignInUpOAuthBtn signUp provider="github" />
            </div>
        </div>
    </div>
}