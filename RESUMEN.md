# RESUMEN DE TRABAJO — Proyecto TAI 2027 (`D:\Examen_TAI`)

> Nota (2026-12-09): este resumen describe la versión 1. La estructura actual está en README.md y los cambios en CHANGELOG.md.

Fecha: 2026-12-02  
Carpeta del proyecto: `D:\Examen_TAI`  
Copia de seguridad previa: `D:\Examen_TAI\versions\2026-12-02\` (`index.html` y `bank.json` originales de Descargas).

---

## 1. Exámenes oficiales descargados (`Examenes_TAI_oficiales/`)
Descargados exclusivamente de la Sede Electrónica del INAP (`sede.inap.gob.es`), ingreso libre, con **plantilla definitiva**:

| Convocatoria | Fecha aprox. examen | Modelo | Archivos en `Examenes_TAI_oficiales/` | Plantilla | Origen oficial |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **2025** | 23/05/2026 | Modelo A | `TAI_LI_2025_cuestionario_modeloA.pdf` · `TAI_LI_2025_plantilla_definitiva_modeloA.pdf` | Definitiva | `sede.inap.gob.es` (Convocatoria 2025) |
| **2025** | 23/05/2026 | Modelo B | `TAI_LI_2025_cuestionario_modeloB.pdf` · `TAI_LI_2025_plantilla_definitiva_modeloB.pdf` | Definitiva | `sede.inap.gob.es` (Convocatoria 2025) |
| **2025** | Julio 2026 | Extraordinario | `TAI_LI_2025_cuestionario_extraordinario.pdf` · `TAI_LI_2025_plantilla_definitiva_extraordinario.pdf` | Definitiva | `sede.inap.gob.es` (Convocatoria 2025) |
| **2024** (OEP 2023-24) | 14/12/2024 | Modelo A | `TAI_LI_2024_cuestionario_modeloA.pdf` · `TAI_LI_2024_plantilla_definitiva_modeloA.pdf` | Definitiva | `sede.inap.gob.es` (OEP 2023 y 2024) |
| **2024** (OEP 2023-24) | 14/12/2024 | Modelo B | `TAI_LI_2024_cuestionario_modeloB.pdf` · `TAI_LI_2024_plantilla_definitiva_modeloB.pdf` | Definitiva | `sede.inap.gob.es` (OEP 2023 y 2024) |
| **2023** (OEP 2020-22) | 17/09/2023 | Único | `TAI_LI_2023_cuestionario_modeloUnico.pdf` · `TAI_LI_2023_plantilla_definitiva_modeloUnico.pdf` | Definitiva | `sede.inap.gob.es` (OEP 2020-2022) |
| **2019** (OEP 2019) | 20/11/2021 | Único | `TAI_LI_2019_cuestionario_modeloUnico.pdf` · `TAI_LI_2019_plantilla_definitiva_modeloUnico.pdf` | Definitiva | `sede.inap.gob.es` (OEP 2019) |
| **2018** (OEP 2018) | 2019 / 2020 | 1.er y 2.º ej. | `TAI_LI_2018_cuestionario_ej1.pdf` / `ej2.pdf` + plantillas definitivas (cuestionarios escaneados) | Definitiva | `sede.inap.gob.es` (OEP 2018) |

> Todas las URLs exactas y hashes SHA-256 quedan registrados en `Examenes_TAI_oficiales/manifest_descargas.json`.  
> Nota: Los modelos B de 2024 y 2025 contienen las mismas preguntas que los modelos A reordenadas; se conservan en PDF pero solo se importa Modelo A para evitar duplicados.

---

## 2. Conversión a JSON (`scripts/convert_tai_exams.py` → `examenes_json/`)
- **Total convertido y validado**: **659 preguntas oficiales válidas** (5 exámenes distintos × Primera parte + Supuesto I Bloque III + Supuesto II Bloque IV), 12 preguntas anuladas eliminadas automáticamente, 484 clasificadas automáticamente en bloque/tema y 2 marcadas con aviso de revisión normativa.
- Generados 15 JSON individuales en formato de importación + `catalogo_oficiales.json` + `catalogo_oficiales.js` (para carga directa sin CORS tanto en `file://` como en GitHub Pages).
- Las plantillas definitivas de 2025 (PDF escaneado de 1 página) se transcribieron con verificación visual en `scripts/plantillas_2025_verificadas.json`; las de 2024, 2023 y 2019 se parsean automáticamente por columnas con `pdfplumber==0.11.4`.

---

## 3. Archivos creados o modificados
- `D:\Examen_TAI\index.html`: App mejorada (conserva `#bank` original y claves `tai_*`; añade exámenes oficiales 2019–2025, 11 supuestos, práctica por bloque y tema, repetición espaciada `tai_srs`, botón «Dudosa (−1/3)» con cálculo de balance neto, ritmo s/pregunta, gráfica SVG, exportar/importar progreso JSON, deep-link `#tema=`, PWA y responsive a 360 px).
- `D:\Examen_TAI\temario.html` + `D:\Examen_TAI\temario\data_blq1.js`..`data_blq4.js`: Manual completo desarrollado de los **32 temas** (Anexo V, BOE-A-2026-24839) con tablas comparativas, enlaces directos al texto consolidado del BOE, peso en exámenes INAP 2019–2025, trampas típicas del tribunal, buscador, modo tema-a-tema o completo, modo claro/oscuro sincronizado (`tai_theme`), checklist (`tai_temario_check`), CSP estricta y botones **Imprimir tema** e **Imprimir todo** (`@media print` optimizado).
- **Publicado en GitHub Pages**: `https://z115666.github.io/simulador-tai/` y `https://z115666.github.io/simulador-tai/temario.html` (`github.com/z115666/simulador-tai`).
- **Cuadernos NotebookLM creados y vinculados en el Hub**:
  - Temario Completo (Bloques I–IV + CE BOE): `https://notebooklm.google.com/notebook/e4db027d-7b3c-4f5e-be12-3445f3c884ee`
  - Supuestos Prácticos INAP (11 casos): `https://notebooklm.google.com/notebook/50214aa6-5e95-4936-b822-d76b7640c15d`
- `D:\Examen_TAI\manifest.json`, `icon.svg`, `sw.js`, `.nojekyll`: Soporte PWA instalable/offline y GitHub Pages.
- `D:\Examen_TAI\scripts\download_official_exams.py`, `convert_tai_exams.py`, `qa_validate.py`, `plantillas_2025_verificadas.json`.
- `D:\Examen_TAI\README.md`: Instrucciones de publicación en GitHub Pages (`github.com/z115666`).

---

## 4. Pendiente / Próximos pasos (para seguir con Claude o en la siguiente sesión)
1. **Publicar en GitHub Pages**: crear el repositorio en `github.com/z115666` y ejecutar los comandos de `README.md`.
2. **Enriquecer explicaciones de preguntas oficiales**: las 659 preguntas oficiales ya tienen respuesta definitiva oficial verificada y aviso normativo cuando aplica, pero se pueden añadir explicaciones detalladas con artículo/norma en las que más falles.
3. **Opcional**: aplicar OCR a `TAI_LI_2018_cuestionario_ej1.pdf` y `ej2.pdf` si quieres añadir también la convocatoria de 2018 (teniendo en cuenta que parte de su legislación de 2018 ha cambiado).
4. **Opcional**: añadir flashcards específicas de plazos y artículos del Bloque I o sincronización automática mediante Gist privado de GitHub.


---

## Actualización 14-12-2026 · App
- Tema en tres modos (completo, chuleta, preguntas de examen), impresión/PDF por tema en cuatro formatos, NotebookLM integrado (fuentes .md y órdenes copiadas al abrir el cuaderno), filtro LI/PI sin preguntas repetidas (188), plan «Empieza hoy», ajustes de letra, estado sin conexión y cuadernos.
- QA: qa_validate OK, e2e escritorio y móvil sin errores, 360 px sin desplazamiento lateral, PDFs de impresión revisados.
- Estudio guiado: siguiente paso, recorrido cerrado por tema, diagnóstico, Mi plan con calendario .ics y pack semanal, sesión guiada de 45 min, etiquetas de fallos, escuchar el tema, Gem de Gemini y guía de método. QA completa sin errores.
