import { Alert } from "@/components/ui/alert";
import { CheckCircle } from "@/components/ui/check-circle";
import { Strong } from "@/components/ui/typography";

export function JustSignedNote() {
  return (
    <Alert
      role="status"
      variant="note"
      className="mt-[18px] flex items-center gap-2.5 rounded-[12px] px-3.5 py-2.5 leading-[1.4] animate-[dropIn_200ms_ease_both]"
    >
      <CheckCircle className="size-[22px] bg-sage-dark text-cream" />
      <span>
        <Strong>Prijavljen si.</Strong> Sad možeš da dodaš u listu.
      </span>
    </Alert>
  );
}
