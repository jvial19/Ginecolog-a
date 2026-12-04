# ReproGuía · Reproducción

App web instalable (PWA) para consultar fichas rápidas de reproducción. Misma estructura que GineGuía (carpeta raíz).

- `index.html`: la app (buscador + visor de fichas).
- `fichas/index.json`: lista de ids de fichas. `fichas/areas.json`: áreas.
- `fichas/<id>.json`: cada ficha.
- `sw.js`: uso sin conexión (red primero, copia guardada si no hay red).
