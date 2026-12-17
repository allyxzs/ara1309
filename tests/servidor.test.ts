import { test, before, after } from "node:test";
import assert from "node:assert/strict";
import type { Server } from "node:http";
import { criarServidor } from "../src/servidor.ts";

let server: Server;
let baseUrl = "";

before(async () => {
  server = criarServidor();
  await new Promise<void>((resolve) => server.listen(0, "127.0.0.1", resolve));
  const addr = server.address();
  baseUrl = `http://127.0.0.1:${typeof addr === "object" && addr ? addr.port : 0}`;
});
after(() => server.close());

test("GET /api/health exact contract", async () => {
  const r = await fetch(`${baseUrl}/api/health`);
  assert.equal(r.status, 200);
  assert.deepEqual(await r.json(), { ok: true, agente: "ara1309", porta: 13090 });
});

test("GET /api/demo returns the fictional plan with a blocked project", async () => {
  const r = await fetch(`${baseUrl}/api/demo`);
  const d = await r.json();
  assert.equal(d.summary.projectCount, 6);
  assert.equal(d.summary.blockedCount, 1);
  assert.ok(d.alerts.length > 0);
});

test("POST /api/plan plans user projects and blocks sacred without consent", async () => {
  const r = await fetch(`${baseUrl}/api/plan`, {
    method: "POST", headers: { "content-type": "application/json" },
    body: JSON.stringify({ projects: [{ name: "Mask", tradition: "festival carving",
      technique: "wood carving", materials: ["wood"], complexity: 4,
      sacred: true, communityConsent: false }] }),
  });
  assert.equal(r.status, 200);
  const d = await r.json();
  assert.equal(d.projects[0].band, "blocked");
  assert.ok(d.alerts.some((a: { type: string }) => a.type === "sacred-without-consent"));
});

test("POST /api/plan rejects invalid JSON and invalid projects", async () => {
  const bad = await fetch(`${baseUrl}/api/plan`, { method: "POST", body: "{nope" });
  assert.equal(bad.status, 400);
  const bad2 = await fetch(`${baseUrl}/api/plan`, {
    method: "POST", headers: { "content-type": "application/json" },
    body: JSON.stringify({ projects: [{ name: "X", complexity: 9 }] }),
  });
  assert.equal(bad2.status, 400);
});

test("GET / serves the trilingual copper bench; unknown route 404s", async () => {
  const r = await fetch(`${baseUrl}/`);
  assert.equal(r.status, 200);
  const html = await r.text();
  assert.ok(html.includes("ARA 1309"));
  assert.ok(html.includes('data-lang="en"') && html.includes('data-lang="pt"') && html.includes('data-lang="es"'));
  assert.ok(html.includes("benchtop"), "restoration bench hero present");
  const nf = await fetch(`${baseUrl}/nope`);
  assert.equal(nf.status, 404);
});
