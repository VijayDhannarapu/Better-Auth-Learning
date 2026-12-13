import SendVerificationMail from "@/components/send-verification-email";
import { ErrorProps } from "../login/error/page";
export default async function VerifyContent({ searchParams }: ErrorProps) {
    const error = (await searchParams).error
    return <div className="p-10">
        {
            (error === "INVALID_TOKEN" || error === "TOKEN_EXPIRED")
                ? <div>
                    <h1 className="w-[90%] rounded-md bg-red-500 text-white text-2xl p-2">Un-Authorized</h1>
                    <p className="">Your Token Is Invalid, Please Request for other Token</p>
                    <SendVerificationMail />
                </div>
                : (error === "email_not_verified")
                    ? <div>
                        <p>Please Check You your Inbox for verification Link <b>Or</b> Request New Link</p>
                        <SendVerificationMail />
                    </div>
                    : <p>Something Went Wrong, Please Try Again</p>
        }
    </div>
}