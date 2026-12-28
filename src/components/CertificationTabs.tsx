"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import type { CertCategory } from "@/data/profile";

type Cert = { title: string; place: string; year: string; category: CertCategory };

const TABS: { id: CertCategory; label: string }[] = [
  { id: "Engineering", label: "Engineering" },
  { id: "Compliance", label: "Compliance" },
  { id: "Communication", label: "Communication" },
];

/**
 * Certifications grouped into tabs. Every panel is rendered into the HTML (inactive ones are
 * hidden), so search engines still see all of them. Arrow keys move between tabs.
 */
export function CertificationTabs({ certifications }: { certifications: Cert[] }) {
  const [active, setActive] = useState<CertCategory>("Engineering");
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  function onKeyDown(e: KeyboardEvent, index: number) {
    const step = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!step) return;
    e.preventDefault();
    const next = (index + step + TABS.length) % TABS.length;
    setActive(TABS[next].id);
    tabRefs.current[next]?.focus();
  }

  return (
    <div>
      <div
        role="tablist"
        aria-label="Certification categories"
        className="grid grid-cols-3 gap-1 rounded-full border border-line bg-peach p-1"
      >
        {TABS.map((tab, i) => {
          const selected = tab.id === active;
          const count = certifications.filter((c) => c.category === tab.id).length;
          return (
            <button
              key={tab.id}
              ref={(el) => {
                tabRefs.current[i] = el;
              }}
              type="button"
              role="tab"
              id={`cert-tab-${tab.id}`}
              aria-selected={selected}
              aria-controls={`cert-panel-${tab.id}`}
              tabIndex={selected ? 0 : -1}
              onClick={() => setActive(tab.id)}
              onKeyDown={(e) => onKeyDown(e, i)}
              className={`inline-flex min-h-10 items-center justify-center gap-1.5 rounded-full px-2 text-[13px] font-medium transition sm:text-sm ${
                selected
                  ? "bg-terracotta text-on-terracotta shadow-sm"
                  : "text-foreground hover:text-accent"
              }`}
            >
              {tab.label}
              <span
                className={`hidden min-w-5 place-items-center rounded-full px-1.5 text-xs sm:grid ${
                  selected ? "bg-white/20" : "bg-surface text-accent"
                }`}
              >
                {count}
              </span>
            </button>
          );
        })}
      </div>

      {TABS.map((tab) => (
        <ul
          key={tab.id}
          role="tabpanel"
          id={`cert-panel-${tab.id}`}
          aria-labelledby={`cert-tab-${tab.id}`}
          hidden={tab.id !== active}
          className="mt-5 divide-y divide-line"
        >
          {certifications
            .filter((c) => c.category === tab.id)
            .map((c) => (
              <li key={c.title} className="flex items-center justify-between gap-4 py-3">
                <div className="min-w-0">
                  <p className="font-medium">{c.title}</p>
                  <p className="text-sm text-muted">{c.place}</p>
                </div>
                <span className="shrink-0 rounded-full bg-peach px-2.5 py-0.5 text-xs font-medium text-accent">
                  {c.year}
                </span>
              </li>
            ))}
        </ul>
      ))}
    </div>
  );
}
