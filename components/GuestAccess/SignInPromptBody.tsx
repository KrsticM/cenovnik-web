import { X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ProductThumb } from "@/components/ui/product-thumb";
import { AppleIcon, EmailIcon, GoogleIcon } from "@/components/ui/provider-icon";
import { PRIVACY_URL, TERMS_URL } from "@/lib/support";
import type { Product } from "@/types/product";
import type { PromptParts } from "./SignInPrompt";

export interface SignInPromptBodyProps {
  parts: PromptParts;
  title: string;
  product: Product | null;
  busy: "apple" | "google" | null;
  emailHref: string;
  onApple: () => void;
  onGoogle: () => void;
}

const PROVIDER = "h-[50px] w-full gap-2.5 rounded-[25px] text-[15px] font-semibold";

export function SignInPromptBody({ parts, title, product, busy, emailHref, onApple, onGoogle }: SignInPromptBodyProps) {
  return (
    <>
      <parts.Close asChild>
        <Button variant="ghost-clear" size="icon-touch" aria-label="Zatvori" className="absolute right-2.5 top-2.5 hover:bg-paper [&_svg]:size-3.5">
          <X strokeWidth={1.8} />
        </Button>
      </parts.Close>

      {product && (
        <div className="mb-[18px] mr-11 flex items-center gap-3 rounded-[14px] bg-paper p-2.5">
          <ProductThumb
            barcode={product.barcodes[0]}
            hasImage={product.hasImage}
            alt=""
            className="size-[52px] shrink-0 rounded-[10px]"
            imgClassName="p-1"
          />
          <span className="text-pretty text-sm font-medium leading-[1.35] text-ink">{product.productName}</span>
        </div>
      )}

      <parts.Title className="mr-11 text-pretty text-[21px] font-semibold leading-[1.25] tracking-[-0.02em] text-ink">{title}</parts.Title>
      <parts.Description className="mt-2 text-pretty text-[15px] leading-normal text-ink-muted">
        Nalog pamti tvoje markete i listu na svim uređajima, a listu možeš i da podeliš. Besplatno je.
      </parts.Description>

      <div className="mt-5 flex flex-col gap-2.5">
        <Button variant="pill" onClick={onApple} disabled={busy !== null} className={PROVIDER}>
          <AppleIcon />
          {busy === "apple" ? "Povezivanje sa Apple…" : "Nastavi sa Apple"}
        </Button>
        <Button variant="pill" onClick={onGoogle} disabled={busy !== null} className={PROVIDER}>
          <GoogleIcon />
          {busy === "google" ? "Povezivanje sa Google…" : "Nastavi sa Google"}
        </Button>
        <Button asChild variant="pill" className={PROVIDER}>
          <a href={emailHref}>
            <EmailIcon />
            Nastavi sa e-mailom
          </a>
        </Button>
      </div>

      <parts.Close asChild>
        <Button variant="ghost-sage" className="mt-1.5 h-11 w-full rounded-[22px] text-[15px] font-semibold hover:bg-paper hover:text-sage-dark">
          Ne sada
        </Button>
      </parts.Close>

      <p className="mt-1.5 text-center text-xs leading-normal text-ink-muted">
        Prijavom prihvataš{" "}
        <Button asChild variant="underline" size="text" className="inline text-xs font-normal">
          <a href={TERMS_URL}>uslove korišćenja</a>
        </Button>{" "}
        i{" "}
        <Button asChild variant="underline" size="text" className="inline text-xs font-normal">
          <a href={PRIVACY_URL}>politiku privatnosti</a>
        </Button>
        .
      </p>
    </>
  );
}
