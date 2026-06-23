"use client";

import Image from "next/image";
import { useRef, useState, useTransition } from "react";
import {
  reorderImages,
  uploadImageDirect,
  removeImage,
  setCover,
  removeGroup,
  renameGroup,
} from "./actions";

interface Props {
  projectSlug: string;
  label: string;
  images: string[];
}

export default function GroupEditor({ projectSlug, label, images: initial }: Props) {
  const [images, setImages] = useState<string[]>(initial);
  const [draggingIndex, setDraggingIndex] = useState<number | null>(null);
  const [overIndex, setOverIndex] = useState<number | null>(null);
  const [fileDragActive, setFileDragActive] = useState(false);
  const [busy, setBusy] = useState(false);
  const [progress, setProgress] = useState<{ done: number; total: number } | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [, startTransition] = useTransition();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const dropDepth = useRef(0);

  async function handleFiles(files: FileList | File[]) {
    const list = Array.from(files).filter((f) => f.type.startsWith("image/"));
    if (list.length === 0) return;
    setBusy(true);
    setError(null);
    setProgress({ done: 0, total: list.length });
    try {
      for (let i = 0; i < list.length; i++) {
        const f = list[i];
        const fd = new FormData();
        fd.set("projectSlug", projectSlug);
        fd.set("groupLabel", label);
        fd.set("file", f);
        const newPath = await uploadImageDirect(fd);
        setImages((prev) => [...prev, newPath]);
        setProgress({ done: i + 1, total: list.length });
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Upload failed");
    } finally {
      setBusy(false);
      setProgress(null);
      if (fileInputRef.current) fileInputRef.current.value = "";
    }
  }

  function reorderLocally(from: number, to: number) {
    if (from === to) return;
    const next = images.slice();
    const [moved] = next.splice(from, 1);
    next.splice(to, 0, moved);
    setImages(next);
    startTransition(async () => {
      try {
        await reorderImages(projectSlug, label, next);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Reorder failed");
      }
    });
  }

  async function handleRemove(imagePath: string) {
    setImages((prev) => prev.filter((p) => p !== imagePath));
    const fd = new FormData();
    fd.set("projectSlug", projectSlug);
    fd.set("groupLabel", label);
    fd.set("imagePath", imagePath);
    try {
      await removeImage(fd);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Remove failed");
    }
  }

  async function handleSetCover(imagePath: string) {
    const fd = new FormData();
    fd.set("projectSlug", projectSlug);
    fd.set("imagePath", imagePath);
    try {
      await setCover(fd);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Set cover failed");
    }
  }

  return (
    <div
      className={`border rounded-sm bg-background transition ${
        fileDragActive
          ? "border-foreground bg-foreground/5"
          : "border-border"
      }`}
      onDragEnter={(e) => {
        if (![...e.dataTransfer.types].includes("Files")) return;
        e.preventDefault();
        dropDepth.current += 1;
        setFileDragActive(true);
      }}
      onDragOver={(e) => {
        if (![...e.dataTransfer.types].includes("Files")) return;
        e.preventDefault();
        e.dataTransfer.dropEffect = "copy";
      }}
      onDragLeave={(e) => {
        if (![...e.dataTransfer.types].includes("Files")) return;
        dropDepth.current -= 1;
        if (dropDepth.current <= 0) {
          dropDepth.current = 0;
          setFileDragActive(false);
        }
      }}
      onDrop={(e) => {
        if (![...e.dataTransfer.types].includes("Files")) return;
        e.preventDefault();
        dropDepth.current = 0;
        setFileDragActive(false);
        if (e.dataTransfer.files.length > 0) {
          handleFiles(e.dataTransfer.files);
        }
      }}
    >
      <div className="flex items-center justify-between gap-4 px-4 py-3 border-b border-border">
        <form
          action={async (formData) => {
            await renameGroup(formData);
          }}
          className="flex items-center gap-2 flex-1"
        >
          <input type="hidden" name="projectSlug" value={projectSlug} />
          <input type="hidden" name="oldLabel" value={label} />
          <input
            name="newLabel"
            defaultValue={label}
            className="text-sm font-medium bg-transparent border-b border-transparent focus:border-foreground focus:outline-none px-1 py-0.5 w-full max-w-md"
          />
          <button
            type="submit"
            className="text-[10px] uppercase tracking-wider text-muted hover:text-foreground"
          >
            Save name
          </button>
        </form>
        <form
          action={async (formData) => {
            await removeGroup(formData);
          }}
        >
          <input type="hidden" name="projectSlug" value={projectSlug} />
          <input type="hidden" name="groupLabel" value={label} />
          <button
            type="submit"
            className="text-[10px] uppercase tracking-wider text-red-600 hover:text-red-700"
            onClick={(e) => {
              if (!confirm(`Delete group "${label}"?`)) e.preventDefault();
            }}
          >
            Remove group
          </button>
        </form>
      </div>

      <div className="px-4 py-4">
        {images.length === 0 ? (
          <p className="text-xs text-muted italic mb-4">
            Drag images here, or pick a file below.
          </p>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-3 mb-4">
            {images.map((src, i) => (
              <div
                key={src}
                draggable
                onDragStart={(e) => {
                  e.dataTransfer.effectAllowed = "move";
                  e.dataTransfer.setData("text/plain", String(i));
                  setDraggingIndex(i);
                }}
                onDragOver={(e) => {
                  if ([...e.dataTransfer.types].includes("Files")) return;
                  e.preventDefault();
                  e.dataTransfer.dropEffect = "move";
                  setOverIndex(i);
                }}
                onDrop={(e) => {
                  if ([...e.dataTransfer.types].includes("Files")) return;
                  e.preventDefault();
                  const from = Number(e.dataTransfer.getData("text/plain"));
                  if (Number.isFinite(from)) reorderLocally(from, i);
                  setOverIndex(null);
                  setDraggingIndex(null);
                }}
                onDragEnd={() => {
                  setDraggingIndex(null);
                  setOverIndex(null);
                }}
                className={`group relative border rounded-sm overflow-hidden cursor-grab active:cursor-grabbing transition ${
                  draggingIndex === i
                    ? "opacity-40 border-foreground"
                    : overIndex === i
                    ? "border-foreground ring-2 ring-foreground/30"
                    : "border-border"
                }`}
              >
                <div className="relative aspect-square bg-neutral-100 pointer-events-none">
                  <Image
                    src={src}
                    alt={`${label} ${i + 1}`}
                    fill
                    className="object-contain"
                    sizes="200px"
                  />
                </div>
                <div className="absolute inset-x-0 bottom-0 bg-black/70 text-white opacity-0 group-hover:opacity-100 transition-opacity p-1.5 flex items-center justify-end gap-1">
                  <button
                    type="button"
                    title="Use as cover"
                    onClick={() => handleSetCover(src)}
                    className="text-[10px] uppercase tracking-wider px-1.5 hover:bg-white/20 rounded"
                  >
                    Cover
                  </button>
                  <button
                    type="button"
                    title="Remove image"
                    onClick={() => {
                      if (confirm("Remove this image?")) handleRemove(src);
                    }}
                    className="text-xs px-1.5 hover:bg-white/20 rounded text-red-300"
                  >
                    &times;
                  </button>
                </div>
                <div className="absolute top-1 left-1 bg-black/60 text-white text-[10px] px-1.5 py-0.5 rounded opacity-0 group-hover:opacity-100">
                  {i + 1}
                </div>
              </div>
            ))}
          </div>
        )}

        <div className="flex items-center gap-3 flex-wrap text-xs">
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            multiple
            disabled={busy}
            onChange={(e) => {
              if (e.target.files) handleFiles(e.target.files);
            }}
          />
          <span className="text-muted">
            {fileDragActive
              ? "Drop to upload"
              : busy
              ? `Uploading ${progress?.done}/${progress?.total}…`
              : "Drag files anywhere on this group to upload"}
          </span>
          {error && <span className="text-red-600">{error}</span>}
        </div>
      </div>
    </div>
  );
}
