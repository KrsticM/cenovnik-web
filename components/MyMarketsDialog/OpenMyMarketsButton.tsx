"use client";

import type { ComponentProps } from "react";
import { Button } from "@/components/ui/button";
import { useGuestAccess } from "@/components/GuestAccess/GuestAccessProvider";
import { useMyMarketsDialog } from "./MyMarketsDialogProvider";

// Choosing markets needs an account, so a guest is asked to sign in instead.
export function OpenMyMarketsButton(props: Omit<ComponentProps<typeof Button>, "onClick" | "asChild">) {
  const { open } = useMyMarketsDialog();
  const { guest, askToSignIn } = useGuestAccess();
  return (
    <Button
      type="button"
      {...props}
      onClick={(event) => (guest ? askToSignIn("marketi", { trigger: event.currentTarget }) : open())}
    />
  );
}
