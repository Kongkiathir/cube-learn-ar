import { existsSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { lessons } from "@/data/lessons";

describe("lessons app links", () => {
  it("every lesson has a unique Google Play link and its own QR image", () => {
    const urls = lessons.map((l) => l.android.url);
    expect(new Set(urls).size).toBe(lessons.length);
    for (const l of lessons) {
      const id = l.android.url.split("id=com.archula.")[1];
      expect(l.android.url).toMatch(/^https:\/\/play\.google\.com\/store\/apps\/details\?id=com\.archula\.(sci|th)[1-3]_[1-3]$/);
      expect(l.android.qr, `${l.appName} missing QR`).toContain(`${id}.png`);
    }
  });

  it("every lesson has its own marker PDF in public/markers", () => {
    expect(new Set(lessons.map((l) => l.marker.url)).size).toBe(lessons.length);
    for (const l of lessons) {
      const code = l.marker.url.match(/^\/markers\/(\d{5})\.pdf$/)?.[1];
      expect(code, l.appName).toBeDefined();
      // รหัสหลักแรก 1 = ภาษาไทย, 2 = วิทยาศาสตร์ หลักที่ 3 = ชั้น
      expect(code![0]).toBe(l.subject === "ภาษาไทย" ? "1" : "2");
      expect(code![2]).toBe(l.grade.slice(-1));
      expect(l.marker.name.startsWith(`${code}_`)).toBe(true);
      expect(existsSync(`public${l.marker.url}`), `${l.marker.url} missing`).toBe(true);
    }
  });
});
