"use client";

import { useState } from "react";
import { useSearchParams } from "next/navigation";
import { useAuth } from "@/contexts/AuthContext";
import { useGuestAccess } from "@/components/GuestAccess/GuestAccessProvider";
import { LIST_PARAM } from "@/lib/guestIntent";
import { withParam } from "@/lib/urlParam";
import { BrandLogo } from "./BrandLogo";
import { ListBadge } from "./ListBadge";
import { AccountMenu } from "./AccountMenu";
import { GuestActions } from "./GuestActions";
import { ListPanel } from "@/components/ListPanel/ListPanel";
import { useLandBounce } from "@/hooks/useLandBounce";

// holdIntents: the required store picker is up, so "open the list after sign-in" waits for it.
export function Navbar({ holdIntents = false }: { holdIntents?: boolean }) {
  const { user } = useAuth();
  const { guest, askToSignIn } = useGuestAccess();
  const [listPanelOpen, setListPanelOpen] = useState(false);
  const { landing, bounce } = useLandBounce();

  // A guest who tapped Lista comes back from sign-in with ?lista=1.
  const listIntent = useSearchParams().has(LIST_PARAM) && !!user && !holdIntents;

  const changeListPanel = (open: boolean) => {
    if (!open && listIntent) window.history.replaceState(null, "", withParam(window.location.href, LIST_PARAM, null));
    setListPanelOpen(open);
    if (!open) bounce();
  };

  return (
    <>
      <header className="fixed left-0 right-0 top-0 z-40 border-b border-line bg-white/95 backdrop-blur-md max-lg:[html[data-search-strip=on]_&]:border-transparent">
        <nav className="mx-auto flex h-[68px] w-full max-w-[1360px] items-center justify-between gap-5 px-4 sm:px-5 lg:px-8 2xl:max-w-[1720px] 2xl:px-12">
          <BrandLogo />

          {guest ? (
            <GuestActions onList={(trigger) => askToSignIn("lista", { trigger })} />
          ) : (
            user && (
              <div className="flex shrink-0 items-center gap-2.5">
                <ListBadge landing={landing} onClick={() => setListPanelOpen(true)} />
                <AccountMenu />
              </div>
            )
          )}
        </nav>
      </header>

      {user && (
        <ListPanel open={listPanelOpen || listIntent} onOpenChange={changeListPanel} />
      )}
    </>
  );
}
