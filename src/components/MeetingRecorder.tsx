import { useCallback, useEffect, useRef, useState } from "react";
import { format } from "date-fns";
import { ExternalLink, Mic, Square } from "lucide-react";
import { toast } from "sonner";

function pad(n: number) {
  return String(n).padStart(2, "0");
}

function formatElapsed(sec: number) {
  return `${pad(Math.floor(sec / 3600))}:${pad(Math.floor((sec % 3600) / 60))}:${pad(sec % 60)}`;
}

function extFor(mime: string) {
  if (mime.includes("mp4")) return "m4a";
  if (mime.includes("ogg")) return "ogg";
  if (mime.includes("wav")) return "wav";
  return "webm";
}

function saveRecordingToDevice(url: string, name: string) {
  try {
    const a = document.createElement("a");
    a.href = url;
    a.download = name;
    a.rel = "noopener";
    document.body.appendChild(a);
    a.click();
    a.remove();
    return true;
  } catch {
    return false;
  }
}

/** 제미나이·타 앱 호환성이 좋은 순서로 녹음 형식 선택 */
function pickMimeType(): string | undefined {
  const candidates = ["audio/mp4", "audio/mpeg", "audio/webm;codecs=opus", "audio/webm"];
  if (typeof MediaRecorder === "undefined") return undefined;
  return candidates.find((m) => MediaRecorder.isTypeSupported(m));
}

interface Props {
  /** 녹음 파일 이름에 사용할 회의 정보 */
  meta: { title: string; datetime: string; place: string; attendees: string };
}

/** 회의 녹음 — 세션 동안만 메모리에 보관 (IndexedDB 저장 안 함) */
export function MeetingRecorder({ meta }: Props) {
  const [recording, setRecording] = useState(false);
  const [elapsed, setElapsed] = useState(0);
  const [file, setFile] = useState<File | null>(null);
  const [url, setUrl] = useState<string | null>(null);

  const recorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<BlobPart[]>([]);
  const urlRef = useRef<string | null>(null);

  useEffect(() => {
    return () => {
      if (urlRef.current) URL.revokeObjectURL(urlRef.current);
      recorderRef.current?.stream.getTracks().forEach((t) => t.stop());
    };
  }, []);

  useEffect(() => {
    if (!recording) return;
    const t = setInterval(() => setElapsed((v) => v + 1), 1000);
    return () => clearInterval(t);
  }, [recording]);

  const start = useCallback(async () => {
    let stream: MediaStream;
    try {
      stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    } catch {
      toast.error("마이크 권한이 필요합니다", {
        description: "기기 설정에서 마이크 접근을 허용해 주세요.",
      });
      return;
    }

    const preferred = pickMimeType();
    const recorder = new MediaRecorder(stream, preferred ? { mimeType: preferred } : undefined);
    chunksRef.current = [];
    recorder.ondataavailable = (e) => {
      if (e.data.size > 0) chunksRef.current.push(e.data);
    };
    recorder.onstop = () => {
      const mime = recorder.mimeType || "audio/webm";
      const blob = new Blob(chunksRef.current, { type: mime });
      const name = `회의록-${(meta.title || "회의").replace(/[\\/:*?"<>|]/g, "")}-${format(
        new Date(),
        "yyyyMMdd-HHmm",
      )}.${extFor(mime)}`;
      if (urlRef.current) URL.revokeObjectURL(urlRef.current);
      const next = URL.createObjectURL(blob);
      urlRef.current = next;
      setFile(new File([blob], name, { type: mime }));
      setUrl(next);
      const autoSaved = saveRecordingToDevice(next, name);
      if (autoSaved) {
        toast.success("녹음 파일을 자동 저장합니다", {
          description: "브라우저가 저장 승인을 요청하면 승인해 주세요.",
        });
      } else {
        toast.error("녹음 파일을 자동 저장하지 못했습니다", {
          description: "브라우저의 다운로드 차단 설정을 확인해 주세요.",
        });
      }
      stream.getTracks().forEach((t) => t.stop());
    };

    recorderRef.current = recorder;
    setElapsed(0);
    setFile(null);
    setUrl(null);
    recorder.start();
    setRecording(true);
  }, [meta.title]);

  const stop = useCallback(() => {
    recorderRef.current?.stop();
    recorderRef.current = null;
    setRecording(false);
  }, []);

  const canShare =
    typeof navigator !== "undefined" &&
    typeof navigator.canShare === "function" &&
    !!file &&
    navigator.canShare({ files: [file] });

  const openInOtherApp = async () => {
    if (!file) return;

    if (canShare) {
      try {
        await navigator.share({ files: [file], title: file.name });
      } catch (error) {
        if (error instanceof DOMException && error.name === "AbortError") return;
        toast.error("다른 앱으로 열지 못했습니다", {
          description: "앱 선택 화면에서 다시 시도해 주세요.",
        });
      }
      return;
    }

    if (!url) return;
    const opened = window.open(url, "_blank");
    if (opened) {
      opened.opener = null;
      toast.success("녹음 파일을 새 창에서 열었습니다", {
        description: "브라우저 메뉴에서 다른 앱으로 열기를 선택해 주세요.",
      });
    } else {
      toast.error("다른 앱으로 열기를 지원하지 않습니다", {
        description: "안드로이드 크롬에서 게시된 주소를 열어 다시 시도해 주세요.",
      });
    }
  };

  return (
    <section className="mb-4 rounded-xl border border-border bg-card p-3">
      <div className="flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={() => (recording ? stop() : void start())}
          className={
            recording
              ? "flex size-11 items-center justify-center rounded-full bg-destructive text-destructive-foreground"
              : "flex size-11 items-center justify-center rounded-full bg-primary text-primary-foreground"
          }
          aria-label={recording ? "녹음 정지" : "녹음 시작"}
        >
          {recording ? <Square className="size-5" /> : <Mic className="size-5" />}
        </button>

        <div className="flex items-center gap-2">
          {recording ? (
            <span className="size-2 animate-pulse rounded-full bg-destructive" aria-hidden />
          ) : null}
          <span className="font-mono text-lg tabular-nums text-foreground">
            {formatElapsed(elapsed)}
          </span>
        </div>

        {url ? (
          <audio src={url} controls className="h-10 min-w-0 flex-1" />
        ) : (
          <span className="text-sm text-muted-foreground">
            {recording ? "녹음 중…" : "녹음 버튼을 눌러 회의를 녹음하세요."}
          </span>
        )}

        {file ? (
          <button
            type="button"
            onClick={() => void openInOtherApp()}
            className="flex items-center gap-1.5 rounded-xl border border-border px-3 py-2 text-sm text-foreground"
          >
            <ExternalLink className="size-4" />
            다른 앱으로 열기
          </button>
        ) : null}
      </div>
    </section>
  );
}
