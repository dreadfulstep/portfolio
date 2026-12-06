import Link from "next/link";
import { Tabs } from "@/components/Tabs";
import { ThemeToggle } from "@/components/ThemeToggle";

const know = ["TypeScript", "JavaScript", "Go", "React", "Next.js", "Node.js"];
const use = ["VS Code", "PostgreSQL", "Redis", "NATS", "Docker"];

const projects = [
  {
    name: "Wove",
    year: "2026",
    description:
      "no-code Discord bot builder on a visual node canvas, hosted for you.",
    stack: "Next.js · TypeScript · PostgreSQL",
    href: "https://usewove.com",
    logo: "/logos/wove.svg",
  },
  {
    name: "hovr",
    year: "2026",
    description:
      "Discord status driven by your apps, like Spotify, Steam and Roblox. Runs 24/7 in the cloud.",
    stack: "Next.js · TypeScript · Node.js",
    href: "https://hovr.lol",
    logo: "/logos/hovr.svg",
  },
  {
    name: "midia",
    year: "2026",
    description:
      "open-source DAW that runs in the browser and is controlled entirely by keyboard.",
    stack: "",
    href: "https://music.dreadfulsteps.dev/",
    logo: "/logos/midia.png",
  },
];

const freelance = [
  {
    name: "falcotweaks.app",
    year: "2026",
    description:
      "Windows optimisation software for YouTuber Falco (120k) that lowers latency and improves stability on users' PCs.",
    stack: "",
    href: "https://falcotweaks.app",
  },
  {
    name: "switchtweaks.app",
    year: "2026",
    description:
      "Windows optimisation software for YouTuber NTswitches (40k) that lowers latency and improves stability on users' PCs.",
    stack: "",
    href: "https://switchtweaks.app",
  },
  {
    name: "notfbi.dev",
    year: "2026",
    description: "marketing site for a Discord bot.",
    stack: "Next.js · TypeScript",
    href: "https://notfbi.dev",
  },
  {
    name: "First Steps",
    year: "2025",
    description: "responsive site helping families find the support they need.",
    stack: "React · Node.js · Docker",
    href: "https://firststepstogether.co.uk",
  },
];

const education = [
  { name: "A Levels", period: "2026 — present", subjects: [{ name: "Mathematics", grade: "n/a" }, { name: "Further Mathematics", grade: "n/a" }, { name: "Physics", grade: "n/a" }, { name: "Computer Science", grade: "n/a" }] },
  {
    name: "GCSEs",
    period: "2021 — 2026",
    subjects: [
      { name: "Mathematics", grade: "8" },
      { name: "Combined Science", grade: "7-7" },
      { name: "Computer Science", grade: "7" },
      { name: "English Literature", grade: "6" },
      { name: "English Language", grade: "6" },
      { name: "History", grade: "6" },
    ],
  },
];

const links = [
  {
    label: "GitHub",
    value: "dreadfulstep",
    href: "https://github.com/dreadfulstep",
  },
  {
    label: "Discord",
    value: "banana.dev",
    href: "https://discord.com/users/881277706862481479",
  },
  {
    label: "Email",
    value: "dreadfulstep@gmail.com",
    href: "mailto:dreadfulstep@gmail.com",
  },
];

const Heading = ({ children }: { children: string }) => (
  <h2 className="mb-4 text-[11px] uppercase tracking-[0.2em] text-dim">
    {children}
  </h2>
);

const Page = () => (
  <main className="mx-auto flex min-h-screen w-full max-w-[34rem] flex-col px-6 pb-8 pt-20 text-[13px] leading-6 sm:pt-28">
    <header className="flex items-center gap-4">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/pfp.svg"
        alt="Dylan"
        className="size-16 shrink-0 rounded-full border border-line"
      />
      <div>
        <h1 className="text-lg font-bold tracking-tight">dylan</h1>
        <p className="text-dim">full-stack developer · united kingdom</p>
      </div>
    </header>

    <p className="mt-8 text-dim">
      I build polished interfaces, developer tools and the services behind them.
      4 years in. Open to freelance work.
    </p>

    <p className="mt-3 text-dim">
      Currently working on{" "}
      <Link
        href="https://usewove.com"
        target="_blank"
        className="font-semibold text-fg underline decoration-line underline-offset-4 transition-colors hover:text-accent hover:decoration-accent"
      >
        usewove.com
      </Link>
      .
    </p>

    <section className="mt-12">
      <Heading>stuff i know</Heading>
      <ul className="flex flex-wrap gap-x-5 gap-y-1">
        {know.map((t) => (
          <li key={t} className="font-semibold">
            {t}
          </li>
        ))}
      </ul>
    </section>

    <section className="mt-10">
      <Heading>stuff i use</Heading>
      <ul className="flex flex-wrap gap-x-5 gap-y-1">
        {use.map((t) => (
          <li key={t} className="font-semibold">
            {t}
          </li>
        ))}
      </ul>
    </section>

    <Tabs projects={projects} freelance={freelance} education={education} />

    <section className="mt-10 pb-10">
      <Heading>find me</Heading>
      <dl className="grid grid-cols-[4.5rem_1fr] gap-y-1">
        {links.map((l) => (
          <div key={l.label} className="contents">
            <dt className="text-dim">{l.label.toLowerCase()}</dt>
            <dd>
              <Link
                href={l.href}
                target={l.href.startsWith("http") ? "_blank" : undefined}
                className="font-semibold transition-colors hover:text-accent"
              >
                {l.value}
              </Link>
            </dd>
          </div>
        ))}
      </dl>
    </section>

    <footer className="mt-auto flex items-center justify-between border-t border-line pt-4 text-dim">
      <span>© {new Date().getFullYear()} dylan · made with ♥</span>
      <ThemeToggle />
    </footer>
  </main>
);

export default Page;
