import { Link } from "react-router-dom";
import { Shield } from "lucide-react";
import { useSection } from "@/hooks/useSiteContent";

const Footer = () => {
  const c = useSection("footer");
  return (
    <footer className="border-t border-border bg-background">
      <div className="container py-10 flex flex-col md:flex-row items-center justify-between gap-4 text-center md:text-left">
        <div>
          <div className="flex items-center justify-center md:justify-start gap-2 font-display font-bold">
            <span className="grid h-8 w-8 place-items-center rounded-lg bg-gradient-hero text-primary-foreground text-sm">AR</span>
            {c.brand}
          </div>
          <p className="text-xs text-muted-foreground mt-2">{c.org}</p>
        </div>
        <div className="flex flex-col items-center md:items-end gap-2">
          <p className="text-sm text-muted-foreground">© {new Date().getFullYear()} {c.tagline}</p>
          <div className="flex items-center gap-3 text-xs text-muted-foreground">
            <Link to="/admin/login" className="hover:text-primary transition-colors">Admin</Link>
            <span className="opacity-30">·</span>
            <Link to="/admin/debug" className="hover:text-primary transition-colors inline-flex items-center gap-1">
              <Shield className="h-3 w-3" /> ตรวจสอบสิทธิ์
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
