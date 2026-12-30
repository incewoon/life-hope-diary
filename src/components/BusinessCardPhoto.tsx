import { useRef, useState, type ChangeEvent } from "react";
import { Camera, ImagePlus, Trash2 } from "lucide-react";

interface Props {
  value: string;
  onChange: (value: string) => void;
}

/** Photos stay in the page's textFields so existing JSON backups include them. */
export function BusinessCardPhoto({ value, onChange }: Props) {
  const camera = useRef<HTMLInputElement>(null);
  const gallery = useRef<HTMLInputElement>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  const selectPhoto = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file) return;
    setError("");
    if (!file.type.startsWith("image/")) {
      setError("사진 파일을 선택해 주세요.");
      return;
    }
    setBusy(true);
    const url = URL.createObjectURL(file);
    try {
      const image = new Image();
      image.src = url;
      await image.decode();
      const scale = Math.min(1, 1600 / Math.max(image.naturalWidth, image.naturalHeight));
      const canvas = document.createElement("canvas");
      canvas.width = Math.max(1, Math.round(image.naturalWidth * scale));
      canvas.height = Math.max(1, Math.round(image.naturalHeight * scale));
      const context = canvas.getContext("2d");
      if (!context) throw new Error("Image conversion unavailable");
      context.fillStyle = "white";
      context.fillRect(0, 0, canvas.width, canvas.height);
      context.drawImage(image, 0, 0, canvas.width, canvas.height);
      onChange(canvas.toDataURL("image/jpeg", 0.9));
    } catch {
      setError("사진을 읽을 수 없습니다. JPG 또는 PNG 사진으로 다시 선택해 주세요.");
    } finally {
      URL.revokeObjectURL(url);
      setBusy(false);
    }
  };

  const buttonClass =
    "flex items-center justify-center gap-1.5 rounded-lg border border-border px-3 py-2 text-sm font-medium text-foreground hover:bg-secondary disabled:opacity-50";

  return (
    <div className="min-w-0">
      <h2 className="mb-3 text-sm font-semibold text-foreground">명함 사진</h2>
      <div className="flex aspect-[1.7] items-center justify-center overflow-hidden rounded-xl border border-dashed border-border bg-secondary/30">
        {value ? (
          <img
            src={value}
            alt="보관한 명함 사진"
            width={1600}
            height={941}
            fetchPriority="high"
            className="size-full object-contain"
          />
        ) : (
          <div className="px-4 text-center text-muted-foreground">
            <ImagePlus className="mx-auto mb-2 size-8" />
            <p className="text-sm">명함을 촬영하거나 사진을 선택하세요</p>
          </div>
        )}
      </div>
      <input
        ref={camera}
        type="file"
        accept="image/*"
        capture="environment"
        aria-label="명함 촬영 파일"
        className="hidden"
        onChange={(event) => void selectPhoto(event)}
      />
      <input
        ref={gallery}
        type="file"
        accept="image/*"
        aria-label="명함 사진 파일"
        className="hidden"
        onChange={(event) => void selectPhoto(event)}
      />
      <div className="mt-3 flex flex-wrap gap-2">
        <button
          type="button"
          disabled={busy}
          onClick={() => camera.current?.click()}
          className={buttonClass}
        >
          <Camera className="size-4" />
          촬영
        </button>
        <button
          type="button"
          disabled={busy}
          onClick={() => gallery.current?.click()}
          className={buttonClass}
        >
          <ImagePlus className="size-4" />
          {value ? "사진 교체" : "사진 추가"}
        </button>
        {value ? (
          <button
            type="button"
            disabled={busy}
            onClick={() => {
              if (confirm("명함 사진을 삭제할까요?")) onChange("");
            }}
            className={buttonClass}
          >
            <Trash2 className="size-4" />
            사진 삭제
          </button>
        ) : null}
      </div>
      <p className="mt-2 text-xs text-muted-foreground">
        {busy ? "사진을 준비하는 중…" : "사진은 이 기기에만 저장되며 백업에도 포함됩니다."}
      </p>
      {error ? (
        <p role="alert" className="mt-2 text-sm text-destructive">
          {error}
        </p>
      ) : null}
    </div>
  );
}
