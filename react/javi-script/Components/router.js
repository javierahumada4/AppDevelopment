"use client";
import { useRouter } from "next/navigation";

export default function handleRedirect( )
{
    const router = useRouter();

    return (target) => {
        router.push(target);
    }
} 