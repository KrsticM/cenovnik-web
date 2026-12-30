import Link from "next/link";
import { ChevronLeft } from "lucide-react";
import { Button } from "@/components/ui/button";

export function BackToProducts({ href }: { href: string }) {
  return (
    <Button
      asChild
      variant="ghost-sage"
      className="absolute left-3.5 top-3.5 h-10 gap-2 rounded-[20px] px-3 text-sm font-medium hover:bg-paper hover:text-sage-darker [&_svg]:size-3.5"
    >
      <Link href={href}>
        <ChevronLeft strokeWidth={1.8} />
        Nazad na proizvode
      </Link>
    </Button>
  );
}
