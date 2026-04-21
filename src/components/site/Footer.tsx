const Footer = () => (
  <footer className="border-t border-border bg-background">
    <div className="container py-10 flex flex-col md:flex-row items-center justify-between gap-4">
      <div className="flex items-center gap-2 font-display font-bold">
        <span className="grid h-8 w-8 place-items-center rounded-lg bg-gradient-hero text-primary-foreground text-sm">AR</span>
        CU-AI Project
      </div>
      <p className="text-sm text-muted-foreground">© {new Date().getFullYear()} CU-AI · AR Learning Innovation. All rights reserved.</p>
    </div>
  </footer>
);

export default Footer;
