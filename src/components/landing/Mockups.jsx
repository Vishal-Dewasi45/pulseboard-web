import { LayoutDashboard, CheckSquare, CalendarDays, Activity, Users, Zap } from "lucide-react";

const Avatar = ({ n, c }) => (
  <span className={`grid h-5 w-5 shrink-0 place-items-center rounded-full text-[10px] font-semibold ${c}`}>{n}</span>
);

export function BrowserFrame({ children }) {
  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl shadow-blue-900/10">
      <div className="flex items-center gap-2 border-b border-slate-200 bg-slate-100 px-4 py-2.5">
        <span className="h-2.5 w-2.5 rounded-full bg-red-400" />
        <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
        <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
        <div className="mx-auto hidden rounded-md bg-white px-4 py-1 text-[11px] text-slate-400 sm:block">
          pulseboard-web-five.vercel.app
        </div>
      </div>
      {children}
    </div>
  );
}

export function DashboardMock() {
    const nav = [
      { label: "Dashboard", icon: LayoutDashboard, active: true },
      { label: "My Tasks", icon: CheckSquare },
      { label: "Calendar", icon: CalendarDays },
      { label: "Activity", icon: Activity },
      { label: "Members", icon: Users },
    ];
  
    const stats = [
      {
        label: "Total tasks",
        value: "48",
        note: "Across all projects",
        icon: CheckSquare,
        tone: "bg-blue-50 text-blue-700",
      },
      {
        label: "Completed",
        value: "30",
        note: "62.5% completion",
        icon: Activity,
        tone: "bg-sky-50 text-sky-700",
      },
      {
        label: "Overdue",
        value: "3",
        note: "Needs attention",
        icon: CalendarDays,
        tone: "bg-blue-50 text-blue-700",
      },
      {
        label: "Blocked",
        value: "2",
        note: "Waiting on updates",
        icon: Users,
        tone: "bg-indigo-50 text-indigo-700",
      },
    ];
  
    // Professional blue palette for priority chart
    const bars = [
      { label: "Low", height: 34, color: "#bfdbfe", count: 8 },
      { label: "Medium", height: 76, color: "#60a5fa", count: 18 },
      { label: "High", height: 56, color: "#2563eb", count: 14 },
      { label: "Urgent", height: 26, color: "#1e40af", count: 8 },
    ];
  
    const legend = [
      { label: "To do", color: "#bfdbfe", value: "8" },
      { label: "In progress", color: "#60a5fa", value: "10" },
      { label: "Blocked", color: "#2563eb", value: "2" },
      { label: "Done", color: "#1e40af", value: "30" },
    ];
  
    const projects = [
      {
        name: "Website redesign",
        detail: "12 of 16 tasks",
        progress: 75,
        color: "bg-blue-600",
        initials: "WR",
      },
      {
        name: "Mobile app",
        detail: "8 of 14 tasks",
        progress: 57,
        color: "bg-blue-500",
        initials: "MA",
      },
      {
        name: "Marketing",
        detail: "10 of 18 tasks",
        progress: 56,
        color: "bg-indigo-500",
        initials: "MK",
      },
    ];
  
    const activities = [
      {
        name: "Sam",
        action: "moved Landing page to Done",
        time: "2m ago",
        initials: "S",
        tone: "bg-blue-100 text-blue-700",
      },
      {
        name: "Priya",
        action: "assigned API docs to Alex",
        time: "15m ago",
        initials: "P",
        tone: "bg-indigo-100 text-indigo-700",
      },
      {
        name: "Alex",
        action: "created a new task in Mobile app",
        time: "1h ago",
        initials: "A",
        tone: "bg-sky-100 text-sky-700",
      },
    ];
  
    return (
      <div className="flex bg-slate-50 text-left text-slate-900">
        {/* Sidebar */}
        <aside className="hidden w-44 shrink-0 border-r border-slate-200 bg-white p-3 sm:block">
          <div className="mb-6 flex items-center gap-2 px-1 text-sm font-bold tracking-tight text-slate-900">
            <span className="grid h-7 w-7 place-items-center rounded-lg bg-blue-600 text-white shadow-sm shadow-blue-600/20">
              <Zap size={14} />
            </span>
            PulseBoard
          </div>
  
          <p className="mb-2 px-2 text-[9px] font-bold uppercase tracking-[0.16em] text-slate-400">
            Workspace
          </p>
  
          <div className="space-y-1">
            {nav.map(({ label, icon: Icon, active }) => (
              <div
                key={label}
                className={`flex items-center gap-2 rounded-lg px-2.5 py-2 text-[11px] font-medium ${
                  active
                    ? "bg-blue-50 text-blue-700 ring-1 ring-inset ring-blue-100"
                    : "text-slate-500"
                }`}
              >
                <Icon size={14} strokeWidth={1.8} />
                {label}
              </div>
            ))}
          </div>
  
          {/* Projects */}
          <div className="mt-6">
            <div className="mb-2 flex items-center justify-between px-2">
              <p className="text-[9px] font-bold uppercase tracking-[0.16em] text-slate-400">
                Projects
              </p>
              <span className="text-xs text-slate-400">+</span>
            </div>
  
            {[
              ["Website redesign", "bg-blue-600"],
              ["Mobile app", "bg-sky-500"],
              ["Marketing", "bg-indigo-500"],
            ].map(([name, color]) => (
              <div
                key={name}
                className="flex items-center gap-2 rounded-md px-2 py-2 text-[10px] text-slate-500"
              >
                <span className={`h-2 w-2 rounded-full ${color}`} />
                <span className="truncate">{name}</span>
              </div>
            ))}
          </div>
  
          {/* Workspace card */}
          <div className="mt-8 rounded-xl border border-blue-100 bg-gradient-to-br from-blue-50 to-white p-2.5">
            <p className="text-[10px] font-semibold text-blue-900">
              Team workspace
            </p>
  
            <p className="mt-1 text-[9px] leading-relaxed text-slate-500">
              Keep every project moving in one place.
            </p>
  
            <div className="mt-2 flex -space-x-1">
              {["A", "S", "P", "J"].map((n, i) => (
                <span
                  key={n}
                  className={`grid h-5 w-5 place-items-center rounded-full border-2 border-white text-[8px] font-bold ${
                    [
                      "bg-blue-100 text-blue-700",
                      "bg-sky-100 text-sky-700",
                      "bg-indigo-100 text-indigo-700",
                      "bg-slate-100 text-slate-600",
                    ][i]
                  }`}
                >
                  {n}
                </span>
              ))}
            </div>
          </div>
        </aside>
  
        {/* Main Dashboard */}
        <main className="min-w-0 flex-1 space-y-3 p-3 sm:p-5">
          {/* Header */}
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-[9px] font-semibold uppercase tracking-[0.15em] text-blue-600">
                Workspace overview
              </p>
  
              <h3 className="mt-1 text-base font-bold tracking-tight text-slate-900 sm:text-lg">
                Good morning, Alex 👋
              </h3>
  
              <p className="mt-0.5 text-[10px] text-slate-500 sm:text-[11px]">
                Here’s what’s happening across your workspace.
              </p>
            </div>
  
            <div className="hidden items-center gap-2 rounded-lg border border-slate-200 bg-white px-2.5 py-2 text-[10px] font-medium text-slate-600 sm:flex">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
              All systems active
            </div>
          </div>
  
          {/* Productivity Overview */}
          <section className="relative overflow-hidden rounded-xl bg-gradient-to-r from-slate-950 via-blue-950 to-blue-800 p-3.5 text-white shadow-lg shadow-blue-950/10 sm:p-4">
            <div className="absolute -right-8 -top-12 h-36 w-36 rounded-full border-[20px] border-white/5" />
  
            <div className="relative flex items-center justify-between gap-3">
              <div>
                <p className="text-[9px] font-semibold uppercase tracking-[0.16em] text-blue-200">
                  Team productivity
                </p>
  
                <p className="mt-1 text-xl font-bold tracking-tight sm:text-2xl">
                  62.5%
                </p>
  
                <p className="mt-1 text-[9px] text-blue-100/80 sm:text-[10px]">
                  30 of 48 tasks completed
                </p>
              </div>
  
              <div
                className="relative grid h-16 w-16 shrink-0 place-items-center rounded-full sm:h-[72px] sm:w-[72px]"
                style={{
                  background:
                    "conic-gradient(#bfdbfe 0 62.5%, rgba(255,255,255,.14) 62.5% 100%)",
                }}
              >
                <div className="absolute inset-[6px] grid place-items-center rounded-full bg-blue-950">
                  <span className="text-xs font-bold text-white">62%</span>
                </div>
              </div>
            </div>
          </section>
  
          {/* Statistics */}
          <section className="grid grid-cols-2 gap-2 xl:grid-cols-4">
            {stats.map(({ label, value, note, icon: Icon, tone }) => (
              <div
                key={label}
                className="rounded-xl border border-slate-200/90 bg-white p-2.5 shadow-sm shadow-slate-900/[0.02] sm:p-3"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[10px] font-medium text-slate-500">
                    {label}
                  </span>
  
                  <span
                    className={`grid h-6 w-6 place-items-center rounded-lg ${tone}`}
                  >
                    <Icon size={12} />
                  </span>
                </div>
  
                <p className="mt-1 text-lg font-bold tracking-tight text-slate-900 sm:text-xl">
                  {value}
                </p>
  
                <p className="mt-0.5 truncate text-[9px] text-slate-400">
                  {note}
                </p>
              </div>
            ))}
          </section>
  
          {/* Charts */}
          <section className="grid gap-3 lg:grid-cols-2">
            {/* Status Doughnut */}
            <div className="rounded-xl border border-slate-200 bg-white p-3 shadow-sm shadow-slate-900/[0.02] sm:p-3.5">
              <div className="mb-3 flex items-center justify-between">
                <div>
                  <p className="text-[11px] font-semibold text-slate-800">
                    Tasks by status
                  </p>
  
                  <p className="mt-0.5 text-[9px] text-slate-400">
                    Current task distribution
                  </p>
                </div>
  
                <span className="rounded-md bg-slate-50 px-2 py-1 text-[9px] font-medium text-slate-500">
                  48 total
                </span>
              </div>
  
              <div className="flex items-center justify-center gap-4 sm:justify-start sm:gap-6">
                <div
                  className="relative h-[94px] w-[94px] shrink-0 rounded-full"
                  style={{
                    background:
                      "conic-gradient(#1e40af 0 62.5%, #2563eb 62.5% 83.33%, #60a5fa 83.33% 87.5%, #bfdbfe 87.5% 100%)",
                  }}
                >
                  <div className="absolute inset-[13px] grid place-items-center rounded-full bg-white">
                    <div className="text-center">
                      <p className="text-base font-bold leading-none text-slate-900">
                        48
                      </p>
                      <p className="mt-1 text-[8px] text-slate-400">Tasks</p>
                    </div>
                  </div>
                </div>
  
                <div className="grid grid-cols-2 gap-x-4 gap-y-2">
                  {legend.map((item) => (
                    <div key={item.label} className="flex items-center gap-1.5">
                      <span
                        className="h-2 w-2 shrink-0 rounded-sm"
                        style={{ background: item.color }}
                      />
  
                      <div>
                        <p className="text-[9px] text-slate-500">
                          {item.label}
                        </p>
  
                        <p className="text-[10px] font-semibold text-slate-800">
                          {item.value}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
  
            {/* Priority Bar Chart */}
            <div className="rounded-xl border border-slate-200 bg-white p-3 shadow-sm shadow-slate-900/[0.02] sm:p-3.5">
              <div className="mb-3 flex items-center justify-between">
                <div>
                  <p className="text-[11px] font-semibold text-slate-800">
                    Tasks by priority
                  </p>
  
                  <p className="mt-0.5 text-[9px] text-slate-400">
                    Workload across priority levels
                  </p>
                </div>
  
                <span className="rounded-md bg-blue-50 px-2 py-1 text-[9px] font-medium text-blue-700">
                  By volume
                </span>
              </div>
  
              <div className="flex h-[94px] items-end gap-3 border-b border-slate-100 px-1 sm:gap-4">
                {bars.map((bar) => (
                  <div
                    key={bar.label}
                    className="flex h-full flex-1 flex-col items-center justify-end gap-1"
                  >
                    <span className="text-[9px] font-semibold text-slate-500">
                      {bar.count}
                    </span>
  
                    <div
                      className="w-full max-w-9 rounded-t-md transition-all"
                      style={{
                        height: `${bar.height}%`,
                        background: bar.color,
                      }}
                    />
  
                    <span className="text-[9px] text-slate-500">
                      {bar.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </section>
  
          {/* Projects and Activity */}
          <section className="grid gap-3 lg:grid-cols-[1.1fr_.9fr]">
            {/* Project Progress */}
            <div className="rounded-xl border border-slate-200 bg-white p-3 shadow-sm shadow-slate-900/[0.02] sm:p-3.5">
              <div className="mb-3 flex items-center justify-between">
                <div>
                  <p className="text-[11px] font-semibold text-slate-800">
                    Project progress
                  </p>
  
                  <p className="mt-0.5 text-[9px] text-slate-400">
                    Progress across active projects
                  </p>
                </div>
  
                <span className="text-[9px] font-medium text-blue-700">
                  View all
                </span>
              </div>
  
              <div className="space-y-3">
                {projects.map((project) => (
                  <div key={project.name}>
                    <div className="mb-1.5 flex items-center justify-between gap-2">
                      <div className="flex min-w-0 items-center gap-2">
                        <span className="grid h-6 w-6 shrink-0 place-items-center rounded-md bg-blue-50 text-[8px] font-bold text-blue-700">
                          {project.initials}
                        </span>
  
                        <span className="truncate text-[10px] font-medium text-slate-700">
                          {project.name}
                        </span>
                      </div>
  
                      <span className="shrink-0 text-[9px] font-semibold text-slate-600">
                        {project.progress}%
                      </span>
                    </div>
  
                    <div className="h-1.5 overflow-hidden rounded-full bg-slate-100">
                      <div
                        className={`h-full rounded-full ${project.color}`}
                        style={{ width: `${project.progress}%` }}
                      />
                    </div>
  
                    <p className="mt-1 text-[8px] text-slate-400">
                      {project.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>
  
            {/* Recent Activity */}
            <div className="rounded-xl border border-slate-200 bg-white p-3 shadow-sm shadow-slate-900/[0.02] sm:p-3.5">
              <div className="mb-3 flex items-center justify-between">
                <div>
                  <p className="text-[11px] font-semibold text-slate-800">
                    Recent activity
                  </p>
  
                  <p className="mt-0.5 text-[9px] text-slate-400">
                    Latest team updates
                  </p>
                </div>
  
                <span className="text-[9px] font-medium text-blue-700">
                  See activity
                </span>
              </div>
  
              <div className="space-y-3">
                {activities.map((item) => (
                  <div
                    key={`${item.name}-${item.action}`}
                    className="flex items-start gap-2"
                  >
                    <Avatar n={item.initials} c={item.tone} />
  
                    <div className="min-w-0 flex-1">
                      <p className="text-[9px] leading-relaxed text-slate-600">
                        <span className="font-semibold text-slate-800">
                          {item.name}
                        </span>{" "}
                        {item.action}
                      </p>
  
                      <p className="mt-0.5 text-[8px] text-slate-400">
                        {item.time}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
  
          {/* Attention Banner */}
          <div className="flex items-center justify-between rounded-lg border border-blue-100 bg-blue-50/70 px-3 py-2">
            <div className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-blue-600" />
  
              <p className="text-[9px] font-medium text-blue-900">
                2 tasks need your attention
              </p>
            </div>
  
            <span className="text-[9px] font-semibold text-blue-700">
              Review tasks →
            </span>
          </div>
        </main>
      </div>
    );
  }

const PRIORITY = {
  High: "bg-amber-50 text-amber-700",
  Medium: "bg-blue-50 text-blue-700",
  Urgent: "bg-red-50 text-red-700",
  Low: "bg-slate-100 text-slate-600",
};

export function KanbanMock() {
  const cols = [
    { name: "To do", dot: "bg-slate-400", cards: [["Write launch email", "Medium", "S", "bg-emerald-100 text-emerald-700"], ["Set up analytics", "Low", "P", "bg-indigo-100 text-indigo-700"]] },
    { name: "In progress", dot: "bg-blue-500", cards: [["Design pricing page", "High", "A", "bg-blue-100 text-blue-700"], ["Fix login redirect", "Urgent", "S", "bg-emerald-100 text-emerald-700"]] },
    { name: "Done", dot: "bg-emerald-500", cards: [["Landing page", "Medium", "P", "bg-indigo-100 text-indigo-700"], ["Onboarding flow", "High", "A", "bg-blue-100 text-blue-700"]] },
  ];
  return (
    <BrowserFrame>
      <div className="grid gap-3 bg-slate-50 p-4 sm:grid-cols-3">
        {cols.map((c) => (
          <div key={c.name} className="rounded-xl border border-slate-200 bg-slate-100/70 p-2.5">
            <div className="mb-2 flex items-center gap-2 px-1">
              <span className={`h-2 w-2 rounded-full ${c.dot}`} />
              <span className="text-xs font-bold text-slate-700">{c.name}</span>
              <span className="rounded bg-white px-1.5 text-[10px] font-semibold text-slate-500">{c.cards.length}</span>
            </div>
            <div className="space-y-2">
              {c.cards.map(([t, p, n, av]) => (
                <div key={t} className="rounded-lg border border-slate-200 bg-white p-2.5 shadow-sm">
                  <p className="text-xs font-medium text-slate-800">{t}</p>
                  <div className="mt-2 flex items-center justify-between">
                    <span className={`rounded-full px-2 py-0.5 text-[10px] font-medium ${PRIORITY[p]}`}>{p}</span>
                    <Avatar n={n} c={av} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </BrowserFrame>
  );
}

export function CalendarMock() {
  const chips = {
    3: ["Sprint planning", "blue"], 8: ["Design review", "blue"], 12: ["API docs", "red"],
    15: ["Launch", "green"], 19: ["QA pass", "blue"], 24: ["Retro", "green"], 27: ["Release", "blue"],
  };
  const tone = {
    blue: "bg-blue-50 text-blue-700",
    red: "bg-red-50 text-red-700",
    green: "bg-emerald-50 text-emerald-700",
  };
  const cells = Array.from({ length: 35 }, (_, i) => {
    const d = i - 2;
    return d >= 1 && d <= 30 ? d : null;
  });

  return (
    <BrowserFrame>
      <div className="bg-white p-4">
        <div className="mb-3 flex items-center justify-between">
          <p className="text-sm font-semibold text-slate-900">November</p>
          <div className="flex gap-1.5 text-[10px] font-medium">
            <span className="rounded-full bg-slate-100 px-2 py-0.5 text-slate-600">12 due</span>
            <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-emerald-700">5 done</span>
            <span className="rounded-full bg-red-50 px-2 py-0.5 text-red-600">1 overdue</span>
          </div>
        </div>
        <div className="overflow-hidden rounded-lg border border-slate-200">
          <div className="grid grid-cols-7 bg-slate-50">
            {["S", "M", "T", "W", "T", "F", "S"].map((d, i) => (
              <div key={i} className="py-1.5 text-center text-[10px] font-semibold text-slate-500">{d}</div>
            ))}
          </div>
          <div className="grid grid-cols-7">
            {cells.map((d, i) => (
              <div key={i} className={`h-14 border-t border-slate-100 p-1 ${i % 7 !== 6 ? "border-r" : ""} ${d ? "" : "bg-slate-50/70"}`}>
                {d && (
                  <>
                    <p className="mb-0.5 text-right text-[10px] text-slate-500">{d}</p>
                    {chips[d] && (
                      <p className={`truncate rounded px-1 py-0.5 text-[9px] font-medium ${tone[chips[d][1]]}`}>
                        {chips[d][0]}
                      </p>
                    )}
                  </>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </BrowserFrame>
  );
}