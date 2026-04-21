const Footer = () => (
  <footer className="border-t border-border bg-background">
    <div className="container py-10 flex flex-col md:flex-row items-center justify-between gap-4 text-center md:text-left">
      <div>
        <div className="flex items-center justify-center md:justify-start gap-2 font-display font-bold">
          <span className="grid h-8 w-8 place-items-center rounded-lg bg-gradient-hero text-primary-foreground text-sm">AR</span>
          CU-AI Project
        </div>
        <p className="text-xs text-muted-foreground mt-2">
          ภาควิชาเทคโนโลยีและสื่อสารการศึกษา คณะครุศาสตร์ จุฬาลงกรณ์มหาวิทยาลัย
        </p>
      </div>
      <p className="text-sm text-muted-foreground">© {new Date().getFullYear()} CU-AI · สื่อการเรียนรู้ AR เพื่อการศึกษาขั้นพื้นฐาน</p>
    </div>
  </footer>
);

export default Footer;
