import { OpenMyMarketsButton } from "@/components/MyMarketsDialog/OpenMyMarketsButton";
import { MyMarketsChip } from "./MyMarketsChip";

export function OffersHeading({ guest, favouriteCount }: { guest: boolean; favouriteCount: number }) {
  if (guest) {
    return (
      <div className="flex flex-col gap-1">
        <h3 className="text-[17px] font-semibold text-ink">Cene po prodavnicama</h3>
        <p className="text-[13px] leading-[1.45] text-ink-muted">
          Cene iz po jednog marketa svakog lanca ·{" "}
          <OpenMyMarketsButton variant="underline" size="text" className="inline text-[13px] font-semibold hover:text-sage-darker">
            Izaberi svoje markete
          </OpenMyMarketsButton>
        </p>
      </div>
    );
  }
  return (
    <>
      <h3 className="text-[17px] font-semibold text-ink">Cene u tvojim marketima</h3>
      <MyMarketsChip count={favouriteCount} />
    </>
  );
}
