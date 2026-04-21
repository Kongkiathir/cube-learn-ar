import { Link } from "react-router-dom";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { ArrowLeft, CheckCircle2, XCircle, AlertTriangle } from "lucide-react";

// ---------- Contrast helpers ----------
function hslToRgb(h: number, s: number, l: number) {
  s /= 100;
  l /= 100;
  const k = (n: number) => (n + h / 30) % 12;
  const a = s * Math.min(l, 1 - l);
  const f = (n: number) =>
    l - a * Math.max(-1, Math.min(k(n) - 3, Math.min(9 - k(n), 1)));
  return [f(0), f(8), f(4)] as const;
}
function relLum([r, g, b]: readonly [number, number, number]) {
  const lin = (c: number) =>
    c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
  return 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b);
}
function contrast(fg: [number, number, number], bg: [number, number, number]) {
  const L1 = relLum(fg);
  const L2 = relLum(bg);
  const [a, b] = L1 > L2 ? [L1, L2] : [L2, L1];
  return (a + 0.05) / (b + 0.05);
}
function ratio(fgHsl: [number, number, number], bgHsl: [number, number, number]) {
  return contrast(
    hslToRgb(...fgHsl) as [number, number, number],
    hslToRgb(...bgHsl) as [number, number, number],
  );
}
function grade(r: number, large = false) {
  if (large) {
    if (r >= 4.5) return "AAA";
    if (r >= 3) return "AA";
    return "FAIL";
  }
  if (r >= 7) return "AAA";
  if (r >= 4.5) return "AA";
  return "FAIL";
}

// ---------- Token data (before / after) ----------
const WHITE: [number, number, number] = [0, 0, 100];

type Row = {
  token: string;
  usage: string;
  beforeHsl: [number, number, number];
  afterHsl: [number, number, number];
  bgHsl?: [number, number, number];
  bgLabel?: string;
  large?: boolean;
};

const rows: Row[] = [
  {
    token: "--primary",
    usage: "Primary buttons, links, key accents",
    beforeHsl: [335, 85, 56],
    afterHsl: [335, 78, 44],
  },
  {
    token: "--secondary",
    usage: "Secondary buttons & badges",
    beforeHsl: [345, 75, 55],
    afterHsl: [345, 72, 38],
  },
  {
    token: "--accent-foreground",
    usage: "Text on light pink accent surfaces",
    beforeHsl: [335, 60, 35],
    afterHsl: [335, 60, 24],
    bgHsl: [340, 90, 88],
    bgLabel: "accent (pink)",
  },
  {
    token: "--muted-foreground",
    usage: "Secondary body text & captions",
    beforeHsl: [340, 15, 50],
    afterHsl: [340, 18, 40],
  },
  {
    token: "--primary-glow",
    usage: "Decorative gradients (large text only)",
    beforeHsl: [340, 92, 78],
    afterHsl: [340, 92, 78],
    large: true,
  },
];

function GradePill({ value }: { value: string }) {
  const variant =
    value === "AAA"
      ? "bg-secondary/15 text-secondary border-secondary/30"
      : value === "AA"
        ? "bg-primary/10 text-primary border-primary/30"
        : "bg-destructive/10 text-destructive border-destructive/30";
  const Icon =
    value === "FAIL" ? XCircle : value === "AA" ? CheckCircle2 : CheckCircle2;
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-xs font-semibold ${variant}`}
    >
      <Icon className="h-3.5 w-3.5" />
      {value}
    </span>
  );
}

function Swatch({ hsl }: { hsl: [number, number, number] }) {
  return (
    <span
      aria-hidden
      className="inline-block h-4 w-4 rounded-full border border-border align-middle"
      style={{ background: `hsl(${hsl[0]} ${hsl[1]}% ${hsl[2]}%)` }}
    />
  );
}

const AccessibilityReport = () => {
  const enriched = rows.map((r) => {
    const bg = r.bgHsl ?? WHITE;
    const before = ratio(r.beforeHsl, bg);
    const after = ratio(r.afterHsl, bg);
    return {
      ...r,
      bg,
      before,
      after,
      beforeGrade: grade(before, r.large),
      afterGrade: grade(after, r.large),
    };
  });

  const totals = {
    pass: enriched.filter((r) => r.afterGrade !== "FAIL").length,
    total: enriched.length,
    fixed: enriched.filter(
      (r) => r.beforeGrade === "FAIL" && r.afterGrade !== "FAIL",
    ).length,
  };

  return (
    <main className="min-h-screen bg-gradient-soft">
      <section className="container mx-auto px-4 py-12 md:py-16">
        <div className="mb-8 flex items-center justify-between gap-4">
          <Button asChild variant="soft" size="sm">
            <Link to="/">
              <ArrowLeft /> Back to site
            </Link>
          </Button>
          <Badge variant="secondary">WCAG 2.1 audit</Badge>
        </div>

        <header className="mb-10 max-w-3xl">
          <h1 className="text-4xl md:text-5xl font-display font-bold text-foreground">
            Accessibility Color-Contrast Report
          </h1>
          <p className="mt-4 text-lg text-muted-foreground">
            Before/after contrast ratios for every rose &amp; pink token used
            across the site, measured against their real usage backgrounds.
          </p>
        </header>

        {/* Summary cards */}
        <div className="mb-10 grid grid-cols-1 gap-4 md:grid-cols-3">
          <Card className="card-hover bg-gradient-card p-6">
            <p className="text-sm text-muted-foreground">Tokens audited</p>
            <p className="mt-2 text-4xl font-bold text-foreground">
              {totals.total}
            </p>
          </Card>
          <Card className="card-hover bg-gradient-card p-6">
            <p className="text-sm text-muted-foreground">Passing AA / AAA</p>
            <p className="mt-2 text-4xl font-bold text-secondary">
              {totals.pass}/{totals.total}
            </p>
          </Card>
          <Card className="card-hover bg-gradient-card p-6">
            <p className="text-sm text-muted-foreground">Tokens fixed</p>
            <p className="mt-2 text-4xl font-bold text-primary">
              {totals.fixed}
            </p>
          </Card>
        </div>

        {/* Detail table */}
        <Card className="overflow-hidden bg-card">
          <div className="border-b border-border bg-muted/40 px-6 py-4">
            <h2 className="text-lg font-semibold text-foreground">
              Per-token results
            </h2>
            <p className="text-sm text-muted-foreground">
              Ratios use real foreground/background pairings from the design
              system. Threshold: AA ≥ 4.5:1, AAA ≥ 7:1 (large text: AA ≥ 3:1).
            </p>
          </div>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Token</TableHead>
                <TableHead>Usage</TableHead>
                <TableHead>On</TableHead>
                <TableHead className="text-right">Before</TableHead>
                <TableHead className="text-right">After</TableHead>
                <TableHead className="text-right">Δ</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {enriched.map((r) => {
                const delta = r.after - r.before;
                return (
                  <TableRow key={r.token}>
                    <TableCell className="font-mono text-sm font-medium text-foreground">
                      {r.token}
                      {r.large && (
                        <span className="ml-2 inline-flex items-center gap-1 rounded-full border border-accent/60 bg-accent/40 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-accent-foreground">
                          <AlertTriangle className="h-3 w-3" /> large only
                        </span>
                      )}
                    </TableCell>
                    <TableCell className="text-sm text-muted-foreground">
                      {r.usage}
                    </TableCell>
                    <TableCell className="text-sm">
                      <span className="inline-flex items-center gap-2">
                        <Swatch hsl={r.bg} />
                        {r.bgLabel ?? "white"}
                      </span>
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="inline-flex items-center justify-end gap-2">
                        <Swatch hsl={r.beforeHsl} />
                        <span className="font-mono text-sm tabular-nums">
                          {r.before.toFixed(2)}:1
                        </span>
                        <GradePill value={r.beforeGrade} />
                      </div>
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="inline-flex items-center justify-end gap-2">
                        <Swatch hsl={r.afterHsl} />
                        <span className="font-mono text-sm tabular-nums">
                          {r.after.toFixed(2)}:1
                        </span>
                        <GradePill value={r.afterGrade} />
                      </div>
                    </TableCell>
                    <TableCell className="text-right font-mono text-sm tabular-nums text-secondary">
                      {delta >= 0 ? "+" : ""}
                      {delta.toFixed(2)}
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </Card>

        {/* Live preview */}
        <section className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          <Card className="card-hover p-6">
            <h3 className="mb-4 text-lg font-semibold text-foreground">
              Live preview — text
            </h3>
            <p className="text-primary">Primary link / accent text</p>
            <p className="text-secondary">Secondary text</p>
            <p className="text-muted-foreground">Muted body text</p>
            <div className="mt-4 rounded-lg bg-accent p-4">
              <p className="text-accent-foreground">
                Accent surface with accent-foreground text
              </p>
            </div>
          </Card>
          <Card className="card-hover p-6">
            <h3 className="mb-4 text-lg font-semibold text-foreground">
              Live preview — badges
            </h3>
            <div className="flex flex-wrap gap-2">
              <Badge>Primary</Badge>
              <Badge variant="secondary">Secondary</Badge>
              <Badge variant="outline">Outline</Badge>
              <Badge variant="destructive">Destructive</Badge>
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              <Button size="sm">Primary</Button>
              <Button size="sm" variant="secondary">
                Secondary
              </Button>
              <Button size="sm" variant="soft">
                Soft
              </Button>
            </div>
          </Card>
        </section>

        <p className="mt-10 text-xs text-muted-foreground">
          Methodology: ratios computed with the WCAG 2.1 relative luminance
          formula on each token's HSL value, paired with its actual usage
          background. "Before" reflects pre-audit token values; "after"
          reflects current values in <code>src/index.css</code>.
        </p>
      </section>
    </main>
  );
};

export default AccessibilityReport;
