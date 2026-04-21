import { QrCode, Smartphone, Apple } from "lucide-react";
import { Button } from "@/components/ui/button";

const QRDownload = () => (
  <section className="py-20 lg:py-28">
    <div className="container">
      <div className="relative rounded-3xl overflow-hidden bg-gradient-hero p-10 lg:p-16 shadow-elegant">
        <div className="absolute -top-20 -right-20 h-72 w-72 rounded-full bg-white/10 blur-3xl" />
        <div className="absolute -bottom-20 -left-20 h-72 w-72 rounded-full bg-white/10 blur-3xl" />
        <div className="relative grid lg:grid-cols-2 gap-10 items-center">
          <div className="text-primary-foreground">
            <h2 className="text-3xl lg:text-5xl font-bold leading-tight">Get the AR app on your phone</h2>
            <p className="mt-4 text-lg text-primary-foreground/90 max-w-lg">
              Scan the QR code or download from the App Store / Google Play. Compatible with most modern smartphones and tablets.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button variant="soft" size="lg"><Apple /> App Store</Button>
              <Button variant="soft" size="lg"><Smartphone /> Google Play</Button>
            </div>
          </div>
          <div className="flex justify-center lg:justify-end">
            <div className="bg-white p-6 rounded-3xl shadow-elegant animate-float">
              <div className="h-48 w-48 rounded-2xl bg-foreground/5 grid place-items-center text-foreground/40">
                <QrCode className="h-32 w-32" />
              </div>
              <p className="text-center mt-4 text-sm font-semibold text-foreground">Scan to download</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
);

export default QRDownload;
