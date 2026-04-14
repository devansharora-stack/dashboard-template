"use client";

import { useSession } from "next-auth/react";

export default function Dashboard() {
  const { data: session } = useSession();

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-semibold text-slate-800">Dashboard</h1>
        {session?.user && (
          <p className="text-sm text-slate-500 mt-1">
            Welcome back, {session.user.name || session.user.email}
          </p>
        )}
      </div>

      {/* Stats row */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {[
          { label: "Total Items", value: "0", change: "+0%" },
          { label: "Active", value: "0", change: "+0%" },
          { label: "Pending", value: "0", change: "0%" },
          { label: "Completed", value: "0", change: "+0%" },
        ].map((stat) => (
          <div key={stat.label} className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm">
            <p className="text-sm text-slate-500">{stat.label}</p>
            <p className="text-2xl font-semibold text-slate-800 mt-1">{stat.value}</p>
            <p className="text-xs text-green-600 mt-1">{stat.change}</p>
          </div>
        ))}
      </div>

      {/* Content area */}
      <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm">
        <h2 className="text-lg font-semibold text-slate-800 mb-4">Overview</h2>
        <p className="text-sm text-slate-500">
          Replace this with your dashboard content. Load data from{" "}
          <code className="bg-slate-100 px-1.5 py-0.5 rounded text-xs">public/data/</code> or API routes.
        </p>
      </div>
    </div>
  );
}
