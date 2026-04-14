"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useSession, signOut } from "next-auth/react";

// ── Customize these for your project ──
const APP_NAME = "Dashboard";
const NAV_ITEMS = [
  { href: "/", label: "Dashboard" },
  // { href: "/reports", label: "Reports" },
  // { href: "/settings", label: "Settings" },
];

export default function Navigation() {
  const pathname = usePathname();
  const { data: session } = useSession();

  return (
    <nav className="bg-white border-b border-slate-200 sticky top-0 z-40">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
        <div className="flex items-center justify-between h-14">
          <Link href="/" className="flex items-center gap-2.5">
            <div className="w-7 h-7 bg-blue-50 border border-blue-200 rounded-lg flex items-center justify-center">
              <span className="text-blue-600 font-bold text-xs">D</span>
            </div>
            <span className="font-semibold text-slate-800 text-sm">{APP_NAME}</span>
          </Link>

          <div className="flex items-center gap-1">
            {NAV_ITEMS.map((item) => {
              const isActive =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                    isActive
                      ? "bg-blue-50 text-blue-700"
                      : "text-slate-500 hover:text-slate-800 hover:bg-slate-50"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
            {session?.user && (
              <div className="flex items-center gap-2 ml-3 pl-3 border-l border-slate-200">
                {session.user.image && (
                  <img src={session.user.image} alt="" className="w-6 h-6 rounded-full" />
                )}
                <span className="text-xs text-slate-500 hidden sm:inline">{session.user.email}</span>
                <button
                  onClick={() => signOut({ callbackUrl: "/login" })}
                  className="text-xs text-slate-400 hover:text-red-500 transition-colors ml-1"
                  title="Sign out"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                  </svg>
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
