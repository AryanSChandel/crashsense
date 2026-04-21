import { NextResponse } from "next/server";
import { parseLogText } from "@/lib/parser";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const MAX_BYTES = 20 * 1024 * 1024; // 20MB

export async function POST(req: Request) {
  let body: { text?: unknown };
  try {
    body = (await req.json()) as { text?: unknown };
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  const text = body?.text;
  if (typeof text !== "string") {
    return NextResponse.json(
      { error: "Expected { text: string } in body" },
      { status: 400 },
    );
  }
  if (text.length > MAX_BYTES) {
    return NextResponse.json(
      { error: `Log text exceeds ${MAX_BYTES} bytes` },
      { status: 413 },
    );
  }

  try {
    const result = parseLogText(text);
    return NextResponse.json(result);
  } catch (err) {
    const message = err instanceof Error ? err.message : "parse error";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
