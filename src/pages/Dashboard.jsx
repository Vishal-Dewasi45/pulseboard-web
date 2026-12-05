import { Link, useParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Tooltip,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
} from "recharts";

import {
  ListChecks,
  CheckCircle2,
  AlertTriangle,
  Ban,
  ArrowRight,
  UserCheck,
  TrendingUp,
  Activity,
  FolderKanban,
  Target,
  Clock3,
  Sparkles,
  ChevronRight,
  CircleDot,
} from "lucide-react";

import { api, getErrorMessage } from "../lib/api.js";
import { STATUSES, PRIORITIES } from "../lib/constants.js";
import { ACTIVITY_META } from "../lib/ActivityMeta.js";
import { timeAgo } from "../lib/utils.js";
import { useAuth } from "../context/AuthContext.jsx";
import { useCurrentWorkspace } from "../hooks/useCurrentWorkspace.js";
import { Skeleton, ListSkeleton } from "../components/Skeleton.jsx";
import Avatar from "../components/Avatars.jsx";

/* ----------------------------------
   CHART COLORS
---------------------------------- */

const STATUS_PALETTE = [
  "#1E40AF",
  "#2563EB",
  "#3B82F6",
  "#60A5FA",
  "#BFDBFE",
];

const PRIORITY_PALETTE = [
  "#BFDBFE",
  "#60A5FA",
  "#3B82F6",
  "#2563EB",
];

/* ----------------------------------
   HELPERS
---------------------------------- */

const greeting = () => {
  const h = new Date().getHours();

  return h < 12
    ? "Good morning"
    : h < 18
    ? "Good afternoon"
    : "Good evening";
};

/* ----------------------------------
   STAT CARD
---------------------------------- */

function StatCard({ icon: Icon, label, value, accent, iconBg }) {
  return (
    <div className="group relative overflow-hidden rounded-2xl border border-slate-200/80 bg-white p-5 shadow-[0_2px_10px_rgba(15,23,42,0.025)] transition-all duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-[0_12px_30px_rgba(37,99,235,0.08)]">

      <div className="flex items-start justify-between">
        <div
          className={`grid h-10 w-10 place-items-center rounded-xl ${iconBg}`}
        >
          <Icon size={19} strokeWidth={2} />
        </div>

        <span className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
          Overview
        </span>
      </div>

      <div className="mt-5">
        <h3 className="text-[30px] font-bold leading-none tracking-tight text-slate-900">
          {value}
        </h3>

        <p className="mt-2 text-sm font-medium text-slate-500">
          {label}
        </p>
      </div>

      <div
        className={`absolute bottom-0 left-0 h-[3px] w-full ${accent} opacity-70 transition-all duration-300 group-hover:opacity-100`}
      />
    </div>
  );
}

/* ----------------------------------
   SECTION CARD
---------------------------------- */

function Panel({ title, subtitle, action, children, className = "" }) {
  return (
    <section
      className={`rounded-2xl border border-slate-200/80 bg-white shadow-[0_2px_12px_rgba(15,23,42,0.025)] ${className}`}
    >
      <div className="flex items-center justify-between gap-4 border-b border-slate-100 px-5 py-4 sm:px-6">
        <div>
          <h2 className="text-[14px] font-bold tracking-tight text-slate-800">
            {title}
          </h2>

          {subtitle && (
            <p className="mt-1 text-xs text-slate-400">
              {subtitle}
            </p>
          )}
        </div>

        {action}
      </div>

      <div className="p-5 sm:p-6">
        {children}
      </div>
    </section>
  );
}

/* ----------------------------------
   CHART TOOLTIP
---------------------------------- */

function CustomTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null;

  return (
    <div className="min-w-[130px] rounded-xl border border-slate-200 bg-white px-4 py-3 shadow-xl">
      <p className="mb-1 text-xs font-medium text-slate-400">
        {payload[0]?.payload?.name || label}
      </p>

      <p className="text-xl font-bold text-slate-900">
        {payload[0]?.value}
        <span className="ml-1 text-xs font-medium text-slate-400">
          tasks
        </span>
      </p>
    </div>
  );
}

/* ----------------------------------
   LOADING STATE
---------------------------------- */

function DashboardSkeleton() {
  return (
    <div className="max-w-7xl space-y-6">
      <Skeleton className="h-36 rounded-2xl" />

      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 xl:grid-cols-6">
        {Array.from({ length: 6 }, (_, i) => (
          <Skeleton key={i} className="h-36 rounded-2xl" />
        ))}
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        <Skeleton className="h-96 rounded-2xl" />
        <Skeleton className="h-96 rounded-2xl" />
      </div>
    </div>
  );
}

/* ----------------------------------
   RECENT ACTIVITY
---------------------------------- */

function RecentActivity({ workspaceId }) {
  const { data = [], isLoading } = useQuery({
    queryKey: ["activity", workspaceId, "recent"],
    queryFn: () =>
      api
        .get(`/activity/${workspaceId}`, {
          params: { page: 1, limit: 5 },
        })
        .then((r) => r.data.activities),
  });

  return (
    <Panel
      title="Recent activity"
      subtitle="Latest updates from your workspace"
      action={
        <Link
          to={`/w/${workspaceId}/activity`}
          className="group flex items-center gap-1.5 rounded-lg px-3 py-2 text-xs font-semibold text-blue-600 transition hover:bg-blue-50"
        >
          View activity
          <ArrowRight
            size={14}
            className="transition-transform group-hover:translate-x-0.5"
          />
        </Link>
      }
      className="overflow-hidden"
    >
      {isLoading && <ListSkeleton rows={4} />}

      {!isLoading && data.length === 0 && (
        <div className="py-10 text-center">
          <Activity className="mx-auto text-slate-300" size={28} />

          <p className="mt-3 text-sm font-medium text-slate-500">
            No activity yet
          </p>

          <p className="mt-1 text-xs text-slate-400">
            Workspace updates will appear here.
          </p>
        </div>
      )}

      {!isLoading && data.length > 0 && (
        <div className="space-y-0">
          {data.map((a, index) => {
            const meta =
              ACTIVITY_META[a.action] ??
              ACTIVITY_META["task.updated"];

            const Icon = meta.icon;

            return (
              <div
                key={a._id}
                className={`group flex items-center gap-3 py-4 ${
                  index !== data.length - 1
                    ? "border-b border-slate-100"
                    : ""
                }`}
              >
                <div
                  className={`grid h-10 w-10 shrink-0 place-items-center rounded-xl ${meta.cls}`}
                >
                  <Icon size={17} />
                </div>

                <div className="min-w-0 flex-1">
                  <p className="text-sm leading-relaxed text-slate-600">
                    <span className="font-semibold text-slate-900">
                      {a.actor?.name ?? "Someone"}
                    </span>{" "}
                    {a.message}
                  </p>

                  <div className="mt-1.5 flex items-center gap-2">
                    {a.project?.name && (
                      <span className="rounded-md bg-blue-50 px-2 py-1 text-[10px] font-semibold text-blue-700">
                        {a.project.name}
                      </span>
                    )}

                    <span className="text-[11px] text-slate-400">
                      {timeAgo(a.createdAt)}
                    </span>
                  </div>
                </div>

                <Avatar user={a.actor} size={28} />
              </div>
            );
          })}
        </div>
      )}
    </Panel>
  );
}

/* ==================================
   MAIN DASHBOARD
================================== */

export default function Dashboard() {
  const { workspaceId } = useParams();
  const { user } = useAuth();
  const { current } = useCurrentWorkspace();

  const { data, isLoading, error } = useQuery({
    queryKey: ["dashboard", workspaceId],
    queryFn: () =>
      api
        .get(`/dashboard/${workspaceId}`)
        .then((r) => r.data.dashboard),
  });

  if (isLoading) return <DashboardSkeleton />;

  if (error) {
    return (
      <div className="rounded-2xl border border-red-100 bg-red-50 p-5 text-sm text-red-600">
        {getErrorMessage(error)}
      </div>
    );
  }

  const {
    overview,
    statusBreakdown,
    priorityBreakdown,
    projects,
  } = data;

  // EXISTING CALCULATIONS — UNCHANGED

  const statusCounts = Object.fromEntries(
    statusBreakdown.map((s) => [s.status, s.count])
  );

  const statusData = STATUSES.map((s) => ({
    key: s.key,
    name: s.label,
    value: statusCounts[s.key] ?? 0,
  }));

  const priorityCounts = Object.fromEntries(
    priorityBreakdown.map((p) => [p.priority, p.count])
  );

  const priorityData = Object.entries(PRIORITIES).map(([k, p]) => ({
    key: k,
    name: p.label,
    count: priorityCounts[k] ?? 0,
  }));

  const needsAttention =
    overview.overdueTasks + overview.blockedTasks;

  /* ----------------------------------
     RENDER
  ---------------------------------- */

  return (
    <div className="mx-auto max-w-7xl space-y-7 pb-10">

      {/* ============================
          HERO HEADER
      ============================ */}

      <section className="relative overflow-hidden rounded-2xl bg-[#102B59] px-6 py-7 shadow-[0_12px_35px_rgba(16,43,89,0.14)] sm:px-8 sm:py-9">

        {/* Background decoration */}

        <div className="pointer-events-none absolute -right-16 -top-32 h-80 w-80 rounded-full border-[35px] border-white/[0.035]" />

        <div className="pointer-events-none absolute -bottom-36 right-44 h-72 w-72 rounded-full bg-blue-400/[0.08] blur-3xl" />

        <div className="pointer-events-none absolute right-0 top-0 h-full w-1/2 bg-gradient-to-l from-blue-500/[0.08] to-transparent" />

        <div className="relative z-10 flex flex-col justify-between gap-7 md:flex-row md:items-center">

          <div>
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.08] px-3 py-1.5 text-[11px] font-semibold tracking-wide text-blue-100">
              <span className="h-1.5 w-1.5 rounded-full bg-blue-300" />
              WORKSPACE OVERVIEW
            </div>

            <h1 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
              {greeting()},{" "}
              {user.name?.split(" ")[0]}.
            </h1>

            <p className="mt-2 max-w-md text-sm leading-relaxed text-blue-100/70">
              Here's your workspace at a glance. Keep track
              of progress, priorities and everything moving
              across your projects.
            </p>

            <div className="mt-6 flex items-center gap-2 text-xs font-medium text-blue-100/80">
              <FolderKanban size={15} />

              <span>{current?.name}</span>

              <ChevronRight size={13} />

              <span className="text-blue-200/60">
                Dashboard
              </span>
            </div>
          </div>

          {/* Completion highlight */}

          <div className="flex items-center gap-5 self-start rounded-2xl border border-white/10 bg-white/[0.07] p-4 backdrop-blur-sm md:self-auto md:px-6 md:py-5">

            <div className="relative grid h-[76px] w-[76px] shrink-0 place-items-center rounded-full"
              style={{
                background: `conic-gradient(#60A5FA ${overview.completionPercentage}%, rgba(255,255,255,0.12) 0deg)`,
              }}
            >
              <div className="grid h-[60px] w-[60px] place-items-center rounded-full bg-[#153363]">
                <span className="text-lg font-bold text-white">
                  {overview.completionPercentage}%
                </span>
              </div>
            </div>

            <div>
              <p className="text-xs font-medium text-blue-100/70">
                Overall progress
              </p>

              <p className="mt-1 text-xl font-bold text-white">
                {overview.completedTasks}
                <span className="ml-1 text-sm font-medium text-blue-100/60">
                  / {overview.totalTasks}
                </span>
              </p>

              <p className="mt-1 text-[11px] text-blue-100/60">
                Tasks completed
              </p>
            </div>
          </div>

        </div>
      </section>

      {/* ============================
          STATISTICS
      ============================ */}

      <section>
        <div className="mb-4 flex items-center justify-between">
          <div>
            <h2 className="text-sm font-bold text-slate-800">
              Workspace metrics
            </h2>

            <p className="mt-1 text-xs text-slate-400">
              A snapshot of your current performance
            </p>
          </div>

          <span className="hidden items-center gap-1.5 text-[11px] font-medium text-slate-400 sm:flex">
            <Clock3 size={13} />
            Current overview
          </span>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-6">

          <StatCard
            icon={ListChecks}
            label="Total tasks"
            value={overview.totalTasks}
            iconBg="bg-blue-50 text-blue-600"
            accent="bg-blue-600"
          />

          <StatCard
            icon={CheckCircle2}
            label="Completed"
            value={overview.completedTasks}
            iconBg="bg-sky-50 text-sky-600"
            accent="bg-sky-500"
          />

          <StatCard
            icon={AlertTriangle}
            label="Overdue"
            value={overview.overdueTasks}
            iconBg="bg-amber-50 text-amber-600"
            accent="bg-amber-500"
          />

          <StatCard
            icon={Ban}
            label="Blocked"
            value={overview.blockedTasks}
            iconBg="bg-indigo-50 text-indigo-700"
            accent="bg-indigo-600"
          />

          <StatCard
            icon={UserCheck}
            label="My tasks"
            value={overview.myTasksCount}
            iconBg="bg-blue-50 text-blue-700"
            accent="bg-blue-700"
          />

          <StatCard
            icon={TrendingUp}
            label="Productivity"
            value={`${overview.productivityScore}%`}
            iconBg="bg-cyan-50 text-cyan-700"
            accent="bg-cyan-600"
          />

        </div>
      </section>

      {/* ============================
          ATTENTION + PRODUCTIVITY
      ============================ */}

      <section className="grid grid-cols-1 gap-4 lg:grid-cols-3">

        {/* Attention card */}

        <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm lg:col-span-2 sm:p-6">

          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-sm font-bold text-slate-800">
                Workspace attention
              </h2>

              <p className="mt-1 text-xs text-slate-400">
                Tasks that might require action
              </p>
            </div>

            <div className="grid h-10 w-10 place-items-center rounded-xl bg-blue-50 text-blue-600">
              <Activity size={19} />
            </div>
          </div>

          <div className="mt-6 grid grid-cols-2 gap-3">

            <div className="rounded-xl border border-amber-100 bg-amber-50/60 p-4">
              <div className="flex items-center gap-2">
                <AlertTriangle
                  size={16}
                  className="text-amber-600"
                />

                <span className="text-xs font-semibold text-amber-800">
                  Overdue tasks
                </span>
              </div>

              <p className="mt-4 text-3xl font-bold tracking-tight text-slate-900">
                {overview.overdueTasks}
              </p>

              <p className="mt-1 text-[11px] text-amber-700/80">
                Require review
              </p>
            </div>

            <div className="rounded-xl border border-blue-100 bg-blue-50/60 p-4">
              <div className="flex items-center gap-2">
                <Ban
                  size={16}
                  className="text-blue-600"
                />

                <span className="text-xs font-semibold text-blue-800">
                  Blocked tasks
                </span>
              </div>

              <p className="mt-4 text-3xl font-bold tracking-tight text-slate-900">
                {overview.blockedTasks}
              </p>

              <p className="mt-1 text-[11px] text-blue-700/80">
                Require attention
              </p>
            </div>

          </div>

          <div className="mt-4 flex items-center gap-2 rounded-xl bg-slate-50 px-4 py-3">
            <CircleDot
              size={15}
              className="shrink-0 text-slate-400"
            />

            <p className="text-xs text-slate-500">
              {needsAttention === 0
                ? "Great! No overdue or blocked tasks are currently reported."
                : `${needsAttention} tasks are currently reported as overdue or blocked.`}
            </p>
          </div>
        </div>

        {/* Productivity card */}

        <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-blue-600 to-blue-800 p-6 text-white shadow-[0_8px_25px_rgba(37,99,235,0.15)]">

          <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full border-[25px] border-white/[0.07]" />

          <div className="relative">
            <div className="flex items-center justify-between">
              <div className="grid h-10 w-10 place-items-center rounded-xl bg-white/15">
                <Sparkles size={19} />
              </div>

              <span className="text-[10px] font-semibold uppercase tracking-wider text-blue-100/70">
                Productivity
              </span>
            </div>

            <p className="mt-7 text-sm font-medium text-blue-100/80">
              Workspace score
            </p>

            <h3 className="mt-2 text-5xl font-bold tracking-tight">
              {overview.productivityScore}
              <span className="ml-1 text-2xl text-blue-200">
                %
              </span>
            </h3>

            <div className="mt-6 h-2 overflow-hidden rounded-full bg-white/20">
              <div
                className="h-full rounded-full bg-white transition-all duration-500"
                style={{
                  width: `${overview.productivityScore}%`,
                }}
              />
            </div>

            <p className="mt-3 text-[11px] leading-relaxed text-blue-100/70">
              Based on your existing workspace productivity metric.
            </p>
          </div>
        </div>

      </section>

      {/* ============================
          EMPTY STATE
      ============================ */}

      {overview.totalTasks === 0 ? (
        <div className="rounded-2xl border border-dashed border-blue-200 bg-blue-50/40 px-6 py-16 text-center">

          <div className="mx-auto grid h-16 w-16 place-items-center rounded-2xl bg-blue-100 text-blue-600">
            <FolderKanban size={28} />
          </div>

          <h3 className="mt-5 text-lg font-bold text-slate-800">
            Your workspace starts here
          </h3>

          <p className="mx-auto mt-2 max-w-sm text-sm leading-relaxed text-slate-500">
            Create your first project and add tasks to
            unlock your workspace analytics.
          </p>

        </div>
      ) : (
        <>
          {/* ============================
              ANALYTICS
          ============================ */}

          <section>
            <div className="mb-4">
              <h2 className="text-sm font-bold text-slate-800">
                Analytics & insights
              </h2>

              <p className="mt-1 text-xs text-slate-400">
                Understand how work is distributed across your workspace
              </p>
            </div>

            <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">

              {/* STATUS CHART */}

              <Panel
                title="Task distribution"
                subtitle="Breakdown by current status"
                action={
                  <span className="rounded-lg bg-blue-50 px-2.5 py-1.5 text-[10px] font-bold uppercase tracking-wide text-blue-700">
                    Status
                  </span>
                }
              >

                <div className="relative h-[260px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={statusData}
                        dataKey="value"
                        nameKey="name"
                        innerRadius={78}
                        outerRadius={112}
                        paddingAngle={3}
                        stroke="none"
                      >
                        {statusData.map((s, index) => (
                          <Cell
                            key={s.key}
                            fill={
                              STATUS_PALETTE[
                                index % STATUS_PALETTE.length
                              ]
                            }
                          />
                        ))}
                      </Pie>

                      <Tooltip
                        content={<CustomTooltip />}
                      />
                    </PieChart>
                  </ResponsiveContainer>

                  <div className="pointer-events-none absolute inset-0 grid place-items-center">
                    <div className="text-center">
                      <p className="text-[32px] font-bold tracking-tight text-slate-900">
                        {overview.completionPercentage}%
                      </p>

                      <p className="mt-1 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                        Completed
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mt-3 grid grid-cols-2 gap-x-4 gap-y-3 border-t border-slate-100 pt-5">
                  {statusData.map((s, index) => (
                    <div
                      key={s.key}
                      className="flex items-center justify-between gap-2"
                    >
                      <div className="flex min-w-0 items-center gap-2">
                        <span
                          className="h-2.5 w-2.5 shrink-0 rounded-full"
                          style={{
                            background:
                              STATUS_PALETTE[
                                index % STATUS_PALETTE.length
                              ],
                          }}
                        />

                        <span className="truncate text-xs font-medium text-slate-500">
                          {s.name}
                        </span>
                      </div>

                      <span className="text-xs font-bold text-slate-800">
                        {s.value}
                      </span>
                    </div>
                  ))}
                </div>

              </Panel>

              {/* PRIORITY CHART */}

              <Panel
                title="Priority distribution"
                subtitle="Tasks grouped by priority level"
                action={
                  <span className="rounded-lg bg-blue-50 px-2.5 py-1.5 text-[10px] font-bold uppercase tracking-wide text-blue-700">
                    Priority
                  </span>
                }
              >

                <div className="h-[260px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart
                      data={priorityData}
                      margin={{
                        top: 15,
                        right: 5,
                        left: -20,
                        bottom: 0,
                      }}
                    >
                      <CartesianGrid
                        strokeDasharray="4 5"
                        vertical={false}
                        stroke="#E9EFF7"
                      />

                      <XAxis
                        dataKey="name"
                        tickLine={false}
                        axisLine={false}
                        fontSize={11}
                        tick={{ fill: "#64748B" }}
                        dy={10}
                      />

                      <YAxis
                        allowDecimals={false}
                        tickLine={false}
                        axisLine={false}
                        fontSize={11}
                        tick={{ fill: "#94A3B8" }}
                      />

                      <Tooltip
                        content={<CustomTooltip />}
                        cursor={{ fill: "#EFF6FF" }}
                      />

                      <Bar
                        dataKey="count"
                        name="Tasks"
                        radius={[8, 8, 3, 3]}
                        maxBarSize={46}
                      >
                        {priorityData.map((p, index) => (
                          <Cell
                            key={p.key}
                            fill={
                              PRIORITY_PALETTE[
                                index % PRIORITY_PALETTE.length
                              ]
                            }
                          />
                        ))}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                </div>

                <div className="mt-3 flex items-center justify-center gap-5 border-t border-slate-100 pt-5">
                  {priorityData.map((p, index) => (
                    <div
                      key={p.key}
                      className="flex items-center gap-1.5"
                    >
                      <span
                        className="h-2 w-2 rounded-full"
                        style={{
                          background:
                            PRIORITY_PALETTE[
                              index % PRIORITY_PALETTE.length
                            ],
                        }}
                      />

                      <span className="text-[11px] font-medium text-slate-500">
                        {p.name}
                      </span>
                    </div>
                  ))}
                </div>

              </Panel>

            </div>
          </section>

          {/* ============================
              PROJECT PROGRESS
          ============================ */}

          <Panel
            title="Project progress"
            subtitle="Monitor completion across your active projects"
            action={
              <FolderKanban
                size={19}
                className="text-blue-500"
              />
            }
          >

            {projects.length === 0 ? (
              <div className="py-8 text-center">
                <FolderKanban
                  size={28}
                  className="mx-auto text-slate-300"
                />

                <p className="mt-3 text-sm text-slate-500">
                  No active projects.
                </p>
              </div>
            ) : (
              <div className="space-y-6">
                {projects.map((p) => (
                  <div key={p._id} className="group">

                    <div className="mb-3 flex flex-wrap items-center justify-between gap-3">

                      <div className="flex items-center gap-3">
                        <div
                          className="grid h-10 w-10 place-items-center rounded-xl"
                          style={{
                            background: `${p.color}15`,
                            color: p.color,
                          }}
                        >
                          <FolderKanban size={18} />
                        </div>

                        <div>
                          <h3 className="text-sm font-bold text-slate-800 transition group-hover:text-blue-700">
                            {p.name}
                          </h3>

                          <p className="mt-0.5 text-[11px] text-slate-400">
                            {p.completedTasks} of {p.totalTasks} tasks completed
                          </p>
                        </div>
                      </div>

                      <span className="rounded-lg bg-blue-50 px-3 py-1.5 text-xs font-bold text-blue-700">
                        {p.completionPercentage}%
                      </span>
                    </div>

                    <div className="h-2 overflow-hidden rounded-full bg-slate-100">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-blue-500 to-blue-700 transition-all duration-700"
                        style={{
                          width: `${p.completionPercentage}%`,
                        }}
                      />
                    </div>

                  </div>
                ))}
              </div>
            )}

          </Panel>
        </>
      )}

      {/* ============================
          RECENT ACTIVITY
      ============================ */}

      <RecentActivity workspaceId={workspaceId} />

    </div>
  );
}