"use client";

import { useSyncExternalStore } from "react";
import { useGuestAccess } from "@/components/GuestAccess/GuestAccessProvider";
import { shouldShowAds } from "@/lib/ads";
import { usePremium } from "./usePremium";

const subscribeNever = () => () => {};

export function useShowAds(): boolean {
  // Never in server HTML: an ad's size and place depend on the screen.
  const mounted = useSyncExternalStore(subscribeNever, () => true, () => false);
  const { guest } = useGuestAccess();
  // A guest has no subscription to ask about.
  const isPremium = usePremium(!guest);
  return mounted && shouldShowAds({ guest, isPremium });
}
