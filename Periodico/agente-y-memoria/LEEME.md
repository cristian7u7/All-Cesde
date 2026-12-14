# Agente y memoria de Cesde Intelligence 2.0

Exportado el 9 de diciembre de 2026, después de la migración a 2.0, desde el artefacto `ad555142-e284-436f-8116-96ae6cc14a2c`.

## El agente

**1. Agente de investigación** (`../PROMPT-COWORK.md` y `promptText()` en `agente.js`)
Es un prompt que ejecuta una sesión de Claude con búsqueda web y el conector de artefactos. Hace lo siguiente:
- lee la memoria;
- verifica y deduplica hallazgos;
- escribe noticias con la capa editorial 2.0 (titular corto, bajada, datos destacados, gráfico, campos de imagen) y ediciones con portada, «3 minutos» y oportunidades;
- registra cada corrida.

Hoy no está programado.

**2. Asistente y «Pregúntale a la noticia»** (`chatAsk()`, `askNews()`, `aiTools()` y `askAI()` en `agente.js`)
Usa la capacidad `sample` con herramientas que solo leen registros. Separa «Hechos del registro» de «Recomendación (IA)», no navega internet y no escribe en la base.

## La memoria

| Ruta | Quién escribe | Contenido | Hoy |
|---|---|---|---:|
| `news/<id>` | Agente o importación; editores (imagen) | Noticia + capa editorial 2.0 + historial `cambios` | 18 |
| `editions/<tipo>-<fecha>` | Agente | Edición + portada, plantilla, destacados, 3 minutos y oportunidades | 4 |
| `competitors/<id>` | Agente o colaboradores | Ficha, oferta, registros, hipótesis y `cambios` | 11 |
| `sources/<id>` | Agente o colaboradores | Directorio de fuentes | 46 |
| `runs/<id>` | Agente | Registro de investigaciones | 1 |
| `config/main` | Colaboradores | Pesos, umbrales, alertas (con vigencia), áreas, temas | 1 |
| `alerts/a-<idNoticia>` | Colaboradores | Estado compartido e historial `hist` | 0 |
| `notes/<id>` | Colaboradores | Notas internas por noticia | 0 |
| `acciones/<id>` | Colaboradores | Oportunidades en seguimiento con historial | 0 |
| `data/users/<id>/prefs` | Cada persona | Leídas, guardadas, leer después, ediciones guardadas, historial con posición, intereses, visitas y tamaño de texto | Privado |

Las alertas se calculan en vivo; solo su estado se guarda. `data/users/...` es privado por diseño: no aparece en la exportación.

## Archivos

| Archivo | Qué es |
|---|---|
| `agente.js` | Extracto de la 2.0: prompt de investigación, herramientas del asistente, chat, preguntas por artículo y llamada a la IA |
| `memoria.js` | Extracto de la 2.0: estado, preferencias personales, conexión a la base, suscripciones, escrituras, importación, exportación y portadas descargables |
| `memoria-actual.json` | Copia del contenido compartido de la base, ya migrado a 2.0 |
