import ResetPasswordForm from "@/components/reset-password-form";

export default function ResetPassword() {
  console.log("ResetPassword")
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4 py-10">
      <div className="w-full max-w-md bg-white border border-gray-200 rounded-2xl shadow-lg p-8">
        <h1 className="text-3xl font-bold text-center text-gray-800 mb-3">
          Reset Password
        </h1>

        <p className="text-center text-gray-500 text-sm mb-8">
          Enter your new password below to reset your account password.
        </p>
        <ResetPasswordForm/>
      </div>
    </div>
  );
}