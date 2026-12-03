// ดาวน์โหลดไฟล์ทีละไฟล์ผ่าน fetch เพื่อให้หน้าเว็บรู้ความคืบหน้า (ไฟล์ PDF ใหญ่ 2–90 MB)
// แล้วค่อยส่งให้เบราว์เซอร์บันทึกด้วยชื่อไฟล์เดิม ผู้ใช้จึงเห็น % ตั้งแต่กดปุ่ม ไม่ต้องรอเงียบ ๆ

export interface DownloadFile {
  url: string;
  /** ชื่อไฟล์ที่ผู้ใช้จะได้ */
  name: string;
  /** ขนาดไฟล์ (ไบต์) ที่คาดไว้ ใช้คำนวณ % */
  size: number;
}

export interface DownloadProgress {
  /** ลำดับไฟล์ที่กำลังโหลด (เริ่ม 0) */
  index: number;
  count: number;
  /** ไบต์ที่โหลดแล้วรวมทุกไฟล์ */
  loaded: number;
  /** ไบต์ทั้งหมดที่คาดไว้ */
  total: number;
}

const MB = 1024 * 1024;

/** 27_544_123 → "26.3 MB", ไฟล์เกิน 100 MB ไม่มีทศนิยม */
export const formatMB = (bytes: number) => {
  const mb = bytes / MB;
  return `${mb >= 100 ? Math.round(mb) : mb.toFixed(1)} MB`;
};

export const totalSize = (files: DownloadFile[]) => files.reduce((sum, f) => sum + f.size, 0);

/** ให้เบราว์เซอร์บันทึกไฟล์ (หรือเปิดลิงก์ตรง ถ้า href ไม่ใช่ blob) ด้วยชื่อที่กำหนด */
export const saveAs = (href: string, name: string) => {
  const a = document.createElement("a");
  a.href = href;
  a.download = name;
  document.body.append(a);
  a.click();
  a.remove();
};

export async function downloadFiles(
  files: DownloadFile[],
  { signal, onProgress }: { signal?: AbortSignal; onProgress?: (p: DownloadProgress) => void } = {}
) {
  const total = totalSize(files);
  let finished = 0;

  for (const [index, file] of files.entries()) {
    const res = await fetch(file.url, { signal });
    if (!res.ok) throw new Error(`${file.url}: HTTP ${res.status}`);

    let blob: Blob;
    if (res.body) {
      const reader = res.body.getReader();
      const chunks: Uint8Array[] = [];
      let loaded = 0;
      for (;;) {
        const { done, value } = await reader.read();
        if (done) break;
        chunks.push(value);
        loaded += value.length;
        onProgress?.({ index, count: files.length, loaded: finished + Math.min(loaded, file.size), total });
      }
      blob = new Blob(chunks, { type: res.headers.get("content-type") ?? "application/pdf" });
    } else {
      blob = await res.blob();
    }

    // บันทึกทันทีที่ไฟล์นี้เสร็จ ผู้ใช้จะเห็นไฟล์แรกในโฟลเดอร์ดาวน์โหลดระหว่างรอไฟล์ถัดไป
    const href = URL.createObjectURL(blob);
    saveAs(href, file.name);
    setTimeout(() => URL.revokeObjectURL(href), 60_000);

    finished += file.size;
    onProgress?.({ index, count: files.length, loaded: finished, total });
  }
}
