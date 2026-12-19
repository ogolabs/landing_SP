import type { Metadata } from "next";
import { sharedOpenGraph } from "@/lib/metadata";

export const metadata: Metadata = {
  title: "Àjọkẹ́ AI Voice Assistant — Hands-Free Retail Operations | SellerPadi",
  description:
    "Meet Àjọkẹ́, SellerPadi's built-in multilingual AI voice assistant. Record 1-shot sales, bulk-restock branches, transfer inventory, log expenses, and check live store analytics just by speaking.",
  openGraph: {
    ...sharedOpenGraph,
    title: "Àjọkẹ́ AI Voice Assistant — Hands-Free Retail Operations | SellerPadi",
    description:
      "Stop typing every sale and restock manually. Speak naturally in 10 languages and let Àjọkẹ́ run your store operations with built-in stock guardrails and CEO staff governance.",
    url: "/features/ai-voice",
  },
};

export default function AiVoiceFeatureLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
