# Fichas de consulta · Ginecología

App web instalable (PWA) para consultar fichas rápidas basadas en guías clínicas.

- `index.html`: la app (buscador + visor de fichas).
- `fichas/index.json`: lista de ids de fichas.
- `fichas/<id>.json`: cada ficha. `fichas/<id>@vN.json`: versiones anteriores.
- `sw.js`: uso sin conexión (red primero, copia guardada si no hay red).

Resúmenes para consulta rápida; no sustituyen a las guías originales ni al juicio clínico.
