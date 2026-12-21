"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { detectUserCurrency, convertNgnPrice, UserCurrencyInfo, OVERAGE_FEE_NGN } from "@/lib/currency";
import { APP_BASE_URL, PARTNERS_BASE_URL } from "@/lib/config";
import Header from "@/components/Header/Header";
import Footer from "@/components/Footer/Footer";
import InteractiveFeatureFlow from "@/components/Home/InteractiveFeatureFlow";
import LiveNetworkStats from "@/components/Home/LiveNetworkStats";
import {
  Receipt,
  Truck,
  Store,
  Users,
  CheckCircle2,
  ArrowRight,
  Building2,
  Smartphone,
  ShieldCheck,
  Boxes,
  Calendar,
  Handshake,
  Mic,
} from "lucide-react";

export default function Home() {
  const [userCurrency, setUserCurrency] = useState<UserCurrencyInfo | null>(null);

  useEffect(() => {
    detectUserCurrency().then(setUserCurrency);
  }, []);

  const salesBookUrl = `${APP_BASE_URL}/receipts/new`;
  const inventoryUrl = `${APP_BASE_URL}/workspace?tab=inventory`;
  const shipmentsUrl = `${APP_BASE_URL}/shipments`;
  const workspaceUrl = `${APP_BASE_URL}/workspace`;
  const vendorsUrl = `${APP_BASE_URL}/workspace?tab=vendors`;
  const teamUrl = `${APP_BASE_URL}/settings`;
  const partnerPortalUrl = `${PARTNERS_BASE_URL}/dashboard`;

  const overageText = userCurrency
    ? `universal ${convertNgnPrice(OVERAGE_FEE_NGN, userCurrency).formattedLocal} overage fees`
    : "transparent universal overage fees";

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-50 flex flex-col justify-between transition-colors">
      <div>
        <Header />

        {/* Hero Section */}
        <section className="relative overflow-hidden pt-10 pb-16 sm:pt-16 sm:pb-24 xl:pt-24 xl:pb-32 border-b border-slate-200/80 dark:border-slate-800/80">
          {/* Real-World Modern Tech & Electronics Store Background */}
          <div aria-hidden="true" className="absolute inset-0 pointer-events-none select-none overflow-hidden">
            <Image
              src="/images/hero_retail_bg.jpg"
              alt="Modern electronics retail store and tech showroom"
              fill
              priority
              className="object-cover object-center opacity-40 dark:opacity-30"
              sizes="100vw"
            />
            {/* Fintech Contrast Veil for Razor-Sharp Typography */}
            <div className="absolute inset-0 bg-slate-50/80 dark:bg-slate-950/85 backdrop-blur-[1px]" />
          </div>

          <div className="max-w-[1920px] 2xl:max-w-[2400px] w-full mx-auto px-4 sm:px-6 lg:px-12 xl:px-16 2xl:px-20 relative z-10 space-y-10 xl:space-y-14">
            {/* Centered Headlines & CTAs */}
            <div className="max-w-4xl lg:max-w-5xl xl:max-w-6xl 2xl:max-w-7xl mx-auto text-center space-y-6 xl:space-y-8">
              {/* Product Badge */}
              <div className="inline-flex items-center justify-center gap-2 px-3.5 py-2 sm:py-1.5 xl:px-5 xl:py-2.5 rounded-2xl sm:rounded-full bg-blue-50/90 dark:bg-blue-950/80 border border-blue-200/80 dark:border-blue-900/60 text-xs xl:text-sm text-blue-700 dark:text-blue-300 shadow-2xs backdrop-blur-xs max-w-full">
                <span className="flex h-2 w-2 xl:h-2.5 xl:w-2.5 relative shrink-0">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-500 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 xl:h-2.5 xl:w-2.5 bg-emerald-600" />
                </span>
                <span className="font-bold tracking-tight font-mono text-[10px] sm:text-[11px] xl:text-xs 2xl:text-sm uppercase text-center leading-normal flex flex-wrap justify-center items-center gap-x-1.5 xl:gap-x-2.5 gap-y-0.5">
                  <span className="text-blue-900 dark:text-blue-100 font-extrabold">AI-Powered Retail OS</span>
                </span>
              </div>

              {/* Master Pitch Headline */}
              <h1 className="text-2xl sm:text-4xl lg:text-6xl xl:text-7xl 2xl:text-8xl font-extrabold tracking-tight text-slate-900 dark:text-white font-display leading-[1.12] sm:leading-[1.08] xl:leading-[1.04] wrap-break-word">
                AI-powered sales, inventory, vendor bills, and verified shipments.
              </h1>

              {/* Sub-headline */}
              <p className="text-base sm:text-lg lg:text-xl xl:text-2xl 2xl:text-3xl text-slate-600 dark:text-slate-300 leading-relaxed max-w-2xl lg:max-w-3xl xl:max-w-4xl 2xl:max-w-5xl mx-auto font-normal">
                Switch to <span className="font-bold text-slate-900 dark:text-white">SellerPadi</span> — the AI-powered retail operating system with <span className="font-semibold text-slate-900 dark:text-white">Àjọkẹ́</span>, your built-in AI voice assistant. Record sales, restocks, transfers, and expenses just by speaking, backed by smart QR receipts, multi-branch stock control, and verified deliveries.
              </p>

              {/* Action CTAs */}
              <div className="pt-2 flex flex-col sm:flex-row gap-3 xl:gap-4 justify-center items-center">
                <a
                  href={workspaceUrl}
                  className="w-full sm:w-auto bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-2xl px-6 py-3.5 xl:px-8 xl:py-4.5 2xl:px-10 2xl:py-5 text-sm xl:text-base 2xl:text-lg transition-all shadow-xs text-center flex items-center justify-center gap-2 xl:gap-2.5 cursor-pointer"
                >
                  <Store className="w-4 h-4 xl:w-5 xl:h-5 text-white" />
                  <span>Store Workspace</span>
                </a>

                <a
                  href="https://calendly.com/adesholatajudeen1/30-mins-meetin-with-isiaq"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto bg-white dark:bg-slate-900 hover:bg-slate-100 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white font-semibold rounded-2xl px-6 py-3.5 xl:px-8 xl:py-4.5 2xl:px-10 2xl:py-5 text-sm xl:text-base 2xl:text-lg transition-all shadow-2xs text-center flex items-center justify-center gap-2 xl:gap-2.5 cursor-pointer"
                >
                  <Calendar className="w-4 h-4 xl:w-5 xl:h-5 text-blue-600 dark:text-blue-400" />
                  <span>Book a Demo</span>
                </a>
              </div>

              {/* Trust Badges */}
              <div className="pt-4 xl:pt-6 flex flex-wrap items-center justify-center gap-5 xl:gap-8 text-xs sm:text-sm xl:text-base 2xl:text-lg text-slate-600 dark:text-slate-400 border-t border-slate-200/60 dark:border-slate-800/80 max-w-2xl lg:max-w-3xl xl:max-w-4xl 2xl:max-w-5xl mx-auto">
                <div className="flex items-center gap-1.5 xl:gap-2 font-medium">
                  <CheckCircle2 className="w-4 h-4 xl:w-5 xl:h-5 text-emerald-600 dark:text-emerald-400 shrink-0" />
                  <span>No paper rolls needed</span>
                </div>
                <div className="flex items-center gap-1.5 xl:gap-2 font-medium">
                  <CheckCircle2 className="w-4 h-4 xl:w-5 xl:h-5 text-emerald-600 dark:text-emerald-400 shrink-0" />
                  <span>Zero app download for buyers</span>
                </div>
                <div className="flex items-center gap-1.5 xl:gap-2 font-medium">
                  <CheckCircle2 className="w-4 h-4 xl:w-5 xl:h-5 text-emerald-600 dark:text-emerald-400 shrink-0" />
                  <span>100 starter operations trial</span>
                </div>
              </div>
            </div>

            {/* Interactive 3-Step Feature Demonstration Flow */}
            <div className="pt-4 xl:pt-6">
              <InteractiveFeatureFlow />
            </div>
          </div>
        </section>

        {/* Live Network Statistics Bar */}
        <LiveNetworkStats />

        {/* Meet Àjọkẹ́ — AI Voice Operator Showcase */}
        <section className="py-14 sm:py-20 xl:py-24 bg-slate-50 dark:bg-slate-950 border-b border-slate-200/80 dark:border-slate-800/80">
          <div className="max-w-[1920px] 2xl:max-w-[2400px] w-full mx-auto px-4 sm:px-6 lg:px-12 xl:px-16 2xl:px-20">
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-10 xl:p-12 shadow-xs grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-7 space-y-4">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 dark:bg-blue-950/60 border border-blue-200/80 dark:border-blue-800/60 text-xs font-bold text-blue-700 dark:text-blue-300 uppercase tracking-wider">
                  <Mic className="w-3.5 h-3.5" />
                  <span>Built-In AI Voice Operator</span>
                </span>
                <h2 className="text-2xl sm:text-3xl xl:text-4xl font-extrabold text-slate-900 dark:text-white font-display tracking-tight">
                  Tired of typing every sale and restock by hand? Just tell Àjọkẹ́.
                </h2>
                <p className="text-xs sm:text-sm xl:text-base text-slate-600 dark:text-slate-400 leading-relaxed max-w-2xl">
                  Built for busy CEOs, managers, and leads. Speak naturally in 10 languages — including English, Pidgin, Yorùbá, Igbo, Hausa, and Swahili — to record 1-shot sales, bulk-update branch inventory, transfer stock, log expenses, and check live store analytics. Voice is processed live and never stored.
                </p>
                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <Link
                    href="/features/ai-voice"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs sm:text-sm font-bold transition-colors shadow-xs"
                  >
                    <span>Explore Àjọkẹ́ AI Voice</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                  <Link
                    href="/pricing"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-800 dark:text-slate-200 text-xs sm:text-sm font-semibold transition-colors"
                  >
                    <span>Included on Every Plan</span>
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-5 space-y-3">
                {[
                  {
                    badge: "1-Shot Sale",
                    quote: "\"Mr. Bola bought 2 Basmati Rice by transfer, walk-in, spot handover.\"",
                    result: "Pre-fills cart, checks stock, ready for QR receipt",
                  },
                  {
                    badge: "Bulk Branch Restock",
                    quote: "\"Add 100 units each to all products in Lekki Store.\"",
                    result: "Queues entire branch in 1 command with 1-tap confirm",
                  },
                  {
                    badge: "Live CEO Intelligence",
                    quote: "\"Check Main Store for items under 50 stock and what we did today.\"",
                    result: "Instant live counts, stock value & daily recap",
                  },
                ].map((example) => (
                  <div
                    key={example.badge}
                    className="rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-4 space-y-1.5"
                  >
                    <span className="inline-block text-[10px] font-bold uppercase tracking-wider text-blue-700 dark:text-blue-400">
                      {example.badge}
                    </span>
                    <p className="text-xs sm:text-sm font-semibold text-slate-900 dark:text-white">
                      {example.quote}
                    </p>
                    <p className="text-[11px] text-emerald-700 dark:text-emerald-400 font-medium flex items-center gap-1.5">
                      <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                      <span>{example.result}</span>
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Core Pillars Section */}
        <section className="py-16 sm:py-24 xl:py-32 bg-white dark:bg-slate-900 border-b border-slate-200/80 dark:border-slate-800/80">
          <div className="max-w-[1920px] 2xl:max-w-[2400px] w-full mx-auto px-4 sm:px-6 lg:px-12 xl:px-16 2xl:px-20 space-y-12 xl:space-y-16">
            <div className="text-center max-w-2xl lg:max-w-3xl xl:max-w-4xl 2xl:max-w-5xl mx-auto space-y-2 xl:space-y-3">
              <span className="text-xs xl:text-sm font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/60 px-3 py-1 xl:px-4 xl:py-1.5 rounded-full border border-emerald-200 dark:border-emerald-800">
                Core Capabilities
              </span>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl xl:text-5xl 2xl:text-6xl font-extrabold text-slate-900 dark:text-white font-display tracking-tight">
                Engineered for Modern Retail &amp; Commerce
              </h2>
              <p className="text-xs sm:text-sm lg:text-base xl:text-lg 2xl:text-xl text-slate-600 dark:text-slate-400 leading-relaxed">
                Everything you need to issue digital sales slips, track customer balances, dispatch goods safely, manage vendor debt, and supervise your team.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 xl:gap-8">
              {/* Pillar 1: Smart QR Receipts & Digital Sales Book */}
              <div className="bg-slate-50 dark:bg-slate-950/70 border border-slate-200 dark:border-slate-800 rounded-3xl p-5 sm:p-7 xl:p-8 space-y-5 flex flex-col justify-between shadow-2xs hover:border-slate-300 dark:hover:border-slate-700 transition-all">
                <div className="space-y-4">
                  <div className="w-11 h-11 xl:w-13 xl:h-13 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex items-center justify-center text-emerald-600 dark:text-emerald-400 shadow-2xs">
                    <Receipt className="w-6 h-6 xl:w-7 xl:h-7" />
                  </div>
                  <div>
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200/80 dark:border-emerald-800/60 text-[10px] sm:text-[11px] xl:text-xs font-bold text-emerald-700 dark:text-emerald-400 uppercase tracking-wider">
                      Digital Sales Book
                    </span>
                    <h3 className="text-base sm:text-lg xl:text-xl font-bold text-slate-900 dark:text-white font-display mt-1.5">
                      Smart QR Receipts
                    </h3>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                    Build baskets in seconds on any phone or PC. Issue scannable QR receipts, record payments, and maintain customer debtor ledgers.
                  </p>
                  <ul className="space-y-2 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
                    <li className="flex items-center gap-2">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-600 shrink-0" />
                      <span>Instant QR scan &amp; PDF receipt download</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-600 shrink-0" />
                      <span>Debtor balance &amp; partial settlement tracking</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-600 shrink-0" />
                      <span>Quick-pick item presets &amp; autocomplete</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-600 shrink-0" />
                      <span>Audit-safe voiding with mandatory reasons</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-600 shrink-0" />
                      <span>Works offline &amp; auto-syncs to the cloud</span>
                    </li>
                  </ul>
                </div>
                <div className="pt-4 border-t border-slate-200/80 dark:border-slate-800">
                  <a
                    href={salesBookUrl}
                    className="text-xs sm:text-sm font-bold text-emerald-600 dark:text-emerald-400 hover:underline inline-flex items-center gap-1"
                  >
                    Open Digital Sales Book →
                  </a>
                </div>
              </div>

              {/* Pillar 2: Multi-Branch Inventory & Stock Control */}
              <div className="bg-slate-50 dark:bg-slate-950/70 border border-slate-200 dark:border-slate-800 rounded-3xl p-5 sm:p-7 xl:p-8 space-y-5 flex flex-col justify-between shadow-2xs hover:border-slate-300 dark:hover:border-slate-700 transition-all">
                <div className="space-y-4">
                  <div className="w-11 h-11 xl:w-13 xl:h-13 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex items-center justify-center text-teal-600 dark:text-teal-400 shadow-2xs">
                    <Boxes className="w-6 h-6 xl:w-7 xl:h-7" />
                  </div>
                  <div>
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-teal-50 dark:bg-teal-950/60 border border-teal-200/80 dark:border-teal-800/60 text-[10px] sm:text-[11px] xl:text-xs font-bold text-teal-700 dark:text-teal-400 uppercase tracking-wider">
                      Stock Management
                    </span>
                    <h3 className="text-base sm:text-lg xl:text-xl font-bold text-slate-900 dark:text-white font-display mt-1.5">
                      Multi-Branch Inventory
                    </h3>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                    Track catalog SKUs and branch stock levels in real time. Counter checkouts auto-deplete inventory, and voided sales auto-restore stock.
                  </p>
                  <ul className="space-y-2 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
                    <li className="flex items-center gap-2">
                      <span className="h-1.5 w-1.5 rounded-full bg-teal-600 shrink-0" />
                      <span>Real-time sales register stock auto-depletion</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="h-1.5 w-1.5 rounded-full bg-teal-600 shrink-0" />
                      <span>Inter-branch stock transfers with TRF reference</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="h-1.5 w-1.5 rounded-full bg-teal-600 shrink-0" />
                      <span>Inbound supplier restocking &amp; audit adjustments</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="h-1.5 w-1.5 rounded-full bg-teal-600 shrink-0" />
                      <span>Low-stock alerts &amp; branch-isolated stock lock</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="h-1.5 w-1.5 rounded-full bg-teal-600 shrink-0" />
                      <span>Periodic inventory PDF reports (Daily, Weekly, Monthly, Yearly)</span>
                    </li>
                  </ul>
                </div>
                <div className="pt-4 border-t border-slate-200/80 dark:border-slate-800">
                  <a
                    href={inventoryUrl}
                    className="text-xs sm:text-sm font-bold text-teal-600 dark:text-teal-400 hover:underline inline-flex items-center gap-1"
                  >
                    Manage Inventory →
                  </a>
                </div>
              </div>

              {/* Pillar 3: Tracked Shipments & Dispatch */}
              <div className="bg-slate-50 dark:bg-slate-950/70 border border-slate-200 dark:border-slate-800 rounded-3xl p-5 sm:p-7 xl:p-8 space-y-5 flex flex-col justify-between shadow-2xs hover:border-slate-300 dark:hover:border-slate-700 transition-all">
                <div className="space-y-4">
                  <div className="w-11 h-11 xl:w-13 xl:h-13 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex items-center justify-center text-blue-600 dark:text-blue-400 shadow-2xs">
                    <Truck className="w-6 h-6 xl:w-7 xl:h-7" />
                  </div>
                  <div>
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-blue-50 dark:bg-blue-950/60 border border-blue-200/80 dark:border-blue-800/60 text-[10px] sm:text-[11px] xl:text-xs font-bold text-blue-600 dark:text-blue-400 uppercase tracking-wider">
                      Forward &amp; Reverse Logistics
                    </span>
                    <h3 className="text-base sm:text-lg xl:text-xl font-bold text-slate-900 dark:text-white font-display mt-1.5">
                      Tracked Shipments &amp; Returns
                    </h3>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                    Connect orders to tracked dispatches. Dual-layer QR labels and scratch-off PINs verify handovers, with end-to-end custody tracking for doorstep disputes and returns.
                  </p>
                  <ul className="space-y-2 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
                    <li className="flex items-center gap-2">
                      <span className="h-1.5 w-1.5 rounded-full bg-blue-600 shrink-0" />
                      <span>Custom dispatch stickers with WhatsApp &amp; Facebook QRs</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="h-1.5 w-1.5 rounded-full bg-blue-600 shrink-0" />
                      <span>10-up A4 batch sheet printing &amp; scratch-off PIN labels</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="h-1.5 w-1.5 rounded-full bg-blue-600 shrink-0" />
                      <span>Doorstep dispute filing with review confirmation</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="h-1.5 w-1.5 rounded-full bg-blue-600 shrink-0" />
                      <span>Return rider custody &amp; store arrival verification</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="h-1.5 w-1.5 rounded-full bg-blue-600 shrink-0" />
                      <span>Automated dispute settlement (refund &amp; restock or re-dispatch)</span>
                    </li>
                  </ul>
                </div>
                <div className="pt-4 border-t border-slate-200/80 dark:border-slate-800">
                  <a
                    href={shipmentsUrl}
                    className="text-xs sm:text-sm font-bold text-blue-600 dark:text-blue-400 hover:underline inline-flex items-center gap-1"
                  >
                    Open Shipments Hub →
                  </a>
                </div>
              </div>

              {/* Pillar 4: Staff & Multi-Branch Management */}
              <div className="bg-slate-50 dark:bg-slate-950/70 border border-slate-200 dark:border-slate-800 rounded-3xl p-5 sm:p-7 xl:p-8 space-y-5 flex flex-col justify-between shadow-2xs hover:border-slate-300 dark:hover:border-slate-700 transition-all">
                <div className="space-y-4">
                  <div className="w-11 h-11 xl:w-13 xl:h-13 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex items-center justify-center text-slate-700 dark:text-slate-300 shadow-2xs">
                    <Users className="w-6 h-6 xl:w-7 xl:h-7" />
                  </div>
                  <div>
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-[10px] sm:text-[11px] xl:text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider">
                      Multi-User Roles
                    </span>
                    <h3 className="text-base sm:text-lg xl:text-xl font-bold text-slate-900 dark:text-white font-display mt-1.5">
                      Staff &amp; Branch Controls
                    </h3>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                    Scale across retail stores. Invite branch managers and sales reps via email with 6-digit PIN logins, with Free tier HQ staff pilot and role-scoped privacy boundaries.
                  </p>
                  <ul className="space-y-2 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
                    <li className="flex items-center gap-2">
                      <span className="h-1.5 w-1.5 rounded-full bg-slate-600 shrink-0" />
                      <span>Free tier pilot: 1 Manager or Sales Rep at Main Store</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="h-1.5 w-1.5 rounded-full bg-slate-600 shrink-0" />
                      <span>Role-scoped privacy: staff only see their own records; CEO sees all</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="h-1.5 w-1.5 rounded-full bg-slate-600 shrink-0" />
                      <span>Multi-branch sales tracking &amp; staff tagging</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="h-1.5 w-1.5 rounded-full bg-slate-600 shrink-0" />
                      <span>Fast PIN logins without complex passwords</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="h-1.5 w-1.5 rounded-full bg-slate-600 shrink-0" />
                      <span>Permanent actor audit stamps on transactions</span>
                    </li>
                  </ul>
                </div>
                <div className="pt-4 border-t border-slate-200/80 dark:border-slate-800">
                  <a
                    href={teamUrl}
                    className="text-xs sm:text-sm font-bold text-slate-700 dark:text-slate-300 hover:underline inline-flex items-center gap-1"
                  >
                    Manage Team &amp; Branches →
                  </a>
                </div>
              </div>

              {/* Pillar 5: Vendor Directory & Accounts Payable (AP) */}
              <div className="bg-slate-50 dark:bg-slate-950/70 border border-slate-200 dark:border-slate-800 rounded-3xl p-5 sm:p-7 xl:p-8 space-y-5 flex flex-col justify-between shadow-2xs hover:border-slate-300 dark:hover:border-slate-700 transition-all">
                <div className="space-y-4">
                  <div className="w-11 h-11 xl:w-13 xl:h-13 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex items-center justify-center text-blue-700 dark:text-blue-400 shadow-2xs">
                    <Building2 className="w-6 h-6 xl:w-7 xl:h-7" />
                  </div>
                  <div>
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-blue-50 dark:bg-blue-950/60 border border-blue-200/80 dark:border-blue-800/60 text-[10px] sm:text-[11px] xl:text-xs font-bold text-blue-700 dark:text-blue-400 uppercase tracking-wider">
                      Accounts Payable
                    </span>
                    <h3 className="text-base sm:text-lg xl:text-xl font-bold text-slate-900 dark:text-white font-display mt-1.5">
                      Vendors &amp; AP Suite
                    </h3>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                    Manage supplier profiles, record purchase bills, track outstanding debt with 30/60/90+ day aging buckets, and compare prices across vendors.
                  </p>
                  <ul className="space-y-2 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
                    <li className="flex items-center gap-2">
                      <span className="h-1.5 w-1.5 rounded-full bg-blue-600 shrink-0" />
                      <span>Full vendor directory with bank remittance copy</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="h-1.5 w-1.5 rounded-full bg-blue-600 shrink-0" />
                      <span>Purchase bills with auto-stock replenishment</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="h-1.5 w-1.5 rounded-full bg-blue-600 shrink-0" />
                      <span>30/60/90+ day overdue debt maturity reports</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="h-1.5 w-1.5 rounded-full bg-blue-600 shrink-0" />
                      <span>Multi-supplier SKU price comparison matrix</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="h-1.5 w-1.5 rounded-full bg-blue-600 shrink-0" />
                      <span>3-month supplier spend analytics &amp; partial settlement</span>
                    </li>
                  </ul>
                </div>
                <div className="pt-4 border-t border-slate-200/80 dark:border-slate-800">
                  <a
                    href={vendorsUrl}
                    className="text-xs sm:text-sm font-bold text-blue-700 dark:text-blue-400 hover:underline inline-flex items-center gap-1"
                  >
                    Manage Vendors &amp; AP →
                  </a>
                </div>
              </div>
            </div>

            {/* Dedicated Real-World Commerce Visual Showcase */}
            <div className="pt-8 xl:pt-12 border-t border-slate-200/80 dark:border-slate-800/80 space-y-8 xl:space-y-12">
              <div className="text-center max-w-2xl lg:max-w-3xl xl:max-w-4xl 2xl:max-w-5xl mx-auto space-y-2 xl:space-y-3">
                <span className="text-xs xl:text-sm font-bold uppercase tracking-wider text-blue-700 dark:text-blue-400 bg-blue-50 dark:bg-blue-950/60 px-3 py-1 xl:px-4 xl:py-1.5 rounded-full border border-blue-200 dark:border-blue-800">
                  Real-World Commerce
                </span>
                <h3 className="text-xl sm:text-2xl lg:text-3xl xl:text-4xl 2xl:text-5xl font-extrabold text-slate-900 dark:text-white font-display tracking-tight">
                  From Countertop to Customer Doorstep
                </h3>
                <p className="text-xs sm:text-sm lg:text-base xl:text-lg 2xl:text-xl text-slate-600 dark:text-slate-400">
                  SellerPadi bridges physical store counters and parcel deliveries with tamperproof digital verification.
                </p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 xl:gap-12 items-stretch">
                {/* Showcase 1: Digital Sales Book Checkout */}
                <div className="bg-slate-50 dark:bg-slate-950/70 border border-slate-200 dark:border-slate-800 rounded-3xl overflow-hidden shadow-2xs hover:border-slate-300 dark:hover:border-slate-700 transition-all flex flex-col justify-between">
                  <div className="relative w-full aspect-video bg-slate-100 dark:bg-slate-900 border-b border-slate-200/80 dark:border-slate-800">
                    <Image
                      src="/images/retail_pos_counter.jpg"
                      alt="Customer scanning digital QR receipt on tablet at modern boutique checkout"
                      fill
                      className="object-cover"
                      sizes="(max-width: 1024px) 100vw, 50vw"
                    />
                  </div>
                  <div className="p-5 sm:p-8 xl:p-10 2xl:p-12 space-y-4 xl:space-y-5">
                    <div className="space-y-1.5">
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200/80 dark:border-emerald-800/60 text-[10px] sm:text-[11px] xl:text-xs 2xl:text-sm font-bold text-emerald-700 dark:text-emerald-400 uppercase tracking-wider">
                        In-Store Experience
                      </span>
                      <h4 className="text-base sm:text-lg xl:text-2xl 2xl:text-3xl font-bold text-slate-900 dark:text-white font-display wrap-break-word">
                        Zero Printer Clutter. Instant QR Receipts.
                      </h4>
                    </div>
                    <p className="text-xs sm:text-sm xl:text-base 2xl:text-lg text-slate-600 dark:text-slate-400 leading-relaxed">
                      Customers scan their verified receipt directly from your counter screen on their phone camera. No paper jams, no expensive ink rolls, and zero app downloads required.
                    </p>
                    <div className="pt-2">
                      <a
                        href={salesBookUrl}
                        className="text-xs sm:text-sm xl:text-base 2xl:text-lg font-bold text-emerald-600 dark:text-emerald-400 hover:underline inline-flex items-center gap-1.5"
                      >
                        <span>Open Digital Sales Book</span>
                        <ArrowRight className="w-3.5 h-3.5 xl:w-4 xl:h-4" />
                      </a>
                    </div>
                  </div>
                </div>

                {/* Showcase 2: Package Dispatch & Delivery */}
                <div className="bg-slate-50 dark:bg-slate-950/70 border border-slate-200 dark:border-slate-800 rounded-3xl overflow-hidden shadow-2xs hover:border-slate-300 dark:hover:border-slate-700 transition-all flex flex-col justify-between">
                  <div className="relative w-full aspect-video bg-slate-100 dark:bg-slate-900 border-b border-slate-200/80 dark:border-slate-800">
                    <Image
                      src="/images/package_dispatch_label.jpg"
                      alt="Package dispatch rider standing by delivery motorcycle holding parcel with dual-layer QR label"
                      fill
                      className="object-cover"
                      sizes="(max-width: 1024px) 100vw, 50vw"
                    />
                  </div>
                  <div className="p-5 sm:p-8 xl:p-10 2xl:p-12 space-y-4 xl:space-y-5">
                    <div className="space-y-1.5">
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-blue-50 dark:bg-blue-950/60 border border-blue-200/80 dark:border-blue-800/60 text-[10px] sm:text-[11px] xl:text-xs 2xl:text-sm font-bold text-blue-600 dark:text-blue-400 uppercase tracking-wider">
                        Logistics Protection
                      </span>
                      <h4 className="text-base sm:text-lg xl:text-2xl 2xl:text-3xl font-bold text-slate-900 dark:text-white font-display wrap-break-word">
                        Branded Dispatch Stickers. Secret Handover PINs.
                      </h4>
                    </div>
                    <p className="text-xs sm:text-sm xl:text-base 2xl:text-lg text-slate-600 dark:text-slate-400 leading-relaxed">
                      Affix custom branded retail stickers and dual-layer QR labels to packages. Customers re-order instantly via direct WhatsApp &amp; Facebook QRs, secret scratch-off PINs secure handovers, and doorstep disputes trigger transparent reverse logistics.
                    </p>
                    <div className="pt-2">
                      <a
                        href={shipmentsUrl}
                        className="text-xs sm:text-sm xl:text-base 2xl:text-lg font-bold text-blue-600 dark:text-blue-400 hover:underline inline-flex items-center gap-1.5"
                      >
                        <span>Open Shipments Hub</span>
                        <ArrowRight className="w-3.5 h-3.5 xl:w-4 xl:h-4" />
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Feature Highlights Grid */}
        <section className="py-16 sm:py-24 xl:py-32 bg-slate-50/60 dark:bg-slate-950/40">
          <div className="max-w-[1920px] 2xl:max-w-[2400px] w-full mx-auto px-4 sm:px-6 lg:px-12 xl:px-16 2xl:px-20 space-y-10 xl:space-y-14">
            <div className="text-center max-w-2xl lg:max-w-3xl xl:max-w-4xl 2xl:max-w-5xl mx-auto space-y-2 xl:space-y-3">
              <h2 className="text-2xl sm:text-3xl lg:text-4xl xl:text-5xl 2xl:text-6xl font-bold text-slate-900 dark:text-white font-display">
                Built for High Trust, Speed and Simplicity
              </h2>
              <p className="text-xs sm:text-sm lg:text-base xl:text-lg 2xl:text-xl text-slate-600 dark:text-slate-400">
                SellerPadi removes the friction of old commerce software with zero app requirements and transparent operational quotas.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 xl:gap-8">
              <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl xl:rounded-3xl p-6 xl:p-8 2xl:p-10 space-y-3 xl:space-y-4 shadow-2xs">
                <div className="p-2.5 xl:p-3.5 bg-blue-50 dark:bg-blue-950/60 rounded-xl xl:rounded-2xl w-max text-blue-600 dark:text-blue-400">
                  <Smartphone className="w-5 h-5 xl:w-7 xl:h-7" />
                </div>
                <h3 className="text-base xl:text-xl 2xl:text-2xl font-bold text-slate-900 dark:text-white font-display">
                  Zero App Download
                </h3>
                <p className="text-xs sm:text-sm xl:text-base 2xl:text-lg text-slate-600 dark:text-slate-400 leading-relaxed">
                  Both your buyers and delivery riders scan QR receipts and dispatches instantly in standard mobile browsers.
                </p>
              </div>

              <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl xl:rounded-3xl p-6 xl:p-8 2xl:p-10 space-y-3 xl:space-y-4 shadow-2xs">
                <div className="p-2.5 xl:p-3.5 bg-emerald-50 dark:bg-emerald-950/60 rounded-xl xl:rounded-2xl w-max text-emerald-600 dark:text-emerald-400">
                  <ShieldCheck className="w-5 h-5 xl:w-7 xl:h-7" />
                </div>
                <h3 className="text-base xl:text-xl 2xl:text-2xl font-bold text-slate-900 dark:text-white font-display">
                  Tamperproof Proof
                </h3>
                <p className="text-xs sm:text-sm xl:text-base 2xl:text-lg text-slate-600 dark:text-slate-400 leading-relaxed">
                  Every receipt and shipment is certified with unique tracking codes, ensuring sales slips and handovers cannot be forged.
                </p>
              </div>

              <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl xl:rounded-3xl p-6 xl:p-8 2xl:p-10 space-y-3 xl:space-y-4 shadow-2xs">
                <div className="p-2.5 xl:p-3.5 bg-teal-50 dark:bg-teal-950/60 rounded-xl xl:rounded-2xl w-max text-teal-600 dark:text-teal-400">
                  <Building2 className="w-5 h-5 xl:w-7 xl:h-7" />
                </div>
                <h3 className="text-base xl:text-xl 2xl:text-2xl font-bold text-slate-900 dark:text-white font-display">
                  Multi-Branch Sync
                </h3>
                <p className="text-xs sm:text-sm xl:text-base 2xl:text-lg text-slate-600 dark:text-slate-400 leading-relaxed">
                  Supervise sales across all store locations in real time while keeping staff access locked to their respective branch.
                </p>
              </div>
            </div>

            {/* Partner Program Showcase Banner */}
            <div className="mt-8 xl:mt-12 bg-linear-to-br from-blue-900 via-slate-900 to-slate-950 text-white rounded-2xl xl:rounded-3xl p-6 sm:p-8 xl:p-12 2xl:p-16 border border-blue-800/60 shadow-xl relative overflow-hidden flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 xl:gap-10">
              <div className="space-y-3 max-w-2xl relative z-10">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-blue-500/20 text-blue-300 border border-blue-400/30">
                  <Handshake className="w-3.5 h-3.5" />
                  <span>Partner &amp; Affiliate Program</span>
                </div>
                <h3 className="text-xl sm:text-2xl xl:text-3xl 2xl:text-4xl font-extrabold font-display tracking-tight text-white leading-tight">
                  Earn 20% Recurring Share on Every Merchant Referral
                </h3>
                <p className="text-xs sm:text-sm xl:text-base text-blue-100/80 leading-relaxed font-normal">
                  Introduce retail stores, supermarkets, pharmacies, boutiques, and logistics couriers to SellerPadi. Your referrals get 20% off their first subscription, and you earn 20% recurring commission on every renewal for 24 full months.
                </p>
                <div className="pt-1 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs sm:text-sm text-blue-200">
                  <span className="flex items-center gap-1.5 font-medium">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                    2-Year Revenue Lock
                  </span>
                  <span className="flex items-center gap-1.5 font-medium">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                    Real-Time Commission Tracking
                  </span>
                  <span className="flex items-center gap-1.5 font-medium">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                    {userCurrency
                      ? (userCurrency.currency === "NGN" || userCurrency.countryCode === "NG"
                          ? "Direct Bank Payouts"
                          : "Hyperlane Stablecoin Payouts")
                      : "Bank & Stablecoin Payouts"}
                  </span>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0 relative z-10 w-full lg:w-auto">
                <a
                  href={PARTNERS_BASE_URL}
                  className="bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs sm:text-sm xl:text-base py-3 px-5 xl:py-4 xl:px-6 rounded-xl transition-all shadow-xs inline-flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>Become a Partner</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
                <a
                  href={partnerPortalUrl}
                  className="bg-white/10 hover:bg-white/15 border border-white/20 text-white font-semibold text-xs sm:text-sm xl:text-base py-3 px-5 xl:py-4 xl:px-6 rounded-xl transition-all inline-flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>Partner Portal Login</span>
                </a>
              </div>
            </div>

            {/* Bottom Callout Banner */}
            <div className="mt-8 xl:mt-12 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl xl:rounded-3xl p-6 sm:p-8 xl:p-12 2xl:p-16 flex flex-col sm:flex-row items-center justify-between gap-5 xl:gap-8 shadow-2xs">
              <div className="space-y-1 text-center sm:text-left">
                <h3 className="text-base sm:text-lg xl:text-2xl 2xl:text-3xl font-bold text-slate-900 dark:text-white font-display">
                  Start with 100 free operations trial
                </h3>
                <p className="text-xs sm:text-sm xl:text-base 2xl:text-lg text-slate-600 dark:text-slate-400">
                  Free starter trial for modern stores. Scale up with predictable tiers and {overageText}.
                </p>
              </div>
              <div className="flex items-center gap-3 shrink-0">
                <Link
                  href="/pricing"
                  className="bg-blue-600 hover:bg-blue-500 text-white text-xs xl:text-base 2xl:text-lg font-bold py-3 px-5 xl:py-4.5 xl:px-8 2xl:py-5 2xl:px-10 rounded-xl xl:rounded-2xl transition-all shadow-xs inline-flex items-center gap-1.5 xl:gap-2 cursor-pointer"
                >
                  <span>View Pricing Plans</span>
                  <ArrowRight className="w-3.5 h-3.5 xl:w-5 xl:h-5" />
                </Link>
              </div>
            </div>
          </div>
        </section>
      </div>

      <Footer />
    </div>
  );
}
