import { NextResponse } from "next/server";
import {
  buildPrompt,
  OLLAMA_FALLBACK,
  parseAIResponse,
  queryOllama,
} from "@/lib/ollama";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  let body: { logSnippet?: unknown };
  try {
    body = (await req.json()) as { logSnippet?: unknown };
  } catch {
    return NextResponse.json(OLLAMA_FALLBACK);
  }

  const snippet = body?.logSnippet;
  if (typeof snippet !== "string" || snippet.trim().length === 0) {
    return NextResponse.json(OLLAMA_FALLBACK);
  }

  try {
    const raw = await queryOllama(buildPrompt(snippet.slice(0, 6000)));
    return NextResponse.json(parseAIResponse(raw));
  } catch (err) {
    console.error("Ollama error:", err);
    return NextResponse.json(OLLAMA_FALLBACK);
  }
}
