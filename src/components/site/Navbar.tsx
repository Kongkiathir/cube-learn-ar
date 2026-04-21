import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";
import { useState } from "react";

const links = [
  { href: "#about", label: "เกี่ยวกับโครงการ" },
  { href: "#features", label: "จุดเด่น" },
  { href: "#scope", label: "ขอบเขต" },
  { href: "#demo", label: "ตัวอย่าง" },
  { href: "#gallery", label: "ห้องเรียนจริง" },
  { href: "#download", label: "ดาวน์โหลด" },
  { href: "#proposal", label: "Proposal" },
  { href: "#how", label: "วิธีใช้งาน" },
  { href: "#impact", label: "ผลที่คาดว่าจะได้รับ" },
  { href: "#contact", label: "ติดต่อ" },
];

const Navbar = () => {
  const [open, setOpen] = useState(false);
  return (
    <header className="fixed top-0 inset-x-0 z-50 backdrop-blur-lg bg-background/70 border-b border-border/60">
      <nav className="container flex h-16 items-center justify-between">
        <a href="#" className="flex items-center gap-2 font-display font-bold text-lg">
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-hero text-primary-foreground shadow-soft">
            AR
          </span>
          <span>CU-AI</span>
        </a>
        <div className="hidden lg:flex items-center gap-6">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="relative text-sm font-medium text-muted-foreground hover:text-primary transition-colors duration-300 after:content-[''] after:absolute after:left-0 after:-bottom-1 after:h-0.5 after:w-full after:scale-x-0 after:origin-right after:bg-gradient-hero after:transition-transform after:duration-300 hover:after:scale-x-100 hover:after:origin-left">
              {l.label}
            </a>
          ))}
        </div>
        <div className="hidden lg:block">
          <Button variant="hero" size="sm" asChild>
            <a href="#download">ดาวน์โหลดชุดสื่อ</a>
          </Button>
        </div>
        <button className="lg:hidden" onClick={() => setOpen(!open)} aria-label="Menu">
          {open ? <X /> : <Menu />}
        </button>
      </nav>
      {open && (
        <div className="lg:hidden border-t border-border bg-background">
          <div className="container py-4 flex flex-col gap-3">
            {links.map((l) => (
              <a key={l.href} href={l.href} onClick={() => setOpen(false)} className="text-sm font-medium py-2">
                {l.label}
              </a>
            ))}
            <Button variant="hero" size="sm" asChild>
              <a href="#download">ดาวน์โหลดชุดสื่อ</a>
            </Button>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
