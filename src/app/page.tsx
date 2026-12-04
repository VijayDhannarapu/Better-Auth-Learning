import GetStartedBtn from "@/components/get-started-button";
import { Suspense } from "react";

export default function Home() {

  return <div className="w-[90%] h-dvh flex justify-center items-center">
    <div className="flex justify-center items-center flex-col gap-5">
      <h1 className="text-6xl font-bold">Better Auth 😉</h1>
        <GetStartedBtn />
    </div>
  </div>
}
