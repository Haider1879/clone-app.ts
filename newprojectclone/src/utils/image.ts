export function toImgSrc(value: string | null | undefined): string | null {
  if (!value) return null;
  if (value.startsWith("data:image")) return value;
  if (value.startsWith("http")) return value;
  return `data:image/png;base64,${value}`;
}