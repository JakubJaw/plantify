"use client";

import { useRouter } from "next/navigation";
import { ArrowLeft } from "@phosphor-icons/react";

export default function GoBackButton() {
  const router = useRouter();

  return (
    <button
      onClick={() => router.back()}
      className="flex items-center gap-2 group"
    >
      <div className="w-10 h-10 rounded-full bg-[#3a8a3a] flex items-center justify-center text-white shrink-0">
        <ArrowLeft size={20} weight="bold" />
      </div>
      <span className="text-sm font-medium text-gray-700 bg-white/70 rounded-full px-3 py-1">
        Go Back
      </span>
    </button>
  );
}
