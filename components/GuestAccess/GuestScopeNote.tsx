"use client";

import { useState } from "react";
import { X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Popover, PopoverAnchor, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Skeleton } from "@/components/ui/skeleton";
import type { GuestStore } from "@/lib/services/guestCatalog";
import { useGuestStores } from "./useGuestStores";

interface GuestScopeNoteProps {
  countLabel: string | null;
  onChooseMarkets: (trigger: HTMLElement) => void;
}

const LINK = "inline text-[15px] underline-offset-[3px] hover:text-sage-darker";

export function GuestScopeNote({ countLabel, onChooseMarkets }: GuestScopeNoteProps) {
  const [open, setOpen] = useState(false);
  const stores = useGuestStores(open);

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverAnchor asChild>
        <p aria-live="polite" className="mt-2 text-pretty text-[15px] leading-normal text-ink-muted">
          {countLabel && `${countLabel} · `}Prikazane su cene iz po jednog marketa svakog lanca.{" "}
          <PopoverTrigger asChild>
            <Button variant="underline" size="text" className={`${LINK} font-medium`}>
              Koje prodavnice?
            </Button>
          </PopoverTrigger>{" "}
          ·{" "}
          <Button variant="underline" size="text" onClick={(e) => onChooseMarkets(e.currentTarget)} className={`${LINK} font-semibold`}>
            Izaberi svoje markete
          </Button>
        </p>
      </PopoverAnchor>
      <PopoverContent
        align="start"
        sideOffset={10}
        aria-labelledby="guest-stores-title"
        className="z-30 w-[min(380px,calc(100vw-32px))] rounded-2xl border-line bg-white px-4 pb-3.5 pt-4 text-ink shadow-[0_14px_40px_rgba(26,26,26,0.14)] data-[state=open]:animate-[dropIn_160ms_ease_both]"
      >
        <div className="flex items-start justify-between gap-3">
          <h2 id="guest-stores-title" className="text-[15px] font-semibold leading-[1.35]">
            Cene za goste su iz ovih prodavnica
          </h2>
          <Button
            variant="ghost-clear"
            size="icon-sm"
            aria-label="Zatvori"
            onClick={() => setOpen(false)}
            className="-mr-1.5 -mt-1.5 size-8 shrink-0 hover:bg-paper [&_svg]:size-3.5"
          >
            <X strokeWidth={1.8} />
          </Button>
        </div>
        <GuestStoreList state={stores} />
        <Button
          variant="sage"
          onClick={(e) => {
            setOpen(false);
            onChooseMarkets(e.currentTarget);
          }}
          className="mt-2.5 h-11 w-full rounded-[22px] text-[15px] font-semibold"
        >
          Izaberi svoje markete
        </Button>
      </PopoverContent>
    </Popover>
  );
}

type StoreListState = ReturnType<typeof useGuestStores>;

function GuestStoreList({ state }: { state: StoreListState }) {
  if (state.status === "error") {
    return (
      <p className="mt-2.5 text-sm text-ink-muted">
        Spisak prodavnica trenutno nije dostupan.{" "}
        <Button variant="underline" size="text" onClick={state.retry} className="inline text-sm">
          Pokušaj ponovo
        </Button>
      </p>
    );
  }
  const rows: (GuestStore | null)[] = state.status === "ready" ? state.stores : Array(10).fill(null);
  return (
    <ul className="mt-2.5 flex flex-col" aria-busy={state.status === "loading"}>
      {rows.map((store, i) => (
        <li key={store?.retailer ?? i} className="flex items-baseline justify-between gap-3 border-t border-line-soft py-[7px] text-sm">
          {store ? (
            <>
              <span className="whitespace-nowrap font-semibold">{store.retailer}</span>
              <span className="text-right text-ink-muted">{store.address}</span>
            </>
          ) : (
            <>
              <Skeleton className="h-3.5 w-20" />
              <Skeleton className="h-3.5 w-40" />
            </>
          )}
        </li>
      ))}
    </ul>
  );
}
