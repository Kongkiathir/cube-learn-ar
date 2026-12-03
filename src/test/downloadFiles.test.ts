import { afterEach, describe, expect, it, vi } from "vitest";
import { downloadFiles, formatMB } from "@/lib/downloadFiles";

// ไฟล์ปลอมที่ส่งข้อมูลมาเป็น 2 ก้อน เพื่อดูว่ารายงานความคืบหน้าระหว่างโหลด
const streamOf = (...parts: number[]) =>
  new ReadableStream<Uint8Array>({
    start(c) {
      parts.forEach((n) => c.enqueue(new Uint8Array(n)));
      c.close();
    },
  });

describe("downloadFiles", () => {
  afterEach(() => vi.unstubAllGlobals());

  it("reports progress across files and saves each with its original name", async () => {
    vi.stubGlobal("fetch", vi.fn(async () => new Response(streamOf(60, 40), { headers: { "content-type": "application/pdf" } })));
    URL.createObjectURL = vi.fn(() => "blob:test");
    URL.revokeObjectURL = vi.fn();
    const saved: string[] = [];
    const click = vi.spyOn(HTMLAnchorElement.prototype, "click").mockImplementation(function (this: HTMLAnchorElement) {
      saved.push(this.download);
    });

    const progress: number[] = [];
    await downloadFiles(
      [
        { url: "/a.pdf", name: "ก.pdf", size: 100 },
        { url: "/b.pdf", name: "ข.pdf", size: 100 },
      ],
      { onProgress: (p) => progress.push(p.loaded) }
    );

    expect(saved).toEqual(["ก.pdf", "ข.pdf"]);
    expect(progress).toEqual([60, 100, 100, 160, 200, 200]);
    click.mockRestore();
  });

  it("fails on HTTP errors so the button can offer the direct link", async () => {
    vi.stubGlobal("fetch", vi.fn(async () => new Response("", { status: 404 })));
    await expect(downloadFiles([{ url: "/x.pdf", name: "x.pdf", size: 1 }])).rejects.toThrow("404");
  });

  it("formats sizes in MB", () => {
    expect(formatMB(27_544_123)).toBe("26.3 MB");
    expect(formatMB(110_000_000)).toBe("105 MB");
  });
});
