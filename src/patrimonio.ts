// patrimonio.ts — core of ARA 1309 Cultural Heritage Atelier
// (Ateliê de Patrimônio Cultural).
//
// Plans projects *inspired by* cultural heritage from descriptions the
// user supplies: tradition, technique, materials, complexity (1–5),
// whether the reference is sacred, and whether the holder community has
// consented. Optional flags record context research, responsible material
// sourcing and a mentor. Output: readiness score (0–100), estimated
// weeks, budget in abstract units, ordered steps and alerts.
//
// Ethics are load-bearing, not decoration: a sacred reference without
// community consent is blocked and its readiness is capped — no score
// makes it "ready". This tool never speaks for holder communities or
// heritage specialists; it only organises what you tell it.

export class ErroPatrimonio extends Error {}

export interface ProjetoEntrada {
  name: string;
  tradition: string;
  technique: string;
  materials: string[];
  complexity: number; // 1..5
  sacred: boolean;
  communityConsent: boolean;
  contextResearched?: boolean;
  materialsSourcedResponsibly?: boolean;
  mentorAvailable?: boolean;
}

export type Faixa = "ready" | "almost" | "research" | "pause" | "blocked";
export type Severidade = "critical" | "high" | "medium" | "low";

export interface Alerta {
  project: string;
  type: string;
  severity: Severidade;
  detail: string;
}

export interface ProjetoPlanejado {
  name: string;
  tradition: string;
  technique: string;
  materials: string[];
  complexity: number;
  sacred: boolean;
  communityConsent: boolean;
  readiness: number;
  band: Faixa;
  blocked: boolean;
  estimatedWeeks: number;
  budgetUnits: number;
  steps: string[];
  alerts: Alerta[];
}

export interface Plano {
  referenceDate: string;
  projects: ProjetoPlanejado[];
  alerts: Alerta[];
  summary: {
    referenceDate: string;
    projectCount: number;
    averageReadiness: number;
    totalWeeksSequential: number;
    totalBudgetUnits: number;
    readyCount: number;
    blockedCount: number;
    bands: Record<Faixa, number>;
    alertCounts: Record<Severidade, number>;
    mostReadyProject: string;
    needsAttentionProject: string;
    recommendations: string[];
  };
}

const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));
const round1 = (v: number) => Math.round(v * 10) / 10;

function texto(v: unknown, campo: string, i: number): string {
  if (typeof v !== "string" || v.trim() === "")
    throw new ErroPatrimonio(`projects[${i}].${campo} must be a non-empty string`);
  return v.trim();
}
function booleano(v: unknown, campo: string, i: number, obrigatorio: boolean): boolean {
  if (v === undefined && !obrigatorio) return false;
  if (typeof v !== "boolean")
    throw new ErroPatrimonio(`projects[${i}].${campo} must be a boolean`);
  return v;
}

export function validarProjetos(entrada: unknown): ProjetoEntrada[] {
  const lista = Array.isArray(entrada)
    ? entrada
    : (entrada as { projects?: unknown } | null)?.projects;
  if (!Array.isArray(lista) || lista.length === 0)
    throw new ErroPatrimonio('input must be an array or {"projects":[...]} with at least one project');
  if (lista.length > 200) throw new ErroPatrimonio("at most 200 projects per plan");
  return lista.map((raw, i) => {
    if (typeof raw !== "object" || raw === null)
      throw new ErroPatrimonio(`projects[${i}] must be an object`);
    const p = raw as Record<string, unknown>;
    if (!Array.isArray(p.materials) || p.materials.some((m) => typeof m !== "string"))
      throw new ErroPatrimonio(`projects[${i}].materials must be an array of strings`);
    const complexity = p.complexity;
    if (typeof complexity !== "number" || !Number.isInteger(complexity) || complexity < 1 || complexity > 5)
      throw new ErroPatrimonio(`projects[${i}].complexity must be an integer 1..5`);
    return {
      name: texto(p.name, "name", i),
      tradition: texto(p.tradition, "tradition", i),
      technique: texto(p.technique, "technique", i),
      materials: (p.materials as string[]).map((m) => m.trim()).filter(Boolean),
      complexity,
      sacred: booleano(p.sacred, "sacred", i, true),
      communityConsent: booleano(p.communityConsent, "communityConsent", i, true),
      contextResearched: booleano(p.contextResearched, "contextResearched", i, false),
      materialsSourcedResponsibly: booleano(p.materialsSourcedResponsibly, "materialsSourcedResponsibly", i, false),
      mentorAvailable: booleano(p.mentorAvailable, "mentorAvailable", i, false),
    };
  });
}

export function planejarProjeto(p: ProjetoEntrada): ProjetoPlanejado {
  const blocked = p.sacred && !p.communityConsent;

  // Readiness components (sum to at most 100):
  // consent 30 · context research 25 · materials 20 · mentor 15 · simplicity 10
  const consent = p.communityConsent ? 30 : p.sacred ? 0 : 18;
  const context = p.contextResearched ? 25 : 8;
  const materialsScore = p.materialsSourcedResponsibly && p.materials.length > 0
    ? 20
    : p.materials.length === 0 ? 0 : p.materials.length === 1 ? 8 : 12;
  const mentor = p.mentorAvailable ? 15 : 5;
  const simplicity = (6 - p.complexity) * 2;
  let readiness = consent + context + materialsScore + mentor + simplicity;
  if (blocked) readiness = Math.min(readiness, 49);
  readiness = clamp(Math.round(readiness), 0, 100);

  const band: Faixa = blocked ? "blocked"
    : readiness >= 75 ? "ready"
    : readiness >= 55 ? "almost"
    : readiness >= 35 ? "research" : "pause";

  const estimatedWeeks =
    2 + p.complexity * 2 + p.materials.length +
    (p.sacred ? 2 : 0) + (p.contextResearched ? 0 : 2) + (p.mentorAvailable ? 0 : 1);
  const budgetUnits =
    40 * p.complexity + 15 * p.materials.length + (p.sacred ? 30 : 0) + 10 * estimatedWeeks;

  const steps: string[] = [];
  if (!p.contextResearched) steps.push("research-context");
  if (!p.communityConsent) steps.push(p.sacred ? "seek-community-consent" : "confirm-community-consent");
  steps.push("source-materials-responsibly");
  if (!p.mentorAvailable) steps.push("find-mentor");
  steps.push("prototype-small", "make-with-care", "document-process", "share-back-with-community");

  const alerts: Alerta[] = [];
  const add = (type: string, severity: Severidade, detail: string) =>
    alerts.push({ project: p.name, type, severity, detail });
  if (blocked)
    add("sacred-without-consent", "critical",
      "sacred reference without community consent — do not proceed; seek consent from the holder community first");
  else if (!p.communityConsent)
    add("consent-unconfirmed", "medium",
      "community consent not confirmed — ask before using names, motifs or stories");
  if (!p.contextResearched)
    add("context-research-missing", p.complexity >= 4 ? "high" : "medium",
      `context of "${p.tradition}" / "${p.technique}" not researched yet`);
  if (p.materials.length === 0)
    add("no-materials", "high", "no materials listed — the bench is empty");
  else if (!p.materialsSourcedResponsibly)
    add("materials-origin-unknown", "medium",
      `origin of ${p.materials.join(", ")} not confirmed as responsible/legal`);
  if (!p.mentorAvailable)
    add("mentor-missing", p.complexity >= 4 ? "medium" : "low",
      "no mentor or practitioner to learn from");
  if (p.complexity >= 5)
    add("very-complex", "low", "complexity 5 — prototype a small piece before the full project");

  return {
    name: p.name, tradition: p.tradition, technique: p.technique,
    materials: p.materials, complexity: p.complexity,
    sacred: p.sacred, communityConsent: p.communityConsent,
    readiness, band, blocked, estimatedWeeks, budgetUnits, steps, alerts,
  };
}

export function planejar(entrada: unknown, referenceDate = "2026-12-17"): Plano {
  const projects = validarProjetos(entrada).map(planejarProjeto);
  const alerts = projects.flatMap((p) => p.alerts);
  const bands: Record<Faixa, number> = { ready: 0, almost: 0, research: 0, pause: 0, blocked: 0 };
  const alertCounts: Record<Severidade, number> = { critical: 0, high: 0, medium: 0, low: 0 };
  for (const p of projects) bands[p.band]++;
  for (const a of alerts) alertCounts[a.severity]++;

  const recommendations: string[] = [];
  if (bands.blocked > 0) recommendations.push("resolve-consent-before-anything");
  if (alerts.some((a) => a.type === "context-research-missing")) recommendations.push("research-context-first");
  if (alerts.some((a) => a.type === "materials-origin-unknown" || a.type === "no-materials"))
    recommendations.push("confirm-materials-origin");
  if (alerts.some((a) => a.type === "mentor-missing")) recommendations.push("find-mentors");
  if (bands.ready > 0) recommendations.push("start-with-ready-projects");
  if (recommendations.length === 0) recommendations.push("keep-documenting-and-sharing-back");

  const sorted = [...projects].sort((a, b) => b.readiness - a.readiness);
  return {
    referenceDate, projects, alerts,
    summary: {
      referenceDate,
      projectCount: projects.length,
      averageReadiness: round1(projects.reduce((s, p) => s + p.readiness, 0) / projects.length),
      totalWeeksSequential: projects.reduce((s, p) => s + p.estimatedWeeks, 0),
      totalBudgetUnits: projects.reduce((s, p) => s + p.budgetUnits, 0),
      readyCount: bands.ready,
      blockedCount: bands.blocked,
      bands, alertCounts,
      mostReadyProject: sorted[0].name,
      needsAttentionProject: sorted[sorted.length - 1].name,
      recommendations,
    },
  };
}
