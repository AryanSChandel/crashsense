import type { AIAnalysis } from "./types";

const FALLBACK: AIAnalysis = {
  summary:
    "AI analysis is unavailable right now — the local Ollama service did not respond. Pattern-based detection is still fully active and all issues above are accurate.",
  rootCause:
    "Could not connect to the local AI model. The dashboard is showing deterministic pattern-matched results only.",
  fixes: [
    "Start Ollama: `docker compose up -d ollama` (or `docker run -d -p 11434:11434 ollama/ollama`).",
    "Pull the model: `docker exec -it log-analyzer-ollama ollama pull mistral`.",
    "Confirm `OLLAMA_BASE_URL` in `.env.local` points to a reachable host (default: http://localhost:11434).",
  ],
  riskLevel: "low",
  pattern: "N/A",
};

export async function queryOllama(prompt: string): Promise<string> {
  const baseUrl = process.env.OLLAMA_BASE_URL || "http://localhost:11434";
  const model = process.env.OLLAMA_MODEL || "mistral";

  console.log(`[Ollama] Connecting to ${baseUrl} with model ${model}`);

  const response = await fetch(`${baseUrl}/api/generate`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      model,
      prompt,
      stream: false,
      options: {
        temperature: 0.3,
        num_predict: 1024,
      },
    }),
    signal: AbortSignal.timeout(60_000),
  });

  if (!response.ok) {
    throw new Error(`Ollama returned ${response.status}`);
  }
  const data = (await response.json()) as { response?: string };
  if (!data.response) throw new Error("Ollama returned an empty response");
  return data.response;
}

function stripCodeFences(s: string): string {
  return s
    .replace(/^\s*```(?:json)?\s*/i, "")
    .replace(/```\s*$/i, "")
    .trim();
}

function extractJsonObject(s: string): string | null {
  const start = s.indexOf("{");
  const end = s.lastIndexOf("}");
  if (start === -1 || end === -1 || end <= start) return null;
  return s.slice(start, end + 1);
}

export function buildPrompt(logSnippet: string): string {
  return `You are a senior DevOps/SRE engineer. Analyze these log entries and respond ONLY with valid JSON (no markdown, no backticks, no explanation outside the JSON).

JSON format:
{
  "summary": "2-3 sentence overview of what's happening in these logs",
  "rootCause": "The most likely root cause of the issues",
  "fixes": ["actionable fix 1", "actionable fix 2", "actionable fix 3"],
  "riskLevel": "critical|high|medium|low",
  "pattern": "What pattern or trend you notice across these log entries"
}

Log entries:
${logSnippet}`;
}

export function parseAIResponse(raw: string): AIAnalysis {
  const cleaned = stripCodeFences(raw);
  const jsonStr = extractJsonObject(cleaned) ?? cleaned;
  try {
    const parsed = JSON.parse(jsonStr) as Partial<AIAnalysis>;
    const analysis: AIAnalysis = {
      summary: typeof parsed.summary === "string" ? parsed.summary : FALLBACK.summary,
      rootCause:
        typeof parsed.rootCause === "string" ? parsed.rootCause : FALLBACK.rootCause,
      fixes: Array.isArray(parsed.fixes)
        ? parsed.fixes.filter((x): x is string => typeof x === "string").slice(0, 6)
        : FALLBACK.fixes,
      riskLevel: (["critical", "high", "medium", "low"] as const).includes(
        parsed.riskLevel as AIAnalysis["riskLevel"],
      )
        ? (parsed.riskLevel as AIAnalysis["riskLevel"])
        : "medium",
      pattern: typeof parsed.pattern === "string" ? parsed.pattern : "Mixed signals",
    };
    if (analysis.fixes.length === 0) analysis.fixes = FALLBACK.fixes;
    return analysis;
  } catch {
    return FALLBACK;
  }
}

export const OLLAMA_FALLBACK = FALLBACK;
