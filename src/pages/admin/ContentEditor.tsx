import { useEffect, useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import { useAuth } from "@/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { ArrowLeft, Plus, RotateCcw, Save, Trash2 } from "lucide-react";
import { toast } from "sonner";
import MediaField from "@/components/admin/MediaField";
import { contentSchema, defaultContent, FieldDef, SectionKey, SiteContent } from "@/lib/siteContent";
import { useAllContent, saveSection, resetSection } from "@/hooks/useSiteContent";

type Row = Record<string, string>;
type SectionData = Record<string, unknown>;

const Field = ({ def, value, onChange }: { def: FieldDef; value: string; onChange: (v: string) => void }) => {
  if (def.type === "image" || def.type === "video")
    return <MediaField label={def.label} kind={def.type} value={value} onChange={onChange} />;
  return (
    <div className="space-y-1.5">
      <label className="text-xs font-medium text-muted-foreground">{def.label}</label>
      {def.type === "textarea" ? (
        <Textarea rows={3} value={value} onChange={(e) => onChange(e.target.value)} />
      ) : (
        <Input value={value} onChange={(e) => onChange(e.target.value)} />
      )}
    </div>
  );
};

const ContentEditor = () => {
  const { session, isAdmin, loading } = useAuth();
  const navigate = useNavigate();
  const { content, loading: contentLoading } = useAllContent();
  const [draft, setDraft] = useState<Partial<Record<SectionKey, SectionData>>>({});
  const [saving, setSaving] = useState<SectionKey | null>(null);

  useEffect(() => {
    if (!contentLoading) setDraft(content as unknown as Record<SectionKey, SectionData>);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [contentLoading]);

  if (loading) return <div className="min-h-screen grid place-items-center">กำลังโหลด...</div>;
  if (!session || !isAdmin) return <Navigate to="/admin/login" replace />;

  const setField = (section: SectionKey, key: string, value: unknown) =>
    setDraft((d) => ({ ...d, [section]: { ...(d[section] ?? {}), [key]: value } }));

  const save = async (section: SectionKey) => {
    setSaving(section);
    try {
      await saveSection(section, draft[section]);
      toast.success("บันทึกแล้ว");
    } catch (e) {
      toast.error("บันทึกไม่สำเร็จ", { description: e instanceof Error ? e.message : String(e) });
    } finally {
      setSaving(null);
    }
  };

  const reset = async (section: SectionKey) => {
    if (!confirm("คืนค่าเริ่มต้นของส่วนนี้?")) return;
    try {
      await resetSection(section);
      setDraft((d) => ({ ...d, [section]: defaultContent[section] as unknown as SectionData }));
      toast.success("คืนค่าเริ่มต้นแล้ว");
    } catch (e) {
      toast.error("ไม่สำเร็จ", { description: e instanceof Error ? e.message : String(e) });
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border bg-card sticky top-0 z-10">
        <div className="container h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Button variant="ghost" size="icon" onClick={() => navigate("/admin/dashboard")}>
              <ArrowLeft className="h-4 w-4" />
            </Button>
            <div>
              <div className="font-display font-bold">แก้ไขเนื้อหาเว็บไซต์</div>
              <div className="text-xs text-muted-foreground">ข้อความ รูปภาพ และวิดีโอหน้าเว็บ</div>
            </div>
          </div>
          <Button variant="outline" size="sm" onClick={() => window.open("/", "_blank")}>ดูหน้าเว็บ</Button>
        </div>
      </header>

      <main className="container py-8">
        <Tabs defaultValue={contentSchema[0].key}>
          <TabsList className="flex-wrap h-auto">
            {contentSchema.map((s) => (
              <TabsTrigger key={s.key} value={s.key}>{s.label}</TabsTrigger>
            ))}
          </TabsList>

          {contentSchema.map((s) => {
            const data = (draft[s.key] ?? {}) as SectionData;
            return (
              <TabsContent key={s.key} value={s.key} className="mt-4 space-y-4">
                <Card className="p-5 space-y-4">
                  <h3 className="font-bold">ข้อความหลัก</h3>
                  <div className="grid md:grid-cols-2 gap-4">
                    {s.fields.map((f) => (
                      <div key={f.key} className={f.type === "textarea" || f.type === "image" ? "md:col-span-2" : ""}>
                        <Field
                          def={f}
                          value={String((data[f.key] as string) ?? "")}
                          onChange={(v) => setField(s.key, f.key, v)}
                        />
                      </div>
                    ))}
                  </div>
                </Card>

                {s.lists.map((list) => {
                  const rows = ((data[list.key] as Row[]) ?? []) as Row[];
                  const update = (i: number, key: string, v: string) =>
                    setField(s.key, list.key, rows.map((r, ri) => (ri === i ? { ...r, [key]: v } : r)));
                  return (
                    <Card key={list.key} className="p-5 space-y-4">
                      <div className="flex items-center justify-between">
                        <h3 className="font-bold">{list.label}</h3>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() =>
                            setField(s.key, list.key, [
                              ...rows,
                              Object.fromEntries(list.fields.map((f) => [f.key, ""])),
                            ])
                          }
                        >
                          <Plus className="h-4 w-4 mr-1.5" />{list.addLabel}
                        </Button>
                      </div>
                      <div className="space-y-4">
                        {rows.map((row, i) => (
                          <div key={i} className="rounded-xl border border-border p-4 space-y-3">
                            <div className="flex items-center justify-between">
                              <span className="text-xs font-semibold text-muted-foreground">#{i + 1}</span>
                              <Button
                                variant="ghost"
                                size="icon"
                                onClick={() => setField(s.key, list.key, rows.filter((_, ri) => ri !== i))}
                              >
                                <Trash2 className="h-4 w-4 text-destructive" />
                              </Button>
                            </div>
                            <div className="grid md:grid-cols-2 gap-4">
                              {list.fields.map((f) => (
                                <div key={f.key} className={f.type === "textarea" || f.type === "image" || f.type === "video" ? "md:col-span-2" : ""}>
                                  <Field def={f} value={String(row[f.key] ?? "")} onChange={(v) => update(i, f.key, v)} />
                                </div>
                              ))}
                            </div>
                          </div>
                        ))}
                        {rows.length === 0 && <p className="text-sm text-muted-foreground">ยังไม่มีรายการ</p>}
                      </div>
                    </Card>
                  );
                })}

                <div className="flex gap-2">
                  <Button onClick={() => save(s.key)} disabled={saving === s.key}>
                    <Save className="h-4 w-4 mr-1.5" />
                    {saving === s.key ? "กำลังบันทึก..." : "บันทึกส่วนนี้"}
                  </Button>
                  <Button variant="outline" onClick={() => reset(s.key)}>
                    <RotateCcw className="h-4 w-4 mr-1.5" />คืนค่าเริ่มต้น
                  </Button>
                </div>
              </TabsContent>
            );
          })}
        </Tabs>
      </main>
    </div>
  );
};

export default ContentEditor;

export type { SiteContent };
