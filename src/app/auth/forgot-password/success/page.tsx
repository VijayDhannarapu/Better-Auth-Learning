export default function SuccessPage() {
  console.log("SuccessPage")
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
      <div className="w-full max-w-md bg-white border border-gray-200 rounded-2xl shadow-lg p-8 text-center">
        <div className="w-16 h-16 mx-auto mb-5 flex items-center justify-center rounded-full bg-green-100">
          <span className="text-3xl text-green-600">✓</span>
        </div>

        <h1 className="text-2xl font-bold text-gray-800 mb-3">
          Success!
        </h1>

        <p className="text-gray-600 mb-2">
          We sent the verification email. Check your inbox.
        </p>

        <p className="text-sm text-gray-500">
          Click the link in the email to reset your password.
        </p>
      </div>
    </div>
  );
}