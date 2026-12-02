import { useSection } from "@/hooks/useSiteContent";
import { PartnerLogosCombined } from "@/components/site/PartnerLogos";

const Footer = () => {
  const c = useSection("footer");
  return (
    <footer className="border-t border-border bg-background">
      <div className="container py-10 flex flex-col items-center gap-5 text-center">
        <PartnerLogosCombined className="h-12 sm:h-16" />
        <div className="max-w-3xl">
          <p className="font-display font-bold text-foreground">{c.brand}</p>
          <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{c.support}</p>
        </div>
        <p className="text-xs text-muted-foreground">{c.copyright}</p>
      </div>
    </footer>
  );
};

export default Footer;
