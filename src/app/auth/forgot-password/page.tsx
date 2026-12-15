import ForgotPasswordForm from "@/components/forgot-password-form";

export default function ForgotPasswordPage() {
  console.log("ForgotPasswordPage ")
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
      <div className="w-full max-w-md bg-white border border-gray-200 rounded-2xl shadow-lg p-8">
        <h1 className="text-3xl font-bold text-center text-gray-800 mb-3">
          Forgot Password?
        </h1>

        <p className="text-center text-gray-500 text-sm mb-8">
          Please enter your email to get a password reset link.
        </p>

        <ForgotPasswordForm />
      </div>
    </div>
  );
}