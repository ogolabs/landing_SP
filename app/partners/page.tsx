import { redirect } from "next/navigation";
import { PARTNERS_BASE_URL } from "@/lib/config";

export default function LandingPartnersRedirectPage() {
  redirect(PARTNERS_BASE_URL);
}
