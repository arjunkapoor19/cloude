import { instructions } from "./knowledge";

type Pair = { question: string; answer: string };
const visitors = new Map<string, { until: number; count: number }>();

// Best-effort per server instance. Groq enforces the account-wide quota.
function allowed(request: Request) {
  const id = request.headers.get("x-vercel-forwarded-for") ?? request.headers.get("x-forwarded-for")?.split(",")[0] ?? "local";
  const now = Date.now();
  for (const [key, entry] of visitors) if (entry.until <= now) visitors.delete(key);
  const entry = visitors.get(id) ?? { until: now + 60000, count: 0 };
  if (entry.count >= 5 || visitors.size >= 2000) return false;
  entry.count++;
  visitors.set(id, entry);
  return true;
}

function validQuestion(value: unknown): value is string {
  return typeof value === "string" && !!value.trim() && value.length <= 500;
}

async function readInput(request: Request) {
  if (!request.headers.get("content-type")?.startsWith("application/json") || !request.body) return;
  const reader = request.body.getReader();
  const decoder = new TextDecoder();
  let raw = "";
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    raw += decoder.decode(value, { stream: true });
    if (raw.length > 24000) {
      await reader.cancel();
      return;
    }
  }
  const { question, history } = JSON.parse(raw + decoder.decode());
  if (!validQuestion(question) || !Array.isArray(history) || history.length > 6 ||
    !history.every(pair => validQuestion(pair?.question) && typeof pair.answer === "string" && pair.answer.length <= 2000)) return;
  return { question, history: history as Pair[] };
}

// Only forward visible text. A final record distinguishes completion from a broken stream.
function visibleText() {
  let buffer = "";
  let complete = false;
  let hasText = false;
  return new TransformStream<string, string>({
    transform(chunk, controller) {
      buffer += chunk;
      const lines = buffer.split("\n");
      buffer = lines.pop()!;
      for (const line of lines) {
        if (!line.startsWith("data:")) continue;
        const data = line.slice(5).trim();
        if (data === "[DONE]") {
          if (hasText && complete) controller.enqueue('{"done":true}\n');
          return;
        }
        const event = JSON.parse(data);
        if (event.error) throw new Error("Incomplete response");
        const choice = event.choices?.[0];
        const text = choice?.delta?.content;
        if (typeof text === "string" && text) {
          if (text.trim()) hasText = true;
          controller.enqueue(JSON.stringify({ text }) + "\n");
        }
        if (choice?.finish_reason === "stop") complete = true;
      }
    },
  });
}

export async function POST(request: Request) {
  const origin = request.headers.get("origin");
  if (origin && (!URL.canParse(origin) || new URL(origin).host !== (request.headers.get("host") ?? new URL(request.url).host))) return new Response(null, { status: 403 });
  const input = await readInput(request).catch(() => null);
  if (!input) return new Response(null, { status: 400 });
  const key = process.env.GROQ_API_KEY?.trim();
  if (!key) return new Response(null, { status: 503 });
  if (!allowed(request)) return new Response(null, { status: 429 });

  const messages = [
    { role: "system", content: instructions },
    ...input.history.flatMap(pair => [
      { role: "user", content: pair.question },
      { role: "assistant", content: pair.answer },
    ]),
    { role: "user", content: input.question },
  ];
  try {
    const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        model: "openai/gpt-oss-120b", messages, stream: true,
        reasoning_effort: "low", include_reasoning: false, max_completion_tokens: 400,
      }),
      cache: "no-store",
      signal: AbortSignal.any([request.signal, AbortSignal.timeout(15000)]),
    });
    if (!response.ok || !response.body) return new Response(null, { status: response.status === 429 ? 429 : 503 });
    const stream = response.body.pipeThrough(new TextDecoderStream())
      .pipeThrough(visibleText()).pipeThrough(new TextEncoderStream());
    return new Response(stream, { headers: { "Content-Type": "application/x-ndjson", "Cache-Control": "no-store" } });
  } catch {
    return new Response(null, { status: 503 });
  }
}
