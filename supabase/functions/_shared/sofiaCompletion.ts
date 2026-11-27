interface CompletionMessage { role: "system" | "user" | "assistant"; content: string }
interface CompletionInput { messages: CompletionMessage[]; summary?: boolean }
interface ProviderResponse { choices?: { message?: { content?: string } }[] }
export async function completeSofia({ messages, summary = false }: CompletionInput) {
  const apiKey = Deno.env.get("ONSPACE_AI_API_KEY");
  const baseUrl = Deno.env.get("ONSPACE_AI_BASE_URL");
  if (!apiKey || !baseUrl) return { content: null, reason: 503 } as const;
  try {
    const response = await fetch(`${baseUrl.replace(/\/$/, "")}/chat/completions`, {
      method: "POST", signal: AbortSignal.timeout(20000),
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${apiKey}` },
      body: JSON.stringify({ model: "google/gemini-3-flash-preview", temperature: 0.3, max_tokens: summary ? 2800 : 1600,
        ...(summary ? { response_format: { type: "json_object" } } : {}), messages }),
    });
    if (!response.ok) {
      console.error("OnSpace AI: falha", { status: response.status });
      await response.body?.cancel();
      return { content: null, reason: response.status } as const;
    }
    const data: ProviderResponse = await response.json();
    const content = data.choices?.[0]?.message?.content?.trim();
    return content ? { content, reason: null } as const : { content: null, reason: 502 } as const;
  } catch (error: unknown) {
    const name = error instanceof Error ? error.name : "UnknownError";
    console.error("OnSpace AI: resposta indisponível", { name });
    return { content: null, reason: ["TimeoutError", "AbortError"].includes(name) ? 504 : 502 } as const;
  }
}
