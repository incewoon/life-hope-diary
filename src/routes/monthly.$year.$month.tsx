import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useRef } from "react";

import { HandwritingCanvas, type BoardBg } from "@/components/HandwritingCanvas";
import { MiniCalendar } from "@/components/MiniCalendar";
import { MonthlyChecklist } from "@/components/MonthlyChecklist";
import { PageShell } from "@/components/PageShell";
import { usePageText } from "@/lib/use-page-text";
import { monthlyId, pad2 } from "@/lib/year";

export const Route = createFileRoute("/monthly/$year/$month")({
  head: () => ({
    meta: [
      { title: "월간 플랜 — LH 업무수첩" },
      { name: "description", content: "월별 일정과 목표를 손글씨로 기록하는 월간 플랜." },
      { property: "og:title", content: "월간 플랜 — LH 업무수첩" },
      { property: "og:description", content: "달력·체크리스트와 함께 월간 계획을 남기세요." },
    ],
  }),
  component: MonthlyPage,
});

function parsePair(raw: string | undefined, fallback: [number, number]): [number, number] {
  const [a, b] = (raw ?? "").split(",").map(Number);
  if (!Number.isFinite(a) || !Number.isFinite(b) || (a as number) <= 0 || (b as number) <= 0) {
    return fallback;
  }
  return [a as number, b as number];
}

function MonthlyPage() {
  const { year, month } = Route.useParams();
  const y = Number(year);
  const m = Number(month);
  const id = monthlyId(y, m);
  const { fields, setField, status } = usePageText(id, "monthly");
  const navigate = useNavigate();

  // 0,0 = 아직 고정되지 않음 → 필기판이 스크롤 영역 크기에 반응형으로 맞춰짐
  const [baseWidth, baseHeight] = parsePair(fields["canvasBase"], [0, 0]);
  const [cols, rows] = parsePair(fields["canvasGrid"], [1, 1]);
  const zoom = Number(fields["canvasZoom"]) || 1;
  const touchStartX = useRef<number | null>(null);

  const goMonth = (delta: number) => {
    const next = new Date(y, m - 1 + delta, 1);
    navigate({
      to: "/monthly/$year/$month",
      params: { year: String(next.getFullYear()), month: pad2(next.getMonth() + 1) },
    });
  };

  return (
    <PageShell
      title={
        <Link to="/calendar/$year" params={{ year: String(y) }}>
          {`${y}년 ${m}월 플랜`}
        </Link>
      }
      subtitle={status === "saving" ? "저장 중…" : status === "saved" ? "저장됨" : "달력 · 체크리스트 · 메모"}
      wide
    >
      <div className="grid gap-4 lg:grid-cols-[320px_260px_1fr]">
        <div
          onTouchStart={(e) => {
            touchStartX.current = e.touches[0]?.clientX ?? null;
          }}
          onTouchEnd={(e) => {
            if (touchStartX.current == null) return;
            const dx = (e.changedTouches[0]?.clientX ?? 0) - touchStartX.current;
            touchStartX.current = null;
            if (Math.abs(dx) < 60) return;
            goMonth(dx < 0 ? 1 : -1);
          }}
        >
          <MiniCalendar year={y} month={m} dayTarget="daily" showDayInfo />
        </div>
        <MonthlyChecklist
          value={fields["checklist"]}
          onChange={(next) => setField("checklist", next)}
        />
        <HandwritingCanvas
          pageId={id}
          pageType="monthly"
          background={(fields["canvasBg"] as BoardBg | undefined) ?? "none"}
          onBackgroundChange={(bg) => setField("canvasBg", bg)}
          textsValue={fields["canvasTexts"]}
          onTextsChange={(json) => setField("canvasTexts", json)}
          zoom={zoom}
          onZoomChange={(z) => setField("canvasZoom", String(z))}
          fixed={{
            baseWidth,
            baseHeight,
            cols,
            rows,
            onChange: (c, r) => setField("canvasGrid", `${c},${r}`),
            onFixBase: (w, h) => {
              if (!fields["canvasBase"]) setField("canvasBase", `${w},${h}`);
            },
          }}
        />
      </div>
    </PageShell>
  );
}
