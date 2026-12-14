"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function Promo() {
  const router = useRouter();

  useEffect(() => {
    sessionStorage.setItem("desa:mode", "contribute");
    router.replace("/chat");
  }, [router]);

  return null;
}
