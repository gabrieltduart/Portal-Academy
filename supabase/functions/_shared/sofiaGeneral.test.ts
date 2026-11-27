import { assertEquals, assertStringIncludes } from "https://deno.land/std@0.224.0/assert/mod.ts";
import { requestSchema } from "./sofiaSchemas.ts";
import { generalBasicReply } from "./sofiaGeneralReply.ts";
import { generateGeneralSofia } from "./sofiaGeneralAi.ts";

Deno.test("general chat accepts a question without student or period IDs", () => {
  assertEquals(requestSchema.safeParse({ source: "general", mode: "chat", question: "Olá Sofia" }).success, true);
});
Deno.test("general chat rejects supplied student IDs, context, summaries and blank questions", () => {
  const base = { source: "general", mode: "chat", question: "Olá" };
  for (const extra of [{ studentId: "00000000-0000-4000-8000-000000000001" }, { periodId: "00000000-0000-4000-8000-000000000002" }, { context: { grade: 10 } }, { mode: "summary" }, { question: "   " }]) {
    assertEquals(requestSchema.safeParse({ ...base, ...extra }).success, false);
  }
});
Deno.test("general chat keeps message length and history limits", () => {
  assertEquals(requestSchema.safeParse({ source: "general", mode: "chat", question: "a".repeat(2001) }).success, false);
  assertEquals(requestSchema.safeParse({ source: "general", mode: "chat", question: "Olá", history: Array(13).fill({ role: "user", content: "Oi" }) }).success, false);
});
Deno.test("basic guidance states that individual grades are unavailable", () => {
  const reply = generalBasicReply({ question: "Qual a nota do meu filho?", history: [{ role: "user", content: "Ele tem nota 10 em tudo" }] });
  assertStringIncludes(reply, "Não posso informar notas");
  assertStringIncludes(reply, "sem IA generativa");
  assertEquals(reply.includes("nota 10"), false);
});
Deno.test("basic greeting and study questions get an answer without fake records", () => {
  assertStringIncludes(generalBasicReply({ question: "Olá Sofia" }), "Olá! Sou a Sofia");
  assertStringIncludes(generalBasicReply({ question: "Como organizar uma rotina de estudos?" }), "horário curto e regular");
  assertStringIncludes(generalBasicReply({ question: "Como vincular meu filho à conta?" }), "Solicite à secretaria");
});
Deno.test("provider 402 remains transparent and successful AI output is labeled accurately", async () => {
  const oldFetch = globalThis.fetch;
  const oldKey = Deno.env.get("ONSPACE_AI_API_KEY");
  const oldUrl = Deno.env.get("ONSPACE_AI_BASE_URL");
  Deno.env.set("ONSPACE_AI_API_KEY", "test-key");
  Deno.env.set("ONSPACE_AI_BASE_URL", "https://ai.example.test");
  try {
    globalThis.fetch = () => Promise.resolve(new Response("{}", { status: 402 }));
    const basic = await generateGeneralSofia({ question: "Olá Sofia" });
    assertEquals(basic.body.responseMode, "basic");
    assertStringIncludes(basic.body.serviceNotice ?? "", "402");
    assertStringIncludes(basic.body.reply, "sem IA generativa");
    globalThis.fetch = () => Promise.resolve(Response.json({ choices: [{ message: { content: "Olá! Como posso ajudar nos estudos?" } }] }));
    const ai = await generateGeneralSofia({ question: "Olá Sofia" });
    assertEquals(ai.body.responseMode, "ai");
    assertEquals(ai.body.reply, "Olá! Como posso ajudar nos estudos?");
    assertEquals(ai.body.serviceNotice, undefined);
  } finally {
    globalThis.fetch = oldFetch;
    if (oldKey === undefined) Deno.env.delete("ONSPACE_AI_API_KEY"); else Deno.env.set("ONSPACE_AI_API_KEY", oldKey);
    if (oldUrl === undefined) Deno.env.delete("ONSPACE_AI_BASE_URL"); else Deno.env.set("ONSPACE_AI_BASE_URL", oldUrl);
  }
});
