"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Header from "@/components/Header/Header";
import Footer from "@/components/Footer/Footer";
import {
  Mic,
  ArrowRight,
  CheckCircle2,
  ShieldCheck,
  Globe,
  Boxes,
  Receipt,
  BarChart3,
  Lock,
  Users,
  Check,
} from "lucide-react";
import { APP_BASE_URL } from "@/lib/config";
import {
  detectUserCurrency,
  convertNgnPrice,
  PLAN_TIERS,
  type UserCurrencyInfo,
} from "@/lib/currency";

interface VoiceScenario {
  id: string;
  label: string;
  actor: string;
  spokenPrompt: string;
  outcomeTitle: string;
  outcomeBadge: string;
  items: string[];
  guardrailNote: string;
}

const VOICE_SCENARIOS: VoiceScenario[] = [
  {
    id: "sale",
    label: "1-Shot Story Sale",
    actor: "Counter Cashier / Store Owner",
    spokenPrompt:
      "\"Mr. Bola bought 2 bags of Basmati Rice 5kg by bank transfer, walk-in, spot handover. No discount, no tax.\"",
    outcomeTitle: "Counter Sales Register Pre-Filled",
    outcomeBadge: "Ready to Issue QR Receipt",
    items: [
      "2x Basmati Rice (5kg) — Live catalog price & stock verified",
      "Payment: Bank Transfer · Fulfillment: Spot Handover · Channel: Walk-in",
      "Customer: Mr. Bola · Tap Done to preview & issue QR receipt",
    ],
    guardrailNote: "Automatically blocks out-of-stock or over-stock items.",
  },
  {
    id: "bulk-restock",
    label: "Bulk Branch Restock",
    actor: "CEO / Inventory Lead",
    spokenPrompt:
      "\"Add 100 units each to all products in Lekki Store.\"",
    outcomeTitle: "1-Command Bulk Branch Batch Queued",
    outcomeBadge: "Lekki Store · Single Confirmation",
    items: [
      "All active SKUs matched for Lekki Store in one instant pass",
      "Shows current branch stock → new projected stock per item",
      "Saves all updates together in one high-speed batch write",
    ],
    guardrailNote: "Owners can target any branch; managers stay locked to their assigned branch.",
  },
  {
    id: "analytics",
    label: "Live Stock & Threshold Check",
    actor: "Branch Manager / CEO",
    spokenPrompt:
      "\"Check Main Store for products with less than 50 stock and tell me our total inventory value.\"",
    outcomeTitle: "Live Store Intelligence",
    outcomeBadge: "Zero Guesswork · Real-Time DB",
    items: [
      "Filters all tracked SKUs in Main Store strictly below 50 units",
      "Reports exact product names, unit counts, and per-branch availability",
      "Calculates total units on hand and live stock valuation instantly",
    ],
    guardrailNote: "Always reads live company data — never guesses prices or counts.",
  },
  {
    id: "today",
    label: "Today's Executive Summary",
    actor: "Busy Founder / CEO",
    spokenPrompt:
      "\"Àjọkẹ́, what did we do today across sales, inventory, and expenses?\"",
    outcomeTitle: "Full Daily Activity Recall",
    outcomeBadge: "Sales · Restocks · Expenses",
    items: [
      "Today's total sales count and revenue in your store's currency",
      "All inventory restocks, inter-branch transfers, and adjustments logged today",
      "Today's recorded operating expenses and open customer credit balances",
    ],
    guardrailNote: "Speaks naturally in your local currency and never stores voice audio.",
  },
];

const SUPPORTED_LANGUAGES = [
  "English",
  "Nigerian Pidgin",
  "Yorùbá",
  "Igbo",
  "Hausa",
  "Swahili",
  "French",
  "Spanish",
  "Portuguese",
  "Arabic",
];

const VOICE_PLAN_QUOTAS = [
  { key: "free", sessions: "5 one-time trial" },
  { key: "starter_500", sessions: "20 sessions / mo" },
  { key: "growth_1000", sessions: "50 sessions / mo" },
  { key: "business_2500", sessions: "250 sessions / mo", featured: true },
  { key: "scale_5000", sessions: "550 sessions / mo" },
] as const;

export default function AiVoiceFeaturePage() {
  const [activeId, setActiveId] = useState<string>("sale");
  const [currencyInfo, setCurrencyInfo] = useState<UserCurrencyInfo | null>(null);

  useEffect(() => {
    detectUserCurrency().then((info) => setCurrencyInfo(info)).catch(() => {});
  }, []);

  const activeScenario = VOICE_SCENARIOS.find((s) => s.id === activeId) ?? VOICE_SCENARIOS[0];

  return (
    <div className="bg-slate-50 dark:bg-slate-950 min-h-screen flex flex-col justify-between transition-colors">
      <div>
        <Header />
        {/* Hero */}
      <section className="bg-white dark:bg-slate-950 border-b border-slate-200/80 dark:border-slate-800/80 py-14 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 dark:bg-blue-950/60 border border-blue-200/70 dark:border-blue-800/60 text-blue-700 dark:text-blue-300 text-xs font-semibold">
            <Mic className="w-3.5 h-3.5" />
            <span>Built-In AI Voice Operator</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-900 dark:text-white font-display max-w-4xl mx-auto leading-tight">
            Stop typing everything manually. Just talk to Àjọkẹ́.
          </h1>

          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 max-w-2xl mx-auto leading-relaxed">
            Built for busy CEOs, store owners, branch managers, and team leads. Speak naturally in
            your language to record counter sales, bulk-update branch inventory, transfer stock,
            log expenses, settle credit debts, and inspect live store metrics — hands-free.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
            <a
              href={`${APP_BASE_URL}/onboarding`}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-sm font-bold transition-colors shadow-xs"
            >
              <span>Try Àjọkẹ́ Free</span>
              <ArrowRight className="w-4 h-4" />
            </a>
            <Link
              href="/pricing"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-800 dark:text-slate-200 text-sm font-semibold transition-colors"
            >
              <span>See Included AI Voice Plans</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Interactive Voice Command Explorer */}
      <section className="py-14 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="text-center space-y-2 max-w-2xl mx-auto">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white font-display">
              See what one spoken sentence can run
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-400">
              Tap a workflow below to see how Àjọkẹ́ turns natural speech into verified store actions.
            </p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5">
            {VOICE_SCENARIOS.map((sc) => {
              const isSelected = sc.id === activeScenario.id;
              return (
                <button
                  key={sc.id}
                  type="button"
                  onClick={() => setActiveId(sc.id)}
                  className={`p-3.5 rounded-xl border text-left transition-all cursor-pointer ${
                    isSelected
                      ? "bg-blue-600 border-blue-600 text-white shadow-xs"
                      : "bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:border-blue-300 dark:hover:border-blue-700"
                  }`}
                >
                  <div className="text-xs sm:text-sm font-bold">{sc.label}</div>
                  <div
                    className={`text-[11px] mt-0.5 ${
                      isSelected ? "text-blue-100" : "text-slate-500 dark:text-slate-400"
                    }`}
                  >
                    {sc.actor}
                  </div>
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
            {/* Left: Spoken Prompt */}
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 flex flex-col justify-between gap-6 shadow-xs">
              <div className="space-y-4">
                <div className="inline-flex items-center gap-2 text-xs font-semibold text-blue-700 dark:text-blue-400">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                  <span>You speak ({activeScenario.actor})</span>
                </div>
                <blockquote className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white leading-relaxed font-display">
                  {activeScenario.spokenPrompt}
                </blockquote>
              </div>
              <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400 pt-4 border-t border-slate-100 dark:border-slate-800">
                <ShieldCheck className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                <span>{activeScenario.guardrailNote}</span>
              </div>
            </div>

            {/* Right: Verified SellerPadi Action */}
            <div className="bg-slate-900 dark:bg-slate-900 border border-slate-800 rounded-2xl p-6 text-white flex flex-col justify-between gap-5 shadow-xs">
              <div className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-sm font-bold text-white font-display">
                    {activeScenario.outcomeTitle}
                  </span>
                  <span className="px-2.5 py-1 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 text-[11px] font-semibold">
                    {activeScenario.outcomeBadge}
                  </span>
                </div>
                <ul className="space-y-3">
                  {activeScenario.items.map((line) => (
                    <li key={line} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-200">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="text-[11px] text-slate-400 pt-4 border-t border-slate-800 flex items-center justify-between">
                <span>Human-in-the-loop: Nothing saves until you tap Confirm.</span>
                <Lock className="w-3.5 h-3.5 text-slate-500 shrink-0" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Capabilities Grid */}
      <section className="py-14 bg-white dark:bg-slate-900/40 border-y border-slate-200/80 dark:border-slate-800/80">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white font-display">
              Built for real retail speed &amp; CEO governance
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-400">
              Every action follows your exact store permissions, branch boundaries, and audit rules.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              {
                icon: Receipt,
                title: "1-Shot Counter Sales",
                body: "Multi-item carts, Cash/Transfer/Card/Store Credit with part-payment deposits & due dates, Dispatch labels, discounts, and Tax/VAT.",
              },
              {
                icon: Boxes,
                title: "Bulk Multi-Branch Stock",
                body: "Restock an entire branch, top up low-stock products, transfer stock between HQ and branches, or log adjustments in a single batch.",
              },
              {
                icon: BarChart3,
                title: "Live Store Intelligence",
                body: "Count SKUs, check custom thresholds on any branch, inspect stock valuation, list open debtors, and recap today's full store activity.",
              },
              {
                icon: Users,
                title: "CEO Staff Governance",
                body: "Master & per-staff voice toggles, configurable daily caps, spam rate limits, and strict role-based permission checks.",
              },
            ].map((card) => (
              <div
                key={card.title}
                className="bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 space-y-3"
              >
                <div className="w-10 h-10 rounded-xl bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400 flex items-center justify-center border border-blue-200/60 dark:border-blue-800/60">
                  <card.icon className="w-5 h-5" />
                </div>
                <h3 className="text-sm font-bold text-slate-900 dark:text-white font-display">
                  {card.title}
                </h3>
                <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                  {card.body}
                </p>
              </div>
            ))}
          </div>

          {/* 10 Languages & Privacy Bar */}
          <div className="bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-white font-display">
                <Globe className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                <span>Understands &amp; speaks 10 languages natively</span>
              </div>
              <span className="text-xs font-medium text-emerald-700 dark:text-emerald-400">
                Voice processed live · Never recorded or stored
              </span>
            </div>
            <div className="flex flex-wrap gap-2">
              {SUPPORTED_LANGUAGES.map((lang) => (
                <span
                  key={lang}
                  className="px-3 py-1 rounded-full bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-xs font-semibold text-slate-700 dark:text-slate-300"
                >
                  {lang}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Included in Every Plan */}
      <section className="py-14 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white font-display">
              Included on every SellerPadi plan
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-400">
              No separate AI subscription required. Opening the widget costs 0 credits — sessions only
              count when you tap Speak, and yearly plans refresh cleanly every 30 days.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {VOICE_PLAN_QUOTAS.map((item) => {
              const tier = PLAN_TIERS[item.key];
              const priceLabel =
                tier.ngnMonthly === 0
                  ? convertNgnPrice(0, currencyInfo).formattedLocal
                  : `${convertNgnPrice(tier.ngnMonthly, currencyInfo).formattedLocal}/mo`;
              const isFeatured = "featured" in item && item.featured;
              return (
                <div
                  key={item.key}
                  className={`rounded-2xl p-5 border flex flex-col justify-between gap-4 ${
                    isFeatured
                      ? "bg-blue-600 border-blue-600 text-white shadow-xs"
                      : "bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white"
                  }`}
                >
                  <div className="space-y-1.5">
                    <div className="text-xs font-bold uppercase tracking-wider opacity-80">
                      {tier.name}
                    </div>
                    <div className="text-xl font-extrabold font-display">{priceLabel}</div>
                  </div>
                  <div
                    className={`flex items-center gap-1.5 text-xs font-semibold pt-3 border-t ${
                      isFeatured
                        ? "border-blue-500 text-blue-50"
                        : "border-slate-100 dark:border-slate-800 text-emerald-700 dark:text-emerald-400"
                    }`}
                  >
                    <Check className="w-3.5 h-3.5 shrink-0" />
                    <span>{item.sessions}</span>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="text-center pt-2">
            <a
              href={`${APP_BASE_URL}/onboarding`}
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-slate-900 dark:bg-white text-white dark:text-slate-900 hover:opacity-90 text-sm font-bold transition-opacity"
            >
              <span>Start Free with Àjọkẹ́</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>
      </div>
      <Footer />
    </div>
  );
}
