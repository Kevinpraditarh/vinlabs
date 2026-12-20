"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  LayoutDashboard,
  FolderKanban,
  Layers,
  BookOpen,
  Quote,
  Building2,
  Inbox,
  FileText,
  Image as ImageIcon,
  Settings,
  LogOut,
  ExternalLink,
  Menu,
  X,
  ChevronRight,
} from "lucide-react";
import { VinslabLogo } from "@/components/ui/VinslabLogo";

interface AdminUserInfo {
  id: string;
  email: string;
  name: string;
  role: string;
}

const ADMIN_NAV = [
  { href: "/admin", label: "Overview", icon: LayoutDashboard },
  { href: "/admin/projects", label: "Projects", icon: FolderKanban },
  { href: "/admin/services", label: "Services", icon: Layers },
  { href: "/admin/insights", label: "Insights", icon: BookOpen },
  { href: "/admin/testimonials", label: "Testimonials", icon: Quote },
  { href: "/admin/clients", label: "Clients & Partners", icon: Building2 },
  { href: "/admin/inquiries", label: "Contact Inquiries", icon: Inbox },
  { href: "/admin/proposals", label: "Proposal Builder", icon: FileText },
  { href: "/admin/media", label: "Media Library", icon: ImageIcon },
  { href: "/admin/settings", label: "Website Settings", icon: Settings },
];

export function AdminShell({
  user,
  children,
}: {
  user: AdminUserInfo;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);

  const currentNav =
    ADMIN_NAV.find((n) =>
      n.href === "/admin" ? pathname === "/admin" : pathname?.startsWith(n.href)
    ) || ADMIN_NAV[0];

  const handleLogout = async () => {
    setLoggingOut(true);
    try {
      await fetch("/api/admin/auth/logout", { method: "POST" });
      router.push("/admin/login");
      router.refresh();
    } finally {
      setLoggingOut(false);
    }
  };

  return (
    <div className="flex min-h-screen bg-[#101216] text-[#F2F3EE]">
      {/* Mobile Sidebar Overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/70 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-64 flex-col border-r border-white/10 bg-[#14181E] transition-transform duration-200 lg:static lg:translate-x-0 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex h-16 items-center justify-between border-b border-white/10 px-5">
          <Link href="/admin" className="flex items-center gap-2.5">
            <VinslabLogo compact forceDark />
            <div className="leading-tight">
              <div className="font-editorial text-sm font-bold tracking-[0.12em] text-[#F2F3EE]">
                VINSLAB
              </div>
              <div className="font-mono text-[0.58rem] uppercase tracking-[0.18em] text-[#D7FF64]">
                CONTROL CENTER
              </div>
            </div>
          </Link>
          <button
            type="button"
            onClick={() => setSidebarOpen(false)}
            className="text-[#8C9BAA] hover:text-white lg:hidden"
            aria-label="Close sidebar"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <nav className="flex-1 space-y-1 overflow-y-auto p-3" aria-label="Admin navigation">
          {ADMIN_NAV.map((item) => {
            const Icon = item.icon;
            const active =
              item.href === "/admin"
                ? pathname === "/admin"
                : pathname?.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setSidebarOpen(false)}
                className={`flex items-center gap-3 px-3.5 py-2.5 text-sm font-medium transition-colors ${
                  active
                    ? "bg-[#D7FF64] font-semibold text-[#101216]"
                    : "text-[#CFD5DB] hover:bg-[#1C2229] hover:text-white"
                }`}
              >
                <Icon className="h-4 w-4 shrink-0" />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>

        <div className="border-t border-white/10 p-4">
          <div className="mb-3 truncate text-xs text-[#8C9BAA]">
            <div className="font-semibold text-[#F2F3EE]">{user.name}</div>
            <div className="truncate font-mono text-[0.68rem]">{user.email}</div>
          </div>
          <div className="flex gap-2">
            <Link
              href="/"
              target="_blank"
              className="flex flex-1 items-center justify-center gap-1.5 border border-white/15 bg-[#1C2229] px-3 py-2 text-xs text-[#CFD5DB] hover:border-[#D7FF64] hover:text-white"
            >
              <ExternalLink className="h-3.5 w-3.5" />
              <span>Site</span>
            </Link>
            <button
              type="button"
              onClick={handleLogout}
              disabled={loggingOut}
              className="flex flex-1 items-center justify-center gap-1.5 border border-white/15 bg-[#1C2229] px-3 py-2 text-xs text-[#CFD5DB] hover:border-red-400 hover:text-red-300 disabled:opacity-50"
            >
              <LogOut className="h-3.5 w-3.5" />
              <span>{loggingOut ? "..." : "Logout"}</span>
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Topbar with Breadcrumbs */}
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-white/10 bg-[#101216]/90 px-4 backdrop-blur-md sm:px-8">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              className="flex h-9 w-9 items-center justify-center border border-white/15 bg-[#1C2229] text-white lg:hidden"
              aria-label="Open sidebar"
            >
              <Menu className="h-4 w-4" />
            </button>
            <nav aria-label="Breadcrumb" className="flex items-center gap-2 font-mono text-xs text-[#8C9BAA]">
              <Link href="/admin" className="hover:text-white">
                VINSLAB CONTROL CENTER
              </Link>
              <ChevronRight className="h-3.5 w-3.5" />
              <span className="text-[#D7FF64]">{currentNav.label.toUpperCase()}</span>
            </nav>
          </div>
          <span className="hidden font-mono text-[0.68rem] uppercase tracking-[0.16em] text-[#8C9BAA] sm:inline">
            {user.role}
          </span>
        </header>

        <main className="flex-1 p-4 sm:p-8">{children}</main>
      </div>
    </div>
  );
}
