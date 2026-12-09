# Agente y memoria de Cesde Intelligence

Exportado el 9 de diciembre de 2026 desde el artefacto `ad555142-e284-436f-8116-96ae6cc14a2c`.

## El agente

Hay dos agentes distintos.

**1. Agente de investigación** (`../PROMPT-COWORK.md` y la función `promptText()` en `agente.js`)
Es un prompt, no un programa que corra solo. Lo ejecuta una sesión de Claude que tenga búsqueda web y el conector de artefactos. Hace lo siguiente:
- lee la memoria (configuración, fuentes, competidores, corridas y noticias);
- busca hallazgos nuevos, verifica fechas y fuentes, deduplica y califica;
- escribe con `db_write` en las colecciones `news`, `editions`, `sources` y `runs`.

Hoy no está programado. La edición inaugural se hizo así, a mano, el 4 de diciembre.

**2. Asistente dentro de la página** (función `ask()` en `agente.js`)
Usa la capacidad `sample` del artefacto (Claude) con cinco herramientas que solo leen los registros:
- `buscar_noticias`
- `leer_noticia`
- `listar_alertas`
- `listar_competidores`
- `edicion_actual`

No navega internet ni escribe en la base. Su conversación vive solo en la pestaña abierta: no se guarda.

## La memoria

Es la base de datos del artefacto (capacidad `db`). Una colección son documentos bajo una ruta; cada documento es un objeto JSON.

| Ruta | Quién escribe | Contenido | Documentos hoy |
|---|---|---|---:|
| `news/<id>` | Agente de investigación o importación | Noticia completa: fechas, fuentes, criterios, análisis | 18 |
| `editions/<tipo>-<fecha>` | Agente | Ediciones con `newsIds`, `lead`, síntesis y acciones | 3 |
| `competitors/<id>` | Agente o colaboradores | Ficha, oferta, registros de cambios, diferenciación | 11 |
| `sources/<id>` | Agente o colaboradores | Directorio de fuentes, activa/inactiva, último estado | 46 |
| `runs/<id>` | Agente | Registro de cada investigación: consultadas, no disponibles, estado | 1 |
| `config/main` | Colaboradores | Pesos, umbrales, alertas, portafolio, territorios, temas | 1 |
| `alerts/a-<idNoticia>` | Colaboradores | Estado compartido de la alerta (revisada, seguimiento, resuelta) | 0 |
| `notes/<id>` | Colaboradores | Notas internas sobre una noticia, con autor (id) y fecha | 0 |
| `data/users/<idPersona>/prefs` | Cada persona | Leídas, favoritos y alertas leídas | Privado |

**Las alertas no se guardan como documento.** Se calculan en vivo a partir de las noticias que superan el umbral. Solo su estado se guarda en `alerts`.

**`data/users/...` es privado por diseño.** Ni el dueño del artefacto puede leerlo, así que no está en la exportación. La página también guarda una copia de esas preferencias en el navegador (`localStorage`, clave `ci-prefs`).

**Respaldo:** si la base no responde, la página carga `../data/edicion-inicial.json`, que es solo lectura.

## Archivos de esta carpeta

| Archivo | Qué es |
|---|---|
| `agente.js` | Extracto de `app.js`: prompt de investigación (vista «Investigar ahora») y asistente con herramientas |
| `memoria.js` | Extracto de `app.js`: estado, conexión a la base, suscripciones en vivo, preferencias por persona, escrituras, importación con deduplicación y exportación |
| `memoria-actual.json` | Copia de todo el contenido compartido de la base, con ruta, versión y fecha de última escritura de cada documento |

Los extractos usan funciones definidas en el resto de `app.js` (`esc`, `D`, `score`, `render`, etc.), así que no corren solos: son para leer. El código completo sigue en `../app.js`.
