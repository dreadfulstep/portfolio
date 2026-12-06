"use client";

import Link from "next/link";
import { useState } from "react";

type Project = {
  name: string;
  year: string;
  description: string;
  stack: string;
  href: string;
  logo?: string;
};

type Subject = { name: string; grade?: string };
type Education = { name: string; period: string; subjects: Subject[] };

const TABS = ["projects", "freelance", "education"] as const;
type Tab = (typeof TABS)[number];

export function Tabs({
  projects,
  freelance,
  education,
}: {
  projects: Project[];
  freelance: Project[];
  education: Education[];
}) {
  const [tab, setTab] = useState<Tab>("projects");

  const list = (items: Project[]) => (
    <ul className="space-y-5">
      {items.map((p) => (
        <li key={p.name} className="flex gap-3">
          {p.logo && (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={p.logo}
              alt=""
              className="mt-0.5 size-9 shrink-0 rounded-lg border border-line object-contain"
            />
          )}
          <div className="min-w-0 flex-1">
            <div className="flex items-baseline justify-between gap-4">
              <Link
                href={p.href}
                target="_blank"
                className="font-semibold underline decoration-line underline-offset-4 transition-colors hover:text-accent hover:decoration-accent"
              >
                {p.name} ↗
              </Link>
              <span className="text-dim">{p.year}</span>
            </div>
            <p className="text-dim">{p.description}</p>
            {p.stack && <p className="text-[11px] text-dim/70">{p.stack}</p>}
          </div>
        </li>
      ))}
    </ul>
  );

  return (
    <section className="mt-10">
      <div role="tablist" className="mb-5 flex gap-5 border-b border-line">
        {TABS.map((t) => (
          <button
            key={t}
            role="tab"
            aria-selected={tab === t}
            onClick={() => setTab(t)}
            className={`-mb-px cursor-pointer border-b pb-2 text-[11px] uppercase tracking-[0.2em] transition-colors ${
              tab === t
                ? "border-accent text-fg"
                : "border-transparent text-dim hover:text-fg"
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      {tab === "projects" && list(projects)}
      {tab === "freelance" && list(freelance)}
      {tab === "education" && (
        <ul className="space-y-5">
          {education.map((e) => (
            <li key={e.name}>
              <div className="flex justify-between gap-4">
                <span className="font-semibold">{e.name}</span>
                <span className="text-dim">{e.period}</span>
              </div>
              {e.subjects.length > 0 && (
                <ul className="mt-1 space-y-0.5 text-dim">
                  {e.subjects.map((sub) => (
                    <li key={sub.name} className="flex justify-between gap-4">
                      <span>{sub.name}</span>
                      {sub.grade && <span className="text-fg">{sub.grade}</span>}
                    </li>
                  ))}
                </ul>
              )}
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
