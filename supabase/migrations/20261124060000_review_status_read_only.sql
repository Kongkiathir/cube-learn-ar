-- การตรวจสอบ Marker/Model เสร็จสิ้นแล้ว: ปิดสิทธิ์เพิ่ม/แก้ไข review_status ให้เหลืออ่านอย่างเดียว
-- (แก้ security finding: "Anyone can change any record in review_status")

DROP POLICY IF EXISTS "Anyone can add review status" ON public.review_status;
DROP POLICY IF EXISTS "Anyone can update review status" ON public.review_status;

REVOKE INSERT, UPDATE, DELETE ON public.review_status FROM anon;
REVOKE INSERT, UPDATE, DELETE ON public.review_status FROM authenticated;

-- ยังคงให้ทุกคนอ่านผลการตรวจได้ (policy "Anyone can view review status" เดิม)
GRANT SELECT ON public.review_status TO anon, authenticated;
