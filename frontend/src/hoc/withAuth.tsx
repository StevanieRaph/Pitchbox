"use client";
import { useAuth } from "@/Store";
import { useRouter } from "next/navigation";
import { useEffect, ComponentType } from "react";

export default function withAuth<P extends object>(Component: ComponentType<P>) {
  return function Protected(props: P) {
    const { user } = useAuth();
    const router = useRouter();

    useEffect(() => {
      if (!user) router.push("/login");
    }, [user, router]);

    if (!user) return null;

    return <Component {...props} />;
  };
}
