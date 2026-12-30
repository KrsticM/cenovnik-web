"use client";

import type { ReactNode } from "react";
import { GuestAccessProvider } from "@/components/GuestAccess/GuestAccessProvider";
import { MyMarketsDialogProvider } from "@/components/MyMarketsDialog/MyMarketsDialogProvider";
import { SettingsDialogProvider } from "@/components/SettingsDialog/SettingsDialogProvider";
import { Navbar } from "@/components/Navbar/Navbar";
import { RemovalToast } from "@/components/RemovalToast/RemovalToast";
import { SiteFooter } from "@/components/SiteFooter/SiteFooter";
import { ShoppingListProvider } from "@/contexts/ShoppingListContext";

interface AppShellProps {
  guest?: boolean;
  requireMyMarkets?: boolean;
  children: ReactNode;
}

export function AppShell({ guest = false, requireMyMarkets = false, children }: AppShellProps) {
  return (
    <GuestAccessProvider guest={guest}>
      <SettingsDialogProvider suppressed={requireMyMarkets}>
        <MyMarketsDialogProvider required={requireMyMarkets}>
          <ShoppingListProvider>
            <div className="flex min-h-screen w-full flex-col pt-[68px]">
              <Navbar holdIntents={requireMyMarkets} />
              {children}
              <SiteFooter />
              <RemovalToast />
            </div>
          </ShoppingListProvider>
        </MyMarketsDialogProvider>
      </SettingsDialogProvider>
    </GuestAccessProvider>
  );
}
