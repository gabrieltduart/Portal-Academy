import { assertEquals } from "https://deno.land/std@0.224.0/assert/mod.ts";
import { loadAuthorizedContext } from "./sofiaContext.ts";

Deno.test("guidance without an authorization header is denied before any lookup", async () => {
  const result = await loadAuthorizedContext(new Request("https://portal.example.test"));
  assertEquals("error" in result && result.status, 401);
});
Deno.test("general guidance validates JWT and never fetches academic records", async () => {
  const oldFetch = globalThis.fetch;
  const oldUrl = Deno.env.get("SUPABASE_URL");
  const oldKey = Deno.env.get("SUPABASE_ANON_KEY");
  Deno.env.set("SUPABASE_URL", "https://backend.example.test");
  Deno.env.set("SUPABASE_ANON_KEY", "test-anon-key");
  const req = new Request("https://portal.example.test", { headers: { Authorization: "Bearer test-token" } });
  const calls: string[] = [];
  try {
    globalThis.fetch = input => {
      calls.push(input instanceof Request ? input.url : String(input));
      return Promise.resolve(Response.json({ id: "00000000-0000-4000-8000-000000000001", aud: "authenticated", role: "authenticated", is_anonymous: false }));
    };
    const authorized = await loadAuthorizedContext(req);
    assertEquals("context" in authorized && authorized.context, null);
    assertEquals(calls.length, 1);
    assertEquals(calls[0].includes("/auth/v1/user"), true);
    assertEquals(calls.some(url => url.includes("/rest/v1")), false);
    globalThis.fetch = () => Promise.resolve(Response.json({ code: "bad_jwt", msg: "Invalid token" }, { status: 401 }));
    const denied = await loadAuthorizedContext(req);
    assertEquals("error" in denied && denied.status, 401);
    globalThis.fetch = () => Promise.resolve(Response.json({ id: "00000000-0000-4000-8000-000000000001", aud: "authenticated", role: "authenticated", is_anonymous: true }));
    const anonymous = await loadAuthorizedContext(req);
    assertEquals("error" in anonymous && anonymous.status, 401);
  } finally {
    globalThis.fetch = oldFetch;
    if (oldUrl === undefined) Deno.env.delete("SUPABASE_URL"); else Deno.env.set("SUPABASE_URL", oldUrl);
    if (oldKey === undefined) Deno.env.delete("SUPABASE_ANON_KEY"); else Deno.env.set("SUPABASE_ANON_KEY", oldKey);
  }
});
