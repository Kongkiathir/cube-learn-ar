import { describe, it, expect } from "vitest";
import { readFileSync, readdirSync, statSync } from "node:fs";
import { join, relative } from "node:path";

const ROOT = join(process.cwd(), "src");
const SCAN_DIRS = ["components/site", "components/ui", "pages"];
const IGNORE_FILES = new Set<string>([
  // shadcn primitives we don't want to police
  "components/ui/sidebar.tsx",
  "components/ui/chart.tsx",
  "components/ui/toast.tsx",
]);

function walk(dir: string, out: string[] = []): string[] {
  for (const entry of readdirSync(dir)) {
    const full = join(dir, entry);
    const st = statSync(full);
    if (st.isDirectory()) walk(full, out);
    else if (/\.(tsx|ts)$/.test(entry) && !/\.test\./.test(entry)) out.push(full);
  }
  return out;
}

function collectFiles(): { rel: string; content: string }[] {
  const files: { rel: string; content: string }[] = [];
  for (const d of SCAN_DIRS) {
    const abs = join(ROOT, d);
    try {
      for (const f of walk(abs)) {
        const rel = relative(ROOT, f).replace(/\\/g, "/");
        if (IGNORE_FILES.has(rel)) continue;
        files.push({ rel, content: readFileSync(f, "utf8") });
      }
    } catch {
      /* dir may not exist */
    }
  }
  return files;
}

const FILES = collectFiles();

describe("design tokens audit", () => {
  it("scans a non-trivial number of files", () => {
    expect(FILES.length).toBeGreaterThan(5);
  });

  it("does not use raw Tailwind palette colors (use semantic tokens instead)", () => {
    // Forbid palette utilities like text-gray-500, bg-pink-200, border-rose-400, etc.
    // Allowed: white/black/transparent/current/inherit and semantic tokens (primary, secondary, muted, accent, foreground, background, destructive, border, input, ring, card, popover).
    const forbidden =
      /\b(?:text|bg|border|ring|from|to|via|fill|stroke|divide|placeholder|decoration|shadow|outline)-(slate|gray|zinc|neutral|stone|red|orange|amber|yellow|lime|green|emerald|teal|cyan|sky|blue|indigo|violet|purple|fuchsia|pink|rose)-\d{2,3}\b/;
    const offenders: string[] = [];
    for (const { rel, content } of FILES) {
      const m = content.match(forbidden);
      if (m) offenders.push(`${rel} → ${m[0]}`);
    }
    expect(offenders, `Off-token color utilities found:\n${offenders.join("\n")}`).toEqual([]);
  });

  it("does not use inline hex / rgb / raw hsl color literals in JSX", () => {
    const hex = /#[0-9a-fA-F]{3,8}\b/;
    const rgb = /\brgba?\s*\(/;
    const hslLit = /\bhsla?\s*\(\s*\d/; // raw numbers, not hsl(var(--token))
    const offenders: string[] = [];
    for (const { rel, content } of FILES) {
      // strip strings that are clearly URLs/anchors (#about) — only flag when it looks like a color
      const lines = content.split("\n");
      lines.forEach((line, i) => {
        if (hex.test(line) && !/href=|to=|#[A-Za-z]/.test(line)) {
          offenders.push(`${rel}:${i + 1} hex → ${line.trim().slice(0, 80)}`);
        }
        if (rgb.test(line)) offenders.push(`${rel}:${i + 1} rgb → ${line.trim().slice(0, 80)}`);
        if (hslLit.test(line)) offenders.push(`${rel}:${i + 1} hsl literal → ${line.trim().slice(0, 80)}`);
      });
    }
    expect(offenders, `Raw color literals found:\n${offenders.join("\n")}`).toEqual([]);
  });
});

describe("button variants", () => {
  const buttonSrc = readFileSync(join(ROOT, "components/ui/button.tsx"), "utf8");

  it("exposes the rose/white variants used across the site", () => {
    for (const v of ["default", "hero", "accent", "soft", "outline", "secondary", "ghost", "link"]) {
      expect(buttonSrc).toContain(`${v}:`);
    }
  });

  it("includes hover/press micro-interactions", () => {
    expect(buttonSrc).toMatch(/active:scale-/);
    expect(buttonSrc).toMatch(/transition-(all|smooth)/);
    expect(buttonSrc).toMatch(/hover:-translate-y-/);
  });

  it("uses semantic color tokens for every variant background", () => {
    // No palette colors inside button.tsx
    expect(buttonSrc).not.toMatch(
      /\b(?:bg|text|border)-(slate|gray|zinc|pink|rose|red|blue|green)-\d{2,3}\b/,
    );
  });
});

describe("badge variants", () => {
  const badgeSrc = readFileSync(join(ROOT, "components/ui/badge.tsx"), "utf8");

  it("uses only semantic tokens", () => {
    for (const v of ["default", "secondary", "destructive", "outline"]) {
      expect(badgeSrc).toContain(`${v}:`);
    }
    expect(badgeSrc).not.toMatch(
      /\b(?:bg|text|border)-(slate|gray|zinc|pink|rose|red|blue|green)-\d{2,3}\b/,
    );
  });
});

describe("card hover utility", () => {
  const css = readFileSync(join(ROOT, "index.css"), "utf8");

  it("defines the .card-hover utility with lift + glow", () => {
    expect(css).toMatch(/\.card-hover\s*{/);
    expect(css).toMatch(/\.card-hover:hover\s*{[^}]*translateY/);
    expect(css).toMatch(/\.card-hover:hover\s*{[^}]*box-shadow/);
  });

  it("is applied in Features, Gallery, Download, and Proposal", () => {
    for (const f of [
      "components/site/Features.tsx",
      "components/site/Gallery.tsx",
      "components/site/Download.tsx",
      "components/site/Proposal.tsx",
    ]) {
      const src = readFileSync(join(ROOT, f), "utf8");
      expect(src, `${f} should use .card-hover`).toMatch(/card-hover/);
    }
  });
});

describe("WCAG token contrast (rose/pink palette)", () => {
  // Mirror computation from AccessibilityReport
  const hslToRgb = (h: number, s: number, l: number) => {
    s /= 100;
    l /= 100;
    const k = (n: number) => (n + h / 30) % 12;
    const a = s * Math.min(l, 1 - l);
    const f = (n: number) =>
      l - a * Math.max(-1, Math.min(k(n) - 3, Math.min(9 - k(n), 1)));
    return [f(0), f(8), f(4)] as const;
  };
  const lum = ([r, g, b]: readonly [number, number, number]) => {
    const c = (x: number) => (x <= 0.03928 ? x / 12.92 : Math.pow((x + 0.055) / 1.055, 2.4));
    return 0.2126 * c(r) + 0.7152 * c(g) + 0.0722 * c(b);
  };
  const ratio = (fg: [number, number, number], bg: [number, number, number]) => {
    const L1 = lum(hslToRgb(...fg));
    const L2 = lum(hslToRgb(...bg));
    const [a, b] = L1 > L2 ? [L1, L2] : [L2, L1];
    return (a + 0.05) / (b + 0.05);
  };

  const WHITE: [number, number, number] = [0, 0, 100];
  const ACCENT: [number, number, number] = [340, 90, 88];

  // Token values mirroring src/index.css :root
  const tokens = {
    primary: [335, 78, 44] as [number, number, number],
    secondary: [345, 72, 38] as [number, number, number],
    accentForeground: [335, 60, 24] as [number, number, number],
    mutedForeground: [340, 18, 40] as [number, number, number],
  };

  it("primary text on white meets AA (≥ 4.5:1)", () => {
    expect(ratio(tokens.primary, WHITE)).toBeGreaterThanOrEqual(4.5);
  });
  it("secondary text on white meets AA (≥ 4.5:1)", () => {
    expect(ratio(tokens.secondary, WHITE)).toBeGreaterThanOrEqual(4.5);
  });
  it("accent-foreground on accent surface meets AA (≥ 4.5:1)", () => {
    expect(ratio(tokens.accentForeground, ACCENT)).toBeGreaterThanOrEqual(4.5);
  });
  it("muted-foreground on white meets AA for body text (≥ 4.5:1)", () => {
    expect(ratio(tokens.mutedForeground, WHITE)).toBeGreaterThanOrEqual(4.5);
  });
});
