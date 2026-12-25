import { expect, test } from "bun:test";
import { Hono } from "hono";
import { getConnInfo } from "@hono/bun";

test("Bun adapter reads the socket peer rather than forwarded headers", async () => {
  const app = new Hono();
  app.get("/peer", (context) => context.json(getConnInfo(context).remote));
  const server = Bun.serve({ hostname: "127.0.0.1", port: 0, fetch: app.fetch });
  try {
    const response = await fetch(`http://127.0.0.1:${server.port}/peer`, {
      headers: {
        "X-Forwarded-For": "203.0.113.9",
        "Forwarded": "for=203.0.113.10"
      },
      signal: AbortSignal.timeout(5000)
    });
    expect(response.status).toBe(200);
    expect((await response.json()).address).toBe("127.0.0.1");
  } finally {
    await server.stop(true);
  }
}, 10000);
