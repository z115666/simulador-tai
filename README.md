# Simulador y Temario TAI 2027 (C1 · Ingreso Libre)

Aplicación web estática (PWA offline, sin dependencias ni servidor) para preparar la oposición del **Cuerpo de Técnicos Auxiliares de Informática de la Administración del Estado (BOE-A-2026-24839, Anexo V)**.

## Qué incluye
- **`index.html`**: Simulador completo con **155 preguntas propias + 659 preguntas oficiales del INAP (2019–2025) + 11 supuestos prácticos** (1 propio + 10 oficiales de Bloque III y IV).
  - Simulacro completo (80 + 20, 120 min, penalización −1/3 y nota por partes).
  - Exámenes oficiales reales del INAP por año (2025 A, 2025 Extraordinario, 2024 A, 2023, 2019).
  - Práctica por tema (32 temas) y por bloque completo (I, II, III y IV).
  - Repetición espaciada tipo Anki (SM-2) + repaso de fallos.
  - Asistente de estrategia en preguntas dudosas (−1/3), ritmo medio y gráfica de evolución.
  - Exportación/importación del progreso en JSON (PC ↔ móvil) y soporte PWA offline.
- **`temario.html`**: Temario completo resumido de los **32 temas** con normativa vigente, buscador, checklist de estudio, enlace directo al test de cada tema y botón **Imprimir / Guardar PDF**.
- **`Examenes_TAI_oficiales/`**: PDFs originales descargados exclusivamente de `sede.inap.gob.es`.
- **`examenes_json/`**: Exámenes oficiales convertidos y validados en JSON.
- **`scripts/`**: Scripts Python reproducibles para descargar, convertir y validar exámenes.

## Cómo publicar en GitHub Pages (`github.com/z115666`)
```powershell
cd D:\Examen_TAI
git init
git add .
git commit -m "Simulador TAI 2027 con examenes oficiales INAP y temario completo"
git branch -M main
git remote add origin https://github.com/z115666/simulador-tai.git
git push -u origin main
```
Después, en GitHub: **Settings → Pages → Source: `Deploy from a branch` → Branch: `main` / `(root)`**. En 1–2 minutos estará online e instalable como app en el móvil.
