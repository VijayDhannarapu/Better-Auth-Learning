import { Suspense } from "react";
import { ErrorProps } from "../login/error/page";
import VerifyContent from "./verifyContent";

export default function AuthVerify({ searchParams }: ErrorProps) {
    return <div>
        <Suspense>
            <VerifyContent searchParams={searchParams} />
        </Suspense>
    </div>
}