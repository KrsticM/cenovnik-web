"use client";

import { createContext, useCallback, useContext, useMemo, useRef, useState, type ReactNode } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { intentNext, PROMPT_TITLES, signInHref, type SignInReason } from "@/lib/guestIntent";
import type { Product } from "@/types/product";
import { SignInPrompt } from "./SignInPrompt";

type AskOptions = { product?: Product | null; trigger?: HTMLElement | null };

interface GuestAccessValue {
  guest: boolean;
  askToSignIn: (reason: SignInReason, options?: AskOptions) => void;
}

const GuestAccessContext = createContext<GuestAccessValue>({ guest: false, askToSignIn: () => {} });

type Pending = { reason: SignInReason; product: Product | null; next: string };

export function GuestAccessProvider({ guest, children }: { guest: boolean; children: ReactNode }) {
  const { signInWithApple, signInWithGoogle } = useAuth();
  const [pending, setPending] = useState<Pending | null>(null);
  const [busy, setBusy] = useState<"apple" | "google" | null>(null);
  const triggerRef = useRef<HTMLElement | null>(null);

  const askToSignIn = useCallback((reason: SignInReason, options: AskOptions = {}) => {
    triggerRef.current = options.trigger ?? (document.activeElement as HTMLElement | null);
    const product = options.product ?? null;
    setPending({ reason, product, next: intentNext(window.location.href, reason, product?.id) });
  }, []);

  // The provider redirects away; only a failure to start comes back here, and the sign-in page explains it.
  const oauth = async (provider: "apple" | "google") => {
    if (!pending || busy) return;
    setBusy(provider);
    const result = provider === "apple" ? await signInWithApple(pending.next) : await signInWithGoogle(pending.next);
    if (!result.success) {
      window.location.assign(`${signInHref(pending.next, pending.reason)}&error=auth_failed&provider=${provider}`);
    }
  };

  const value = useMemo(() => ({ guest, askToSignIn }), [guest, askToSignIn]);

  return (
    <GuestAccessContext.Provider value={value}>
      {children}
      {guest && (
        <SignInPrompt
          open={pending !== null}
          onClose={() => setPending(null)}
          onRestoreFocus={() => {
            const trigger = triggerRef.current;
            triggerRef.current = null;
            if (trigger?.isConnected) trigger.focus({ preventScroll: true });
          }}
          title={pending ? PROMPT_TITLES[pending.reason] : ""}
          product={pending?.reason === "dodaj" ? pending.product : null}
          busy={busy}
          emailHref={pending ? signInHref(pending.next, pending.reason, "email") : "/prijava"}
          onApple={() => oauth("apple")}
          onGoogle={() => oauth("google")}
        />
      )}
    </GuestAccessContext.Provider>
  );
}

export function useGuestAccess() {
  return useContext(GuestAccessContext);
}
