import LoginForm from "@/components/LoginForm";
import SignInUpOAuthBtn from "@/components/sign-in-up-OAuth-buttons";

export default function Login() {
    return <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
        <div className="w-full max-w-md bg-white border border-gray-200 rounded-2xl shadow-lg p-8">
            <h1 className="text-3xl font-bold text-center text-gray-800 mb-2">
                LogIn
            </h1>

            <p className="text-center text-gray-500 mb-8">
                Log-in Into Your Account
            </p>
            <LoginForm />
            <hr />
            <div className="flex flex-col gap-2">
                <SignInUpOAuthBtn provider="google" />
                <SignInUpOAuthBtn provider="github" />
            </div>
        </div>
    </div>
}