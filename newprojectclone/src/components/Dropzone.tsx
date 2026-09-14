import { useRef, type DragEvent, type ChangeEvent } from "react";

interface DropzoneProps {
  previewUrl: string | null;
  onFileSelected: (file: File) => void;
}

export default function Dropzone({ previewUrl, onFileSelected }: DropzoneProps) {
  const inputRef = useRef<HTMLInputElement>(null);

  function handleDrop(e: DragEvent<HTMLDivElement>) {
    e.preventDefault();
    const f = e.dataTransfer.files?.[0];
    if (f) onFileSelected(f);
  }

  function handleChange(e: ChangeEvent<HTMLInputElement>) {
    const f = e.target.files?.[0];
    if (f) onFileSelected(f);
  }

  return (
    <div
      className="dropzone"
      onDragOver={(e) => e.preventDefault()}
      onDrop={handleDrop}
      onClick={() => inputRef.current?.click()}
    >
      <input ref={inputRef} type="file" accept="image/*" hidden onChange={handleChange} />
      {previewUrl ? (
        <img src={previewUrl} alt="preview" className="thumb" />
      ) : (
        <>
          <p className="drop-title">Drag & drop an image</p>
          <p className="drop-sub">or click to browse</p>
        </>
      )}
    </div>
  );
}
