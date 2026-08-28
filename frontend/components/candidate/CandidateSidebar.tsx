"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  BriefcaseBusiness,
  FileText,
  Settings,
  LogOut,
  LayoutDashboard,
  Sparkles,
  PanelLeftClose,
  PanelLeft,
  FileUser,
  WandSparkles,
  User,
} from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";

const NAV_SECTIONS = [
  {
    title: "OVERVIEW",
    items: [
      {
        href: "/candidate/dashboard",
        label: "Dashboard",
        icon: LayoutDashboard,
      },
    ],
  },
  {
    title: "JOB SEARCH",
    items: [
      {
        href: "/jobs",
        label: "Find Jobs",
        icon: BriefcaseBusiness,
      },
      {
        href: "/candidate/applications",
        label: "My Applications",
        icon: FileText,
      },
    ],
  },
  {
    title: "CAREER",
    items: [
      {
        href: "/candidate/resumes",
        label: "My Resumes",
        icon: FileUser,
      },
      {
        href: "/candidate/optimization",
        label: "CV Optimization",
        icon: WandSparkles,
      },
      {
        href: "/candidate/profile",
        label: "Profile",
        icon: User,
      },
    ],
  },
];

export default function CandidateSidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const { logout } = useAuth();

  const [collapsed, setCollapsed] = useState(false);

  const handleLogout = () => {
    logout();
    router.push("/");
  };

  /*
   * COLLAPSED SIDEBAR
   */
  if (collapsed) {
    return (
      <aside className="flex h-screen w-[76px] shrink-0 flex-col items-center border-r border-gray-200 bg-white py-5">
        {/* Expand button */}
        <button
          type="button"
          onClick={() => setCollapsed(false)}
          className="mb-5 flex h-9 w-9 items-center justify-center rounded-lg text-gray-400 transition-colors hover:bg-gray-50 hover:text-gray-700"
          aria-label="Expand sidebar"
        >
          <PanelLeft size={18} />
        </button>

        {/* Logo */}
        <Link
          href="/candidate/dashboard"
          className="mb-6 flex h-10 w-10 items-center justify-center rounded-xl bg-[#0288d1] text-white"
        >
          <Sparkles size={18} />
        </Link>

        {/* Navigation */}
        <nav className="flex flex-col items-center gap-2">
          {NAV_SECTIONS.flatMap((section) => section.items).map((item) => {
            const isActive =
              pathname === item.href ||
              (item.href !== "/candidate/dashboard" &&
                pathname.startsWith(`${item.href}/`));

            const Icon = item.icon;

            return (
              <Link
                key={item.href}
                href={item.href}
                title={item.label}
                className={`flex h-10 w-10 items-center justify-center rounded-xl transition-colors ${
                  isActive
                    ? "bg-[#e8f5fc] text-[#0288d1]"
                    : "text-gray-400 hover:bg-gray-50 hover:text-gray-700"
                }`}
              >
                <Icon size={18} strokeWidth={1.8} />
              </Link>
            );
          })}
        </nav>

        {/* Bottom */}
        <div className="mt-auto flex flex-col items-center gap-2">
          <Link
            href="/settings"
            title="Settings"
            className="flex h-10 w-10 items-center justify-center rounded-xl text-gray-400 hover:bg-gray-50 hover:text-gray-700"
          >
            <Settings size={18} strokeWidth={1.8} />
          </Link>

          <button
            type="button"
            onClick={handleLogout}
            title="Logout"
            className="flex h-10 w-10 items-center justify-center rounded-xl text-red-500 hover:bg-red-50"
          >
            <LogOut size={18} strokeWidth={1.8} />
          </button>
        </div>
      </aside>
    );
  }

  /*
   * EXPANDED SIDEBAR
   */
  return (
    <aside className="flex h-screen w-64 shrink-0 flex-col justify-between border-r border-gray-200 bg-white">
      {/* Top */}
      <div className="px-4 py-6">
        {/* Brand */}
        <div className="flex items-start justify-between">
          <Link
            href="/candidate/dashboard"
            className="mb-8 flex items-center gap-3 px-2"
          >
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#0288d1]">
              <Sparkles
                className="h-5 w-5 text-white"
                strokeWidth={2}
              />
            </div>

            <div className="min-w-0">
              <h1 className="truncate text-[17px] font-semibold text-gray-900">
                CV Optimizer
              </h1>

              <p className="text-sm text-gray-400">
                Candidate Panel
              </p>
            </div>
          </Link>

          {/* Collapse */}
          <button
            type="button"
            onClick={() => setCollapsed(true)}
            className="mb-4 flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg text-slate-400 hover:bg-slate-50 hover:text-slate-600"
            aria-label="Collapse sidebar"
          >
            <PanelLeftClose className="h-5 w-5 text-gray-500" />
          </button>
        </div>

        {/* Navigation */}
        <nav className="space-y-7">
          {NAV_SECTIONS.map((section) => (
            <div key={section.title}>
              <p className="mb-3 px-5 text-[13px] font-semibold tracking-wide text-gray-400">
                {section.title}
              </p>

              <div className="space-y-1">
                {section.items.map((item) => {
                  const isActive =
                    pathname === item.href ||
                    (item.href !== "/candidate/dashboard" &&
                      pathname.startsWith(`${item.href}/`));

                  const Icon = item.icon;

                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      className={`group relative flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition-all ${
                        isActive
                          ? "bg-[#e8f5fc] text-[#0288d1]"
                          : "text-gray-500 hover:bg-gray-50 hover:text-gray-800"
                      }`}
                    >
                      {/* Active indicator */}
                      {isActive && (
                        <span className="absolute left-0 top-1/2 h-7 w-1 -translate-y-1/2 rounded-r-full bg-[#0288d1]" />
                      )}

                      <Icon
                        className={`h-[18px] w-[18px] ${
                          isActive
                            ? "text-[#0288d1]"
                            : "text-gray-400 group-hover:text-gray-600"
                        }`}
                        strokeWidth={1.8}
                      />

                      <span>{item.label}</span>
                    </Link>
                  );
                })}
              </div>
            </div>
          ))}
        </nav>
      </div>

      {/* Bottom */}
      <div className="border-t border-gray-200 px-4 py-5">
        <Link
          href="/settings"
          className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium text-gray-500 transition-colors hover:bg-gray-50 hover:text-gray-800"
        >
          <Settings
            className="h-[18px] w-[18px] text-gray-400"
            strokeWidth={1.8}
          />

          <span>Settings</span>
        </Link>

        <button
          type="button"
          onClick={handleLogout}
          className="mt-1 flex w-full cursor-pointer items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium text-red-500 transition-colors hover:bg-red-50"
        >
          <LogOut
            className="h-[18px] w-[18px]"
            strokeWidth={1.8}
          />

          <span>Logout</span>
        </button>
      </div>
    </aside>
  );
}