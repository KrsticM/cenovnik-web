"use client";

import { useGuestAccess } from "@/components/GuestAccess/GuestAccessProvider";
import { shouldShowAds } from "@/lib/ads";
import { usePremium } from "./usePremium";

export function useShowAds(): boolean {
  const { guest } = useGuestAccess();
  // A guest has no subscription to ask about.
  const isPremium = usePremium(!guest);
  return shouldShowAds({ guest, isPremium });
}
