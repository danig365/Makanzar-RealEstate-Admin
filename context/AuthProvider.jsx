"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { jwtDecode } from "jwt-decode";
import { getAuthData } from "@/Utils/StorageHelper";

export function AuthProvider({ children }) {
    const router = useRouter();
    const [loading, setLoading] = useState(true);

    const token = getAuthData();

    useEffect(() => {
        const checkAuth = () => {
            try {
                const { accessToken } = getAuthData();

                console.log("accessToken", accessToken);


                if (!accessToken) {
                    router.replace("/login");
                    return;
                }

                const decoded = jwtDecode(accessToken); // { exp, iat, ... }
                const currentTime = Date.now() / 1000; // in seconds

                if (decoded.exp && decoded.exp > currentTime) {
                    router.replace("/dashboard");
                } else {
                    localStorage.removeItem("accessToken");
                    router.replace("/login");
                }
            } catch (error) {
                console.error("Auth check failed:", error);
                router.replace("/login");
            } finally {
                setLoading(false);
            }
        };

        checkAuth();
    }, [router]);

    if (loading) {
        return (
            <div className="flex h-screen w-full justify-center items-center" >

            <div className="flex flex-row gap-2">
                <div className="w-4 h-4 rounded-full bg-blue-700 animate-bounce [animation-delay:.7s]"></div>
                <div className="w-4 h-4 rounded-full bg-blue-700 animate-bounce [animation-delay:.3s]"></div>
                <div className="w-4 h-4 rounded-full bg-blue-700 animate-bounce [animation-delay:.7s]"></div>
            </div>
            </div>
        )
    }


    return <>{children}</>;
}
