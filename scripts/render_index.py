import json, os

ROOT = r"D:\Examen_TAI"
bank_raw = open(os.path.join(ROOT, "bank.json"), encoding="utf-8").read().strip()
# Validate bank_raw is valid JSON
json.loads(bank_raw)

HTML = r'''<!DOCTYPE html>
<html lang="es">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="theme-color" content="#b3262e">
<meta http-equiv="Content-Security-Policy" content="default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com; img-src 'self' data: blob:;">
<title>TAI Pro 2027 · Simulador Oficial INAP &amp; Campus</title>
<link rel="manifest" href="manifest.json">
<link rel="icon" href="icon.svg" type="image/svg+xml">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Public+Sans:wght@400;500;600;700;800&display=swap" rel="stylesheet">
<style>
:root{
  color-scheme:light dark;
  --bg:light-dark(#f6f5f2,#121213);
  --card:light-dark(#ffffff,#1b1b1d);
  --soft:light-dark(#f0eee9,#242428);
  --ink:light-dark(#171717,#f2f0ec);
  --mut:light-dark(#5f5a55,#a8a29b);
  --line:light-dark(#e3ddd4,#302f34);
  --red:light-dark(#b3262e,#ff6b6f);
  --red2:light-dark(#8f1d24,#ff878a);
  --redbg:light-dark(#fbeaea,#361c1e);
  --ok:light-dark(#18794e,#46d39a);
  --okbg:light-dark(#e6f6ee,#132e22);
  --ko:light-dark(#c62828,#ff7b7b);
  --warn:light-dark(#b26a00,#f5b942);
  --warnbg:light-dark(#fff7e0,#332812);
  --blue:light-dark(#1d5fa7,#63b3ed);
  --bluebg:light-dark(#ebf4ff,#15273b);
  --sh:light-dark(0 1px 3px rgba(0,0,0,.06),0 1px 4px rgba(0,0,0,.35));
}
:root[data-theme=light]{color-scheme:light}:root[data-theme=dark]{color-scheme:dark}
*{box-sizing:border-box;min-width:0}
body{margin:0;background:var(--bg);color:var(--ink);font:15.5px/1.55 "Public Sans",system-ui,-apple-system,sans-serif;overflow-x:clip}
/* Unified App Shell Header (OpositaTest / Moodle style) */
.appbar{position:sticky;top:0;z-index:30;background:var(--card);border-bottom:1px solid var(--line);box-shadow:var(--sh)}
.appbar-in{max-width:1320px;margin:0 auto;padding:8px max(3vw,12px);display:flex;align-items:center;gap:10px;flex-wrap:wrap}
.brand{display:inline-flex;align-items:center;gap:8px;font-weight:800;font-size:16px;color:var(--ink);text-decoration:none;margin-right:6px}
.brand .mark{width:28px;height:28px;border-radius:7px;background:var(--red);color:#fff;display:grid;place-items:center;font-size:13px;font-weight:800}
.navlinks{display:flex;gap:4px;flex-wrap:wrap;flex:1}
.navlinks a{padding:7px 11px;border-radius:7px;text-decoration:none;color:var(--mut);font-weight:600;font-size:13.5px;transition:background .15s,color .15s}
.navlinks a:hover{background:var(--soft);color:var(--ink)}
.navlinks a.on{background:var(--redbg);color:var(--red)}
.bar-act{display:flex;gap:6px;align-items:center;flex-wrap:wrap}
.band{padding:18px max(3vw,12px) 48px;max-width:1320px;margin:0 auto}
h1{font-size:clamp(24px,3.6vw,34px);line-height:1.12;margin:0 0 6px;font-weight:800;letter-spacing:-.02em}
h2{font-size:19px;margin:0 0 10px;font-weight:800}
h3{font-size:16.5px;margin:0 0 6px;font-weight:700}
p{margin:0 0 10px}.mut{color:var(--mut)}.small{font-size:13px}
button,select,input{font:inherit}
.btn{min-height:40px;padding:8px 15px;border-radius:8px;border:1.5px solid var(--red);background:var(--red);color:#fff;font-weight:700;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;gap:6px;font-size:14px;text-decoration:none;transition:opacity .15s,transform .05s}
.btn:hover{opacity:.92}.btn:active{transform:translateY(1px)}
.btn.ghost{background:transparent;color:var(--red)}
.btn.sec{background:var(--card);color:var(--ink);border-color:var(--line)}
.btn.sm{min-height:34px;padding:5px 10px;font-size:13px;border-radius:6px}
.btn:focus-visible,select:focus-visible,.opt:focus-visible,.qmap button:focus-visible{outline:3px solid var(--ink);outline-offset:2px}
select{min-height:40px;border:1px solid var(--line);border-radius:8px;padding:7px 10px;background:var(--bg);color:var(--ink);width:100%;font-size:14px}
/* KPI Dashboard */
.kpis{display:grid;grid-template-columns:repeat(auto-fit,minmax(170px,1fr));gap:12px;margin:14px 0 20px}
.kpi{background:var(--card);border:1px solid var(--line);border-radius:10px;padding:14px 16px;box-shadow:var(--sh)}
.kpi b{display:block;font-size:26px;line-height:1.1;font-weight:800}
.kpi span{font-size:12.5px;color:var(--mut)}
.kpi .sub{margin-top:4px;font-size:12px;font-weight:600;color:var(--ok)}
/* Custom Test Builder (OpositaTest flagship) */
.builder{background:var(--card);border:1px solid var(--line);border-top:4px solid var(--red);border-radius:12px;padding:20px;box-shadow:var(--sh);margin-bottom:20px}
.b-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:14px;margin:12px 0 16px}
.b-field label.lbl{display:block;font-size:12.5px;font-weight:700;color:var(--mut);text-transform:uppercase;letter-spacing:.03em;margin-bottom:6px}
.b-checks{display:flex;gap:6px;flex-wrap:wrap}
.b-chk{display:inline-flex;align-items:center;gap:5px;padding:6px 10px;border:1px solid var(--line);border-radius:8px;background:var(--bg);font-size:13.5px;font-weight:700;cursor:pointer}
.b-chk input{accent-color:var(--red);width:16px;height:16px}
/* Mode cards */
.modes{display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:14px;margin-bottom:24px}
.mode{background:var(--card);border:1px solid var(--line);border-radius:12px;padding:18px;display:flex;flex-direction:column;gap:10px;box-shadow:var(--sh)}
.mode p{font-size:13.5px;color:var(--mut);flex:1;margin:0}
.tag{display:inline-block;padding:2px 8px;border-radius:4px;font-size:11.5px;font-weight:800;background:var(--redbg);color:var(--red);align-self:flex-start}
.tag.ok{background:var(--okbg);color:var(--ok)}.tag.bl{background:var(--bluebg);color:var(--blue)}
/* Stats & Syllabus progress */
.panel{background:var(--card);border:1px solid var(--line);border-radius:12px;padding:20px;box-shadow:var(--sh)}
.temas{display:grid;gap:6px}.tm{display:grid;grid-template-columns:minmax(0,1fr) 120px 46px;gap:10px;align-items:center;font-size:13.5px;padding:4px 6px;border-radius:6px}
.tm:hover{background:var(--soft)}
.bar{height:8px;background:var(--line);border-radius:4px;overflow:hidden}.bar i{display:block;height:100%;background:var(--ok)}
.blq{margin:16px 0 6px;font-weight:800;color:var(--red);font-size:13px;text-transform:uppercase;letter-spacing:.03em}
.chart{width:100%;max-width:780px;height:155px;background:var(--bg);border:1px solid var(--line);border-radius:8px;padding:8px;margin:10px 0 16px;display:block}
/* Exam UI (OpositaTest 2-column layout) */
.ex-top{position:sticky;top:0;z-index:25;background:var(--card);border-bottom:1px solid var(--line);box-shadow:var(--sh)}
.ex-top-in{max-width:1320px;margin:0 auto;padding:10px max(3vw,12px);display:flex;gap:10px;align-items:center;flex-wrap:wrap}
.ex-top .t{font-weight:800;font-size:19px;font-variant-numeric:tabular-nums;color:var(--red)}
.ex-top .sp{flex:1}
.ex-prog{height:4px;background:var(--line);width:100%}.ex-prog i{display:block;height:100%;background:var(--red);transition:width .2s}
.ex-grid{max-width:1320px;margin:0 auto;padding:18px max(3vw,12px) 48px;display:grid;grid-template-columns:minmax(0,1fr) 290px;gap:22px;align-items:start}
.ctx{background:var(--bluebg);border-left:4px solid var(--blue);border-radius:8px;padding:14px 16px;margin-bottom:14px;font-size:14.5px}
.qcard{background:var(--card);border:1px solid var(--line);border-radius:12px;padding:clamp(16px,2.5vw,24px);box-shadow:var(--sh)}
.qcard h3{font-size:18px;margin:6px 0 16px;line-height:1.45;font-weight:700}
.opt-row{display:flex;gap:6px;align-items:stretch;margin:8px 0}
.opt{display:flex;gap:12px;align-items:flex-start;flex:1;text-align:left;min-height:46px;padding:11px 13px;border:1.5px solid var(--line);border-radius:8px;background:var(--bg);color:var(--ink);cursor:pointer;transition:border-color .12s,background .12s}
.opt:hover:not(:disabled){border-color:var(--red)}
.bub{width:22px;height:22px;border-radius:50%;border:1.5px solid var(--red);display:inline-grid;place-items:center;font-size:11px;color:var(--red);font-weight:800;flex:none;margin-top:1px}
.opt.sel{border-color:var(--red);background:var(--redbg)}.opt.sel .bub{background:var(--red);color:#fff}
.opt.ok{background:var(--okbg);border-color:var(--ok)}.opt.ok .bub{background:var(--ok);border-color:var(--ok);color:#fff}
.opt.ko{background:var(--redbg);border-color:var(--ko)}.opt.ko .bub{background:var(--ko);border-color:var(--ko);color:#fff}
.opt.struck{opacity:.42;text-decoration:line-through}
.strike-btn{width:36px;border:1px solid var(--line);border-radius:8px;background:var(--card);color:var(--mut);cursor:pointer;font-size:13px;font-weight:700;flex:none}
.strike-btn:hover{border-color:var(--ko);color:var(--ko)}
.exp{margin-top:14px;padding:13px 15px;border-left:4px solid var(--ok);background:var(--okbg);border-radius:6px;font-size:14.5px}
.warn{margin:10px 0;padding:10px 12px;border-left:4px solid var(--warn);background:var(--warnbg);border-radius:6px;font-size:13.5px}
.ctl{display:flex;gap:8px;flex-wrap:wrap;margin-top:16px}
/* Right Sidebar Map */
.qside{position:sticky;top:72px;background:var(--card);border:1px solid var(--line);border-radius:12px;padding:14px;box-shadow:var(--sh)}
.qmap{display:grid;grid-template-columns:repeat(auto-fill,minmax(36px,1fr));gap:5px;margin:10px 0;max-height:56vh;overflow-y:auto}
.qmap button{min-height:34px;border:1.5px solid var(--line);background:var(--bg);color:var(--ink);border-radius:6px;font-size:12.5px;font-weight:700;cursor:pointer}
.qmap button.a{background:var(--blue);color:#fff;border-color:var(--blue)}
.qmap button.ok{background:var(--ok);color:#fff;border-color:var(--ok)}
.qmap button.ko{background:var(--ko);color:#fff;border-color:var(--ko)}
.qmap button.cur{outline:2.5px solid var(--ink);outline-offset:1px}
.qmap button.flag{border-color:var(--warn);border-width:2.5px}
.qmap button.doubt{border-style:dashed;border-color:var(--red);border-width:2px}
.leg{display:flex;gap:8px;flex-wrap:wrap;font-size:11.5px;color:var(--mut);margin-top:8px}
/* Results */
.res-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:12px;margin:14px 0}
.res-card{background:var(--card);border:1px solid var(--line);border-radius:10px;padding:16px;box-shadow:var(--sh)}
.res-card b{display:block;font-size:30px;line-height:1.1;margin:4px 0}
.pass{color:var(--ok);font-weight:800}.fail{color:var(--ko);font-weight:800}
.tbl-wrap{overflow-x:auto;margin:14px 0;border:1px solid var(--line);border-radius:8px;background:var(--card)}
table{width:100%;border-collapse:collapse;font-size:14px}
th,td{padding:9px 12px;text-align:left;border-bottom:1px solid var(--line)}
th{background:var(--soft);font-weight:700}
tr:last-child td{border-bottom:none}
.chips{display:flex;gap:6px;flex-wrap:wrap;margin:14px 0}
.chip{min-height:34px;padding:5px 12px;border-radius:18px;border:1px solid var(--line);background:var(--card);color:var(--ink);font-size:13px;font-weight:700;cursor:pointer}
.chip.on{background:var(--red);color:#fff;border-color:var(--red)}
textarea{width:100%;min-height:160px;font:13.5px/1.4 ui-monospace,monospace;border:1px solid var(--line);border-radius:8px;padding:10px;background:var(--bg);color:var(--ink)}
.dlg{position:fixed;inset:0;background:rgba(0,0,0,.5);display:grid;place-items:center;padding:16px;z-index:40}
.dlg>div{background:var(--card);border-radius:12px;padding:22px;max-width:480px;width:100%;box-shadow:0 12px 32px rgba(0,0,0,.3)}
.hide{display:none!important}
@media(max-width:920px){.ex-grid{grid-template-columns:1fr}.qside{position:static}}
@media(max-width:520px){.tm{grid-template-columns:minmax(0,1fr) 65px 40px}.btn{padding:8px 11px;font-size:13.5px}}
</style>
</head>
<body>

<header class="appbar" id="mainBar">
  <div class="appbar-in">
    <a class="brand" href="index.html"><span class="mark">TAI</span><span>TAI Pro 2027</span></a>
    <nav class="navlinks" aria-label="Navegación principal">
      <a href="index.html" class="on">📊 Tests &amp; Simulacros</a>
      <a href="temario.html">📚 Manual (32 temas)</a>
      <a href="temario.html#supuestos">🧪 Supuestos Prácticos</a>
      <a href="temario.html#notebooklm">📓 NotebookLM</a>
    </nav>
    <div class="bar-act">
      <button class="btn sec sm" id="btnTheme" type="button" aria-label="Cambiar tema claro u oscuro">🌙 Oscuro</button>
      <button class="btn sec sm" id="btnExpProg" type="button">⬇ Backup</button>
      <button class="btn sec sm" id="btnImpProg" type="button">⬆ Restaurar</button>
      <input type="file" id="fileImpProg" accept=".json,application/json" class="hide">
    </div>
  </div>
</header>

<main id="home" class="band">
  <div>
    <h1>Centro de Entrenamiento TAI (Subgrupo C1)</h1>
    <p class="mut small" id="aviso"></p>
  </div>

  <section class="kpis" id="kpis"></section>

  <!-- Constructor de Test Personalizado estilo OpositaTest -->
  <section class="builder">
    <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px">
      <div>
        <span class="tag">Estilo OpositaTest</span>
        <h2 style="margin-top:6px">Constructor de Test Personalizado</h2>
      </div>
      <span class="small mut">Combina bloques, preguntas oficiales INAP y modo estudio o examen real (−1/3)</span>
    </div>
    <div class="b-grid">
      <div class="b-field">
        <label class="lbl">Bloques incluidos</label>
        <div class="b-checks" id="bChecks">
          <label class="b-chk"><input type="checkbox" value="I" checked> B.I Legis.</label>
          <label class="b-chk"><input type="checkbox" value="II" checked> B.II Básica</label>
          <label class="b-chk"><input type="checkbox" value="III" checked> B.III Des.</label>
          <label class="b-chk"><input type="checkbox" value="IV" checked> B.IV Sist.</label>
        </div>
      </div>
      <div class="b-field">
        <label class="lbl" for="bOrigin">Origen de preguntas</label>
        <select id="bOrigin">
          <option value="all">Todo el banco (propias + oficiales INAP)</option>
          <option value="of">Solo preguntas oficiales INAP (2019–2025)</option>
          <option value="due">Solo mis fallos y repasos SRS pendientes</option>
        </select>
      </div>
      <div class="b-field">
        <label class="lbl" for="bCount">Número de preguntas</label>
        <select id="bCount">
          <option value="10">10 preguntas (rápido)</option>
          <option value="20" selected>20 preguntas (sesión corta)</option>
          <option value="40">40 preguntas (bloque intenso)</option>
          <option value="80">80 preguntas (1.ª parte completa)</option>
        </select>
      </div>
      <div class="b-field">
        <label class="lbl" for="bMode">Modo de corrección</label>
        <select id="bMode">
          <option value="study">Estudio (corrección inmediata + explicación)</option>
          <option value="exam">Examen real (cronómetro + penalización −1/3)</option>
        </select>
      </div>
    </div>
    <button class="btn" id="btnBuildGo" type="button">🚀 Empezar test personalizado</button>
  </section>

  <!-- Modos Oficiales y Específicos -->
  <section class="modes">
    <div class="mode">
      <span class="tag">Ejercicio Único Real</span>
      <h3>Simulacro completo (80 + 20)</h3>
      <p>120 minutos exactos: 80 preguntas proporcionales a los 4 bloques + 1 supuesto práctico de 20 preguntas. Nota sobre 100 (mínimo 25/50 en cada parte).</p>
      <select id="selSimSup" aria-label="Supuesto para simulacro">
        <option value="IV">Supuesto Sistemas (Bloque IV · recomendado)</option>
        <option value="III">Supuesto Desarrollo (Bloque III)</option>
      </select>
      <button class="btn" data-go="sim" type="button">Empezar simulacro 120 min</button>
    </div>

    <div class="mode">
      <span class="tag bl">Plantillas Definitivas</span>
      <h3>Exámenes oficiales INAP</h3>
      <p>Convocatorias reales 2019–2025 (ingreso libre) con su cuestionario y su supuesto práctico oficial.</p>
      <select id="selOficial" aria-label="Examen oficial INAP"></select>
      <button class="btn" data-go="oficial" type="button">Hacer examen oficial</button>
    </div>

    <div class="mode">
      <span class="tag ok">2.ª Parte Eliminatoria</span>
      <h3>Supuestos prácticos (11 casos)</h3>
      <p>Entrena los 10 supuestos oficiales del INAP (5 Sistemas + 5 Desarrollo) y el supuesto propio de migración ENS. 30 min orientativos.</p>
      <select id="selSup" aria-label="Supuesto práctico"></select>
      <button class="btn ghost" data-go="sup" type="button">Hacer supuesto práctico</button>
    </div>

    <div class="mode">
      <span class="tag">32 Temas · Anexo V</span>
      <h3>Practicar por tema concreto</h3>
      <p>Estudia un tema del Manual y haz su test con corrección instantánea y enlace directo al temario.</p>
      <select id="selTema" aria-label="Tema oficial"></select>
      <button class="btn ghost" data-go="tema" type="button">Practicar este tema</button>
    </div>

    <div class="mode">
      <span class="tag ok">Algoritmo Anki SM-2</span>
      <h3>Repaso espaciado y fallos</h3>
      <p id="fallosTxt">Preguntas falladas y repasos programados a 1d, 3d, 7d, 15d y 30d.</p>
      <button class="btn ghost" data-go="fallos" type="button">Repasar pendientes hoy</button>
    </div>

    <div class="mode">
      <span class="tag bl">Extensible</span>
      <h3>Importar exámenes JSON</h3>
      <p>Añade cualquier examen adicional en formato compatible. Todo se valida y se guarda localmente en tu navegador.</p>
      <button class="btn ghost" data-go="imp" type="button">Importar JSON</button>
    </div>
  </section>

  <!-- Evolución y Dominio por Tema -->
  <section class="panel">
    <h2>Evolución de simulacros y dominio por tema</h2>
    <div id="chartBox"></div>
    <p class="small mut">Pulsa en cualquier tema para lanzar su test. Verde ≥ 80 %, ámbar 60–79 %, rojo &lt; 60 %.</p>
    <div class="temas" id="temas"></div>
    <div class="ctl" style="margin-top:18px">
      <button class="btn sec sm" id="reset" type="button">Borrar estadísticas e historial</button>
    </div>
  </section>
</main>

<!-- VISTA DE EXAMEN (OpositaTest) -->
<div id="exam" class="hide">
  <div class="ex-top">
    <div class="ex-top-in">
      <button class="btn sec sm" id="salir" type="button">✕ Salir</button>
      <strong id="titEx" style="font-size:14.5px"></strong>
      <span id="cntEx" class="small mut"></span>
      <span class="sp"></span>
      <span class="t" id="timer"></span>
      <button class="btn sm" id="entregar" type="button">Entregar</button>
    </div>
    <div class="ex-prog"><i id="exProgBar" style="width:0%"></i></div>
  </div>

  <div class="ex-grid">
    <div>
      <div id="ctxBox"></div>
      <div class="qcard" id="qbox"></div>
      <div class="ctl">
        <button class="btn sec" id="prev" type="button">← Anterior</button>
        <button class="btn sec" id="flag" type="button">⚑ Revisar</button>
        <button class="btn sec" id="doubt" type="button">? Dudosa (−1/3)</button>
        <button class="btn sec" id="blank" type="button">Dejar en blanco</button>
        <button class="btn" id="next" type="button">Siguiente →</button>
      </div>
    </div>

    <aside class="qside" aria-label="Mapa de preguntas">
      <div style="display:flex;justify-content:space-between;align-items:center">
        <strong style="font-size:14px">Mapa del examen</strong>
        <span class="small mut" id="mapStats"></span>
      </div>
      <div class="qmap" id="nav"></div>
      <div class="leg">
        <span>■ Azul: contestada</span>
        <span>⚑ Borde ámbar: revisar</span>
        <span>┄ Borde rojo: dudosa</span>
      </div>
      <p class="small mut" style="margin-top:10px">Truco OpositaTest: pulsa <b>✕</b> junto a una opción para tacharla y descartar antes de arriesgar (−1/3). Atajos: teclas <b>A-D</b> y flechas <b>← →</b>.</p>
    </aside>
  </div>
</div>

<!-- RESULTADOS -->
<div id="result" class="hide"><div class="band" id="resBox"></div></div>

<!-- MODALES -->
<div id="imp" class="dlg hide"><div>
  <h2>Importar examen JSON</h2>
  <p class="small mut">Formato: {"titulo":"TAI 2026 modelo A","preguntas":[{"q":"…","o":["…","…","…","…"],"c":0,"b":"IV","t":7,"e":"opcional"}]}.</p>
  <textarea id="impTxt" spellcheck="false"></textarea>
  <p class="small" id="impMsg"></p>
  <div class="ctl"><button class="btn" id="impOk" type="button">Importar</button><button class="btn sec" id="impNo" type="button">Cerrar</button></div>
</div></div>

<div id="conf" class="dlg hide"><div><p id="confTxt"></p><div class="ctl"><button class="btn" id="confYes" type="button">Sí</button><button class="btn sec" id="confNo" type="button">Cancelar</button></div></div></div>

<script type="application/json" id="bank">__BANK_JSON__</script>
<script src="examenes_json/catalogo_oficiales.js"></script>
<script>
{
const $=s=>document.querySelector(s), $$=s=>Array.from(document.querySelectorAll(s));
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const BANK=JSON.parse($('#bank').textContent), TEMAS=BANK.meta.temas, L='ABCD';
const OFICIALES=(window.TAI_OFICIALES&&Array.isArray(window.TAI_OFICIALES.examenes))?window.TAI_OFICIALES:{examenes:[],supuestos:[]};
const store={get(k,d){try{return JSON.parse(localStorage.getItem('tai_'+k))??d}catch(e){return d}},set(k,v){try{localStorage.setItem('tai_'+k,JSON.stringify(v))}catch(e){}}};

let stats=store.get('stats',{}), fallos=store.get('fallos',{}), extra=store.get('extra',[]), hist=store.get('hist',[]), srs=store.get('srs',{}), streak=store.get('streak',{days:0,last:''});
const DAY=86400000;

function bumpStreak(){
  const today=new Date().toISOString().slice(0,10);
  if(streak.last===today)return;
  const yest=new Date(Date.now()-DAY).toISOString().slice(0,10);
  streak={days:streak.last===yest?(streak.days||0)+1:1,last:today};
  store.set('streak',streak);
}

const allSupuestos=()=>BANK.supuestos.concat(OFICIALES.supuestos||[]);
const pool=(onlyOf=false)=>{
  const off=(OFICIALES.examenes||[]).flatMap(e=>e.preguntas.map((p,i)=>({...p,id:'OF-'+e.id+'-'+i,src:e.titulo,oficial:true})));
  if(onlyOf)return off;
  const own=BANK.preguntas.map(p=>({...p,oficial:false}));
  const ext=extra.flatMap(x=>x.preguntas.map((p,i)=>({...p,id:x.id+'-'+i,src:x.titulo,oficial:false})));
  return own.concat(off,ext);
};
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const temaKey=p=>p.b&&p.t?p.b+'-'+p.t:null;
const dueIds=()=>{const now=Date.now();const s=new Set(Object.keys(fallos));for(const[id,v]of Object.entries(srs)){if(v&&v.due&&v.due<=now)s.add(id)}return s};

function renderChart(){
  const box=$('#chartBox');
  const sims=hist.filter(h=>h.tipo==='sim'||h.tipo==='oficial').slice(-15);
  if(!sims.length){box.innerHTML='<p class="small mut">Completa tu primer simulacro o examen oficial para ver tu gráfica de evolución hacia el aprobado.</p>';return}
  const W=740,H=140,pad=24;
  const pts=sims.map((h,i)=>{
    const x=sims.length===1?W/2:pad+(i/(sims.length-1))*(W-pad*2);
    const y=H-pad-(Math.min(100,Math.max(0,h.nota||0))/100)*(H-pad*2);
    return {x,y,nota:(h.nota||0).toFixed(1)};
  });
  const line=pts.map(p=>`${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ');
  const y50=H-pad-0.5*(H-pad*2);
  box.innerHTML=`<svg class="chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="Evolución de notas">
    <line x1="${pad}" y1="${y50}" x2="${W-pad}" y2="${y50}" stroke="var(--ok)" stroke-dasharray="5 4"/>
    <text x="${pad}" y="${y50-5}" font-size="10.5" fill="var(--ok)" font-weight="700">50 / 100 (corte orientativo: 25 + 25)</text>
    <polyline fill="none" stroke="var(--red)" stroke-width="2.5" points="${line}"/>
    ${pts.map(p=>`<circle cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="4.5" fill="var(--red)"/><text x="${p.x.toFixed(1)}" y="${(p.y-9).toFixed(1)}" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--ink)">${p.nota}</text>`).join('')}
  </svg>`;
}

function home(){
  ['exam','result'].forEach(id=>$('#'+id).classList.add('hide'));
  $('#home').classList.remove('hide');$('#mainBar').classList.remove('hide');
  const P=pool(), due=dueIds(), SUPS=allSupuestos();
  const tot=Object.values(stats).reduce((a,s)=>a+s.n,0),ok=Object.values(stats).reduce((a,s)=>a+s.ok,0);
  const sims=hist.filter(h=>h.tipo==='sim'||h.tipo==='oficial');
  const best=sims.map(h=>h.nota).sort((a,b)=>b-a)[0];
  const avg=sims.length?sims.reduce((a,h)=>a+h.nota,0)/sims.length:null;
  const ofCount=OFICIALES.examenes.reduce((a,e)=>a+e.preguntas.length,0);

  $('#kpis').innerHTML=`
    <div class="kpi"><b>${P.length}</b><span>Preguntas (${ofCount} oficiales INAP)</span><div class="sub">${SUPS.length} supuestos prácticos</div></div>
    <div class="kpi"><b>${tot?Math.round(ok/tot*100)+'%':'—'}</b><span>Dominio global (${tot} resp.)</span><div class="sub">${Object.values(stats).filter(s=>s.n>=5&&s.ok/s.n>=0.8).length} / 32 temas ≥ 80 %</div></div>
    <div class="kpi"><b>${best!=null?best.toFixed(1):'—'}</b><span>Mejor simulacro /100</span><div class="sub">${avg!=null?'Media: '+avg.toFixed(1)+'/100':'Aún sin simulacros'}</div></div>
    <div class="kpi"><b>${due.size}</b><span>Repasos SRS hoy</span><div class="sub">Algoritmo Anki SM-2</div></div>
    <div class="kpi"><b>🔥 ${streak.days||0}</b><span>Días de racha</span><div class="sub">Constancia diaria</div></div>`;

  $('#aviso').textContent=`Anexo V (BOE-A-2026-24839): 32 temas · ${BANK.preguntas.length} propias + ${ofCount} oficiales INAP (2019–2025) + ${SUPS.length} supuestos prácticos.`+(extra.length?' Extras: '+extra.map(x=>x.titulo).join(', ')+'.':'');

  $('#selOficial').innerHTML=(OFICIALES.examenes||[]).map(e=>`<option value="${esc(e.id)}">${esc(e.titulo)} (${e.preguntas.length} preg. + supuesto)</option>`).join('')||'<option value="">Sin exámenes oficiales</option>';
  $('#selSup').innerHTML=SUPS.map(s=>`<option value="${esc(s.id)}">[Bloque ${esc(s.b)}] ${esc(s.titulo)} (${s.preguntas.length} preg.)</option>`).join('');

  let opts='',rows='';
  for(const b of ['I','II','III','IV']){
    opts+=`<optgroup label="Bloque ${b}">`+TEMAS[b].map((n,i)=>`<option value="${b}-${i+1}">${b}.${i+1} ${esc(n)}</option>`).join('')+'</optgroup>';
    rows+=`<div class="blq">Bloque ${b}</div>`+TEMAS[b].map((n,i)=>{
      const k=b+'-'+(i+1), s=stats[k], pc=s&&s.n?Math.round(s.ok/s.n*100):null;
      return `<div class="tm"><span><a href="#tema=${k}" style="color:inherit;text-decoration:none;font-weight:500">${b}.${i+1} ${esc(n)}</a></span><div class="bar"><i style="width:${pc??0}%;background:${pc==null?'var(--line)':pc<60?'var(--ko)':pc<80?'var(--warn)':'var(--ok)'}"></i></div><span class="small mut" style="text-align:right;font-weight:700">${pc==null?'—':pc+'%'}</span></div>`;
    }).join('');
  }
  $('#selTema').innerHTML=opts;$('#temas').innerHTML=rows;
  $('#fallosTxt').textContent=due.size?`Tienes ${due.size} preguntas pendientes hoy (fallos + repasos espaciados).`:'Al día: no tienes fallos ni repasos pendientes hoy.';
  renderChart();
}

let ex=null,tick=null;
function launchSession({tipo,qs,ctx=null,secs=0,tit='',inst=false}){
  if(!qs.length){ask('No hay preguntas disponibles con esa selección todavía.',null);return}
  ex={
    tipo,qs,
    ans:Array(qs.length).fill(null),
    flag:Array(qs.length).fill(false),
    doubt:Array(qs.length).fill(false),
    struck:qs.map(()=>[false,false,false,false]),
    i:0,inst,ctx,
    end:secs?Date.now()+secs*1000:0,
    started:Date.now(),tit
  };
  $('#home').classList.add('hide');$('#result').classList.add('hide');$('#mainBar').classList.add('hide');$('#exam').classList.remove('hide');
  $('#titEx').textContent=tit;
  $('#entregar').textContent=inst?'Terminar y ver resumen':'Entregar examen';
  clearInterval(tick);
  if(ex.end){
    tick=setInterval(()=>{
      const r=Math.max(0,ex.end-Date.now());
      $('#timer').textContent=new Date(r).toISOString().substr(11,8);
      if(!r){clearInterval(tick);finish()}
    },500);
  }else $('#timer').textContent='Modo estudio';
  draw();scrollTo(0,0);
}

function start(tipo,arg){
  const P=pool(), SUPS=allSupuestos();
  if(tipo==='sim'){
    const supBloque=arg||'IV';
    const by=b=>shuffle(P.filter(p=>p.b===b));const n={I:22,II:12,III:20,IV:26};
    let qs=shuffle(Object.entries(n).flatMap(([b,k])=>by(b).slice(0,k)));
    if(qs.length<80)qs=qs.concat(shuffle(P.filter(p=>!qs.includes(p))).slice(0,80-qs.length));
    const cand=SUPS.filter(s=>s.b===supBloque);
    const s=shuffle(cand.length?cand:SUPS)[0];
    qs=qs.slice(0,80).map(p=>({...p,parte:1})).concat(s.preguntas.slice(0,20).map((p,idx)=>({...p,id:p.id||s.id+'-'+idx,b:s.b,parte:2,sup:s.id})));
    launchSession({tipo,qs,ctx:s,secs:120*60,tit:'Simulacro completo · 120 min',inst:false});
  }else if(tipo==='oficial'){
    const of=(OFICIALES.examenes||[]).find(e=>e.id===arg);
    if(!of){ask('No se encontró ese examen oficial.',null);return}
    const supBloque=$('#selSimSup')?$('#selSimSup').value:'IV';
    const s=SUPS.find(x=>x.id===`OF-${of.id}-${supBloque}`)||SUPS.find(x=>x.b===supBloque)||SUPS[0];
    const qs=of.preguntas.map((p,i)=>({...p,id:'OF-'+of.id+'-'+i,src:of.titulo,parte:1}))
      .concat(s?s.preguntas.map((p,i)=>({...p,id:p.id||s.id+'-'+i,b:s.b,src:s.titulo,parte:2,sup:s.id})):[]);
    launchSession({tipo,qs,ctx:s,secs:120*60,tit:of.titulo+' · Examen completo',inst:false});
  }else if(tipo==='tema'){
    const[b,t]=arg.split('-');
    const qs=shuffle(P.filter(p=>p.b===b&&String(p.t)===String(t)));
    launchSession({tipo,qs,tit:'Tema '+b+'.'+t+' · '+TEMAS[b][t-1],inst:true});
  }else if(tipo==='fallos'){
    const due=dueIds();
    const qs=shuffle(P.filter(p=>due.has(p.id))).slice(0,30);
    launchSession({tipo,qs,tit:'Repaso espaciado y fallos',inst:true});
  }else if(tipo==='sup'){
    const s=SUPS.find(x=>x.id===arg)||SUPS[0];
    const qs=s.preguntas.map((p,i)=>({...p,id:p.id||s.id+'-'+i,b:s.b,parte:2,sup:s.id}));
    launchSession({tipo,qs,ctx:s,secs:30*60,tit:s.titulo,inst:false});
  }
}

// Custom Builder
$('#btnBuildGo').onclick=()=>{
  const blqs=$$('#bChecks input:checked').map(c=>c.value);
  if(!blqs.length){ask('Selecciona al menos un bloque para generar el test.',null);return}
  const orig=$('#bOrigin').value, cnt=Number($('#bCount').value)||20, mode=$('#bMode').value;
  let P=pool(orig==='of');
  if(orig==='due'){const d=dueIds();P=P.filter(p=>d.has(p.id))}
  const filtered=P.filter(p=>!p.b||blqs.includes(p.b));
  const qs=shuffle(filtered.filter(p=>blqs.includes(p.b)).length>=cnt?filtered.filter(p=>blqs.includes(p.b)):filtered).slice(0,cnt);
  const inst=(mode==='study');
  const secs=inst?0:Math.round(cnt*60*0.9);
  launchSession({tipo:'custom',qs,secs,tit:`Test personalizado (${blqs.join(', ')}) · ${qs.length} preg.`,inst});
};

function draw(){
  const q=ex.qs[ex.i], a=ex.ans[ex.i], shown=ex.inst&&a!==null;
  const doneCnt=ex.ans.filter(x=>x!==null).length;
  $('#cntEx').textContent=`${doneCnt}/${ex.qs.length} respondidas`;
  $('#mapStats').textContent=`${doneCnt}/${ex.qs.length}`;
  $('#exProgBar').style.width=Math.round((doneCnt/Math.max(1,ex.qs.length))*100)+'%';

  $('#ctxBox').innerHTML=q.parte===2&&ex.ctx?`<div class="ctx"><b>${esc(ex.ctx.titulo)}</b><br>${esc(ex.ctx.contexto)}</div>`:'';
  $('#qbox').innerHTML=`<p class="small mut">Pregunta <b>${ex.i+1}</b> de ${ex.qs.length}${q.parte?` · ${q.parte===1?'1.ª parte':'2.ª parte (Supuesto)'}`:''}${q.b&&q.t?` · Tema ${q.b}.${q.t}`:(q.b?` · Bloque ${q.b}`:'')}${q.src&&q.src!=='propia'?' · '+esc(q.src):''}</p>
    <h3>${esc(q.q)}</h3>
    ${q.leg_aviso?`<div class="warn">⚠ ${esc(q.leg_aviso)}</div>`:''}
    ${q.o.map((o,k)=>{
      const isStruck=ex.struck[ex.i]&&ex.struck[ex.i][k];
      return `<div class="opt-row">
        <button class="opt${a===k?' sel':''}${shown&&k===q.c?' ok':''}${shown&&a===k&&k!==q.c?' ko':''}${isStruck&&!shown?' struck':''}" data-k="${k}" ${shown?'disabled':''} type="button">
          <span class="bub">${L[k]}</span><span>${esc(o)}</span>
        </button>
        ${!shown?`<button class="strike-btn" data-sk="${k}" title="Tachar / descartar opción" aria-label="Tachar opción ${L[k]}" type="button">✕</button>`:''}
      </div>`;
    }).join('')}
    ${shown?`<div class="exp"><b>${a===q.c?'✓ Correcta.':'✕ Incorrecta.'}</b> La respuesta es la <b>${L[q.c]}</b>. ${esc(q.e||'')}${q.b&&q.t?` <a href="temario.html#t-${esc(q.b)}-${esc(q.t)}" target="_blank" rel="noopener noreferrer" style="color:var(--red);font-weight:700">Ver Tema ${esc(q.b)}.${esc(q.t)} en el Manual →</a>`:''}</div>`:''}`;

  $('#nav').innerHTML=ex.qs.map((item,k)=>{
    const ak=ex.ans[k];
    let cls='';
    if(ak!==null){cls=ex.inst?(ak===item.c?'ok':'ko'):'a'}
    return `<button class="${cls} ${k===ex.i?'cur':''} ${ex.flag[k]?'flag':''} ${ex.doubt[k]?'doubt':''}" data-n="${k}" type="button" aria-label="Pregunta ${k+1}">${k+1}</button>`;
  }).join('');

  $('#flag').textContent=ex.flag[ex.i]?'⚑ Quitar marca':'⚑ Revisar';
  $('#doubt').textContent=ex.doubt[ex.i]?'? Quitar dudosa':'? Dudosa (−1/3)';
  $('#doubt').classList.toggle('hide',ex.inst);
  $('#blank').classList.toggle('hide',ex.inst);
}

function record(q,ok){
  bumpStreak();
  const k=temaKey(q);
  if(k){const s=stats[k]||{n:0,ok:0,last:[]};s.last=(s.last||[]).concat(ok?1:0).slice(-30);s.n=s.last.length;s.ok=s.last.reduce((a,b)=>a+b,0);stats[k]=s}
  if(!ok){
    fallos[q.id]=0;
    srs[q.id]={iv:1,due:Date.now()+DAY};
  }else{
    if(fallos[q.id]!==undefined){fallos[q.id]++;if(fallos[q.id]>=2)delete fallos[q.id]}
    const prev=srs[q.id];
    const nextIv=prev?(prev.iv===1?3:prev.iv===3?7:prev.iv===7?15:30):7;
    srs[q.id]={iv:nextIv,due:Date.now()+nextIv*DAY};
  }
}

let lastReviewData=null, revFilter='all';
function renderReviewList(){
  const box=$('#revList');if(!box||!lastReviewData)return;
  const {qs,ans,doubt}=lastReviewData;
  const items=qs.map((q,k)=>({q,k,a:ans[k],d:doubt[k]})).filter(({q,a,d})=>{
    if(revFilter==='ko')return a!==null&&a!==q.c;
    if(revFilter==='blank')return a===null;
    if(revFilter==='doubt')return d;
    return true;
  });
  box.innerHTML=items.length?items.map(({q,k,a,d})=>`<div class="qcard" style="margin-bottom:12px">
    <p class="small mut"><b>#${k+1}</b>${q.b&&q.t?' · Tema '+q.b+'.'+q.t:(q.b?' · Bloque '+q.b:'')} · ${a===null?'En blanco':a===q.c?'<span class="pass">✓ Acierto</span>':'<span class="fail">✕ Fallo</span>'}${d?' · (Dudosa)':''}</p>
    <h3>${esc(q.q)}</h3>
    ${q.o.map((o,j)=>`<div class="opt-row"><div class="opt ${j===q.c?'ok':''} ${a===j&&j!==q.c?'ko':''}"><span class="bub">${L[j]}</span><span>${esc(o)}</span></div></div>`).join('')}
    <div class="exp">${esc(q.e||'')}${q.b&&q.t?` <a href="temario.html#t-${esc(q.b)}-${esc(q.t)}" target="_blank" rel="noopener noreferrer" style="color:var(--red);font-weight:700">Ver Tema ${esc(q.b)}.${esc(q.t)} en el Manual →</a>`:''}</div>
  </div>`).join(''):'<p class="mut">No hay preguntas en este filtro.</p>';
}

function finish(){
  clearInterval(tick);
  const elapsedSec=Math.max(1,Math.round((Date.now()-ex.started)/1000));
  const avgSec=(elapsedSec/ex.qs.length).toFixed(1);
  if(!ex.inst)ex.qs.forEach((q,k)=>{if(ex.ans[k]!==null)record(q,ex.ans[k]===q.c)});
  store.set('stats',stats);store.set('fallos',fallos);store.set('srs',srs);

  const part=p=>{
    const idx=ex.qs.map((q,k)=>k).filter(k=>!p||ex.qs[k].parte===p);
    const A=idx.filter(k=>ex.ans[k]===ex.qs[k].c).length;
    const E=idx.filter(k=>ex.ans[k]!==null&&ex.ans[k]!==ex.qs[k].c).length;
    const B=idx.length-A-E, net=A-E/3;
    return{n:idx.length,A,E,B,net,nota:idx.length?Math.max(0,net/idx.length*50):0};
  };

  // Desglose por bloque (OpositaTest analytics)
  const blqRows=['I','II','III','IV',''].map(b=>{
    const idx=ex.qs.map((q,k)=>k).filter(k=>(ex.qs[k].b||'')===b);
    if(!idx.length)return '';
    const A=idx.filter(k=>ex.ans[k]===ex.qs[k].c).length;
    const E=idx.filter(k=>ex.ans[k]!==null&&ex.ans[k]!==ex.qs[k].c).length;
    const B=idx.length-A-E, net=A-E/3, pc=Math.round(A/idx.length*100);
    return `<tr><td><b>${b?'Bloque '+b:'Sin clasificar'}</b></td><td>${idx.length}</td><td class="pass">${A}</td><td class="fail">${E}</td><td>${B}</td><td>${net.toFixed(2)}</td><td><b>${pc}%</b></td></tr>`;
  }).filter(Boolean).join('');

  const dIdx=ex.qs.map((_,k)=>k).filter(k=>ex.doubt[k]&&ex.ans[k]!==null);
  const dA=dIdx.filter(k=>ex.ans[k]===ex.qs[k].c).length, dE=dIdx.length-dA, dNet=dA-dE/3;
  const failedQs=ex.qs.filter((q,k)=>ex.ans[k]!==null&&ex.ans[k]!==q.c);

  let h=`<h1>${esc(ex.tit)} · Informe</h1>`;
  if(ex.tipo==='sim'||ex.tipo==='oficial'){
    const p1=part(1),p2=part(2),tot=p1.nota+p2.nota,ok1=p1.nota>=25,ok2=p2.nota>=25;
    hist.push({tipo:ex.tipo,fecha:Date.now(),nota:tot});store.set('hist',hist.slice(-50));
    h+=`<p class="${ok1&&ok2?'pass':'fail'}" style="font-size:17px">${ok1&&ok2?'✓ APTO orientativo: superarías las dos partes (≥ 25/50 en ambas).':'✕ NO APTO orientativo: no alcanzarías el corte en '+(!ok1&&!ok2?'ninguna parte.':!ok1?'la primera parte.':'la segunda parte.')}</p>
    <div class="res-grid">
      <div class="res-card"><span class="mut small">1.ª parte (Test)</span><b class="${ok1?'pass':'fail'}">${p1.nota.toFixed(2)} / 50</b><span class="small">${p1.A} aciertos · ${p1.E} fallos · ${p1.B} blanco · neto ${p1.net.toFixed(2)}</span></div>
      <div class="res-card"><span class="mut small">2.ª parte (Supuesto)</span><b class="${ok2?'pass':'fail'}">${p2.nota.toFixed(2)} / 50</b><span class="small">${p2.A} aciertos · ${p2.E} fallos · ${p2.B} blanco · neto ${p2.net.toFixed(2)}</span></div>
      <div class="res-card"><span class="mut small">Nota Total y Ritmo</span><b>${tot.toFixed(2)} / 100</b><span class="small">Ritmo: ${avgSec} s/preg · Corte: 25 + 25</span></div>
    </div>`;
  }else{
    const p=part();
    h+=`<div class="res-grid">
      <div class="res-card"><span class="mut small">Puntuación</span><b>${(p.nota/5).toFixed(2)} / 10</b><span class="small">${p.A} aciertos · ${p.E} fallos · ${p.B} blanco</span></div>
      <div class="res-card"><span class="mut small">Neto (−1/3) y Ritmo</span><b>${p.net.toFixed(2)} / ${p.n}</b><span class="small">Ritmo medio: ${avgSec} s/preg</span></div>
    </div>`;
  }

  if(dIdx.length){
    h+=`<div class="warn"><b>Estrategia en dudosas (−1/3):</b> arriesgaste en ${dIdx.length} dudosas (${dA} aciertos, ${dE} fallos) → balance neto <b>${dNet>=0?'+':''}${dNet.toFixed(2)} pts</b>. ${dNet>=0?'Tu descarte suma nota.':'Mejor dejar en blanco si no descartas al menos 2 opciones.'}</div>`;
  }
  if(blqRows){
    h+=`<h2 style="margin-top:18px">Rendimiento por Bloque</h2><div class="tbl-wrap"><table><thead><tr><th>Bloque</th><th>Total</th><th>Aciertos</th><th>Fallos</th><th>Blanco</th><th>Neto</th><th>%</th></tr></thead><tbody>${blqRows}</tbody></table></div>`;
  }

  h+=`<div class="ctl">
    <button class="btn" id="again" type="button">← Volver al panel</button>
    ${failedQs.length?`<button class="btn ghost" id="retryKo" type="button">🔁 Repetir solo mis ${failedQs.length} fallos</button>`:''}
  </div>
  <h2 style="margin-top:24px">Revisión detallada</h2>
  <div class="chips" id="revChips">
    <button class="chip on" data-rf="all" type="button">Todas (${ex.qs.length})</button>
    <button class="chip" data-rf="ko" type="button">Solo fallos (${failedQs.length})</button>
    <button class="chip" data-rf="blank" type="button">En blanco (${ex.ans.filter(a=>a===null).length})</button>
    <button class="chip" data-rf="doubt" type="button">Dudosas (${ex.doubt.filter(Boolean).length})</button>
  </div>
  <div id="revList"></div>`;

  lastReviewData={qs:ex.qs,ans:ex.ans,doubt:ex.doubt};revFilter='all';
  $('#resBox').innerHTML=h;$('#exam').classList.add('hide');$('#result').classList.remove('hide');$('#mainBar').classList.remove('hide');scrollTo(0,0);
  renderReviewList();
  $('#again').onclick=()=>{home();scrollTo(0,0)};
  if($('#retryKo'))$('#retryKo').onclick=()=>launchSession({tipo:'retry',qs:shuffle(failedQs),tit:'Repetición de fallos',inst:true});
}

let confCb=null;function ask(t,cb){$('#confTxt').textContent=t;confCb=cb;$('#confYes').classList.toggle('hide',!cb);$('#confNo').textContent=cb?'Cancelar':'Vale';$('#conf').classList.remove('hide')}
$('#confYes').onclick=()=>{$('#conf').classList.add('hide');confCb&&confCb()};$('#confNo').onclick=()=>$('#conf').classList.add('hide');

document.addEventListener('click',e=>{
  const g=e.target.closest('[data-go]');
  if(g){
    const m=g.dataset.go;
    if(m==='imp'){$('#impMsg').textContent='';$('#imp').classList.remove('hide');return}
    const arg=m==='tema'?$('#selTema').value:m==='oficial'?$('#selOficial').value:m==='sup'?$('#selSup').value:m==='sim'?$('#selSimSup').value:null;
    start(m,arg);return;
  }
  const sk=e.target.closest('[data-sk]');
  if(sk&&ex){const k=+sk.dataset.sk;ex.struck[ex.i][k]=!ex.struck[ex.i][k];draw();return}
  const o=e.target.closest('#qbox .opt');
  if(o&&ex){const k=+o.dataset.k;ex.ans[ex.i]=k;if(ex.inst){record(ex.qs[ex.i],k===ex.qs[ex.i].c);store.set('stats',stats);store.set('fallos',fallos);store.set('srs',srs)}draw();return}
  const n=e.target.closest('#nav button');if(n){ex.i=+n.dataset.n;draw();return}
  const rf=e.target.closest('[data-rf]');
  if(rf){$$('#revChips .chip').forEach(c=>c.classList.remove('on'));rf.classList.add('on');revFilter=rf.dataset.rf;renderReviewList();return}
});

$('#next').onclick=()=>{if(ex.i<ex.qs.length-1){ex.i++;draw()}else $('#entregar').click()};
$('#prev').onclick=()=>{if(ex.i>0){ex.i--;draw()}};
$('#flag').onclick=()=>{ex.flag[ex.i]=!ex.flag[ex.i];draw()};
$('#doubt').onclick=()=>{ex.doubt[ex.i]=!ex.doubt[ex.i];draw()};
$('#blank').onclick=()=>{ex.ans[ex.i]=null;draw()};
$('#entregar').onclick=()=>{const b=ex.ans.filter(a=>a===null).length;ex.inst?finish():ask(b?`Te quedan ${b} preguntas en blanco. ¿Entregar igualmente?`:'¿Entregar el examen?',finish)};
$('#salir').onclick=()=>ask('¿Salir sin entregar? Se perderá este intento.',()=>{clearInterval(tick);home()});
document.addEventListener('keydown',e=>{if(!ex||$('#exam').classList.contains('hide')||!$('#conf').classList.contains('hide'))return;const k='abcd'.indexOf(e.key.toLowerCase());if(k>=0){const b=$$('#qbox .opt')[k];b&&!b.disabled&&b.click()}if(e.key==='ArrowRight')$('#next').click();if(e.key==='ArrowLeft')$('#prev').click()});

$('#impNo').onclick=()=>$('#imp').classList.add('hide');
$('#impOk').onclick=()=>{try{
  const d=JSON.parse($('#impTxt').value);
  if(!d||typeof d.titulo!=='string'||!Array.isArray(d.preguntas)||!d.preguntas.length)throw 0;
  const clean=d.preguntas.map(p=>{
    if(!p||typeof p.q!=='string'||!Array.isArray(p.o)||p.o.length<2||!Number.isInteger(p.c)||p.c<0||p.c>=p.o.length)throw 0;
    return {q:String(p.q),o:p.o.map(String),c:p.c,b:p.b?String(p.b):'',t:p.t!=null?Number(p.t):null,e:p.e?String(p.e):''};
  });
  extra.push({id:'X'+Date.now(),titulo:String(d.titulo),preguntas:clean});
  store.set('extra',extra);$('#impMsg').textContent=`Importadas ${clean.length} preguntas de «${d.titulo}».`;home();
}catch(err){$('#impMsg').textContent='JSON no válido. Revisa el formato esperado.'}};

$('#btnExpProg').onclick=()=>{
  const payload={version:2,fecha:new Date().toISOString(),stats,fallos,hist,srs,extra,streak,temario_check:store.get('temario_check',{}),notas:store.get('notas',{}),nb_links:store.get('nb_links',{})};
  const blob=new Blob([JSON.stringify(payload,null,2)],{type:'application/json'});
  const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='progreso_tai_'+new Date().toISOString().slice(0,10)+'.json';a.click();
  setTimeout(()=>URL.revokeObjectURL(a.href),1500);
};
$('#btnImpProg').onclick=()=>$('#fileImpProg').click();
$('#fileImpProg').onchange=e=>{
  const f=e.target.files[0];if(!f)return;
  const r=new FileReader();
  r.onload=()=>{try{
    const d=JSON.parse(r.result);if(!d||typeof d!=='object')throw 0;
    if(d.stats&&typeof d.stats==='object'){stats=d.stats;store.set('stats',stats)}
    if(d.fallos&&typeof d.fallos==='object'){fallos=d.fallos;store.set('fallos',fallos)}
    if(Array.isArray(d.hist)){hist=d.hist;store.set('hist',hist)}
    if(d.srs&&typeof d.srs==='object'){srs=d.srs;store.set('srs',srs)}
    if(Array.isArray(d.extra)){extra=d.extra;store.set('extra',extra)}
    if(d.streak&&typeof d.streak==='object'){streak=d.streak;store.set('streak',streak)}
    if(d.temario_check&&typeof d.temario_check==='object'){store.set('temario_check',d.temario_check)}
    if(d.notas&&typeof d.notas==='object'){store.set('notas',d.notas)}
    if(d.nb_links&&typeof d.nb_links==='object'){store.set('nb_links',d.nb_links)}
    home();ask('Progreso restaurado correctamente.',null);
  }catch(err){ask('El archivo no es un progreso TAI válido.',null)}};
  r.readAsText(f);e.target.value='';
};

$('#reset').onclick=()=>ask('¿Borrar estadísticas, fallos, repasos e historial? Los exámenes importados y tus apuntes se conservan.',()=>{stats={};fallos={};hist=[];srs={};streak={days:0,last:''};store.set('stats',stats);store.set('fallos',fallos);store.set('hist',hist);store.set('srs',srs);store.set('streak',streak);home()});

function checkHash(){
  const mT=location.hash.match(/^#tema=([IV]+-\d{1,2})$/);
  if(mT){$('#selTema').value=mT[1];start('tema',mT[1]);history.replaceState(null,'',location.pathname);return}
  const mS=location.hash.match(/^#sup=([A-Za-z0-9_\-]+)$/);
  if(mS){start('sup',mS[1]);history.replaceState(null,'',location.pathname);return}
}
window.addEventListener('hashchange',checkHash);

function applyTheme(t){
  if(t==='light'||t==='dark'){document.documentElement.dataset.theme=t;try{localStorage.setItem('tai_theme',t)}catch(e){}}
  const cur=document.documentElement.dataset.theme||(matchMedia('(prefers-color-scheme:dark)').matches?'dark':'light');
  $('#btnTheme').textContent=cur==='dark'?'☀ Claro':'🌙 Oscuro';
}
applyTheme(localStorage.getItem('tai_theme')||'');
$('#btnTheme').onclick=()=>{
  const cur=document.documentElement.dataset.theme||(matchMedia('(prefers-color-scheme:dark)').matches?'dark':'light');
  applyTheme(cur==='dark'?'light':'dark');
};

if('serviceWorker' in navigator && location.protocol.startsWith('http')){navigator.serviceWorker.register('./sw.js').catch(()=>{})}
home();checkHash();
}
</script>
</body>
</html>
'''

out = HTML.replace("__BANK_JSON__", bank_raw)
with open(os.path.join(ROOT, "index.html"), "w", encoding="utf-8") as f:
    f.write(out)
print(f"Generated index.html ({len(out)} bytes)")
