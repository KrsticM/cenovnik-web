"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";

function ListIcon() {
  return (
    <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="!size-5 text-sage-dark">
      <path d="M9 6h11M9 12h11M9 18h11" />
      <path d="M4 6h.01M4 12h.01M4 18h.01" strokeWidth="2.6" />
    </svg>
  );
}

export function GuestActions({ onList }: { onList: (trigger: HTMLElement) => void }) {
  return (
    <div className="flex shrink-0 items-center gap-2.5">
      <Button
        variant="pill"
        onClick={(event) => onList(event.currentTarget)}
        aria-label="Lista za kupovinu, potrebna je prijava"
        className="h-11 gap-2 rounded-[22px] px-3 text-[15px] lg:pl-3.5 lg:pr-4"
      >
        <ListIcon />
        <span className="hidden whitespace-nowrap lg:inline">Lista</span>
      </Button>
      <Button asChild variant="sage" className="h-11 rounded-[22px] px-4 text-[15px] font-semibold hover:text-cream sm:px-5">
        <Link href="/prijava?next=%2Fproizvodi">Prijavi se</Link>
      </Button>
    </div>
  );
}
