import { useEffect, useState } from "react";
import { fetchGuestStores, type GuestStore } from "@/lib/services/guestCatalog";

type GuestStoresState = { status: "loading" } | { status: "error" } | { status: "ready"; stores: GuestStore[] };

// The list is the same for everyone and rarely changes, so one load per page visit is enough.
let cache: Promise<GuestStore[]> | null = null;

export function useGuestStores(enabled: boolean): GuestStoresState & { retry: () => void } {
  const [state, setState] = useState<GuestStoresState>({ status: "loading" });
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    if (!enabled) return;
    let cancelled = false;
    cache ??= fetchGuestStores();
    cache.then(
      (stores) => !cancelled && setState({ status: "ready", stores }),
      (err) => {
        console.error("[useGuestStores] Failed to load guest stores:", err);
        cache = null;
        if (!cancelled) setState({ status: "error" });
      }
    );
    return () => {
      cancelled = true;
    };
  }, [enabled, attempt]);

  return { ...state, retry: () => (setState({ status: "loading" }), setAttempt((n) => n + 1)) };
}
