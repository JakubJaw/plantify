"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { SquaresFour, Leaf, CalendarBlank, Books } from "@phosphor-icons/react";

const tabs = [
  { href: "/dashboard", icon: SquaresFour, label: "Home" },
  { href: "/my-plants", icon: Leaf, label: "My Plants" },
  { href: "/calendar", icon: CalendarBlank, label: "Calendar" },
  { href: "/knowledge", icon: Books, label: "Knowledge" },
];

export default function BottomNav() {
  const pathname = usePathname();

  return (
    <nav className="fixed bottom-4 left-1/2 -translate-x-1/2 z-50 w-[calc(100%-2rem)] max-w-sm">
      <div className="flex items-center justify-around bg-white/80 backdrop-blur-md rounded-full px-4 py-3 shadow-lg">
        {tabs.map(({ href, icon: Icon, label }) => {
          const isActive = pathname === href || pathname.startsWith(href + "/");
          return (
            <Link key={href} href={href} aria-label={label}>
              <div
                className={`flex items-center justify-center w-12 h-12 rounded-full transition-colors ${
                  isActive
                    ? "bg-[#3a8a3a] text-white"
                    : "text-gray-400 hover:text-gray-600"
                }`}
              >
                <Icon size={24} weight={isActive ? "fill" : "regular"} />
              </div>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
