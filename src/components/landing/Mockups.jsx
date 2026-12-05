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
    { label: "Total tasks", value: "48", tone: "bg-blue-50 text-blue-600" },
    { label: "Completed", value: "30", tone: "bg-emerald-50 text-emerald-600" },
    { label: "Overdue", value: "3", tone: "bg-amber-50 text-amber-600" },
    { label: "Blocked", value: "2", tone: "bg-red-50 text-red-600" },
  ];
  const bars = [
    { l: "Low", h: 35, c: "#94a3b8" },
    { l: "Medium", h: 75, c: "#3b82f6" },
    { l: "High", h: 55, c: "#f59e0b" },
    { l: "Urgent", h: 25, c: "#ef4444" },
  ];
  const legend = [
    ["To do", "#94a3b8"],
    ["In progress", "#3b82f6"],
    ["Blocked", "#ef4444"],
    ["Done", "#10b981"],
  ];

  return (
    <div className="flex bg-slate-50 text-left">
      <aside className="hidden w-44 shrink-0 border-r border-slate-200 bg-white p-3 sm:block">
        <div className="mb-4 flex items-center gap-2 text-sm font-bold text-slate-900">
          <span className="grid h-6 w-6 place-items-center rounded-md bg-blue-600 text-white"><Zap size={13} /></span>
          PulseBoard
        </div>
        <div className="space-y-1">
          {nav.map(({ label, icon: Icon, active }) => (
            <div key={label}
              className={`flex items-center gap-2 rounded-md px-2 py-1.5 text-xs font-medium ${
                active ? "bg-blue-50 text-blue-700" : "text-slate-500"
              }`}>
              <Icon size={14} /> {label}
            </div>
          ))}
        </div>
        <p className="mb-1 mt-5 px-2 text-[10px] font-semibold uppercase tracking-wider text-slate-400">Projects</p>
        {[["Website redesign", "#2563eb"], ["Mobile app", "#8b5cf6"], ["Marketing", "#10b981"]].map(([n, c]) => (
          <div key={n} className="flex items-center gap-2 px-2 py-1.5 text-xs text-slate-500">
            <span className="h-2 w-2 rounded-full" style={{ background: c }} /> {n}
          </div>
        ))}
      </aside>

      <div className="min-w-0 flex-1 space-y-3 p-4 sm:p-5">
        <div>
          <p className="text-sm font-semibold text-slate-900">Good morning, Alex 👋</p>
          <p className="text-[11px] text-slate-500">Here's what's happening in Pulse Team.</p>
        </div>

        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white p-2.5">
              <span className={`grid h-8 w-8 place-items-center rounded-lg text-xs font-bold ${s.tone}`}>{s.value}</span>
              <span className="text-[11px] text-slate-500">{s.label}</span>
            </div>
          ))}
        </div>

        <div className="grid gap-3 md:grid-cols-2">
          <div className="rounded-xl border border-slate-200 bg-white p-3">
            <p className="mb-2 text-[11px] font-semibold text-slate-700">Tasks by status</p>
            <div className="flex items-center gap-4">
              <div className="relative h-24 w-24 shrink-0 rounded-full"
                style={{ background: "conic-gradient(#10b981 0 62%, #3b82f6 62% 82%, #ef4444 82% 90%, #94a3b8 90% 100%)" }}>
                <div className="absolute inset-3 grid place-items-center rounded-full bg-white">
                  <span className="text-sm font-bold text-blue-600">62%</span>
                </div>
              </div>
              <div className="space-y-1">
                {legend.map(([n, c]) => (
                  <div key={n} className="flex items-center gap-1.5 text-[11px] text-slate-600">
                    <span className="h-2 w-2 rounded-full" style={{ background: c }} /> {n}
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-3">
            <p className="mb-2 text-[11px] font-semibold text-slate-700">Tasks by priority</p>
            <div className="flex h-24 items-end gap-3">
              {bars.map((b) => (
                <div key={b.l} className="flex h-full flex-1 flex-col items-center justify-end gap-1">
                  <div className="w-full rounded-t-md" style={{ height: `${b.h}%`, background: b.c }} />
                  <span className="text-[10px] text-slate-500">{b.l}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="hidden rounded-xl border border-slate-200 bg-white sm:block">
          <p className="border-b border-slate-100 px-3 py-2 text-[11px] font-semibold text-slate-700">Recent activity</p>
          {[
            ["Sam", "moved “Landing page” to Done", "2m ago", "bg-emerald-100 text-emerald-700"],
            ["Priya", "assigned “API docs” to Alex", "15m ago", "bg-indigo-100 text-indigo-700"],
          ].map(([n, t, when, c]) => (
            <div key={t} className="flex items-center gap-2 border-b border-slate-50 px-3 py-2 last:border-0">
              <Avatar n={n[0]} c={c} />
              <p className="flex-1 truncate text-[11px] text-slate-600"><b className="text-slate-800">{n}</b> {t}</p>
              <span className="text-[10px] text-slate-400">{when}</span>
            </div>
          ))}
        </div>
      </div>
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