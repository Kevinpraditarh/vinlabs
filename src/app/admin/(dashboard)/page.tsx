"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  BookOpen,
  FolderKanban,
  Inbox,
  Layers,
  Plus,
  Activity,
  Image as ImageIcon,
} from "lucide-react";

interface OverviewData {
  stats: {
    totalProjects: number;
    publishedProjects: number;
    totalInsights: number;
    publishedInsights: number;
    totalInquiries: number;
    unreadInquiries: number;
    totalServices: number;
    activeServices: number;
    totalMedia: number;
    totalTestimonials: number;
    totalClients: number;
  };
  recentInquiries: {
    id: string;
    fullName: string;
    company: string;
    projectCategory: string;
    status: string;
    isRead: boolean;
    createdAt: string;
  }[];
  recentAuditLogs: {
    id: string;
    actorEmail: string;
    action: string;
    entityType: string;
    createdAt: string;
  }[];
}

export default function AdminOverviewPage() {
  const [data, setData] = useState<OverviewData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/admin/overview")
      .then((r) => r.json())
      .then((res) => {
        if (res.ok) setData(res);
      })
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="h-8 w-64 animate-pulse bg-[#1C2229]" />
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[1, 2, 3, 4].map((n) => (
            <div key={n} className="h-32 animate-pulse border border-white/10 bg-[#1C2229]" />
          ))}
        </div>
      </div>
    );
  }

  const s = data?.stats;

  const cards = [
    {
      label: "Projects",
      value: s?.totalProjects ?? 0,
      sub: `${s?.publishedProjects ?? 0} Published`,
      href: "/admin/projects",
      icon: FolderKanban,
    },
    {
      label: "Insights Articles",
      value: s?.totalInsights ?? 0,
      sub: `${s?.publishedInsights ?? 0} Published`,
      href: "/admin/insights",
      icon: BookOpen,
    },
    {
      label: "Contact Inquiries",
      value: s?.totalInquiries ?? 0,
      sub: `${s?.unreadInquiries ?? 0} Unread`,
      href: "/admin/inquiries",
      icon: Inbox,
      highlight: (s?.unreadInquiries ?? 0) > 0,
    },
    {
      label: "Active Services",
      value: s?.activeServices ?? 0,
      sub: `${s?.totalServices ?? 0} Total · ${s?.totalMedia ?? 0} Media`,
      href: "/admin/services",
      icon: Layers,
    },
  ];

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-white/10 pb-6">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#8C9BAA]">
            SYSTEM OVERVIEW
          </p>
          <h1 className="font-editorial mt-2 text-3xl font-semibold text-[#F2F3EE]">
            Vinslab Control Center
          </h1>
        </div>
        <div className="flex flex-wrap gap-2">
          <Link
            href="/admin/projects"
            className="inline-flex items-center gap-1.5 bg-[#D7FF64] px-4 py-2 text-xs font-semibold text-[#101216] hover:opacity-90"
          >
            <Plus className="h-3.5 w-3.5" />
            <span>New Project</span>
          </Link>
          <Link
            href="/admin/insights"
            className="inline-flex items-center gap-1.5 border border-white/15 bg-[#1C2229] px-4 py-2 text-xs font-medium text-[#F2F3EE] hover:border-[#D7FF64]"
          >
            <Plus className="h-3.5 w-3.5" />
            <span>New Article</span>
          </Link>
          <Link
            href="/admin/media"
            className="inline-flex items-center gap-1.5 border border-white/15 bg-[#1C2229] px-4 py-2 text-xs font-medium text-[#F2F3EE] hover:border-[#D7FF64]"
          >
            <ImageIcon className="h-3.5 w-3.5" />
            <span>Upload Media</span>
          </Link>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {cards.map((card) => {
          const Icon = card.icon;
          return (
            <Link
              key={card.label}
              href={card.href}
              className="group border border-white/10 bg-[#14181E] p-6 transition-colors hover:border-[#D7FF64]/60"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs uppercase tracking-wider text-[#8C9BAA]">
                  {card.label}
                </span>
                <Icon className="h-4 w-4 text-[#D7FF64]" />
              </div>
              <div className="font-editorial mt-4 text-4xl font-bold text-[#F2F3EE]">
                {card.value}
              </div>
              <div className="mt-2 flex items-center justify-between text-xs">
                <span className={card.highlight ? "font-semibold text-[#D7FF64]" : "text-[#8C9BAA]"}>
                  {card.sub}
                </span>
                <ArrowUpRight className="h-3.5 w-3.5 text-[#8C9BAA] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#D7FF64]" />
              </div>
            </Link>
          );
        })}
      </div>

      {/* Recent Inquiries & Audit Activity */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="border border-white/10 bg-[#14181E] p-6 lg:col-span-7">
          <div className="flex items-center justify-between border-b border-white/10 pb-4">
            <h2 className="font-editorial text-lg font-semibold text-[#F2F3EE]">
              Recent Contact Inquiries
            </h2>
            <Link
              href="/admin/inquiries"
              className="font-mono text-xs text-[#D7FF64] hover:underline"
            >
              View All
            </Link>
          </div>

          {!data?.recentInquiries.length ? (
            <p className="py-8 text-center text-sm text-[#8C9BAA]">
              No inquiries received yet. Submissions from /api/contact appear here automatically.
            </p>
          ) : (
            <div className="divide-y divide-white/10">
              {data.recentInquiries.map((inq) => (
                <div key={inq.id} className="flex items-center justify-between gap-4 py-3.5 text-sm">
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      {!inq.isRead && <span className="h-2 w-2 rounded-full bg-[#D7FF64]" />}
                      <span className="truncate font-medium text-[#F2F3EE]">{inq.fullName}</span>
                      <span className="text-xs text-[#8C9BAA]">· {inq.company}</span>
                    </div>
                    <div className="mt-0.5 truncate text-xs text-[#8C9BAA]">
                      {inq.projectCategory}
                    </div>
                  </div>
                  <div className="shrink-0 text-right">
                    <span className="border border-white/15 bg-[#1C2229] px-2 py-0.5 font-mono text-[0.65rem] text-[#CFD5DB]">
                      {inq.status}
                    </span>
                    <div className="mt-1 font-mono text-[0.65rem] text-[#8C9BAA]">
                      {new Date(inq.createdAt).toLocaleDateString()}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="border border-white/10 bg-[#14181E] p-6 lg:col-span-5">
          <div className="flex items-center justify-between border-b border-white/10 pb-4">
            <div className="flex items-center gap-2">
              <Activity className="h-4 w-4 text-[#D7FF64]" />
              <h2 className="font-editorial text-lg font-semibold text-[#F2F3EE]">
                Recent Activity
              </h2>
            </div>
            <span className="font-mono text-[0.65rem] text-[#8C9BAA]">AUDIT LOG</span>
          </div>

          {!data?.recentAuditLogs.length ? (
            <p className="py-8 text-center text-sm text-[#8C9BAA]">No activity recorded yet.</p>
          ) : (
            <div className="divide-y divide-white/10">
              {data.recentAuditLogs.map((log) => (
                <div key={log.id} className="py-3 text-xs">
                  <div className="flex items-center justify-between">
                    <span className="font-mono font-semibold text-[#D7FF64]">{log.action}</span>
                    <span className="font-mono text-[0.65rem] text-[#8C9BAA]">
                      {new Date(log.createdAt).toLocaleTimeString()}
                    </span>
                  </div>
                  <div className="mt-1 text-[#8C9BAA]">
                    {log.actorEmail} · {log.entityType}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
