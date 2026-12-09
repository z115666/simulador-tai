# Registro de cambios

## 2026-12-09 (noche) · Banco de preguntas propio ampliado
- 378 preguntas propias nuevas (de 155 a 533), con explicación en todas: cada tema tiene ahora al menos 30 preguntas entre oficiales y propias, y al menos 12 propias.
- Revisadas para no repetir preguntas que ya estaban en el banco.
- Corregida la posición de la respuesta correcta: antes el 67 % de las preguntas propias tenía la respuesta en la «B». Ahora se reparte entre A, B, C y D (22-29 % cada una). Las opciones numéricas se ordenan de menor a mayor y las del tipo «Ninguna de las anteriores» no se mueven.
- P087 y P088 pasan al tema I.9; reformulada la pregunta de TLS del supuesto propio.
- Un test sin terminar guardado antes de esta actualización se recupera con las respuestas en su sitio aunque cambie el orden de las opciones.

## 2026-12-09 (tarde) · Temario a nivel de academia
- Los 34 temas reescritos y ampliados (≈ 500 KB de contenido; el temario completo impreso ocupa unas 280 páginas A4): 5-9 secciones por tema con desarrollo, tablas comparativas, ejemplos de supuesto práctico y trampas habituales del tribunal.
- Nuevo recuadro «Ideas clave para el examen» al comienzo de cada tema (también en el índice del tema, en el buscador, en la impresión y en el pack de NotebookLM).
- Contenido contrastado con las preguntas oficiales INAP 2019-2025 (por ejemplo: plenum TIA-942-B, herramientas del CCN, AutoFirma, Wi-Fi, RMAN, IIS, Active Directory).

## 2026-12-09 · TAI Campus (v2)
Versión anterior conservada en la rama `backup/v1.0-pre-campus`.

### Contenido
- Programa alineado con el Anexo V (BOE-A-2026-24839): **34 temas**. El Bloque II pasa de 4 a 6 temas (nuevos II.2 Periféricos e II.5 SGBD).
- Bloque II reescrito por completo y ampliado (6 temas, 72 tarjetas).
- 240 tarjetas nuevas para los 24 temas que no tenían (316 en total).
- Las 659 preguntas oficiales y las 155 propias se reclasificaron al programa de 34 temas (antes 96 oficiales estaban sin tema). Método reproducible con correcciones manuales revisadas.

### App
- App unificada (temario, tests, tarjetas y progreso en una sola página) con navegación lateral en escritorio y barra inferior en móvil.
- Tarjetas con repetición espaciada SM-2, tarjetas propias y preguntas INAP como tarjetas.
- Plan de hoy, cuenta atrás al examen, objetivo diario, mapa de dominio y mapa de actividad.
- Exámenes oficiales con preguntas de reserva tratadas como en el examen real; resultados por parte y por tema.
- Los tests en curso se guardan y se pueden reanudar tras cerrar o recargar.
- Repaso del tema en un panel lateral sin salir del test.
- Buscador en todo el temario, tamaño de letra ajustable e impresión de tema, bloque o temario completo.

### Calidad y seguridad
- Accesibilidad: auditoría axe-core (WCAG 2.2 A/AA) sin incidencias en tema claro y oscuro; foco visible, objetivos táctiles de 44 px, `prefers-reduced-motion`.
- CSP estricta sin scripts en línea; eliminadas las fuentes de Google (privacidad y modo sin conexión).
- Service worker con red primero para el HTML y aviso de «nueva versión».
- `scripts/qa_validate.py` reescrito para la nueva estructura.
