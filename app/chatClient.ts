import type { Chat } from "./conversation";

export async function streamReply(question: string, history: Pick<Chat[number], "question" | "answer">[],
  signal: AbortSignal, onText: (reply: string) => void) {
  const response = await fetch("/api/chat", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ question, history }),
    signal: AbortSignal.any([signal, AbortSignal.timeout(18000)]),
  });
  if (!response.ok || !response.body) return;
  const reader = response.body.pipeThrough(new TextDecoderStream()).getReader();
  let reply = "";
  let buffer = "";
  for (;;) {
    const { done, value } = await reader.read();
    if (done) return;
    buffer += value;
    const lines = buffer.split("\n");
    buffer = lines.pop()!;
    for (const line of lines) {
      const record = JSON.parse(line);
      if (record.done) return reply.trim();
      reply += record.text;
      onText(reply);
    }
  }
}
