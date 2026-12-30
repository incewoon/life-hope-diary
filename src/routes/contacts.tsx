import { useEffect } from "react";
import { createFileRoute, useNavigate } from "@tanstack/react-router";

import { DocList } from "@/components/DocList";
import { HandwritingCanvas } from "@/components/HandwritingCanvas";
import { PageShell } from "@/components/PageShell";
import { BusinessCardPhoto } from "@/components/BusinessCardPhoto";
import { docTitle, useDocList } from "@/lib/use-doc-list";
import { usePageText } from "@/lib/use-page-text";

export const Route = createFileRoute("/contacts")({
  validateSearch: (search: Record<string, unknown>) => ({
    id: typeof search["id"] === "string" ? (search["id"] as string) : undefined,
  }),
  head: () => ({
    meta: [
      { title: "명함 — LH 업무수첩" },
      { name: "description", content: "명함 사진과 성명·소속·연락 정보를 기기에 보관합니다." },
      { property: "og:title", content: "명함 — LH 업무수첩" },
      { property: "og:description", content: "명함 사진과 연락 정보를 함께 정리하세요." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: ContactsPage,
});

const FIELDS = ["소속", "직위 / 직급", "연락처", "이메일"] as const;

function ContactsPage() {
  const { id } = Route.useSearch();
  const navigate = useNavigate({ from: Route.fullPath });
  const { docs, loaded, refresh, create, remove } = useDocList("contact");

  const selected = docs.find((d) => d.id === id);

  useEffect(() => {
    if (!loaded) return;
    if (!id && docs[0]) void navigate({ search: { id: docs[0].id }, replace: true });
    if (id && !docs.some((d) => d.id === id))
      void navigate({ search: { id: docs[0]?.id }, replace: true });
  }, [loaded, id, docs, navigate]);

  const handleCreate = async () => {
    const newDocId = await create({ 성명: "" });
    void navigate({ search: { id: newDocId } });
  };

  return (
    <PageShell title="명함" subtitle="명함 사진과 연락 정보를 함께 보관하세요" wide>
      <div className="grid gap-4 md:grid-cols-[16rem_1fr]">
        <DocList
          items={docs.map((d) => ({
            id: d.id,
            title: docTitle(d, "명함", "성명"),
            sub:
              [d.textFields?.["소속"], d.textFields?.["연락처"]].filter(Boolean).join(" · ") ||
              undefined,
          }))}
          selectedId={id}
          onSelect={(next) => void navigate({ search: { id: next } })}
          onCreate={() => void handleCreate()}
          onDelete={(target) => void remove(target)}
          addLabel="새 명함"
          emptyLabel="보관한 명함이 없습니다. 새 명함을 추가하세요."
        />

        {selected ? (
          <ContactDetail key={selected.id} pageId={selected.id} onSaved={refresh} />
        ) : (
          <div className="rounded-xl border border-dashed border-border p-10 text-center text-sm text-muted-foreground">
            목록에서 명함을 선택하거나 새 명함을 추가하세요.
          </div>
        )}
      </div>
    </PageShell>
  );
}

function ContactDetail({ pageId, onSaved }: { pageId: string; onSaved: () => Promise<void> }) {
  const { fields, setField, status, loaded } = usePageText(pageId, "contact");

  useEffect(() => {
    if (status === "saved") void onSaved();
  }, [status, onSaved]);

  if (!loaded) return <p className="text-sm text-muted-foreground">명함을 불러오는 중…</p>;

  return (
    <section className="min-w-0">
      <div className="mb-4 grid gap-5 rounded-xl border border-border bg-card p-4 xl:grid-cols-2">
        <BusinessCardPhoto
          value={fields["businessCardPhoto"] ?? ""}
          onChange={(value) => setField("businessCardPhoto", value)}
        />
        <div className="min-w-0">
          <div className="mb-3 flex items-center gap-3">
            <h2 className="flex-1 text-sm font-semibold text-foreground">명함 정보</h2>
            <span role="status" className="shrink-0 text-xs text-muted-foreground">
              {status === "saving" ? "저장 중…" : status === "saved" ? "저장됨" : "자동 저장"}
            </span>
          </div>
          <label className="mb-3 block">
            <span className="mb-1 block text-xs font-medium text-muted-foreground">성명</span>
            <input
              value={fields["성명"] ?? ""}
              onChange={(e) => setField("성명", e.target.value)}
              placeholder="성명"
              className="w-full rounded-xl border border-border bg-card px-3 py-2 text-base font-semibold text-foreground outline-none focus:border-primary"
            />
          </label>

          <div className="mb-4 grid gap-3 sm:grid-cols-2">
            {FIELDS.map((k) => (
              <label key={k} className="block">
                <span className="mb-1 block text-xs font-medium text-muted-foreground">{k}</span>
                <input
                  value={fields[k] ?? ""}
                  onChange={(e) => setField(k, e.target.value)}
                  className="w-full rounded-xl border border-border bg-card px-3 py-2 text-sm text-foreground outline-none focus:border-primary"
                />
              </label>
            ))}
          </div>
        </div>
      </div>

      <HandwritingCanvas pageId={pageId} pageType="contact" grid minHeight={420} label="메모" />
    </section>
  );
}
