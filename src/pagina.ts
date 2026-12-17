// pagina.ts — trilingual restoration-bench page (EN default, PT, ES).
// Every UI string comes from DICIONARIOS; all three languages share the
// exact same key set (enforced by tests/i18n.test.ts). Preference is
// saved in localStorage; English is the default with no saved choice.
// Visual identity: copper / restoration workshop — dark premium glass,
// copper neon, a restoration workbench as the hero component, project
// cards as labelled trays on the bench.

export const DICIONARIOS = {
  en: {
    title: "Cultural Heritage Atelier",
    subtitle: "A restoration bench for projects inspired by cultural heritage: readiness, weeks, budget units, steps — and consent before craft.",
    bench: "Restoration bench · local only",
    benchCaption: "On the bench today",
    projects: "Projects on the bench",
    summary: "Bench summary",
    avgReadiness: "Average readiness",
    totalWeeks: "Weeks (one after another)",
    totalBudget: "Budget (units)",
    activeAlerts: "Active alerts",
    alerts: "Alerts on the bench",
    noAlerts: "No alerts for these projects.",
    readiness: "Readiness",
    weeks: "Weeks",
    budget: "Budget",
    units: "units",
    complexity: "Complexity",
    tradition: "Tradition",
    technique: "Technique",
    materials: "Materials",
    sacred: "Sacred reference",
    consent: "Community consent",
    yes: "yes", no: "no",
    steps: "Steps",
    mostReady: "Most ready",
    needsAttention: "Needs attention",
    recommendations: "Recommended next steps",
    loadDemo: "Reload demo projects",
    planTitle: "Plan your own project",
    planHint: "Describe a project inspired by a tradition; nothing leaves this machine.",
    fName: "Project name", fTradition: "Tradition", fTechnique: "Technique",
    fMaterials: "Materials (comma separated)", fComplexity: "Complexity (1–5)",
    fSacred: "Sacred reference", fConsent: "Community consent obtained",
    fContext: "Context researched", fSourced: "Materials sourced responsibly",
    fMentor: "Mentor available",
    plan: "Plan project",
    result: "Result",
    error: "Could not plan. Check the values and try again.",
    loading: "Loading demo projects…",
    band_ready: "Ready", band_almost: "Almost", band_research: "Research first",
    band_pause: "Pause", band_blocked: "Blocked",
    alert_sacred: "Sacred without consent", alert_consent: "Consent unconfirmed",
    alert_context: "Context research missing", alert_nomaterials: "No materials",
    alert_origin: "Materials origin unknown", alert_mentor: "No mentor",
    alert_complex: "Very complex",
    sev_critical: "Critical", sev_high: "High", sev_medium: "Medium", sev_low: "Low",
    step_research: "Research context", step_seek: "Seek community consent",
    step_confirm: "Confirm community consent", step_source: "Source materials responsibly",
    step_mentor: "Find a mentor", step_prototype: "Prototype small",
    step_make: "Make with care", step_document: "Document the process",
    step_share: "Share back with the community",
    rec_consent: "Resolve consent before anything else.",
    rec_context: "Research the context of each tradition first.",
    rec_materials: "Confirm the origin of every material.",
    rec_mentors: "Find mentors or practitioners to learn from.",
    rec_start: "Start with the projects that are ready.",
    rec_keep: "Keep documenting and sharing back.",
    limits: "Honest limits: this bench only organises projects you describe (fictional in the demo). It does not replace holder communities or heritage specialists, cannot grant consent, and a sacred reference without community consent stays blocked here.",
    footer: "ARA 1309 · runs only on 127.0.0.1 · no account, no telemetry, no external network.",
  },
  pt: {
    title: "Ateliê de Patrimônio Cultural",
    subtitle: "Uma bancada de restauro para projetos inspirados em patrimônio cultural: prontidão, semanas, unidades de orçamento, etapas — e consentimento antes do ofício.",
    bench: "Bancada de restauro · só local",
    benchCaption: "Hoje na bancada",
    projects: "Projetos na bancada",
    summary: "Resumo da bancada",
    avgReadiness: "Prontidão média",
    totalWeeks: "Semanas (um após o outro)",
    totalBudget: "Orçamento (unidades)",
    activeAlerts: "Alertas ativos",
    alerts: "Alertas na bancada",
    noAlerts: "Nenhum alerta para estes projetos.",
    readiness: "Prontidão",
    weeks: "Semanas",
    budget: "Orçamento",
    units: "unidades",
    complexity: "Complexidade",
    tradition: "Tradição",
    technique: "Técnica",
    materials: "Materiais",
    sacred: "Referência sagrada",
    consent: "Consentimento comunitário",
    yes: "sim", no: "não",
    steps: "Etapas",
    mostReady: "Mais pronto",
    needsAttention: "Precisa de atenção",
    recommendations: "Próximos passos recomendados",
    loadDemo: "Recarregar projetos da demo",
    planTitle: "Planeje seu próprio projeto",
    planHint: "Descreva um projeto inspirado numa tradição; nada sai desta máquina.",
    fName: "Nome do projeto", fTradition: "Tradição", fTechnique: "Técnica",
    fMaterials: "Materiais (separados por vírgula)", fComplexity: "Complexidade (1–5)",
    fSacred: "Referência sagrada", fConsent: "Consentimento comunitário obtido",
    fContext: "Contexto pesquisado", fSourced: "Materiais de origem responsável",
    fMentor: "Mentor disponível",
    plan: "Planejar projeto",
    result: "Resultado",
    error: "Não foi possível planejar. Confira os valores e tente de novo.",
    loading: "Carregando projetos da demo…",
    band_ready: "Pronto", band_almost: "Quase lá", band_research: "Pesquisar antes",
    band_pause: "Pausar", band_blocked: "Bloqueado",
    alert_sacred: "Sagrado sem consentimento", alert_consent: "Consentimento não confirmado",
    alert_context: "Falta pesquisa de contexto", alert_nomaterials: "Sem materiais",
    alert_origin: "Origem dos materiais desconhecida", alert_mentor: "Sem mentor",
    alert_complex: "Muito complexo",
    sev_critical: "Crítico", sev_high: "Alto", sev_medium: "Médio", sev_low: "Baixo",
    step_research: "Pesquisar o contexto", step_seek: "Buscar consentimento comunitário",
    step_confirm: "Confirmar consentimento comunitário", step_source: "Obter materiais com responsabilidade",
    step_mentor: "Encontrar um mentor", step_prototype: "Prototipar pequeno",
    step_make: "Fazer com cuidado", step_document: "Documentar o processo",
    step_share: "Devolver à comunidade",
    rec_consent: "Resolva o consentimento antes de qualquer coisa.",
    rec_context: "Pesquise primeiro o contexto de cada tradição.",
    rec_materials: "Confirme a origem de cada material.",
    rec_mentors: "Encontre mentores ou praticantes para aprender.",
    rec_start: "Comece pelos projetos que estão prontos.",
    rec_keep: "Continue documentando e devolvendo à comunidade.",
    limits: "Limites honestos: esta bancada só organiza projetos que você descreve (fictícios na demo). Não substitui comunidades detentoras nem especialistas de patrimônio, não pode conceder consentimento, e referência sagrada sem consentimento comunitário fica bloqueada aqui.",
    footer: "ARA 1309 · roda só em 127.0.0.1 · sem conta, sem telemetria, sem rede externa.",
  },
  es: {
    title: "Taller de Patrimonio Cultural",
    subtitle: "Un banco de restauración para proyectos inspirados en el patrimonio cultural: preparación, semanas, unidades de presupuesto, pasos — y consentimiento antes que oficio.",
    bench: "Banco de restauración · solo local",
    benchCaption: "Hoy en el banco",
    projects: "Proyectos en el banco",
    summary: "Resumen del banco",
    avgReadiness: "Preparación media",
    totalWeeks: "Semanas (uno tras otro)",
    totalBudget: "Presupuesto (unidades)",
    activeAlerts: "Alertas activas",
    alerts: "Alertas en el banco",
    noAlerts: "Sin alertas para estos proyectos.",
    readiness: "Preparación",
    weeks: "Semanas",
    budget: "Presupuesto",
    units: "unidades",
    complexity: "Complejidad",
    tradition: "Tradición",
    technique: "Técnica",
    materials: "Materiales",
    sacred: "Referencia sagrada",
    consent: "Consentimiento comunitario",
    yes: "sí", no: "no",
    steps: "Pasos",
    mostReady: "Más preparado",
    needsAttention: "Necesita atención",
    recommendations: "Próximos pasos recomendados",
    loadDemo: "Recargar proyectos de la demo",
    planTitle: "Planifica tu propio proyecto",
    planHint: "Describe un proyecto inspirado en una tradición; nada sale de esta máquina.",
    fName: "Nombre del proyecto", fTradition: "Tradición", fTechnique: "Técnica",
    fMaterials: "Materiales (separados por comas)", fComplexity: "Complejidad (1–5)",
    fSacred: "Referencia sagrada", fConsent: "Consentimiento comunitario obtenido",
    fContext: "Contexto investigado", fSourced: "Materiales de origen responsable",
    fMentor: "Mentor disponible",
    plan: "Planificar proyecto",
    result: "Resultado",
    error: "No se pudo planificar. Revisa los valores e inténtalo de nuevo.",
    loading: "Cargando proyectos de la demo…",
    band_ready: "Listo", band_almost: "Casi listo", band_research: "Investigar antes",
    band_pause: "Pausar", band_blocked: "Bloqueado",
    alert_sacred: "Sagrado sin consentimiento", alert_consent: "Consentimiento sin confirmar",
    alert_context: "Falta investigación de contexto", alert_nomaterials: "Sin materiales",
    alert_origin: "Origen de materiales desconocido", alert_mentor: "Sin mentor",
    alert_complex: "Muy complejo",
    sev_critical: "Crítico", sev_high: "Alto", sev_medium: "Medio", sev_low: "Bajo",
    step_research: "Investigar el contexto", step_seek: "Buscar consentimiento comunitario",
    step_confirm: "Confirmar consentimiento comunitario", step_source: "Obtener materiales con responsabilidad",
    step_mentor: "Encontrar un mentor", step_prototype: "Prototipar en pequeño",
    step_make: "Hacer con cuidado", step_document: "Documentar el proceso",
    step_share: "Devolver a la comunidad",
    rec_consent: "Resuelve el consentimiento antes que nada.",
    rec_context: "Investiga primero el contexto de cada tradición.",
    rec_materials: "Confirma el origen de cada material.",
    rec_mentors: "Encuentra mentores o practicantes para aprender.",
    rec_start: "Empieza por los proyectos que están listos.",
    rec_keep: "Sigue documentando y devolviendo a la comunidad.",
    limits: "Límites honestos: este banco solo organiza proyectos que tú describes (ficticios en la demo). No reemplaza a las comunidades titulares ni a especialistas en patrimonio, no puede conceder consentimiento, y una referencia sagrada sin consentimiento comunitario queda bloqueada aquí.",
    footer: "ARA 1309 · funciona solo en 127.0.0.1 · sin cuenta, sin telemetría, sin red externa.",
  },
} as const;

export type Idioma = keyof typeof DICIONARIOS;

export function paginaHtml(): string {
  const i18nJson = JSON.stringify(DICIONARIOS).replace(/</g, "\\u003c");
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>ARA 1309 · Cultural Heritage Atelier</title>
<style>
:root{--bg:#140b06;--panel:rgba(52,30,16,.66);--panel2:rgba(74,42,20,.55);--line:#5a3620;--copper:#e08a4c;--copper2:#b45f2a;--patina:#4ecdc4;--text:#fde8d7;--muted:#c99b78;--red:#f87171;--yellow:#facc15}
*{box-sizing:border-box}body{margin:0;background:radial-gradient(900px 500px at 88% -10%,#4a2410 0,transparent 60%),radial-gradient(700px 440px at -10% 32%,#2c170b 0,transparent 55%),var(--bg);color:var(--text);font-family:system-ui,-apple-system,"Segoe UI",sans-serif}
.wrap{max-width:1180px;margin:0 auto;padding:22px 18px 40px}
header{display:flex;flex-wrap:wrap;gap:18px;align-items:flex-end;justify-content:space-between}
.brand{display:flex;gap:16px;align-items:center;min-width:min(100%,340px);flex:1}
.vessel{flex:0 0 62px;height:80px;position:relative}
.vessel:before{content:"";position:absolute;left:16px;right:16px;top:0;height:14px;border:2px solid var(--copper);border-radius:6px 6px 2px 2px;background:rgba(224,138,76,.25);box-shadow:0 0 22px rgba(224,138,76,.5)}
.vessel:after{content:"";position:absolute;left:6px;right:6px;top:14px;bottom:4px;border:2px solid var(--copper);border-radius:8px 8px 26px 26px;background:linear-gradient(180deg,rgba(224,138,76,.4),rgba(180,95,42,.12) 60%,rgba(78,205,196,.22))}
h1{margin:0;font-size:clamp(27px,5vw,42px);letter-spacing:-.02em}h1 .n{color:var(--copper)}
.sub{color:var(--muted);max-width:640px;margin:6px 0 0;line-height:1.45}
.pill{display:inline-block;margin-top:10px;padding:4px 12px;border:1px solid var(--line);border-radius:999px;color:var(--copper);font-size:12.5px;background:var(--panel)}
.langs{display:flex;gap:6px;background:var(--panel);border:1px solid var(--line);border-radius:999px;padding:5px}
.langs button{border:0;background:transparent;color:var(--muted);padding:7px 16px;border-radius:999px;font-weight:700;cursor:pointer;font-size:14px}
.langs button.on{background:var(--copper);color:#2a1405}
/* Restoration bench — the hero component */
.bench{margin:26px 0 8px;background:linear-gradient(180deg,rgba(90,54,32,.5),rgba(52,30,16,.72));border:1px solid var(--line);border-radius:22px;padding:18px 18px 0;backdrop-filter:blur(8px);overflow:hidden}
.bench .cap{color:var(--copper);font-weight:800;letter-spacing:.14em;font-size:12px;text-transform:uppercase}
.bench .tools{display:flex;flex-wrap:wrap;gap:10px;margin:14px 0 18px}
.tool{flex:1 1 120px;background:var(--panel2);border:1px solid var(--line);border-radius:14px;padding:10px 12px;font-size:12.5px;color:var(--muted);overflow-wrap:anywhere}
.tool b{display:block;color:var(--text);font-size:15px;margin-bottom:2px}
.benchtop{height:16px;margin:0 -18px;background:linear-gradient(90deg,#6b3d1e,var(--copper2),#6b3d1e);box-shadow:0 -6px 24px rgba(224,138,76,.35)}
.legs{display:flex;justify-content:space-between;margin:0 6px}
.legs i{display:block;width:14px;height:34px;background:linear-gradient(#4a2a14,transparent)}
.stats{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,200px),1fr));gap:14px;margin:22px 0}
.stat{background:var(--panel);border:1px solid var(--line);border-radius:20px;padding:16px 18px;backdrop-filter:blur(8px)}
.stat .v{font-size:38px;font-weight:800;color:var(--copper);line-height:1}
.stat .k{color:var(--muted);font-size:13px;margin-top:6px}
h2{font-size:20px;margin:26px 0 12px}
.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,262px),1fr));gap:14px}
.tray{background:linear-gradient(165deg,var(--panel2),var(--panel));border:1px solid var(--line);border-top:5px solid var(--copper2);border-radius:16px;padding:15px 16px;position:relative;overflow:hidden}
.tray.blocked{border-top-color:var(--red)}
.tray .label{color:var(--patina);font-weight:800;font-size:11.5px;letter-spacing:.12em;text-transform:uppercase;overflow-wrap:anywhere}
.tray .name{font-size:18px;font-weight:750;margin:2px 0 8px;overflow-wrap:anywhere}
.big{font-size:44px;font-weight:850;line-height:1}.big small{font-size:14px;color:var(--muted)}
.badge{display:inline-block;padding:3px 10px;border-radius:999px;font-size:12px;font-weight:700;border:1px solid var(--line);margin-left:8px;vertical-align:middle}
.b-ready{color:var(--copper)}.b-almost{color:#eda26a}.b-research{color:var(--yellow)}.b-pause{color:#d6d3d1}.b-blocked{color:var(--red)}
.meter{height:8px;border-radius:99px;background:#2a170b;margin:10px 0 4px;overflow:hidden}
.meter i{display:block;height:100%;border-radius:99px;background:linear-gradient(90deg,var(--copper2),var(--copper))}
.tray.blocked .meter i{background:linear-gradient(90deg,#991b1b,var(--red))}
.rows{color:var(--muted);font-size:13.5px;line-height:1.65;margin-top:8px;overflow-wrap:anywhere}
.rows b{color:var(--text);float:right;margin-left:10px;text-align:right}
.steps{margin-top:10px;font-size:12.5px;color:var(--muted);line-height:1.7}
.steps span{display:inline-block;border:1px solid var(--line);border-radius:999px;padding:1px 9px;margin:0 4px 5px 0;background:rgba(20,11,6,.45)}
.alerts{display:flex;flex-direction:column;gap:9px}
.alert{display:flex;flex-wrap:wrap;gap:8px 14px;align-items:center;background:var(--panel);border:1px solid var(--line);border-left:5px solid var(--yellow);border-radius:14px;padding:11px 15px}
.alert.critical{border-left-color:var(--red)}.alert.high{border-left-color:var(--copper)}
.alert .sev{font-weight:800}.alert .det{color:var(--muted);font-size:12.5px;overflow-wrap:anywhere}
.panel{background:var(--panel);border:1px solid var(--line);border-radius:20px;padding:18px}
form{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,180px),1fr));gap:12px}
label{font-size:13px;color:var(--muted);display:flex;flex-direction:column;gap:5px}
input{background:#1d1007;border:1px solid var(--line);border-radius:12px;color:var(--text);padding:10px 12px;font-size:15px;width:100%}
.check{flex-direction:row;align-items:center;gap:9px;padding-top:22px}.check input{width:auto}
.btn{background:var(--copper);color:#2a1405;border:0;border-radius:999px;padding:11px 22px;font-weight:800;cursor:pointer;font-size:15px}
.btn.ghost{background:transparent;color:var(--copper);border:1px solid var(--copper2)}
#result{margin-top:14px;white-space:pre-wrap;line-height:1.55;overflow-wrap:anywhere}
.muted{color:var(--muted)}footer{margin-top:30px;color:var(--muted);font-size:13px;line-height:1.6}
ul.rec{margin:8px 0;padding-left:20px;line-height:1.6}
</style>
</head>
<body>
<div class="wrap">
<header>
  <div class="brand"><div class="vessel" aria-hidden="true"></div>
    <div><h1><span class="n">ARA 1309</span> · <span data-i18n="title"></span></h1>
    <p class="sub" data-i18n="subtitle"></p>
    <span class="pill" data-i18n="bench"></span></div>
  </div>
  <nav class="langs" aria-label="Language">
    <button type="button" data-lang="en">EN</button>
    <button type="button" data-lang="pt">PT</button>
    <button type="button" data-lang="es">ES</button>
  </nav>
</header>

<section class="bench" aria-label="Restoration bench">
  <div class="cap" data-i18n="benchCaption"></div>
  <div class="tools" id="tools"></div>
  <div class="benchtop"></div><div class="legs"><i></i><i></i></div>
</section>

<section class="stats" id="stats"></section>

<h2 data-i18n="projects"></h2>
<div class="grid" id="grid"><p class="muted" data-i18n="loading"></p></div>
<p><button class="btn ghost" id="reload" type="button" data-i18n="loadDemo"></button></p>

<h2 data-i18n="alerts"></h2>
<div class="alerts" id="alerts"></div>

<h2 data-i18n="summary"></h2>
<div class="panel" id="summary"></div>

<h2 data-i18n="planTitle"></h2>
<div class="panel">
  <p class="muted" data-i18n="planHint"></p>
  <form id="form">
    <label><span data-i18n="fName"></span><input id="f-name" value="My heritage project"></label>
    <label><span data-i18n="fTradition"></span><input id="f-tradition" value="local craft tradition"></label>
    <label><span data-i18n="fTechnique"></span><input id="f-technique" value="hand weaving"></label>
    <label><span data-i18n="fMaterials"></span><input id="f-materials" value="cotton yarn, natural dyes"></label>
    <label><span data-i18n="fComplexity"></span><input id="f-complexity" type="number" min="1" max="5" step="1" value="3"></label>
    <label class="check"><input id="f-sacred" type="checkbox"><span data-i18n="fSacred"></span></label>
    <label class="check"><input id="f-consent" type="checkbox" checked><span data-i18n="fConsent"></span></label>
    <label class="check"><input id="f-context" type="checkbox" checked><span data-i18n="fContext"></span></label>
    <label class="check"><input id="f-sourced" type="checkbox"><span data-i18n="fSourced"></span></label>
    <label class="check"><input id="f-mentor" type="checkbox"><span data-i18n="fMentor"></span></label>
    <label><span>&nbsp;</span><button class="btn" type="submit" data-i18n="plan"></button></label>
  </form>
  <div id="result" aria-live="polite"></div>
</div>

<footer><p data-i18n="limits"></p><p data-i18n="footer"></p></footer>
</div>
<script id="i18n-data" type="application/json">${i18nJson}</script>
<script>
var I18N = JSON.parse(document.getElementById("i18n-data").textContent);
var lang = localStorage.getItem("ara1309-lang") || "en";
if (!I18N[lang]) lang = "en";
var demo = null;
function t(k){ return I18N[lang][k] || k; }
function esc(s){ return String(s).replace(/[&<>"']/g, function(c){ return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]; }); }
var ALERT = {"sacred-without-consent":"alert_sacred","consent-unconfirmed":"alert_consent","context-research-missing":"alert_context","no-materials":"alert_nomaterials","materials-origin-unknown":"alert_origin","mentor-missing":"alert_mentor","very-complex":"alert_complex"};
var STEP = {"research-context":"step_research","seek-community-consent":"step_seek","confirm-community-consent":"step_confirm","source-materials-responsibly":"step_source","find-mentor":"step_mentor","prototype-small":"step_prototype","make-with-care":"step_make","document-process":"step_document","share-back-with-community":"step_share"};
var REC = {"resolve-consent-before-anything":"rec_consent","research-context-first":"rec_context","confirm-materials-origin":"rec_materials","find-mentors":"rec_mentors","start-with-ready-projects":"rec_start","keep-documenting-and-sharing-back":"rec_keep"};
function yn(v){ return v ? t("yes") : t("no"); }
function render(){
  document.documentElement.lang = lang === "pt" ? "pt-BR" : lang;
  document.title = "ARA 1309 · " + t("title");
  document.querySelectorAll("[data-i18n]").forEach(function(el){ el.textContent = t(el.getAttribute("data-i18n")); });
  document.querySelectorAll("[data-lang]").forEach(function(b){ b.classList.toggle("on", b.getAttribute("data-lang") === lang); });
  if (!demo) return;
  var s = demo.summary;
  document.getElementById("tools").innerHTML = demo.projects.map(function(p){
    return '<div class="tool"><b>' + esc(p.technique) + '</b>' + esc(p.name) + ' · ' + p.readiness + '/100</div>';
  }).join("");
  document.getElementById("stats").innerHTML =
    stat(s.averageReadiness + "/100", t("avgReadiness")) +
    stat(s.totalWeeksSequential, t("totalWeeks")) +
    stat(s.totalBudgetUnits, t("totalBudget")) +
    stat(demo.alerts.length, t("activeAlerts"));
  document.getElementById("grid").innerHTML = demo.projects.map(function(p){
    return '<article class="tray' + (p.blocked ? " blocked" : "") + '"><div class="label">' + esc(p.tradition) + '</div><div class="name">' + esc(p.name) + '</div>' +
      '<div class="big">' + p.readiness + '<small> ' + t("readiness") + '</small><span class="badge b-' + p.band + '">' + t("band_" + p.band) + '</span></div>' +
      '<div class="meter"><i style="width:' + p.readiness + '%"></i></div>' +
      '<div class="rows">' + t("technique") + ' <b>' + esc(p.technique) + '</b><br>' +
      t("materials") + ' <b>' + esc(p.materials.join(", ") || "—") + '</b><br>' +
      t("complexity") + ' <b>' + p.complexity + '/5</b><br>' +
      t("sacred") + ' <b>' + yn(p.sacred) + '</b><br>' +
      t("consent") + ' <b>' + yn(p.communityConsent) + '</b><br>' +
      t("weeks") + ' <b>' + p.estimatedWeeks + '</b><br>' +
      t("budget") + ' <b>' + p.budgetUnits + ' ' + t("units") + '</b></div>' +
      '<div class="steps">' + t("steps") + ': ' + p.steps.map(function(st){ return '<span>' + t(STEP[st] || st) + '</span>'; }).join("") + '</div></article>';
  }).join("");
  document.getElementById("alerts").innerHTML = demo.alerts.length ? demo.alerts.map(function(a){
    return '<div class="alert ' + a.severity + '"><span class="sev">' + t("sev_" + a.severity) + '</span><b>' + esc(a.project) + ' · ' + t(ALERT[a.type] || a.type) + '</b><span class="det">' + esc(a.detail) + '</span></div>';
  }).join("") : '<p class="muted">' + t("noAlerts") + '</p>';
  document.getElementById("summary").innerHTML =
    '<div class="rows" style="font-size:15px">' + t("mostReady") + ' <b>' + esc(s.mostReadyProject) + '</b><br>' +
    t("needsAttention") + ' <b>' + esc(s.needsAttentionProject) + '</b></div>' +
    '<h3>' + t("recommendations") + '</h3><ul class="rec">' +
    s.recommendations.map(function(r){ return '<li>' + t(REC[r] || r) + '</li>'; }).join("") + '</ul>';
}
function stat(v, k){ return '<div class="stat"><div class="v">' + v + '</div><div class="k">' + k + '</div></div>'; }
function loadDemo(){
  fetch("/api/demo").then(function(r){ return r.json(); }).then(function(d){ demo = d; render(); })
    .catch(function(){ document.getElementById("grid").innerHTML = '<p class="muted">' + t("error") + '</p>'; });
}
document.querySelectorAll("[data-lang]").forEach(function(b){
  b.addEventListener("click", function(){ lang = b.getAttribute("data-lang"); localStorage.setItem("ara1309-lang", lang); render(); });
});
document.getElementById("reload").addEventListener("click", loadDemo);
document.getElementById("form").addEventListener("submit", function(ev){
  ev.preventDefault();
  var project = { name: document.getElementById("f-name").value,
    tradition: document.getElementById("f-tradition").value,
    technique: document.getElementById("f-technique").value,
    materials: document.getElementById("f-materials").value.split(",").map(function(x){ return x.trim(); }).filter(Boolean),
    complexity: parseInt(document.getElementById("f-complexity").value, 10),
    sacred: document.getElementById("f-sacred").checked,
    communityConsent: document.getElementById("f-consent").checked,
    contextResearched: document.getElementById("f-context").checked,
    materialsSourcedResponsibly: document.getElementById("f-sourced").checked,
    mentorAvailable: document.getElementById("f-mentor").checked };
  fetch("/api/plan", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ projects: [project] }) })
    .then(function(r){ return r.json().then(function(d){ if (!r.ok) throw new Error(d.error || "error"); return d; }); })
    .then(function(d){
      var p = d.projects[0];
      var lines = [t("result") + ": " + p.name,
        t("readiness") + ": " + p.readiness + "/100 (" + t("band_" + p.band) + ")",
        t("weeks") + ": " + p.estimatedWeeks + " · " + t("budget") + ": " + p.budgetUnits + " " + t("units"),
        t("steps") + ": " + p.steps.map(function(st){ return t(STEP[st] || st); }).join(" → ")];
      if (d.alerts.length) d.alerts.forEach(function(a){ lines.push(t("sev_" + a.severity) + " · " + t(ALERT[a.type] || a.type)); });
      else lines.push(t("noAlerts"));
      document.getElementById("result").textContent = lines.join("\\n");
    })
    .catch(function(){ document.getElementById("result").textContent = t("error"); });
});
render(); loadDemo();
</script>
</body>
</html>
`;
}
