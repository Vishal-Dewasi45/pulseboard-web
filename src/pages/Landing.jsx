import { useState } from "react";
import { Link } from "react-router-dom";
import {
  LayoutGrid, Zap, CalendarDays, LayoutDashboard, Shield, Bell,
  ArrowRight, CheckCircle2, Menu, X, Mail, Send,
} from "lucide-react";
import { BrowserFrame, DashboardMock, KanbanMock, CalendarMock } from "../components/landing/Mockups.jsx";

// ✏️ Edit these two lines
const CONTACT_EMAIL = "dewasivishal30@gmail.com";
const GITHUB_URL = "https://github.com/Vishal-Dewasi45";

const NAV = [
  ["Features", "#features"],
  ["How it works", "#how"],
  ["About", "#about"],
  ["Contact", "#contact"],
];

const GithubIcon = (props) => (
  <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18" {...props}>
    <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.1.79-.25.79-.56v-2c-3.2.7-3.87-1.37-3.87-1.37-.52-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.15.08 1.76 1.19 1.76 1.19 1.03 1.76 2.69 1.25 3.35.96.1-.75.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.42-2.69 5.39-5.25 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
  </svg>
);

function Logo() {
  return (
    <Link to="/" className="flex items-center gap-2 text-lg font-bold text-slate-900">
      <span className="grid h-8 w-8 place-items-center rounded-lg bg-blue-600 text-white"><Zap size={17} /></span>
      PulseBoard
    </Link>
  );
}

function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/70 bg-white/80 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <Logo />
        <nav className="hidden items-center gap-8 md:flex">
          {NAV.map(([label, href]) => (
            <a key={href} href={href} className="text-sm font-medium text-slate-600 transition hover:text-blue-600">{label}</a>
          ))}
        </nav>
        <div className="hidden items-center gap-3 md:flex">
          <Link to="/login" className="px-3 py-2 text-sm font-medium text-slate-700 hover:text-blue-600">Log in</Link>
          <Link to="/register" className="btn-primary">Get started</Link>
        </div>
        <button onClick={() => setOpen(!open)} aria-label="Menu"
          className="rounded-lg p-2 text-slate-700 hover:bg-slate-100 md:hidden">
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {open && (
        <div className="space-y-1 border-t border-slate-100 bg-white px-4 pb-4 pt-2 md:hidden">
          {NAV.map(([label, href]) => (
            <a key={href} href={href} onClick={() => setOpen(false)}
              className="block rounded-lg px-3 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50">{label}</a>
          ))}
          <div className="flex gap-2 pt-2">
            <Link to="/login" className="btn-secondary flex-1">Log in</Link>
            <Link to="/register" className="btn-primary flex-1">Get started</Link>
          </div>
        </div>
      )}
    </header>
  );
}

function Hero() {
  return (
    <section className="relative isolate overflow-hidden">
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-blue-50 via-white to-white" />
      <div className="absolute -top-24 left-1/2 -z-10 h-96 w-96 -translate-x-1/2 rounded-full bg-blue-200/40 blur-3xl" />

      <div className="mx-auto max-w-6xl px-4 pb-16 pt-16 text-center sm:px-6 sm:pt-24">
        <span className="inline-flex items-center gap-2 rounded-full border border-blue-100 bg-white px-3.5 py-1.5 text-xs font-medium text-blue-700 shadow-sm">
          <span className="h-1.5 w-1.5 rounded-full bg-blue-600" /> Real-time project management for teams
        </span>

        <h1 className="mx-auto mt-6 max-w-3xl text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">
          Plan, track and ship work{" "}
          <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">together</span>.
        </h1>

        <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
          PulseBoard brings your projects, tasks, deadlines and teammates into one clean workspace,
          with live updates so everyone always sees the latest.
        </p>

        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link to="/register" className="btn-primary !px-6 !py-3 text-base">
            Get started free <ArrowRight size={18} />
          </Link>
          <Link to="/login" className="btn-secondary !px-6 !py-3 text-base">Log in</Link>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-slate-500">
          {["Free to use", "Real-time sync", "No setup needed"].map((t) => (
            <span key={t} className="flex items-center gap-1.5">
              <CheckCircle2 size={15} className="text-blue-600" /> {t}
            </span>
          ))}
        </div>

        <div className="relative mx-auto mt-14 max-w-5xl">
          <BrowserFrame><DashboardMock /></BrowserFrame>
          <p className="mt-3 text-xs text-slate-400">Sample data shown</p>
        </div>
      </div>
    </section>
  );
}

const FEATURES = [
  { icon: LayoutGrid, title: "Kanban boards", text: "Drag tasks between To do, In progress, Blocked and Done. Every project gets its own board." },
  { icon: Zap, title: "Real-time updates", text: "Changes appear instantly for everyone in the workspace. No refreshing, no stale boards." },
  { icon: CalendarDays, title: "Due-date calendar", text: "See every deadline by month, with assignees and priorities, and spot what's overdue." },
  { icon: LayoutDashboard, title: "Dashboard analytics", text: "Completion rates, status and priority breakdowns and per-project progress at a glance." },
  { icon: Shield, title: "Teams and roles", text: "Invite teammates, assign admins and members, and keep each workspace private." },
  { icon: Bell, title: "Notifications and activity", text: "Get notified when you're assigned work, and follow a full activity feed of what changed." },
];

function Features() {
  return (
    <section id="features" className="scroll-mt-20 bg-white py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-wider text-blue-600">Features</p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">Everything your team needs, in one place</h2>
          <p className="mt-3 text-slate-600">Simple enough to start in a minute, powerful enough to run real projects.</p>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map(({ icon: Icon, title, text }) => (
            <div key={title} className="card p-6 transition hover:-translate-y-1 hover:shadow-md">
              <div className="grid h-11 w-11 place-items-center rounded-xl bg-blue-50 text-blue-600"><Icon size={21} /></div>
              <h3 className="mt-4 font-semibold text-slate-900">{title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Showcase({ eyebrow, title, text, points, reverse, children }) {
  return (
    <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
      <div className={reverse ? "lg:order-2" : ""}>
        <p className="text-sm font-semibold uppercase tracking-wider text-blue-600">{eyebrow}</p>
        <h3 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">{title}</h3>
        <p className="mt-3 leading-relaxed text-slate-600">{text}</p>
        <ul className="mt-5 space-y-2.5">
          {points.map((p) => (
            <li key={p} className="flex items-start gap-2.5 text-sm text-slate-700">
              <CheckCircle2 size={18} className="mt-0.5 shrink-0 text-blue-600" /> {p}
            </li>
          ))}
        </ul>
      </div>
      <div className={reverse ? "lg:order-1" : ""}>{children}</div>
    </div>
  );
}

function Showcases() {
  return (
    <section className="space-y-20 bg-slate-50 py-20 sm:space-y-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Showcase
          eyebrow="Boards"
          title="See the whole project on one board"
          text="Move work forward with a simple drag. Filter by assignee, search by title and open any task to edit details, labels and due dates."
          points={["Drag and drop between statuses", "Priorities, labels and assignees on every card", "Works on phones with a tabbed view"]}>
          <KanbanMock />
        </Showcase>
      </div>
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Showcase
          reverse
          eyebrow="Calendar"
          title="Never miss a deadline"
          text="Every task with a due date lands on the calendar. Overdue work turns red, finished work turns green, and you can focus on just your own tasks."
          points={["Month view with assignee avatars", "Overdue and done states at a glance", "Click any task to edit it right there"]}>
          <CalendarMock />
        </Showcase>
      </div>
    </section>
  );
}

const STEPS = [
  { n: "1", title: "Create a workspace", text: "Sign up and set up a workspace for your team or your own projects." },
  { n: "2", title: "Add projects and tasks", text: "Break work into projects, add tasks, set priorities and due dates." },
  { n: "3", title: "Invite and collaborate", text: "Invite teammates, assign work and watch updates arrive in real time." },
];

function HowItWorks() {
  return (
    <section id="how" className="scroll-mt-20 bg-white py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-wider text-blue-600">How it works</p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">Up and running in three steps</h2>
        </div>
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {STEPS.map((s) => (
            <div key={s.n} className="card p-6">
              <span className="grid h-10 w-10 place-items-center rounded-full bg-blue-600 text-sm font-bold text-white">{s.n}</span>
              <h3 className="mt-4 font-semibold text-slate-900">{s.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{s.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

const STACK = ["React", "Vite", "Tailwind CSS", "TanStack Query", "Node.js", "Express", "MongoDB", "Socket.IO"];

function About() {
  return (
    <section id="about" className="scroll-mt-20 bg-slate-50 py-20">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:gap-16">
        <div>
          <p className="text-sm font-semibold uppercase tracking-wider text-blue-600">About us</p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">Built to make teamwork feel simple</h2>
          <p className="mt-4 leading-relaxed text-slate-600">
            PulseBoard is a full-stack project management tool designed and built by Vishal Dewasi.
            It started with a simple question: why does keeping a team in sync have to be so complicated?
          </p>
          <p className="mt-3 leading-relaxed text-slate-600">
            The result is a focused workspace with boards, calendar, analytics, invitations, notifications
            and live updates, built from the database to the interface and deployed on the web.
          </p>
          <a href={GITHUB_URL} target="_blank" rel="noreferrer" className="btn-secondary mt-6">
            <GithubIcon /> View on GitHub
          </a>
        </div>

        <div className="card p-6">
          <h3 className="font-semibold text-slate-900">What it's built with</h3>
          <div className="mt-4 flex flex-wrap gap-2">
            {STACK.map((s) => (
              <span key={s} className="rounded-full bg-blue-50 px-3 py-1.5 text-sm font-medium text-blue-700">{s}</span>
            ))}
          </div>
          <div className="mt-6 grid grid-cols-3 gap-3 border-t border-slate-100 pt-5 text-center">
            {[["Secure", "JWT auth"], ["Live", "WebSockets"], ["Private", "Role-based"]].map(([a, b]) => (
              <div key={a}>
                <p className="font-semibold text-slate-900">{a}</p>
                <p className="text-xs text-slate-500">{b}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  // No backend needed: opens the visitor's email app with the message filled in
  const onSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(`PulseBoard message from ${form.name}`);
    const body = encodeURIComponent(`${form.message}\n\nFrom: ${form.name} (${form.email})`);
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
  };

  return (
    <section id="contact" className="scroll-mt-20 bg-white py-20">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:gap-16">
        <div>
          <p className="text-sm font-semibold uppercase tracking-wider text-blue-600">Contact us</p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">Questions or feedback? Say hello.</h2>
          <p className="mt-4 leading-relaxed text-slate-600">
            Found a bug, have an idea, or just want to talk about the project? We'd love to hear from you.
          </p>
          <div className="mt-6 space-y-3">
            <a href={`mailto:${CONTACT_EMAIL}`} className="flex items-center gap-3 text-slate-700 hover:text-blue-600">
              <span className="grid h-10 w-10 place-items-center rounded-lg bg-blue-50 text-blue-600"><Mail size={18} /></span>
              {CONTACT_EMAIL}
            </a>
            <a href={GITHUB_URL} target="_blank" rel="noreferrer" className="flex items-center gap-3 text-slate-700 hover:text-blue-600">
              <span className="grid h-10 w-10 place-items-center rounded-lg bg-blue-50 text-blue-600"><GithubIcon /></span>
              github.com/Vishal-Dewasi45
            </a>
          </div>
        </div>

        <form onSubmit={onSubmit} className="card space-y-4 p-6">
          <div className="grid gap-4 sm:grid-cols-2">
            <input required placeholder="Your name" className="input" value={form.name} onChange={set("name")} />
            <input required type="email" placeholder="Your email" className="input" value={form.email} onChange={set("email")} />
          </div>
          <textarea required rows={5} placeholder="How can we help?" className="input resize-none" value={form.message} onChange={set("message")} />
          <button className="btn-primary w-full"><Send size={16} /> Send message</button>
          <p className="text-center text-xs text-slate-400">This opens your email app with your message ready to send.</p>
        </form>
      </div>
    </section>
  );
}

function CTA() {
  return (
    <section className="bg-white px-4 pb-20 sm:px-6">
      <div className="mx-auto max-w-6xl overflow-hidden rounded-3xl bg-gradient-to-br from-blue-600 to-blue-800 px-6 py-14 text-center text-white sm:px-12">
        <h2 className="mx-auto max-w-2xl text-3xl font-bold tracking-tight sm:text-4xl">Ready to bring your team into sync?</h2>
        <p className="mx-auto mt-3 max-w-xl text-blue-100">Create a free account and set up your first workspace in under a minute.</p>
        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link to="/register"
            className="inline-flex items-center gap-2 rounded-lg bg-white px-6 py-3 font-medium text-blue-700 shadow-sm transition hover:bg-blue-50">
            Get started free <ArrowRight size={18} />
          </Link>
          <Link to="/login"
            className="inline-flex items-center rounded-lg border border-white/30 px-6 py-3 font-medium text-white transition hover:bg-white/10">
            Log in
          </Link>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  const col = "space-y-2.5 text-sm text-slate-600";
  const link = "hover:text-blue-600";
  return (
    <footer className="border-t border-slate-200 bg-slate-50">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-4">
        <div className="md:col-span-2">
          <Logo />
          <p className="mt-3 max-w-sm text-sm leading-relaxed text-slate-500">
            A real-time project management workspace for teams who want clarity without the clutter.
          </p>
        </div>
        <div>
          <h4 className="mb-3 text-sm font-semibold text-slate-900">Product</h4>
          <ul className={col}>
            <li><a href="#features" className={link}>Features</a></li>
            <li><a href="#how" className={link}>How it works</a></li>
          </ul>
        </div>
        <div>
          <h4 className="mb-3 text-sm font-semibold text-slate-900">Company</h4>
          <ul className={col}>
            <li><a href="#about" className={link}>About</a></li>
            <li><a href="#contact" className={link}>Contact</a></li>
            <li><Link to="/login" className={link}>Log in</Link></li>
            <li><Link to="/register" className={link}>Sign up</Link></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-slate-200">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-4 py-5 text-xs text-slate-500 sm:flex-row sm:px-6">
          <p>© {new Date().getFullYear()} PulseBoard. All rights reserved.</p>
          <a href={GITHUB_URL} target="_blank" rel="noreferrer" className="flex items-center gap-1.5 hover:text-blue-600">
            <GithubIcon width="15" height="15" /> Built by Vishal Dewasi
          </a>
        </div>
      </div>
    </footer>
  );
}

export default function Landing() {
  return (
    <div className="min-h-dvh bg-white text-slate-800">
      <Navbar />
      <Hero />
      <Features />
      <Showcases />
      <HowItWorks />
      <About />
      <Contact />
      <CTA />
      <Footer />
    </div>
  );
}