import urllib.request
import ssl
import os
import json
import hashlib

RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT_DIR = os.path.join(RAIZ, "Examenes_TAI_oficiales")
os.makedirs(OUT_DIR, exist_ok=True)

FILES = [
    # Convocatoria 2025 (OEP 2025, examen celebrado en mayo 2026 y extraordinario julio 2026)
    {
        "convocatoria": "2025",
        "modelo": "Modelo A",
        "tipo": "cuestionario",
        "plantilla_estado": "Definitiva",
        "filename": "TAI_LI_2025_cuestionario_modeloA.pdf",
        "url": "https://sede.inap.gob.es/sites/sede/files/public/2026-05/Cuestionario%20TAI-L-ModeloA.pdf",
    },
    {
        "convocatoria": "2025",
        "modelo": "Modelo A",
        "tipo": "plantilla",
        "plantilla_estado": "Definitiva",
        "filename": "TAI_LI_2025_plantilla_definitiva_modeloA.pdf",
        "url": "https://sede.inap.gob.es/sites/sede/files/public/2026-10/PlantillarespuestasDefTAI-L-A_G4WN8WY1M8_154AB89SD658.pdf",
    },
    {
        "convocatoria": "2025",
        "modelo": "Modelo B",
        "tipo": "cuestionario",
        "plantilla_estado": "Definitiva",
        "filename": "TAI_LI_2025_cuestionario_modeloB.pdf",
        "url": "https://sede.inap.gob.es/sites/sede/files/public/2026-05/Cuestionario%20TAI-L-ModeloB.pdf",
    },
    {
        "convocatoria": "2025",
        "modelo": "Modelo B",
        "tipo": "plantilla",
        "plantilla_estado": "Definitiva",
        "filename": "TAI_LI_2025_plantilla_definitiva_modeloB.pdf",
        "url": "https://sede.inap.gob.es/sites/sede/files/public/2026-10/PlantillarespuestasDefTAI-L-B_35JU78W1JX_154AB89SD658.pdf",
    },
    {
        "convocatoria": "2025",
        "modelo": "Extraordinario",
        "tipo": "cuestionario",
        "plantilla_estado": "Definitiva",
        "filename": "TAI_LI_2025_cuestionario_extraordinario.pdf",
        "url": "https://sede.inap.gob.es/sites/sede/files/public/2026-07/cuestionario_TAI-L_ext_9QVS9NM8ER_154AB89SD658.pdf",
    },
    {
        "convocatoria": "2025",
        "modelo": "Extraordinario",
        "tipo": "plantilla",
        "plantilla_estado": "Definitiva",
        "filename": "TAI_LI_2025_plantilla_definitiva_extraordinario.pdf",
        "url": "https://sede.inap.gob.es/sites/sede/files/public/2026-10/PlantillarespuestasDefTAI-L-EXTRAORDINARIO_1E0IFRJ3RK_154AB89SD658.pdf",
    },
    # Convocatoria 2024 (OEP 2023 y 2024)
    {
        "convocatoria": "2024",
        "modelo": "Modelo A",
        "tipo": "cuestionario",
        "plantilla_estado": "Definitiva",
        "filename": "TAI_LI_2024_cuestionario_modeloA.pdf",
        "url": "https://sede.inap.gob.es/documents/59312/2364268/Cuestionario_TAI_LI_2024_A_M8L91VL1CL_154AB89SD658.pdf/43a5d8c6-3f74-dbca-8452-c00408125ff8",
    },
    {
        "convocatoria": "2024",
        "modelo": "Modelo A",
        "tipo": "plantilla",
        "plantilla_estado": "Definitiva",
        "filename": "TAI_LI_2024_plantilla_definitiva_modeloA.pdf",
        "url": "https://sede.inap.gob.es/documents/59312/2364268/Plantilla+Cuestionario_TAI_LI_2024_A_definitiva.pdf/927bb295-6199-2a83-20e1-8cf970aa177e",
    },
    {
        "convocatoria": "2024",
        "modelo": "Modelo B",
        "tipo": "cuestionario",
        "plantilla_estado": "Definitiva",
        "filename": "TAI_LI_2024_cuestionario_modeloB.pdf",
        "url": "https://sede.inap.gob.es/documents/59312/2364268/Cuestionario_TAI_LI_2024_B_DNFGFEK45R_154AB89SD658.pdf/f20d579c-5036-0013-4a90-ba7e24fc9bf9",
    },
    {
        "convocatoria": "2024",
        "modelo": "Modelo B",
        "tipo": "plantilla",
        "plantilla_estado": "Definitiva",
        "filename": "TAI_LI_2024_plantilla_definitiva_modeloB.pdf",
        "url": "https://sede.inap.gob.es/documents/59312/2364268/Plantilla+Cuestionario_TAI_LI_2024_B_definitiva.pdf/e70c5182-f819-860d-3b9c-2a67b4547146",
    },
    # Convocatoria 2023 (OEP 2020, 2021 y 2022)
    {
        "convocatoria": "2023",
        "modelo": "Único",
        "tipo": "cuestionario",
        "plantilla_estado": "Definitiva",
        "filename": "TAI_LI_2023_cuestionario_modeloUnico.pdf",
        "url": "https://sede.inap.gob.es/documents/59312/2194858/Cuestionario+TAI-L_2023.pdf/505d8c94-69a3-2971-b013-76c83e442ba1",
    },
    {
        "convocatoria": "2023",
        "modelo": "Único",
        "tipo": "plantilla",
        "plantilla_estado": "Definitiva",
        "filename": "TAI_LI_2023_plantilla_definitiva_modeloUnico.pdf",
        "url": "https://sede.inap.gob.es/documents/59312/2194858/PlantillaRespuestas+DEFINITIVA+TAI-L_oep2022.pdf/54977d89-8c20-cb49-d715-23cb72681c35",
    },
    # Convocatoria 2019 (OEP 2019, examen 2021)
    {
        "convocatoria": "2019",
        "modelo": "Único",
        "tipo": "cuestionario",
        "plantilla_estado": "Definitiva",
        "filename": "TAI_LI_2019_cuestionario_modeloUnico.pdf",
        "url": "https://sede.inap.gob.es/documents/59312/1925774/cues_1er_ejer_TAI-L_oep19_154AB89SD658.pdf/ac7ec9d6-3ac6-4457-6687-6ecf53aa158e",
    },
    {
        "convocatoria": "2019",
        "modelo": "Único",
        "tipo": "plantilla",
        "plantilla_estado": "Definitiva",
        "filename": "TAI_LI_2019_plantilla_definitiva_modeloUnico.pdf",
        "url": "https://sede.inap.gob.es/documents/59312/1925774/Plantilla_definitivaTAI-LEjercicionico2019_154AB89SD658.pdf/3a177074-d70b-2fda-e9ec-38cc0942944d",
    },
    # Convocatoria 2018 (OEP 2018, 2 ejercicios separados)
    {
        "convocatoria": "2018",
        "modelo": "1.er ejercicio",
        "tipo": "cuestionario",
        "plantilla_estado": "Definitiva",
        "filename": "TAI_LI_2018_cuestionario_ej1.pdf",
        "url": "https://sede.inap.gob.es/documents/59312/1790179/07TAIL_154AB89SD658.pdf/4c0b46eb-c8ff-1c9c-0749-06aab6f0a9e1",
    },
    {
        "convocatoria": "2018",
        "modelo": "1.er ejercicio",
        "tipo": "plantilla",
        "plantilla_estado": "Definitiva",
        "filename": "TAI_LI_2018_plantilla_definitiva_ej1.pdf",
        "url": "https://sede.inap.gob.es/documents/59312/1790179/Plantilla_defTAI-L1ejer_154AB89SD658.pdf/a546831b-fe61-6dd4-230b-5171c13b27df",
    },
    {
        "convocatoria": "2018",
        "modelo": "2.º ejercicio",
        "tipo": "cuestionario",
        "plantilla_estado": "Definitiva",
        "filename": "TAI_LI_2018_cuestionario_ej2.pdf",
        "url": "https://sede.inap.gob.es/documents/59312/1790179/CUESTIONARIO__SEGUNDO_EJERCICIO_TAILI_%2520OEP_2018_154AB89SD658.pdf/a1909d6d-18d0-9b4b-d2ad-ebb02bd7ed8c",
    },
    {
        "convocatoria": "2018",
        "modelo": "2.º ejercicio",
        "tipo": "plantilla",
        "plantilla_estado": "Definitiva",
        "filename": "TAI_LI_2018_plantilla_definitiva_ej2.pdf",
        "url": "https://sede.inap.gob.es/documents/59312/1790179/2jer_Plantilla_definitiva%2520TAILI_OEP2018__154AB89SD658.pdf/005c1328-6fb4-3a56-81db-acaa79c356d3",
    },
]

ctx = ssl.create_default_context()
results = []

for item in FILES:
    dest = os.path.join(OUT_DIR, item["filename"])
    try:
        req = urllib.request.Request(item["url"], headers={
            "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36"
        })
        with urllib.request.urlopen(req, timeout=30, context=ctx) as resp:
            data = resp.read()
        if not data.startswith(b"%PDF"):
            raise ValueError(f"Not a PDF (starts with {data[:20]!r})")
        with open(dest, "wb") as f:
            f.write(data)
        sha = hashlib.sha256(data).hexdigest()[:12]
        item["size"] = len(data)
        item["sha256"] = sha
        item["ok"] = True
        print(f"OK   {item['filename']:50s} {len(data):8d} bytes  sha256:{sha}")
    except Exception as e:
        item["ok"] = False
        item["error"] = str(e)
        print(f"FAIL {item['filename']:50s} -> {e}")
    results.append(item)

with open(os.path.join(OUT_DIR, "manifest_descargas.json"), "w", encoding="utf-8") as f:
    json.dump(results, f, ensure_ascii=False, indent=2)
print(f"\nDone: {sum(1 for r in results if r['ok'])}/{len(results)} PDFs downloaded.")
