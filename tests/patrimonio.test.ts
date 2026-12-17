import { test } from "node:test";
import assert from "node:assert/strict";
import { planejar, planejarProjeto, ErroPatrimonio } from "../src/patrimonio.ts";
import { executarDemo, relatorioDemo } from "../src/demo.ts";
import { gerarGrafico } from "../src/grafico.ts";

const base = {
  name: "Tray", tradition: "metalwork", technique: "repoussé",
  materials: ["copper"], complexity: 3, sacred: false, communityConsent: true,
  contextResearched: true, materialsSourcedResponsibly: true, mentorAvailable: true,
};

test("fully prepared project is ready with exact weeks/budget", () => {
  const p = planejarProjeto(base);
  assert.equal(p.readiness, 96); // 30+25+20+15+6
  assert.equal(p.band, "ready");
  assert.equal(p.blocked, false);
  assert.equal(p.estimatedWeeks, 9); // 2+6+1
  assert.equal(p.budgetUnits, 225); // 120+15+90
  assert.deepEqual(p.steps, ["source-materials-responsibly", "prototype-small",
    "make-with-care", "document-process", "share-back-with-community"]);
  assert.equal(p.alerts.length, 0);
});

test("sacred without consent is blocked, capped and critical", () => {
  const p = planejarProjeto({ ...base, sacred: true, communityConsent: false, complexity: 1 });
  assert.equal(p.blocked, true);
  assert.equal(p.band, "blocked");
  assert.ok(p.readiness <= 49);
  assert.ok(p.alerts.some((a) => a.type === "sacred-without-consent" && a.severity === "critical"));
  assert.ok(p.steps.includes("seek-community-consent"));
});

test("sacred with consent is not blocked", () => {
  const p = planejarProjeto({ ...base, sacred: true });
  assert.equal(p.blocked, false);
  assert.equal(p.band, "ready");
  assert.equal(p.estimatedWeeks, 11); // +2 sacred care
  assert.equal(p.budgetUnits, 275); // +30 sacred +20 weeks
});

test("missing research/materials/mentor raise the right alerts and steps", () => {
  const p = planejarProjeto({ ...base, communityConsent: false, contextResearched: false,
    materials: [], materialsSourcedResponsibly: false, mentorAvailable: false, complexity: 5 });
  const types = p.alerts.map((a) => a.type);
  for (const t of ["consent-unconfirmed", "context-research-missing", "no-materials",
    "mentor-missing", "very-complex"]) assert.ok(types.includes(t), t);
  assert.equal(p.alerts.find((a) => a.type === "context-research-missing")?.severity, "high");
  for (const s of ["research-context", "confirm-community-consent", "find-mentor"])
    assert.ok(p.steps.includes(s), s);
});

test("unknown material origin is a medium alert", () => {
  const p = planejarProjeto({ ...base, materialsSourcedResponsibly: false });
  assert.ok(p.alerts.some((a) => a.type === "materials-origin-unknown" && a.severity === "medium"));
  assert.equal(p.readiness, 84); // one material, origin unknown: 8 instead of 20
});

test("summary aggregates bands, weeks, budget and recommendations", () => {
  const plano = planejar({ projects: [base, { ...base, name: "Mask", sacred: true, communityConsent: false }] });
  assert.equal(plano.summary.projectCount, 2);
  assert.equal(plano.summary.readyCount, 1);
  assert.equal(plano.summary.blockedCount, 1);
  assert.equal(plano.summary.totalWeeksSequential,
    plano.projects[0].estimatedWeeks + plano.projects[1].estimatedWeeks);
  assert.equal(plano.summary.recommendations[0], "resolve-consent-before-anything");
  assert.equal(plano.summary.mostReadyProject, "Tray");
  assert.equal(plano.summary.needsAttentionProject, "Mask");
});

test("validation rejects bad input", () => {
  assert.throws(() => planejar({ projects: [] }), ErroPatrimonio);
  assert.throws(() => planejar(null), ErroPatrimonio);
  assert.throws(() => planejar([{ ...base, complexity: 6 }]), ErroPatrimonio);
  assert.throws(() => planejar([{ ...base, complexity: 2.5 }]), ErroPatrimonio);
  assert.throws(() => planejar([{ ...base, name: " " }]), ErroPatrimonio);
  assert.throws(() => planejar([{ ...base, materials: "copper" }]), ErroPatrimonio);
  assert.throws(() => planejar([{ ...base, sacred: "yes" }]), ErroPatrimonio);
  assert.throws(() => planejar([{ ...base, communityConsent: undefined }]), ErroPatrimonio);
});

test("demo is deterministic, fictional and has one blocked project", () => {
  const a = executarDemo(), b = executarDemo();
  assert.deepEqual(a, b);
  assert.equal(a.summary.projectCount, 6);
  assert.equal(a.summary.referenceDate, "2026-12-17");
  assert.equal(a.summary.blockedCount, 1);
  assert.ok(a.summary.readyCount >= 1);
  assert.ok(relatorioDemo(a).includes("does"));
  assert.ok(relatorioDemo(a, undefined, "pt").includes("comunidades detentoras"));
  assert.ok(relatorioDemo(a, undefined, "es").includes("comunidades titulares"));
});

test("grafico is deterministic SVG with copper palette and blocked note", () => {
  const svg = gerarGrafico();
  assert.equal(svg, gerarGrafico());
  assert.ok(svg.startsWith("<svg"));
  assert.ok(svg.includes("#e08a4c") && svg.includes("blocked"));
  assert.ok(!svg.includes("http://") && !svg.includes("https://") || svg.includes("www.w3.org"));
});
