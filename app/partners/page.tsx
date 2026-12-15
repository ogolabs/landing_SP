"use client";

import React, { useState, useEffect } from "react";
import {
  Percent,
  Clock,
  ShieldCheck,
  ArrowRight,
  Calculator,
  Handshake,
} from "lucide-react";
import Header from "@/components/Header/Header";
import Footer from "@/components/Footer/Footer";
import {
  detectUserCurrency,
  UserCurrencyInfo,
  PLAN_TIERS,
} from "@/lib/currency";
import { APP_BASE_URL, PARTNERS_BASE_URL } from "@/lib/config";

export default function PartnersPublicPage() {
  const [userCurrency, setUserCurrency] = useState<UserCurrencyInfo | null>(null);
  const [storesCount, setStoresCount] = useState<number>(20);
  const [selectedPlanTier, setSelectedPlanTier] = useState<
    "starter_500" | "growth_1000" | "business_2500" | "scale_5000"
  >("business_2500");
  const [isRegistrationOpen, setIsRegistrationOpen] = useState(true);
  const [isConfigLoading, setIsConfigLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;

    detectUserCurrency().then((info) => {
      if (isMounted) setUserCurrency(info);
    });

    fetch(`${APP_BASE_URL}/api/partners/config`)
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (isMounted && data) {
          const isOpen =
            typeof data.config?.partnerRegistrationOpen === "boolean"
              ? data.config.partnerRegistrationOpen
              : typeof data.partnerRegistrationOpen === "boolean"
              ? data.partnerRegistrationOpen
              : true;
          setIsRegistrationOpen(isOpen);
        }
      })
      .catch(() => {
        // Fall back gracefully to registration open
      })
      .finally(() => {
        if (isMounted) setIsConfigLoading(false);
      });

    return () => {
      isMounted = false;
    };
  }, []);

  const isNigeria =
    userCurrency?.currency === "NGN" || userCurrency?.countryCode === "NG";
  const plan = PLAN_TIERS[selectedPlanTier] || PLAN_TIERS.business_2500;
  const currencySymbol = isNigeria ? "₦" : "$";
  const monthlyPrice = isNigeria ? plan.ngnMonthly : plan.usdMonthly;
  const commissionPerStoreMonthly = monthlyPrice * 0.2; // 20%
  const totalMonthlyEarnings =
    Math.round(commissionPerStoreMonthly * storesCount * 100) / 100;
  const total2YearEarnings =
    Math.round(totalMonthlyEarnings * 24 * 100) / 100;

  const partnerJoinUrl = `${PARTNERS_BASE_URL}/join`;
  const partnerDashboardUrl = `${PARTNERS_BASE_URL}/dashboard`;

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#0B1220] text-slate-900 dark:text-slate-100 flex flex-col selection:bg-blue-600 selection:text-white">
      <Header />

      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 py-12 space-y-16">
        {/* HERO SECTION */}
        <section className="text-center max-w-3xl mx-auto space-y-6 pt-6">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-semibold bg-blue-100 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-800">
            <Handshake className="w-3.5 h-3.5" />
            SellerPadi Partnership Program
          </div>

          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-tight">
            Earn <span className="text-blue-600 dark:text-blue-400">20% Recurring Share</span> for 2 Full Years
          </h1>

          <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
            Recommend SellerPadi to retailers, supermarkets, dispatch networks, and social vendors.
            They get <strong className="text-slate-900 dark:text-white">20% off</strong> their first subscription, and you earn
            <strong className="text-slate-900 dark:text-white"> 20% passive revenue</strong> on every renewal for 24 months.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
            <a
              href={partnerJoinUrl}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 sm:px-6 py-2.5 sm:py-3 rounded-xl font-bold text-xs sm:text-sm bg-blue-600 hover:bg-blue-700 text-white shadow-xs transition-colors"
            >
              {isConfigLoading
                ? "Partner Application"
                : isRegistrationOpen
                ? "Become a Partner"
                : "Applications Paused"}
              <ArrowRight className="w-4 h-4" />
            </a>
            <a
              href={partnerDashboardUrl}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 sm:px-6 py-2.5 sm:py-3 rounded-xl font-semibold text-xs sm:text-sm border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200 transition-colors"
            >
              Partner Portal Login
            </a>
          </div>
        </section>

        {/* KEY HIGHLIGHTS */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/60 shadow-xs space-y-3">
            <div className="w-10 h-10 rounded-xl bg-blue-100 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400 flex items-center justify-center font-bold">
              <Clock className="w-5 h-5" />
            </div>
            <h3 className="text-base font-bold text-slate-900 dark:text-white">2-Year Revenue Lock</h3>
            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
              Most software programs pay for only 30 or 90 days. SellerPadi keeps paying you 20% on every monthly or yearly renewal for a full 24 months.
            </p>
          </div>

          <div className="p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/60 shadow-xs space-y-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-100 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 flex items-center justify-center font-bold">
              <Percent className="w-5 h-5" />
            </div>
            <h3 className="text-base font-bold text-slate-900 dark:text-white">20% Buyer Incentive</h3>
            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
              Your referrals save 20% on their first 3 monthly payments (or 1st full year on annual plans), giving merchants a real reason to use your promo code.
            </p>
          </div>

          <div className="p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/60 shadow-xs space-y-3">
            <div className="w-10 h-10 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 flex items-center justify-center font-bold">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <h3 className="text-base font-bold text-slate-900 dark:text-white">
              {isNigeria ? "Direct Local Bank Payouts" : "Fast International Payouts"}
            </h3>
            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
              {isNigeria
                ? "Request a payout whenever your balance reaches ₦5,000. Funds are transferred straight into your verified Nigerian bank account."
                : "Request a payout whenever your balance reaches $25. Rewards are disbursed directly to your verified payout destination."}
            </p>
          </div>
        </section>

        {/* EARNINGS CALCULATOR */}
        <section
          id="calculator"
          className="p-6 sm:p-10 rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-xs space-y-8 scroll-mt-24"
        >
          <div className="text-center max-w-xl mx-auto space-y-2">
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-600 dark:text-blue-400 uppercase tracking-wider">
              <Calculator className="w-4 h-4" />
              Earnings Estimator
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
              See How Much You Can Earn
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
              Adjust the slider and tier to calculate your recurring passive income over 2 years.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div className="space-y-6">
              <div>
                <div className="flex justify-between items-center text-sm font-semibold mb-2">
                  <span className="text-slate-700 dark:text-slate-300">Merchants You Refer</span>
                  <span className="text-blue-600 dark:text-blue-400 font-bold text-base">
                    {storesCount} Stores
                  </span>
                </div>
                <input
                  type="range"
                  min="2"
                  max="100"
                  step="1"
                  value={storesCount}
                  onChange={(e) => setStoresCount(Number(e.target.value))}
                  className="w-full accent-blue-600 cursor-pointer"
                />
                <div className="flex justify-between text-[11px] text-slate-400 mt-1">
                  <span>2 stores</span>
                  <span>50 stores</span>
                  <span>100 stores</span>
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">
                  Average Store Subscription Plan
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {(
                    [
                      {
                        id: "starter_500" as const,
                        label: "Starter",
                        price: isNigeria ? "₦1,000" : "$2.01",
                      },
                      {
                        id: "growth_1000" as const,
                        label: "Growth",
                        price: isNigeria ? "₦2,000" : "$3.03",
                      },
                      {
                        id: "business_2500" as const,
                        label: "Business",
                        price: isNigeria ? "₦5,000" : "$6.07",
                      },
                      {
                        id: "scale_5000" as const,
                        label: "Scale",
                        price: isNigeria ? "₦10,000" : "$11.14",
                      },
                    ]
                  ).map((tier) => (
                    <button
                      key={tier.id}
                      type="button"
                      onClick={() => setSelectedPlanTier(tier.id)}
                      className={`p-3 rounded-xl border text-center transition-all cursor-pointer ${
                        selectedPlanTier === tier.id
                          ? "border-blue-600 bg-blue-50 dark:bg-blue-950/40 text-blue-600 dark:text-blue-300 font-bold ring-2 ring-blue-500/20"
                          : "border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/40 text-slate-600 dark:text-slate-400"
                      }`}
                    >
                      <div className="text-xs">{tier.label}</div>
                      <div className="text-xs font-semibold mt-0.5">{tier.price}/mo</div>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="p-6 rounded-2xl bg-blue-600 dark:bg-slate-800 border border-blue-500 dark:border-slate-700 text-white space-y-6 shadow-xs">
              <div>
                <div className="text-xs uppercase font-bold tracking-wider text-blue-100 dark:text-slate-400">
                  Estimated Monthly Passive Income
                </div>
                <div className="text-3xl sm:text-4xl font-extrabold mt-1">
                  {currencySymbol}
                  {totalMonthlyEarnings.toLocaleString()}{" "}
                  <span className="text-base font-normal text-blue-100 dark:text-slate-400">
                    / month
                  </span>
                </div>
              </div>

              <div className="pt-4 border-t border-blue-400/30 dark:border-slate-700">
                <div className="text-xs uppercase font-bold tracking-wider text-blue-100 dark:text-slate-400">
                  Total Projected Revenue (24 Months)
                </div>
                <div className="text-2xl sm:text-3xl font-extrabold mt-1 text-emerald-300 dark:text-emerald-400">
                  {currencySymbol}
                  {total2YearEarnings.toLocaleString()}
                </div>
                <p className="text-xs text-blue-100 dark:text-slate-400 mt-2">
                  Assuming your {storesCount} referred stores remain active subscribers.
                </p>
              </div>

              <a
                href={partnerJoinUrl}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 sm:py-3 rounded-xl font-bold text-xs sm:text-sm bg-white text-blue-600 hover:bg-slate-100 transition-colors shadow-xs"
              >
                Claim Your Partner Link
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </section>

        {/* HOW IT WORKS */}
        <section id="how-it-works" className="space-y-8 scroll-mt-24">
          <div className="text-center max-w-xl mx-auto">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
              Three Simple Steps to Start
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-3 shadow-xs">
              <span className="w-8 h-8 rounded-full bg-blue-600 text-white font-extrabold flex items-center justify-center text-sm">
                1
              </span>
              <h3 className="font-bold text-base text-slate-900 dark:text-white">
                Sign Up &amp; Accept Terms
              </h3>
              <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
                Register on the partner portal, accept the partnership agreement, and configure your preferred payout account.
              </p>
            </div>

            <div className="p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-3 shadow-xs">
              <span className="w-8 h-8 rounded-full bg-blue-600 text-white font-extrabold flex items-center justify-center text-sm">
                2
              </span>
              <h3 className="font-bold text-base text-slate-900 dark:text-white">
                Share Your Link &amp; Promo Code
              </h3>
              <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
                Share your personalized tracking link (with 60-day cookie window) or promo code with merchants. They get an instant 20% discount.
              </p>
            </div>

            <div className="p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-3 shadow-xs">
              <span className="w-8 h-8 rounded-full bg-blue-600 text-white font-extrabold flex items-center justify-center text-sm">
                3
              </span>
              <h3 className="font-bold text-base text-slate-900 dark:text-white">
                Collect 20% for 2 Years
              </h3>
              <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
                Every time your referred merchants renew their plan, 20% is credited to your partner wallet. Request a payout whenever ready.
              </p>
            </div>
          </div>
        </section>

        {/* CTA CARD */}
        <section className="p-8 sm:p-12 rounded-3xl bg-slate-900 dark:bg-slate-900 text-white text-center space-y-6 border border-slate-800 shadow-xs">
          <h2 className="text-2xl sm:text-4xl font-extrabold">
            Ready to Partner with SellerPadi?
          </h2>
          <p className="max-w-xl mx-auto text-sm sm:text-base text-slate-300">
            Join dispatch riders, business trainers, retail consultants, and merchant owners earning monthly passive income.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <a
              href={partnerJoinUrl}
              className="px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 font-bold text-sm text-white shadow-xs transition-colors"
            >
              Register as a Partner
            </a>
            <a
              href={partnerDashboardUrl}
              className="px-6 py-3 rounded-xl border border-slate-700 hover:bg-slate-800 font-semibold text-sm text-slate-200 transition-colors"
            >
              Sign In to Partner Portal
            </a>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
