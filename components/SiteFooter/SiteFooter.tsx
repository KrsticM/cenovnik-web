import { Button } from "@/components/ui/button";
import { Text } from "@/components/ui/typography";
import { ABOUT_URL, CONTACT_URL, PRIVACY_URL, TERMS_URL } from "@/lib/support";

const LINKS = [
  { label: "O nama", href: ABOUT_URL },
  { label: "Kontakt", href: CONTACT_URL },
  { label: "Politika privatnosti", href: PRIVACY_URL },
  { label: "Uslovi korišćenja", href: TERMS_URL },
];

export function SiteFooter() {
  return (
    <footer className="mt-auto border-t border-line-soft bg-oat">
      <div className="mx-auto flex w-full max-w-[1360px] flex-col gap-6 px-4 py-10 sm:px-5 lg:flex-row lg:justify-between lg:px-8 2xl:max-w-[1720px] 2xl:px-12">
        <div className="flex max-w-[640px] flex-col gap-2">
          <Text size="small">
            eCenovnik poredi cene istih proizvoda u lancima Univerexport, Maxi, Mega Maxi, SuperVero, Gomex, PerSu, Idea,
            Roda, Mercator i Lidl. Cene se ažuriraju svakodnevno, a proizvodi se među lancima uparuju po barkodu.
          </Text>
          <Text size="caption">Cene su informativnog karaktera. Zvanične cene proveri u prodavnici.</Text>
        </div>
        <nav aria-label="O sajtu" className="flex flex-wrap items-start gap-x-6 gap-y-3 lg:shrink-0">
          {LINKS.map(({ label, href }) => (
            <Button key={label} asChild variant="underline" size="text" className="text-sm">
              <a href={href}>{label}</a>
            </Button>
          ))}
        </nav>
      </div>
    </footer>
  );
}
