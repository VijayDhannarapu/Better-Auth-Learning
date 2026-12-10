import Link from "next/link"
import { Suspense } from "react"
import ErrorContent from "./errorContent"

export type ErrorProps = {
    searchParams: Promise<{ error: string }>
}

export default async function ErrorPage({ searchParams }: ErrorProps) {
    return <Suspense> <ErrorContent searchParams = {searchParams}/></Suspense>
}