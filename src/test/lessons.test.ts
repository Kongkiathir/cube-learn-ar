import { existsSync, statSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { grades, lessonPlan, lessons, subjects } from "@/data/lessons";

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

  it("every subject and grade has its own lesson plan PDF", () => {
    const plans = subjects.flatMap((s) => grades.map((g) => lessonPlan(s, g)));
    expect(new Set(plans.map((p) => p.url)).size).toBe(6);
    for (const p of plans) expect(existsSync(`public${p.url}`), `${p.url} missing`).toBe(true);
    expect(lessonPlan("วิทยาศาสตร์", "ป.1")).toMatchObject({ url: "/lesson-plans/sci1.pdf", name: "Lesson plan วิทย์ ป.1 แผนAและB.pdf" });
  });

  it("file sizes shown on download buttons match the PDFs in public/", () => {
    const files = [...lessons.map((l) => l.marker), ...subjects.flatMap((s) => grades.map((g) => lessonPlan(s, g)))];
    for (const f of files) {
      expect(f.size, `ขนาด ${f.url} ใน src/data/lessons.ts ไม่ตรงกับไฟล์จริง`).toBe(statSync(`public${f.url}`).size);
    }
  });
});
