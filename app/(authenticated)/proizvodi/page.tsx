import type { Metadata } from "next";
import { loadGuestFirstPage } from "@/lib/guestFirstPage";
import { createClient } from "@/lib/supabase/server";
import { ProizvodiView } from "./ProizvodiView";

export const metadata: Metadata = {
  title: "Proizvodi i cene u marketima",
  description:
    "Uporedi cene namirnica u lancima Maxi, Idea, Lidl, Roda, Univerexport i drugima. Cene se ažuriraju svakodnevno.",
  // ?q= and ?proizvod= are states of this one page.
  alternates: { canonical: "/proizvodi" },
};

interface ProizvodiPageProps {
  searchParams: Promise<{ q?: string | string[] }>;
}

export default async function ProizvodiPage({ searchParams }: ProizvodiPageProps) {
  const { q } = await searchParams;
  const supabase = await createClient();
  const { data } = await supabase.auth.getClaims();
  // Prices in the HTML for guests and crawlers; members' prices depend on their own markets, so the browser loads those.
  const guestPage = data?.claims.sub || q ? null : await loadGuestFirstPage();

  return <ProizvodiView guestPage={guestPage} />;
}
