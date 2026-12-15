import type { Metadata } from "next";
import { sharedOpenGraph } from "@/lib/metadata";

export const metadata: Metadata = {
  title: "Partnership Program — Earn 20% Recurring Commission",
  description:
    "Partner with SellerPadi and earn 20% recurring monthly commission on store subscriptions for up to 24 months. Empower local and international retailers with modern sales tools.",
  openGraph: {
    ...sharedOpenGraph,
    title: "Partnership Program — Earn 20% Recurring Commission | SellerPadi",
    description:
      "Partner with SellerPadi and earn 20% recurring monthly commission on store subscriptions for up to 24 months. Empower local and international retailers with modern sales tools.",
    url: "/partners",
  },
  twitter: {
    card: "summary_large_image",
    title: "Partnership Program — Earn 20% Recurring Commission | SellerPadi",
    description:
      "Partner with SellerPadi and earn 20% recurring monthly commission on store subscriptions for up to 24 months.",
  },
};

export default function PartnersLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
