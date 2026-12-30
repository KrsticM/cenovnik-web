import { redirect } from "next/navigation";

// Guests can browse too, so everyone starts on the catalog.
export default function RootPage() {
  redirect("/proizvodi");
}
