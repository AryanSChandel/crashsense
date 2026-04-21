import clsx, { type ClassValue } from "clsx";

export function cn(...inputs: ClassValue[]): string {
  return clsx(inputs);
}

export function formatNumber(n: number): string {
  return n.toLocaleString("en-US");
}

export function truncate(str: string, len = 300): string {
  if (str.length <= len) return str;
  return str.slice(0, len - 1).trimEnd() + "…";
}

export function generateId(line: number, text: string): string {
  let hash = 0;
  for (let i = 0; i < Math.min(text.length, 96); i++) {
    hash = (hash * 31 + text.charCodeAt(i)) | 0;
  }
  return `l${line}-${(hash >>> 0).toString(36)}`;
}

export function pluralize(n: number, s: string, p?: string): string {
  return n === 1 ? s : p ?? `${s}s`;
}

export function formatDuration(ms: number): string {
  if (ms < 1000) return `${ms} ms`;
  return `${(ms / 1000).toFixed(2)} s`;
}
