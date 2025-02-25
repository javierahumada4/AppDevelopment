"use client";
import { useRouter } from "next/navigation";

export default function handleRedirect( {target} )
{
    const router = useRouter();

    router.push(target);
}