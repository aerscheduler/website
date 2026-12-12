"use client";

import { useState } from "react";
import { AppMockShell, MockHeader } from "@/components/mocks/shell";
import { cn } from "@/lib/cn";

type DemoTab = "flights" | "currency" | "8710";

const FLIGHTS = [
  {
    date: "Dec 9",
    tail: "N172TS",
    model: "C172S · ASEL",
    route: "KAPA → KCOS → KAPA",
    type: "Dual",
    total: "2.1",
    tags: ["1.2 nt", "2.1 xc", "3 ldg"],
    signed: true,
    cfi: "S. Okafor · CFI #3918274",
  },
  {
    date: "Dec 5",
    tail: "N172TS",
    model: "C172S · ASEL",
    route: "KAPA → KBJC → KAPA",
    type: "Solo",
    total: "1.6",
    tags: ["1.6 xc", "2 app"],
    signed: false,
    cfi: "PIC / Solo",
  },
  {
    date: "Dec 1",
    tail: "Redbird FMX",
    model: "ATD",
    route: "KAPA ILS 35R",
    type: "Sim",
    total: "1.4",
    tags: ["1.4 inst", "4 app", "1 hold"],
    signed: true,
    cfi: "S. Okafor · CFI #3918274",
  },
];

const CURRENCY = [
  {
    title: "Day VFR Passenger",
    citation: "14 CFR §61.57(a)",
    status: "Current",
    detail: "6 / 3 landings · Expires Mar 9",
    pct: 100,
    tone: "emerald",
  },
  {
    title: "Night VFR Passenger",
    citation: "14 CFR §61.57(b)",
    status: "Current",
    detail: "3 / 3 full-stop night · Expires Mar 9",
    pct: 100,
    tone: "emerald",
  },
  {
    title: "IFR Currency (6 HITS)",
    citation: "14 CFR §61.57(c)",
    status: "Current",
    detail: "6 / 6 approaches · 2 holds · Through Jun 30",
    pct: 100,
    tone: "emerald",
  },
  {
    title: "Flight Review (BFR)",
    citation: "14 CFR §61.56",
    status: "Current",
    detail: "Completed May 10 · Expires May 31, 2028",
    pct: 100,
    tone: "emerald",
  },
];

const MATRIX = [
  { cat: "ASEL", total: "64.8", dual: "31.2", solo: "18.4", pic: "33.6", xc: "14.5", inst: "6.4", ntLdg: "7" },
  { cat: "ATD", total: "8.2", dual: "8.2", solo: "0.0", pic: "0.0", xc: "0.0", inst: "8.2", ntLdg: "0" },
  { cat: "Total", total: "73.0", dual: "39.4", solo: "18.4", pic: "33.6", xc: "14.5", inst: "14.6", ntLdg: "7", bold: true },
];

export function LogbookLiveDemo() {
  const [tab, setTab] = useState<DemoTab>("flights");

  return (
    <AppMockShell path="/me/logbook" activeNav={2}>
      <MockHeader
        eyebrow="You · Career Logbook"
        title="Flight log"
        meta="42 flights · 73.0 hr total · ForeFlight & MyFlightbook compatible"
        action="+ Log flight"
      />
      <div className="space-y-4 p-4">

        {/* Tab switcher */}
        <div className="inline-flex rounded-lg border border-black/10 bg-black/[0.03] p-0.5 text-xs dark:border-white/10 dark:bg-white/[0.04]">
          {(
            [
              ["flights", "Flights (42)"],
              ["currency", "FAA Currency"],
              ["8710", "IACRA 8710-1"],
            ] as const
          ).map(([id, label]) => (
            <button
              key={id}
              type="button"
              onClick={() => setTab(id)}
              className={cn(
                "rounded-md px-3 py-1 font-medium transition-colors",
                tab === id
                  ? "bg-white text-neutral-900 shadow-xs dark:bg-neutral-800 dark:text-white"
                  : "text-neutral-500 hover:text-neutral-800 dark:text-neutral-400"
              )}
            >
              {label}
            </button>
          ))}
        </div>

        {tab === "flights" ? (
          <div className="space-y-3">
            <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
              {[
                { label: "Total time", value: "73.0 hr", hint: "42 flights · 28 signed" },
                { label: "PIC / Solo", value: "33.6 hr", hint: "14.5 hr cross-country" },
                { label: "Dual / Inst", value: "39.4 hr", hint: "14.6 hr instrument" },
                { label: "Last 30 days", value: "11.4 hr", hint: "26.8 hr in 90 days" },
              ].map((s) => (
                <div
                  key={s.label}
                  className="rounded-lg border border-black/10 bg-white p-2.5 dark:border-white/10 dark:bg-neutral-900"
                >
                  <div className="text-[11px] text-neutral-500">{s.label}</div>
                  <div className="mt-0.5 text-base font-semibold tabular-nums text-neutral-900 dark:text-white">
                    {s.value}
                  </div>
                  <div className="text-[10px] text-neutral-500">{s.hint}</div>
                </div>
              ))}
            </div>

            <div className="divide-y divide-black/10 rounded-lg border border-black/10 bg-white dark:divide-white/10 dark:border-white/10 dark:bg-neutral-900">
              {FLIGHTS.map((f, i) => (
                <div
                  key={i}
                  className="flex items-center justify-between gap-3 px-3 py-2.5 text-xs"
                >
                  <div className="min-w-0 space-y-0.5">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="font-semibold tabular-nums text-neutral-900 dark:text-white">
                        {f.date}
                      </span>
                      <span className="font-medium text-neutral-700 dark:text-neutral-200">
                        {f.tail}
                      </span>
                      <span className="text-neutral-500">{f.route}</span>
                      {f.signed ? (
                        <span className="rounded bg-emerald-500/15 px-1.5 py-0.5 text-[10px] font-medium text-emerald-700 dark:text-emerald-400">
                          CFI signed
                        </span>
                      ) : null}
                    </div>
                    <div className="text-[11px] text-neutral-500">
                      {f.type} · {f.cfi} · {f.tags.join(" · ")}
                    </div>
                  </div>
                  <div className="shrink-0 text-right font-semibold tabular-nums text-neutral-900 dark:text-white">
                    {f.total} hr
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : tab === "currency" ? (
          <div className="grid gap-2.5 sm:grid-cols-2">
            {CURRENCY.map((c) => (
              <div
                key={c.title}
                className="space-y-2 rounded-lg border border-black/10 bg-white p-3 dark:border-white/10 dark:bg-neutral-900"
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <div className="text-xs font-semibold text-neutral-900 dark:text-white">
                      {c.title}
                    </div>
                    <div className="text-[10px] text-neutral-500">{c.citation}</div>
                  </div>
                  <span className="rounded bg-emerald-500/15 px-1.5 py-0.5 text-[10px] font-medium text-emerald-700 dark:text-emerald-400">
                    {c.status}
                  </span>
                </div>
                <div className="h-1.5 w-full overflow-hidden rounded-full bg-black/10 dark:bg-white/10">
                  <div
                    className="h-full rounded-full bg-emerald-500"
                    style={{ width: `${c.pct}%` }}
                  />
                </div>
                <div className="text-[11px] text-neutral-500 tabular-nums">{c.detail}</div>
              </div>
            ))}
          </div>
        ) : (
          <div className="overflow-x-auto rounded-lg border border-black/10 bg-white dark:border-white/10 dark:bg-neutral-900">
            <table className="w-full text-left text-[11px] tabular-nums">
              <thead className="border-b border-black/10 bg-black/[0.02] text-neutral-500 dark:border-white/10 dark:bg-white/[0.03]">
                <tr>
                  <th className="px-3 py-2 font-medium">Cat / Class</th>
                  <th className="px-2 py-2 text-right font-medium">Total</th>
                  <th className="px-2 py-2 text-right font-medium">Dual</th>
                  <th className="px-2 py-2 text-right font-medium">Solo</th>
                  <th className="px-2 py-2 text-right font-medium">PIC</th>
                  <th className="px-2 py-2 text-right font-medium">XC</th>
                  <th className="px-2 py-2 text-right font-medium">Inst</th>
                  <th className="px-2 py-2 text-right font-medium">Nt Ldg</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-black/10 dark:divide-white/10">
                {MATRIX.map((r) => (
                  <tr
                    key={r.cat}
                    className={r.bold ? "bg-black/[0.02] font-semibold dark:bg-white/[0.03]" : ""}
                  >
                    <td className="px-3 py-2 text-neutral-900 dark:text-white">{r.cat}</td>
                    <td className="px-2 py-2 text-right">{r.total}</td>
                    <td className="px-2 py-2 text-right">{r.dual}</td>
                    <td className="px-2 py-2 text-right">{r.solo}</td>
                    <td className="px-2 py-2 text-right">{r.pic}</td>
                    <td className="px-2 py-2 text-right">{r.xc}</td>
                    <td className="px-2 py-2 text-right">{r.inst}</td>
                    <td className="px-2 py-2 text-right">{r.ntLdg}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </AppMockShell>
  );
}
