import React, { useState, useMemo } from "react";

/* ============================================================
   BUYER TRANSITION BLUEPRINT — demo prototype
   Colors applied via inline style (arbitrary Tailwind values are
   not supported in this environment), Tailwind used only for
   layout/spacing/typography scale.
   ============================================================ */

const C = {
  paper: "#F6F4EF",
  paperSoft: "#F1EEE6",
  ink: "#1C2320",
  ink50: "rgba(28,35,32,0.5)",
  ink45: "rgba(28,35,32,0.45)",
  ink40: "rgba(28,35,32,0.4)",
  ink25: "rgba(28,35,32,0.25)",
  ink15: "rgba(28,35,32,0.15)",
  ink10: "rgba(28,35,32,0.10)",
  ink8: "rgba(28,35,32,0.08)",
  ink6: "rgba(28,35,32,0.06)",
  ink3: "rgba(28,35,32,0.03)",
  sidebar: "#182420",
  sidebarText: "#EDE9DF",
  forest: "#24413A",
  brass: "#A9812F",
  brassDeep: "#8A6D26",
  brassLight: "#D9BE7A",
  sienna: "#B1502B",
  sage: "#6E8A73",
  sageDeep: "#3F5A44",
  white: "#FFFFFF",
};

const serif = { fontFamily: '"Source Serif 4", Georgia, "Times New Roman", serif' };

// ---------------------------------------------------------------
// DATA (fictional demo data)
// ---------------------------------------------------------------

const BIDS = [
  {
    id: "b1",
    project: "Oak Ridge Residence",
    gc: "ABC Construction",
    type: "New Construction",
    value: 42500,
    status: "Submitted",
    ownerKnowledge: "High",
    nextAction: "Awaiting Response",
    scope: "Full electrical rough-in and finish for a 5,200 sq ft custom residence, including a dedicated home theater circuit and exterior landscape lighting.",
    materials: "200A service panel, copper Romex throughout, decorative fixture allowance of $6,200 negotiated directly with GC based on prior Oak Ridge-area projects.",
    labor: "3-person crew, estimated 14 working days. Labor hours derived from owner's informal per-square-foot heuristic rather than a documented formula.",
    pricing: "Base pricing follows the standard rate card, but the $3,400 discretionary adjustment reflects the owner's relationship with ABC Construction and is not written down anywhere.",
    historicalRefs: ["Birchwood Residence (2023)", "Sable Creek Custom Home (2022)"],
    margin: "22%",
    ownerNotes: "Owner recalls ABC prefers slightly conservative panel placement near the garage — learned over 11 years, not documented.",
    timeline: [
      { label: "Project Received", date: "Jun 2" },
      { label: "Scope Reviewed", date: "Jun 3" },
      { label: "Quote Submitted", date: "Jun 9" },
      { label: "Awaiting Response", date: "Jun 12" },
    ],
    transitionStatus: "Owner Knowledge Capture Needed",
  },
  {
    id: "b2",
    project: "Palm Bay Remodel",
    gc: "XYZ Builders",
    type: "Remodel",
    value: 18700,
    status: "Draft",
    ownerKnowledge: "Medium",
    nextAction: "Owner Review",
    scope: "Kitchen and primary bath remodel, panel upgrade to 150A, and relocation of three existing circuits.",
    materials: "Standard fixture package; GC supplies designer lighting separately.",
    labor: "2-person crew, estimated 6 working days. Partially templated from a documented remodel checklist.",
    pricing: "Priced from the standard rate card with a documented remodel contingency of 8%.",
    historicalRefs: ["Driftwood Ave Remodel (2024)"],
    margin: "19%",
    ownerNotes: "Draft pending owner's sign-off on permit assumptions.",
    timeline: [
      { label: "Project Received", date: "Jul 1" },
      { label: "Scope Reviewed", date: "Jul 3" },
      { label: "Materials Identified", date: "Jul 5" },
    ],
    transitionStatus: "Partially Documented",
  },
  {
    id: "b3",
    project: "Martin Estate",
    gc: "Coastal Build Group",
    type: "High-End Residential",
    value: 31200,
    status: "Won",
    ownerKnowledge: "High",
    nextAction: "Project Handoff",
    scope: "Whole-home smart lighting and backup generator interconnection for a high-end coastal property.",
    materials: "Generator transfer switch, smart panel, premium switch/dimmer package selected per owner's long-standing vendor relationship.",
    labor: "4-person crew, estimated 11 working days.",
    pricing: "Premium pricing tier reflecting coastal code requirements; owner applied a judgment-based 5% premium based on past Coastal Build Group projects.",
    historicalRefs: ["Seagrove Point Residence (2021)", "Tideline Cottage (2023)"],
    margin: "27%",
    ownerNotes: "Owner has an unwritten rule: Coastal Build Group jobs always include a walkthrough with the GC's site super before rough-in.",
    timeline: [
      { label: "Project Received", date: "Apr 14" },
      { label: "Scope Reviewed", date: "Apr 16" },
      { label: "Materials Identified", date: "Apr 20" },
      { label: "Labor Estimated", date: "Apr 22" },
      { label: "Pricing Applied", date: "Apr 24" },
      { label: "Quote Submitted", date: "Apr 29" },
      { label: "Won", date: "May 10" },
    ],
    transitionStatus: "Ready for Buyer Shadowing",
  },
  {
    id: "b4",
    project: "Sunview Terrace Addition",
    gc: "ABC Construction",
    type: "Remodel",
    value: 26400,
    status: "Submitted",
    ownerKnowledge: "Medium",
    nextAction: "Awaiting Response",
    scope: "300 sq ft addition with new sub-panel and three new circuits.",
    materials: "Standard materials, sub-panel per code minimum.",
    labor: "2-person crew, 7 working days.",
    pricing: "Rate-card pricing, no discretionary adjustment applied.",
    historicalRefs: ["Ashford Lane Addition (2023)"],
    margin: "20%",
    ownerNotes: "Straightforward bid, minimal owner involvement required.",
    timeline: [
      { label: "Project Received", date: "Jul 18" },
      { label: "Quote Submitted", date: "Jul 24" },
    ],
    transitionStatus: "Documented",
  },
  {
    id: "b5",
    project: "Harbor View Custom Build",
    gc: "Coastal Build Group",
    type: "New Construction",
    value: 58900,
    status: "Draft",
    ownerKnowledge: "High",
    nextAction: "Owner Review",
    scope: "Full electrical for new 6,100 sq ft coastal custom home.",
    materials: "Marine-grade fixtures for exterior runs, per owner's coastal-code experience.",
    labor: "5-person crew, estimated 18 working days.",
    pricing: "Owner is still determining a margin premium based on unwritten coastal-corrosion risk factors.",
    historicalRefs: ["Seagrove Point Residence (2021)"],
    margin: "Pending",
    ownerNotes: "High-value bid — owner wants to finalize personally before submission.",
    timeline: [
      { label: "Project Received", date: "Aug 1" },
      { label: "Scope Reviewed", date: "Aug 4" },
    ],
    transitionStatus: "Owner Knowledge Capture Needed",
  },
];

const WORKFLOW_STEPS = [
  { id: "w1", label: "Project Received", detail: "GC sends plans and RFP details. Owner currently triages which bids to pursue based on relationship history and crew capacity." },
  { id: "w2", label: "Scope Reviewed", detail: "Scope is read against plans. Owner catches ambiguities using experience with the specific GC's drawing conventions." },
  { id: "w3", label: "Materials Identified", detail: "Materials list is built from plans. Preferred vendor list is documented; brand substitutions are owner judgment." },
  { id: "w4", label: "Labor Estimated", detail: "Labor hours are estimated per square foot and project type. The multiplier used is informal and lives with the owner." },
  { id: "w5", label: "Pricing Applied", detail: "Standard rate card is applied, then owner makes discretionary adjustments based on relationship and risk." },
  { id: "w6", label: "Quote Submitted", detail: "Quote is formatted and sent to the GC, typically by the owner directly for repeat relationships." },
  { id: "w7", label: "Follow-Up", detail: "Owner follows up personally with GCs he has long relationships with, using judgment on timing and tone." },
];

const GCS = [
  {
    id: "g1", name: "ABC Construction", years: 11, active: 3, historical: 27, avgValue: 38000,
    typicalWork: "High-End Residential, New Construction", strength: "Strong",
    history: "Longest-standing relationship in the business. Originated from a single remodel job 11 years ago and grew into a steady pipeline of new-construction work.",
    comms: "Owner communicates directly with ABC's lead PM, largely by phone. No documented communication log exists.",
    handoffNotes: "Buyer should be personally introduced by the owner before the first independent bid. ABC's PM values a personal relationship over email correspondence.",
    risk: "Medium — relationship is strong but concentrated entirely in the owner.",
    docLevel: "Owner Knowledge",
  },
  {
    id: "g2", name: "XYZ Builders", years: 7, active: 2, historical: 16, avgValue: 29000,
    typicalWork: "Remodel, Service", strength: "Strong",
    history: "Built through consistent on-time remodel work. XYZ typically sends 2–3 bid opportunities per quarter.",
    comms: "Communication runs through a shared project inbox, which is documented and accessible to office staff.",
    handoffNotes: "Lower transition risk — most coordination already happens through the office rather than the owner personally.",
    risk: "Low — relationship processes are largely documented.",
    docLevel: "Partially Documented",
  },
  {
    id: "g3", name: "Coastal Build Group", years: 5, active: 1, historical: 12, avgValue: 41000,
    typicalWork: "High-End Residential", strength: "Growing",
    history: "Newer relationship centered on premium coastal properties. Owner personally manages every project due to the technical coastal-code requirements.",
    comms: "In-person site walkthroughs are standard practice; expectation is not written down anywhere.",
    handoffNotes: "Highest-risk relationship to transition. Buyer should shadow at least two site walkthroughs before taking over.",
    risk: "High — newer relationship with heavy owner involvement and no documentation.",
    docLevel: "Owner Knowledge",
  },
  {
    id: "g4", name: "Meridian Builders", years: 4, active: 1, historical: 8, avgValue: 24000,
    typicalWork: "Remodel", strength: "Developing",
    history: "Newer relationship, primarily smaller remodel scopes. Office staff already handles most scheduling.",
    comms: "Communication is primarily email, documented in the shared inbox.",
    handoffNotes: "Low risk. Good candidate for buyer's first independently managed relationship.",
    risk: "Low — mostly documented and office-managed.",
    docLevel: "Documented",
  },
];

const DEPENDENCIES = [
  {
    id: "d1", area: "Bidding", level: "High",
    why: "Owner personally triages which opportunities to pursue and shapes every quote before it goes out.",
    current: "Owner reviews and adjusts nearly every bid before submission.",
    needsDoc: "The informal triage criteria and rate-card adjustment logic need to be written down.",
    action: "Buyer shadows the owner through 3–5 live bid cycles before leading one independently.",
    status: "Needs Documentation",
  },
  {
    id: "d2", area: "Estimating", level: "High",
    why: "Labor-hour multipliers and material substitution judgment currently live only in the owner's experience.",
    current: "Owner calculates labor hours using an informal per-square-foot method.",
    needsDoc: "A written estimating reference with historical benchmarks by project type.",
    action: "Capture the owner's estimating method as a documented worksheet, tested against 3 past projects.",
    status: "Needs Knowledge Capture",
  },
  {
    id: "d3", area: "GC Relationships", level: "Medium",
    why: "Relationships are well established, but day-to-day trust and communication style are undocumented.",
    current: "Owner is the primary point of contact for ABC Construction and Coastal Build Group.",
    needsDoc: "Communication preferences and relationship history per GC.",
    action: "Owner personally introduces the buyer to each GC contact ahead of closing.",
    status: "Buyer Introduction Required",
  },
  {
    id: "d4", area: "Field Supervision", level: "Low",
    why: "The 5-person field team already runs day-to-day work with minimal owner oversight.",
    current: "Field crew leads handle daily supervision independently.",
    needsDoc: "Minimal — existing crew structure is already self-sufficient.",
    action: "Maintain current crew lead structure post-close.",
    status: "Minimal Action Needed",
  },
  {
    id: "d5", area: "Office Administration", level: "Low",
    why: "Part-time office staff already manages scheduling, permits, and paperwork.",
    current: "Office employee runs day-to-day administrative tasks without owner input.",
    needsDoc: "Minimal — process is already stable.",
    action: "Retain existing office staff through and after the transition.",
    status: "Minimal Action Needed",
  },
];

const PLAN_WEEKS = [
  { id: "wk1", title: "Week 1 — Knowledge Capture", items: ["Shadow bidding process", "Document estimating methodology", "Review GC relationship history", "Capture recurring pricing decisions"] },
  { id: "wk2", title: "Week 2 — Guided Execution", items: ["Buyer prepares selected estimates", "Owner reviews estimates", "Buyer joins GC communications", "Validate documented process"] },
  { id: "wk3", title: "Week 3 — Buyer-Led Operations", items: ["Buyer prepares bids independently", "Owner reviews exceptions only", "Buyer manages selected GC relationships"] },
  { id: "wk4", title: "Week 4 — Handover", items: ["Buyer owns bidding workflow", "Owner available for escalation", "Finalize operational documentation", "Transition complete"] },
];

const STATUS_CYCLE = ["Not Started", "In Progress", "Complete"];

function money(n) {
  if (typeof n !== "number") return n;
  return "$" + n.toLocaleString("en-US");
}

// ---------------------------------------------------------------
// SHARED UI PRIMITIVES (colors via inline style)
// ---------------------------------------------------------------

function LevelPill({ level }) {
  const conf = {
    High: { fg: C.sienna, bg: "rgba(177,80,43,0.10)", bd: "rgba(177,80,43,0.30)" },
    Medium: { fg: C.brassDeep, bg: "rgba(169,129,47,0.10)", bd: "rgba(169,129,47,0.30)" },
    Low: { fg: C.sageDeep, bg: "rgba(110,138,115,0.10)", bd: "rgba(110,138,115,0.40)" },
  }[level];
  return (
    <span
      className="inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-semibold uppercase"
      style={{ color: conf.fg, background: conf.bg, borderColor: conf.bd, letterSpacing: "0.03em" }}
    >
      <span className="h-1.5 w-1.5 rounded-full" style={{ background: conf.fg }} />
      {level}
    </span>
  );
}

function DocBadge({ level }) {
  const conf = {
    Documented: { fg: C.sageDeep, bg: "rgba(110,138,115,0.10)", bd: "rgba(110,138,115,0.40)" },
    "Partially Documented": { fg: C.brassDeep, bg: "rgba(169,129,47,0.10)", bd: "rgba(169,129,47,0.30)" },
    "Owner Knowledge": { fg: C.sienna, bg: "rgba(177,80,43,0.10)", bd: "rgba(177,80,43,0.30)" },
  }[level];
  return (
    <span
      className="inline-block rounded-full border px-2.5 py-1 text-xs font-semibold uppercase"
      style={{ color: conf.fg, background: conf.bg, borderColor: conf.bd, letterSpacing: "0.03em" }}
    >
      {level}
    </span>
  );
}

function StatusTag({ status }) {
  const conf = {
    Submitted: { fg: C.ink, bg: C.ink6, bd: C.ink15 },
    Draft: { fg: C.brassDeep, bg: "rgba(169,129,47,0.10)", bd: "rgba(169,129,47,0.30)" },
    Won: { fg: C.sageDeep, bg: "rgba(110,138,115,0.15)", bd: "rgba(110,138,115,0.40)" },
  }[status] || { fg: C.ink, bg: C.ink6, bd: C.ink15 };
  return (
    <span
      className="inline-block rounded-full border px-2.5 py-1 text-xs font-semibold uppercase"
      style={{ color: conf.fg, background: conf.bg, borderColor: conf.bd, letterSpacing: "0.03em" }}
    >
      {status}
    </span>
  );
}

function Card({ children, className = "", style = {} }) {
  return (
    <div
      className={`rounded-xl border ${className}`}
      style={{ borderColor: C.ink10, background: C.white, boxShadow: "0 1px 2px rgba(28,35,32,0.04)", ...style }}
    >
      {children}
    </div>
  );
}

function SectionLabel({ children }) {
  return (
    <div className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase" style={{ color: C.ink45, letterSpacing: "0.12em" }}>
      <span className="h-px w-4" style={{ background: C.ink25 }} />
      {children}
    </div>
  );
}

// ---------------------------------------------------------------
// NAV / SHELL
// ---------------------------------------------------------------

const NAV = [
  { id: "overview", label: "Transition Overview" },
  { id: "bidding", label: "Bidding & Estimating" },
  { id: "gc", label: "GC Relationships" },
  { id: "dependency", label: "Owner Dependency" },
  { id: "plan", label: "Buyer Transition Plan" },
];

function Sidebar({ route, setRoute, mobileOpen, setMobileOpen }) {
  return (
    <>
      {mobileOpen && (
        <div className="fixed inset-0 z-30 lg:hidden" style={{ background: "rgba(0,0,0,0.35)" }} onClick={() => setMobileOpen(false)} />
      )}
      <aside
        className={`fixed z-40 flex h-full w-64 flex-col transition-transform duration-200 lg:sticky lg:top-0 lg:translate-x-0 ${
          mobileOpen ? "translate-x-0" : "-translate-x-full"
        }`}
        style={{ background: C.sidebar, color: C.sidebarText }}
      >
        <div className="flex items-center gap-2 px-6 pb-5 pt-7">
          <div
            className="flex h-8 w-8 items-center justify-center rounded-md border"
            style={{ borderColor: "rgba(169,129,47,0.5)", color: C.brassLight }}
          >
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none">
              <path d="M12 2 L4 14 H11 L9 22 L20 8 H13 L15 2 Z" fill="currentColor" />
            </svg>
          </div>
          <div className="leading-tight">
            <div className="text-sm font-semibold" style={{ ...serif, color: "#F4F1E8" }}>Blueprint</div>
            <div className="text-[10px] uppercase" style={{ color: "rgba(237,233,223,0.45)", letterSpacing: "0.14em" }}>Buyer Transition</div>
          </div>
        </div>

        <nav className="flex-1 space-y-1 px-3">
          {NAV.map((n) => {
            const active = route === n.id;
            return (
              <button
                key={n.id}
                onClick={() => { setRoute(n.id); setMobileOpen(false); }}
                className="block w-full rounded-md px-3 py-2.5 text-left text-sm transition-colors"
                style={{
                  background: active ? "rgba(237,233,223,0.10)" : "transparent",
                  color: active ? "#F4F1E8" : "rgba(237,233,223,0.62)",
                  fontWeight: active ? 600 : 400,
                }}
              >
                {n.label}
              </button>
            );
          })}
        </nav>

        <div className="mx-3 mb-6 rounded-lg border px-3.5 py-3" style={{ borderColor: "rgba(169,129,47,0.3)", background: "rgba(169,129,47,0.12)" }}>
          <div className="text-[10px] font-semibold uppercase" style={{ color: C.brassLight, letterSpacing: "0.1em" }}>
            Demo Environment
          </div>
          <div className="mt-1 text-xs leading-snug" style={{ color: "rgba(237,233,223,0.62)" }}>
            All data shown is fictional, for illustration only.
          </div>
        </div>
      </aside>
    </>
  );
}

function Topbar({ title, subtitle, onMenu }) {
  return (
    <header
      className="sticky top-0 z-20 flex items-center justify-between border-b px-5 py-4 sm:px-8"
      style={{ borderColor: C.ink10, background: "rgba(246,244,239,0.92)", backdropFilter: "blur(6px)" }}
    >
      <div className="flex items-center gap-3">
        <button
          onClick={onMenu}
          className="rounded-md border p-1.5 lg:hidden"
          style={{ borderColor: C.ink15, color: "rgba(28,35,32,0.7)" }}
          aria-label="Open navigation"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M3 6h18M3 12h18M3 18h18" strokeLinecap="round" />
          </svg>
        </button>
        <div>
          <h1 className="text-lg font-semibold sm:text-xl" style={{ ...serif, color: C.ink }}>{title}</h1>
          {subtitle && <p className="text-xs" style={{ color: C.ink50 }}>{subtitle}</p>}
        </div>
      </div>
      <span
        className="hidden rounded-full border px-3 py-1 text-[10.5px] font-semibold uppercase sm:inline-block"
        style={{ borderColor: "rgba(177,80,43,0.25)", background: "rgba(177,80,43,0.08)", color: C.sienna, letterSpacing: "0.05em" }}
      >
        Fictional Data
      </span>
    </header>
  );
}

// ---------------------------------------------------------------
// SCREEN 1 — TRANSITION OVERVIEW
// ---------------------------------------------------------------

function OverviewScreen({ setRoute }) {
  const metrics = [
    { label: "Annual Revenue", value: "$1.1M" },
    { label: "Employees", value: "6" },
    { label: "GC Relationships", value: "7" },
    { label: "Owner-Dependent Processes", value: "3" },
  ];

  const dependencySummary = [
    { area: "Bidding & Estimating", level: "High" },
    { area: "GC Relationship Knowledge", level: "Medium" },
    { area: "Field Operations", level: "Low" },
    { area: "Office Administration", level: "Low" },
  ];

  const risks = [
    "Estimating methodology is concentrated with the owner and not yet documented.",
    "Historical GC preferences and communication style are not fully documented.",
    "Pricing decisions rely heavily on the owner's judgment and relationship history.",
    "Buyer needs direct exposure to live bidding cycles before handover.",
  ];

  return (
    <div className="space-y-8">
      <Card className="overflow-hidden">
        <div className="grid gap-0 lg:grid-cols-[1.3fr_1fr]">
          <div className="border-b p-6 sm:p-8 lg:border-b-0 lg:border-r" style={{ borderColor: C.ink10 }}>
            <SectionLabel>Confidential Electrical Contracting Business</SectionLabel>
            <h2 className="text-2xl font-semibold leading-tight sm:text-3xl" style={{ ...serif, color: C.ink }}>
              A transition readiness snapshot for a 20-year, owner-run business.
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-relaxed" style={{ color: C.ink50, opacity: 0.9 }}>
              This blueprint maps what a buyer would need to learn — and how quickly it could
              realistically transfer — before the owner relocates out of state. All figures below
              are demo values used to illustrate the concept.
            </p>
            <div className="mt-6 flex items-center gap-4">
              <div className="text-sm font-medium" style={{ color: "rgba(28,35,32,0.7)" }}>Transition Readiness</div>
              <div className="h-2 w-40 overflow-hidden rounded-full" style={{ background: C.ink10 }}>
                <div className="h-full rounded-full" style={{ width: "68%", background: `linear-gradient(90deg, ${C.brass}, ${C.sage})` }} />
              </div>
              <div className="text-base font-semibold" style={{ ...serif, color: C.ink }}>68%</div>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-px p-px" style={{ background: C.ink10 }}>
            {metrics.map((m) => (
              <div key={m.label} className="p-5" style={{ background: C.white }}>
                <div className="text-2xl font-semibold" style={{ ...serif, color: C.ink }}>{m.value}</div>
                <div className="mt-1 text-xs leading-snug" style={{ color: C.ink50 }}>{m.label}</div>
              </div>
            ))}
          </div>
        </div>
      </Card>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card className="p-6">
          <SectionLabel>Owner Dependency Summary</SectionLabel>
          <div className="space-y-3">
            {dependencySummary.map((d) => (
              <div key={d.area} className="flex items-center justify-between rounded-lg border px-4 py-3" style={{ borderColor: C.ink8 }}>
                <span className="text-sm font-medium" style={{ color: C.ink }}>{d.area}</span>
                <LevelPill level={d.level} />
              </div>
            ))}
          </div>
          <button onClick={() => setRoute("dependency")} className="mt-4 text-sm font-medium hover:underline" style={{ color: C.brassDeep }}>
            View full dependency matrix →
          </button>
        </Card>

        <Card className="p-6">
          <SectionLabel>Key Transition Risks</SectionLabel>
          <ul className="space-y-3">
            {risks.map((r, i) => (
              <li key={i} className="flex gap-3 text-sm leading-relaxed" style={{ color: "rgba(28,35,32,0.75)" }}>
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full" style={{ background: C.sienna }} />
                {r}
              </li>
            ))}
          </ul>
          <p className="mt-4 text-xs italic" style={{ color: C.ink40 }}>Demo observations for illustration only.</p>
        </Card>
      </div>

      <Card className="p-6 sm:p-8">
        <SectionLabel>Transition Path</SectionLabel>
        <div className="flex flex-col items-stretch gap-3 sm:flex-row sm:items-center">
          {["Owner", "Knowledge Capture", "Documented Process", "Buyer Training", "Buyer Ownership"].map((step, i, arr) => {
            const isFirst = i === 0;
            const isLast = i === arr.length - 1;
            const style = isFirst
              ? { borderColor: "rgba(177,80,43,0.3)", background: "rgba(177,80,43,0.08)", color: C.sienna }
              : isLast
              ? { borderColor: "rgba(110,138,115,0.4)", background: "rgba(110,138,115,0.10)", color: C.sageDeep }
              : { borderColor: C.ink10, background: C.ink3, color: "rgba(28,35,32,0.7)" };
            return (
              <React.Fragment key={step}>
                <div className="flex-1 rounded-lg border px-4 py-4 text-center text-sm font-medium" style={style}>
                  {step}
                </div>
                {i < arr.length - 1 && (
                  <div className="hidden sm:block" style={{ color: C.ink25 }}>
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M5 12h14M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </div>
                )}
              </React.Fragment>
            );
          })}
        </div>
      </Card>
    </div>
  );
}

// ---------------------------------------------------------------
// SCREEN 2 — BIDDING & ESTIMATING
// ---------------------------------------------------------------

function WorkflowStrip({ activeStep, setActiveStep }) {
  return (
    <Card className="p-5 sm:p-6">
      <SectionLabel>Estimating Workflow</SectionLabel>
      <div className="flex flex-wrap gap-2">
        {WORKFLOW_STEPS.map((s, i) => {
          const active = activeStep === s.id;
          return (
            <button
              key={s.id}
              onClick={() => setActiveStep(active ? null : s.id)}
              className="flex items-center gap-2 rounded-full border px-3.5 py-2 text-xs font-medium transition-colors"
              style={{
                borderColor: active ? C.forest : C.ink10,
                background: active ? C.forest : C.white,
                color: active ? C.white : "rgba(28,35,32,0.7)",
              }}
            >
              <span
                className="flex h-5 w-5 items-center justify-center rounded-full text-[10px] font-semibold"
                style={{ background: active ? "rgba(255,255,255,0.2)" : C.ink8, color: active ? C.white : "rgba(28,35,32,0.6)" }}
              >
                {i + 1}
              </span>
              {s.label}
            </button>
          );
        })}
      </div>
      {activeStep && (
        <div className="mt-4 rounded-lg border p-4 text-sm leading-relaxed" style={{ borderColor: "rgba(36,65,58,0.15)", background: "rgba(36,65,58,0.04)", color: "rgba(28,35,32,0.75)" }}>
          {WORKFLOW_STEPS.find((s) => s.id === activeStep).detail}
        </div>
      )}
    </Card>
  );
}

function DetailField({ label, text }) {
  return (
    <div>
      <div className="mb-1.5 text-xs font-semibold uppercase" style={{ color: C.ink40, letterSpacing: "0.05em" }}>{label}</div>
      <p className="text-sm leading-relaxed" style={{ color: "rgba(28,35,32,0.7)" }}>{text}</p>
    </div>
  );
}

function BidDetail({ bid, onBack }) {
  return (
    <Card className="p-6 sm:p-8">
      <button onClick={onBack} className="mb-5 flex items-center gap-1.5 text-sm font-medium" style={{ color: C.ink50 }}>
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M15 6l-6 6 6 6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        Back to bids
      </button>

      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h3 className="text-xl font-semibold" style={{ ...serif, color: C.ink }}>{bid.project}</h3>
          <p className="text-sm" style={{ color: C.ink50 }}>{bid.gc} · {bid.type}</p>
        </div>
        <div className="flex items-center gap-2">
          <StatusTag status={bid.status} />
          <LevelPill level={bid.ownerKnowledge} />
        </div>
      </div>

      <div className="mt-6 grid gap-6 sm:grid-cols-3">
        <div>
          <div className="text-xs uppercase" style={{ color: C.ink40 }}>Estimated Value</div>
          <div className="text-lg font-semibold" style={{ ...serif, color: C.ink }}>{money(bid.value)}</div>
        </div>
        <div>
          <div className="text-xs uppercase" style={{ color: C.ink40 }}>Estimated Margin</div>
          <div className="text-lg font-semibold" style={{ ...serif, color: C.ink }}>{bid.margin}</div>
        </div>
        <div>
          <div className="text-xs uppercase" style={{ color: C.ink40 }}>Transition Status</div>
          <div className="text-sm font-medium" style={{ color: C.brassDeep }}>{bid.transitionStatus}</div>
        </div>
      </div>

      <div className="mt-7 grid gap-6 lg:grid-cols-2">
        <DetailField label="Project Overview / Scope" text={bid.scope} />
        <DetailField label="Material Assumptions" text={bid.materials} />
        <DetailField label="Labor Assumptions" text={bid.labor} />
        <DetailField label="Pricing Considerations" text={bid.pricing} />
      </div>

      <div className="mt-7">
        <div className="mb-1.5 text-xs font-semibold uppercase" style={{ color: C.ink40 }}>Historical Reference Projects</div>
        <div className="flex flex-wrap gap-2">
          {bid.historicalRefs.map((r) => (
            <span key={r} className="rounded-full border px-3 py-1 text-xs" style={{ borderColor: C.ink10, background: C.ink3, color: "rgba(28,35,32,0.65)" }}>
              {r}
            </span>
          ))}
        </div>
      </div>

      <div className="mt-7 rounded-lg border p-4" style={{ borderColor: "rgba(177,80,43,0.2)", background: "rgba(177,80,43,0.05)" }}>
        <div className="mb-1 text-xs font-semibold uppercase" style={{ color: C.sienna }}>Owner Notes</div>
        <p className="text-sm leading-relaxed" style={{ color: "rgba(28,35,32,0.75)" }}>{bid.ownerNotes}</p>
      </div>

      <div className="mt-7">
        <div className="mb-3 text-xs font-semibold uppercase" style={{ color: C.ink40 }}>Bid Timeline</div>
        <div className="flex flex-wrap items-center gap-3">
          {bid.timeline.map((t, i) => (
            <div key={i} className="flex items-center gap-3">
              <div className="rounded-lg border px-3 py-2 text-xs" style={{ borderColor: C.ink10, background: C.white }}>
                <div className="font-medium" style={{ color: C.ink }}>{t.label}</div>
                <div style={{ color: C.ink40 }}>{t.date}</div>
              </div>
              {i < bid.timeline.length - 1 && <span style={{ color: C.ink25 }}>—</span>}
            </div>
          ))}
        </div>
      </div>
    </Card>
  );
}

function BiddingScreen() {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [selectedBid, setSelectedBid] = useState(null);
  const [activeStep, setActiveStep] = useState(null);

  const filtered = useMemo(() => {
    return BIDS.filter((b) => {
      const matchesSearch = b.project.toLowerCase().includes(search.toLowerCase()) || b.gc.toLowerCase().includes(search.toLowerCase());
      const matchesStatus = statusFilter === "All" || b.status === statusFilter;
      return matchesSearch && matchesStatus;
    });
  }, [search, statusFilter]);

  const bid = BIDS.find((b) => b.id === selectedBid);
  if (bid) return <BidDetail bid={bid} onBack={() => setSelectedBid(null)} />;

  return (
    <div className="space-y-6">
      <WorkflowStrip activeStep={activeStep} setActiveStep={setActiveStep} />

      <Card className="overflow-hidden">
        <div className="flex flex-col gap-3 border-b p-5 sm:flex-row sm:items-center sm:justify-between" style={{ borderColor: C.ink10 }}>
          <SectionLabel>Active Bids</SectionLabel>
          <div className="flex flex-col gap-2 sm:flex-row">
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search project or GC…"
              className="w-full rounded-md border px-3 py-2 text-sm outline-none sm:w-56"
              style={{ borderColor: C.ink15, background: C.white, color: C.ink }}
            />
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="rounded-md border px-3 py-2 text-sm outline-none"
              style={{ borderColor: C.ink15, background: C.white, color: C.ink }}
            >
              {["All", "Draft", "Submitted", "Won"].map((s) => <option key={s}>{s}</option>)}
            </select>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[820px] text-left text-sm">
            <thead>
              <tr className="border-b text-xs uppercase" style={{ borderColor: C.ink10, color: C.ink40 }}>
                <th className="px-5 py-3 font-medium">Project</th>
                <th className="px-5 py-3 font-medium">GC</th>
                <th className="px-5 py-3 font-medium">Type</th>
                <th className="px-5 py-3 font-medium">Value</th>
                <th className="px-5 py-3 font-medium">Status</th>
                <th className="px-5 py-3 font-medium">Owner Knowledge</th>
                <th className="px-5 py-3 font-medium">Next Action</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((b) => (
                <tr
                  key={b.id}
                  onClick={() => setSelectedBid(b.id)}
                  className="cursor-pointer border-b last:border-0 transition-colors"
                  style={{ borderColor: "rgba(28,35,32,0.06)" }}
                  onMouseEnter={(e) => (e.currentTarget.style.background = C.ink3)}
                  onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}
                >
                  <td className="px-5 py-3.5 font-medium" style={{ color: C.ink }}>{b.project}</td>
                  <td className="px-5 py-3.5" style={{ color: "rgba(28,35,32,0.65)" }}>{b.gc}</td>
                  <td className="px-5 py-3.5" style={{ color: "rgba(28,35,32,0.65)" }}>{b.type}</td>
                  <td className="px-5 py-3.5" style={{ color: "rgba(28,35,32,0.65)" }}>{money(b.value)}</td>
                  <td className="px-5 py-3.5"><StatusTag status={b.status} /></td>
                  <td className="px-5 py-3.5"><LevelPill level={b.ownerKnowledge} /></td>
                  <td className="px-5 py-3.5" style={{ color: "rgba(28,35,32,0.65)" }}>{b.nextAction}</td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr><td colSpan={7} className="px-5 py-8 text-center" style={{ color: C.ink40 }}>No bids match your search.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}

// ---------------------------------------------------------------
// SCREEN 3 — GC RELATIONSHIPS
// ---------------------------------------------------------------

function GCDetail({ gc, onBack }) {
  return (
    <Card className="p-6 sm:p-8">
      <button onClick={onBack} className="mb-5 flex items-center gap-1.5 text-sm font-medium" style={{ color: C.ink50 }}>
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M15 6l-6 6 6 6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        Back to GC relationships
      </button>

      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h3 className="text-xl font-semibold" style={{ ...serif, color: C.ink }}>{gc.name}</h3>
          <p className="text-sm" style={{ color: C.ink50 }}>{gc.years}-year relationship · {gc.typicalWork}</p>
        </div>
        <DocBadge level={gc.docLevel} />
      </div>

      <div className="mt-6 grid grid-cols-2 gap-6 sm:grid-cols-4">
        {[["Active Projects", gc.active], ["Historical Projects", gc.historical], ["Avg Project Value", money(gc.avgValue)], ["Relationship Strength", gc.strength]].map(([label, val]) => (
          <div key={label}>
            <div className="text-lg font-semibold" style={{ ...serif, color: C.ink }}>{val}</div>
            <div className="text-xs" style={{ color: C.ink45 }}>{label}</div>
          </div>
        ))}
      </div>

      <div className="mt-7 grid gap-6 lg:grid-cols-2">
        <DetailField label="Relationship History" text={gc.history} />
        <DetailField label="Communication Notes" text={gc.comms} />
      </div>

      <div className="mt-7 rounded-lg border p-4" style={{ borderColor: "rgba(36,65,58,0.2)", background: "rgba(36,65,58,0.05)" }}>
        <div className="mb-1 text-xs font-semibold uppercase" style={{ color: C.forest }}>Buyer Handoff Notes</div>
        <p className="text-sm leading-relaxed" style={{ color: "rgba(28,35,32,0.75)" }}>{gc.handoffNotes}</p>
      </div>

      <div className="mt-4 rounded-lg border p-4" style={{ borderColor: "rgba(177,80,43,0.2)", background: "rgba(177,80,43,0.05)" }}>
        <div className="mb-1 text-xs font-semibold uppercase" style={{ color: C.sienna }}>Relationship Risk</div>
        <p className="text-sm leading-relaxed" style={{ color: "rgba(28,35,32,0.75)" }}>{gc.risk}</p>
      </div>
    </Card>
  );
}

function GCScreen() {
  const [selected, setSelected] = useState(null);
  const gc = GCS.find((g) => g.id === selected);
  if (gc) return <GCDetail gc={gc} onBack={() => setSelected(null)} />;

  return (
    <div className="grid gap-5 sm:grid-cols-2">
      {GCS.map((g) => (
        <Card key={g.id} className="p-6 transition-shadow">
          <button onClick={() => setSelected(g.id)} className="w-full text-left">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h3 className="text-base font-semibold" style={{ ...serif, color: C.ink }}>{g.name}</h3>
                <p className="text-xs" style={{ color: C.ink50 }}>{g.years}-year relationship · {g.typicalWork}</p>
              </div>
              <DocBadge level={g.docLevel} />
            </div>
            <div className="mt-4 grid grid-cols-3 gap-3 border-t pt-4" style={{ borderColor: C.ink8 }}>
              <div>
                <div className="text-base font-semibold" style={{ ...serif, color: C.ink }}>{g.active}</div>
                <div className="text-xs" style={{ color: C.ink45 }}>Active</div>
              </div>
              <div>
                <div className="text-base font-semibold" style={{ ...serif, color: C.ink }}>{g.historical}</div>
                <div className="text-xs" style={{ color: C.ink45 }}>Historical</div>
              </div>
              <div>
                <div className="text-base font-semibold" style={{ ...serif, color: C.ink }}>{money(g.avgValue)}</div>
                <div className="text-xs" style={{ color: C.ink45 }}>Avg Value</div>
              </div>
            </div>
          </button>
        </Card>
      ))}
    </div>
  );
}

// ---------------------------------------------------------------
// SCREEN 4 — OWNER DEPENDENCY
// ---------------------------------------------------------------

function DependencyScreen() {
  const [selected, setSelected] = useState("d1");
  const dep = DEPENDENCIES.find((d) => d.id === selected);

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_1.1fr]">
      <Card className="p-5 sm:p-6">
        <SectionLabel>Dependency Matrix</SectionLabel>
        <div className="space-y-2">
          {DEPENDENCIES.map((d) => {
            const active = selected === d.id;
            return (
              <button
                key={d.id}
                onClick={() => setSelected(d.id)}
                className="flex w-full items-center justify-between rounded-lg border px-4 py-3.5 text-left transition-colors"
                style={{ borderColor: active ? C.forest : C.ink10, background: active ? "rgba(36,65,58,0.05)" : "transparent" }}
              >
                <div>
                  <div className="text-sm font-medium" style={{ color: C.ink }}>{d.area}</div>
                  <div className="text-xs" style={{ color: C.ink45 }}>{d.status}</div>
                </div>
                <LevelPill level={d.level} />
              </button>
            );
          })}
        </div>
      </Card>

      {dep && (
        <Card className="p-6 sm:p-8">
          <div className="flex items-start justify-between gap-3">
            <h3 className="text-lg font-semibold" style={{ ...serif, color: C.ink }}>{dep.area}</h3>
            <LevelPill level={dep.level} />
          </div>
          <div className="mt-6 space-y-5">
            <DetailField label="Current State" text={dep.current} />
            <DetailField label="Why the Owner Is Involved" text={dep.why} />
            <DetailField label="What Needs to Be Documented" text={dep.needsDoc} />
            <DetailField label="Recommended Transition Action" text={dep.action} />
          </div>
          <div className="mt-6 inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-medium" style={{ borderColor: "rgba(169,129,47,0.3)", background: "rgba(169,129,47,0.10)", color: C.brassDeep }}>
            Transition Status: {dep.status}
          </div>
        </Card>
      )}
    </div>
  );
}

// ---------------------------------------------------------------
// SCREEN 5 — BUYER TRANSITION PLAN
// ---------------------------------------------------------------

function PlanScreen() {
  const [statuses, setStatuses] = useState({ wk1: "In Progress", wk2: "Not Started", wk3: "Not Started", wk4: "Not Started" });

  const cycle = (id) => {
    setStatuses((prev) => {
      const idx = STATUS_CYCLE.indexOf(prev[id]);
      return { ...prev, [id]: STATUS_CYCLE[(idx + 1) % STATUS_CYCLE.length] };
    });
  };

  const completeCount = Object.values(statuses).filter((s) => s === "Complete").length;
  const progressPct = Math.round((completeCount / PLAN_WEEKS.length) * 100);

  const statusStyle = (s) => ({
    "Not Started": { color: C.ink50, background: C.ink6, borderColor: C.ink15 },
    "In Progress": { color: C.brassDeep, background: "rgba(169,129,47,0.10)", borderColor: "rgba(169,129,47,0.3)" },
    Complete: { color: C.sageDeep, background: "rgba(110,138,115,0.15)", borderColor: "rgba(110,138,115,0.4)" },
  }[s]);

  return (
    <div className="space-y-6">
      <Card className="p-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <SectionLabel>30-Day Transition Roadmap</SectionLabel>
            <p className="max-w-lg text-sm" style={{ color: "rgba(28,35,32,0.55)" }}>
              Click a week's status pill to cycle it forward — a demo of how transition progress would be tracked with a real buyer.
            </p>
          </div>
          <div className="flex items-center gap-3">
            <div className="h-2 w-36 overflow-hidden rounded-full" style={{ background: C.ink10 }}>
              <div className="h-full rounded-full transition-all" style={{ width: `${progressPct}%`, background: `linear-gradient(90deg, ${C.brass}, ${C.sage})` }} />
            </div>
            <span className="text-base font-semibold" style={{ ...serif, color: C.ink }}>{progressPct}%</span>
          </div>
        </div>
      </Card>

      <div className="grid gap-5 sm:grid-cols-2">
        {PLAN_WEEKS.map((wk) => (
          <Card key={wk.id} className="p-6">
            <div className="mb-4 flex items-center justify-between gap-2">
              <h3 className="text-base font-semibold" style={{ ...serif, color: C.ink }}>{wk.title}</h3>
              <button onClick={() => cycle(wk.id)} className="shrink-0 rounded-full border px-3 py-1 text-xs font-semibold uppercase transition-colors" style={statusStyle(statuses[wk.id])}>
                {statuses[wk.id]}
              </button>
            </div>
            <ul className="space-y-2.5">
              {wk.items.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm" style={{ color: "rgba(28,35,32,0.72)" }}>
                  <span className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full" style={{ background: "rgba(36,65,58,0.4)" }} />
                  {item}
                </li>
              ))}
            </ul>
          </Card>
        ))}
      </div>
    </div>
  );
}

// ---------------------------------------------------------------
// APP SHELL
// ---------------------------------------------------------------

const TITLES = {
  overview: ["Transition Overview", "Executive summary of readiness for a buyer takeover"],
  bidding: ["Bidding & Estimating", "How owner-specific bidding knowledge becomes transferable"],
  gc: ["GC Relationships", "Relationship intelligence for repeat general contractors"],
  dependency: ["Owner Dependency", "What currently depends on the owner, and what it takes to transfer it"],
  plan: ["Buyer Transition Plan", "A practical 30-day roadmap from shadowing to full ownership"],
};

export default function App() {
  const [route, setRoute] = useState("overview");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [title, subtitle] = TITLES[route];

  return (
    <div className="flex min-h-screen w-full" style={{ background: C.paper, color: C.ink, fontFamily: "Inter, system-ui, sans-serif" }}>
      <Sidebar route={route} setRoute={setRoute} mobileOpen={mobileOpen} setMobileOpen={setMobileOpen} />
      <div className="flex min-h-screen w-full flex-1 flex-col">
        <Topbar title={title} subtitle={subtitle} onMenu={() => setMobileOpen(true)} />
        <main className="flex-1 px-5 py-6 sm:px-8 sm:py-8">
          <div className="mx-auto max-w-6xl">
            {route === "overview" && <OverviewScreen setRoute={setRoute} />}
            {route === "bidding" && <BiddingScreen />}
            {route === "gc" && <GCScreen />}
            {route === "dependency" && <DependencyScreen />}
            {route === "plan" && <PlanScreen />}
          </div>
        </main>
      </div>
    </div>
  );
}
