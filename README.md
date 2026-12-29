# TAI Campus · Oposición TAI (C1) de la AGE

App web de estudio para el **Cuerpo de Técnicos Auxiliares de Informática de la Administración del Estado** (ingreso libre, convocatoria BOE-A-2026-24839, Anexo V). Sustituye a la academia: temario, tarjetas de memoria, exámenes oficiales del INAP y simulacros, en una sola app que funciona en el ordenador y en el móvil, también sin conexión.

**Web:** https://z115666.github.io/simulador-tai/

## Qué incluye
- **Temario de los 34 temas** del programa oficial (I: 9 · II: 6 · III: 9 · IV: 10), redactado a nivel de academia (unas 280 páginas impresas), con ideas clave, resumen, epígrafe oficial, normativa enlazada, tablas, trampas habituales del tribunal, buscador, tamaño de letra ajustable, apuntes por tema e impresión/PDF por tema, bloque o completo.
- **Tarjetas con repetición espaciada** (algoritmo tipo SM-2: Otra vez / Difícil / Bien / Fácil), con tarjetas del temario, las preguntas INAP como tarjetas y tarjetas propias.
- **Tests**: simulacro completo (80 + supuesto, 120 min, −1/3, mínimo 25 por parte), **todos los exámenes oficiales del INAP desde 2018**: 6 de turno libre (2018-2025) y 5 de promoción interna (2018-2025), con sus preguntas de reserva, 1.260 preguntas oficiales y 22 supuestos oficiales con las figuras del enunciado original (modelos de datos, diagramas de clases y esquemas de red), además de 5 supuestos de elaboración propia, 880 preguntas propias (al menos 30 preguntas entre oficiales y propias en cada tema), test por tema, test a medida y repaso inteligente de fallos (1-3-7-15-30 días). Al empezar cada test se elige si se corrige al momento o al final. Cada tema tiene, además, completar huecos, recuerdo libre y mapa mental.
- **Plan de hoy**, cuenta atrás al examen, objetivo diario, mapa de dominio por tema, historial y actividad.
- Progreso guardado en el dispositivo, con **exportación/importación** para pasarlo entre PC y móvil. Los tests en curso se guardan solos y se pueden reanudar.

## Estructura
| Ruta | Contenido |
| --- | --- |
| `index.html` | Armazón de la app (SPA con rutas `#/inicio`, `#/temario`, `#/tests`, `#/tarjetas`, `#/progreso`) |
| `assets/` | `app.js` (lógica), `app.css` (sistema de diseño), `theme.js` |
| `data/programa.js` | **Fuente única** del programa oficial (34 temas, estructura del examen y reparto) |
| `data/tarjetas.js` | Tarjetas de memorización adicionales por tema |
| `examenes_json/fuentes/` | Conversión verificada de cada cuestionario del INAP (`scripts/importar_examen_inap.py`) |
| `assets/img/supuestos/` | Figuras de los enunciados de los supuestos |
| `data/bank.json` / `bank.js` | Banco de preguntas y supuesto de elaboración propia (se amplía con `scripts/merge_banco_propio.py`) |
| `temario/data_blq1-4.js` | Contenido de los temas |
| `examenes_json/` | Exámenes oficiales INAP convertidos (catálogo `.json` y `.js`) |
| `scripts/` | Descarga, conversión, reclasificación al programa de 34 temas, QA y pack NotebookLM |
| `notebooklm/` | Temario exportado para cuadernos de NotebookLM |

## Desarrollo y calidad
- Sin dependencias ni compilación: HTML, CSS y JS estándar. Política CSP estricta (`script-src 'self'`), sin fuentes ni recursos de terceros.
- `python3 scripts/qa_validate.py` valida programa, temario, preguntas, coherencia de ficheros generados, service worker y patrones inseguros.
- Antes de publicar cambios en `assets/`: `node scripts/pruebas/corrige_huecos.js`, `node scripts/pruebas/combina_progreso.js`, `python3 scripts/qa_correccion.py`, `python3 scripts/qa_funcionamiento.py` , `python3 scripts/qa_estudio.py`, `python3 scripts/qa_apartados.py`, `python3 scripts/recuentos.py` y `python3 scripts/qa_progreso.py` (con un servidor local en 127.0.0.1:8765).
- `python3 scripts/reclasificar_34_temas.py` reclasifica las preguntas al programa vigente (las correcciones manuales están en `scripts/reclasificacion_overrides.json`).
- Al publicar cambios, sube la constante `VERSION` de `sw.js` para que los dispositivos reciban la actualización.
- Versión anterior conservada en la rama `backup/v1.0-pre-campus`.

Las preguntas oficiales proceden de cuestionarios y plantillas definitivas publicados por el INAP. Contrasta siempre la normativa con el texto consolidado del BOE.
