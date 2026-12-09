# Cesde Intelligence 2.0 · Sistema de diseño y modelo de datos

Concepto: **Inteligencia que provoca curiosidad.** Una revista que se abre cada mañana: una historia de portada, unas pocas imperdibles, portadas coleccionables. No es un dashboard ni un periódico impreso.

## 1. Fundamentos

| Token | Claro | Oscuro | Uso |
|---|---|---|---|
| `--bg` | `#FAF9F6` | `#121216` | Fondo blanco cálido |
| `--surface` | `#FFFFFF` | `#1B1B21` | Tarjetas, paneles |
| `--soft` | `#F3F1EC` | `#24242B` | Fondos secundarios, chips |
| `--ink` | `#17171C` | `#F2F1EE` | Texto principal |
| `--mute` | `#6B7280` | `#A3A6AE` | Texto secundario |
| `--brand` | `#DB2771` | `#F0569A` | Magenta Cesde: acción y énfasis |
| `--mor` | `#652D90` | — | Morado: datos, gráficos |
| `--agua` | `#94D8BE` | — | Aguamarina: series secundarias |

La paleta sale del CSS público de cesde.edu.co y se ajusta cuando llegue el manual de marca. El color principal también se puede cambiar en Configuración. El modo claro es el predeterminado; el oscuro se activa con el botón de luna y se recuerda en el navegador.

**Tipografía** (Google Fonts, con alternativas locales si están bloqueadas):

| Uso | Fuente | Alternativa local |
|---|---|---|
| Titulares | DM Serif Display | Georgia |
| Interfaz | Manrope | system-ui |
| Lectura larga | Source Serif 4 | Georgia |

**Forma:**
- Radios de 10, 16 y 24 px.
- Una sola sombra suave; sin líneas negras ni degradados decorativos.
- Movimiento: transiciones de 0,2 a 0,6 s, que se apagan con `prefers-reduced-motion`.

**Categorías.** Cada sección tiene un color de punto, usado solo en etiquetas y gráficos:
- Competencia #DB2771
- Mercado #652D90
- Tendencias #1C9AD6
- Estudiantes #E0532A
- Empleabilidad #2F9E76
- Reformas #4B5563
- Marketing #C0399B
- Innovación #5C7A00
- Oportunidades #E0532A

## 2. Componentes

| Componente | Dónde | Notas |
|---|---|---|
| Barra superior fija | Todas | Logo compacto, 8 secciones editoriales, menú «Explorar», buscador, alertas, biblioteca, tema y menú de herramientas. En celular, la navegación pasa a una fila de chips desplazable |
| Historia de portada | Inicio, ediciones, secciones | Imagen 4:3 protagonista, titular corto, bajada, «Por qué importa a Cesde», leer y guardar |
| Tarjetas | Imperdibles, secciones, relacionadas | Tres tamaños: grande (span 3), mediana (span 2) y fila con miniatura |
| El mercado en 3 minutos | Inicio, ediciones | Acordeón numerado (qué ocurrió, por qué importa, qué evaluar) con lectura en voz alta |
| Radar competitivo | Inicio, ediciones | Línea de tiempo horizontal con desplazamiento por botones |
| Tarjeta de oportunidad | Inicio, ediciones | Tipo, justificación, siguiente paso, origen y «Convertir en oportunidad» |
| Portada de edición | Biblioteca, inicio, edición | SVG 600×800 generado (sección 3) |
| Lector | Artículo | Barra de progreso, cuatro niveles de profundidad, ajuste de texto, modo lectura, voz y «Pregúntale a la noticia» |
| Alerta | Alertas | Tarjeta compacta con borde según clase: urgente, movimiento competitivo, seguimiento o por verificar |
| Tablero de seguimiento | Oportunidades | Tres columnas por estado; cada tarea conserva su noticia de origen y su historial |

## 3. Plantillas de portada (`art.js › cover()`)

| Plantilla | Uso | Composición |
|---|---|---|
| **A · Fotográfica** | Diaria con imagen autorizada | Imagen a sangre. El texto va sobre un panel blanco sólido, no sobre la foto, para garantizar contraste. Banda superior oscura con la marca |
| **B · Minimalista** | Mensual | Fondo blanco cálido, titular grande, imagen recortada en arco, temas en magenta |
| **C · Data storytelling** | Semanal centrada en una cifra | Fondo morado, dato gigante en lima, barras de la serie (solo si es comparable), titular abajo |
| **D · Especial** | Ediciones especiales | Fondo magenta con cintas, sello «Edición especial», imagen en círculo |

Cada portada lleva marca, imagen o ilustración, título, subtítulo, fecha, número, tipo y temas. Se puede descargar como SVG con la imagen incrustada, siempre que el visor permita descargas.

## 4. Imágenes

Orden de preferencia:
1. Fotografía autorizada.
2. Recurso institucional.
3. Ilustración generada con IA, marcada como tal.
4. Ilustración SVG original.

- **Ilustraciones SVG** (`illus()`): 9 motivos, uno por categoría. Cada noticia tiene una variación propia según su id, así que no hay dos iguales.
- **Imágenes de archivo**: solo rutas `img/…` del paquete o `/_blob/…` subidas por un editor. El visor bloquea las imágenes remotas.
- **Si una imagen falla**, se reemplaza sola por la ilustración de su categoría.
- **Imágenes con IA**: hoy hay 2 (`img/campus.webp`, `img/documentos.webp`). Llevan crédito y licencia, y se aclara que no documentan hechos. Las demás noticias traen una propuesta en `imagenPrompt`.

## 5. Modelo de datos (compatible con la versión 1)

**Campos nuevos en `news`** (todos opcionales; si faltan, la página usa un comportamiento seguro):

| Campo | Tipo | Respaldo si falta |
|---|---|---|
| `titularCorto` | texto ≤ 64 | `titular` |
| `bajadaEditorial` | texto | `subtitulo` o `resumen` |
| `tiempoLectura` | entero (min) | Se calcula a 200 palabras por minuto |
| `datosDestacados` | `[{valor, etiqueta}]` | No se muestra |
| `grafico` | `{tipo:"barras", titulo, unidad, series[{etiqueta, valor, texto}], fuente, nota}` o `null` | No se muestra |
| `imagen` | `img/…` · `/_blob/…` · `null` | Ilustración SVG |
| `imagenAlt`, `imagenCredito`, `imagenFuente`, `imagenLicencia` | texto | Texto alternativo genérico |
| `imagenTipo` | `fotografia` · `recurso-institucional` · `ilustracion-ia` · `infografia` · `ilustracion-svg` | `ilustracion-svg` |
| `imagenEstado` | `autorizada` · `generada` · `propuesta` · `sin-imagen` | `sin-imagen` |
| `imagenPrompt` | texto | — |
| `cambios` | `[{at, por, campo}]` | — (lo agrega la página al editar) |

**Campos nuevos en `editions`:**

| Campo | Contenido |
|---|---|
| `tituloEditorial`, `subtituloEditorial` | Título y subtítulo editoriales |
| `plantillaPortada` | `A`, `B`, `C` o `D` |
| `portada`, `portadaAlt`, `portadaCredito`, `portadaFuente`, `portadaLicencia` | Imagen de portada y sus datos |
| `temasDestacados` | Temas de la edición |
| `destacadosIds` | Imperdibles, sin el lead |
| `tiempoLectura` | Minutos para leer lo esencial |
| `tresMinutos[]` | Resumen «El mercado en 3 minutos» |
| `oportunidadesEdicion[]` | Oportunidades tipificadas |
| `dato`, `datoTexto`, `serie` | Para la plantilla C |

Respaldos si faltan:
- Sin título editorial: se usa el nombre de la edición.
- Sin destacados: se eligen los de mayor importancia de la edición.
- Sin `tresMinutos` ni oportunidades: se derivan de las noticias de la edición.

**Colección nueva `acciones/<id>`:** `titulo`, `newsId`, `justificacion`, `area`, `responsable`, `prioridad`, `fechaObjetivo`, `proximoPaso`, `estado`, `comentarios[]`, `historial[]`, `creada`, `actualizada` y `por`. Estados posibles: Por evaluar, En evaluación, Aprobada, En ejecución, Completada y Descartada.

**`alerts/<a-id>`:** suma `hist[]`, el historial de cambios de estado.

**`config/main`:** suma `alertas.vigenciaDias` (30) y `areas`.

**Preferencias privadas** (`data/users/<id>/prefs`): se conservan `read`, `fav` y `readAlerts`, y se suman:

| Campo | Contenido |
|---|---|
| `later` | Leer después |
| `savedEds` | Ediciones guardadas |
| `history` | `{id: {at, pct}}`: fecha y posición de lectura |
| `interests` | Área, temas, categorías, competidores y territorios |
| `lastVisit`, `prevVisit` | Para marcar qué es nuevo |
| `fs` | Tamaño de texto |

## 6. Reglas de lógica corregidas

| Regla | Cómo funciona ahora |
|---|---|
| Calificación | Un criterio vacío no cuenta como 0: se calcula con los criterios presentes y se marca «Calificación incompleta». Si los pesos suman 0, se usan los predeterminados; si no suman 100, se avisa y se normaliza |
| Ediciones | Cada bloque de una edición usa solo sus `newsIds`. Lo publicado después se muestra en un bloque aparte e identificado |
| Inicio | La historia de portada no se repite en «Lo que no te puedes perder», y «En tendencia» excluye lo ya mostrado. «Explorar por temas» muestra conteos, no listas completas |
| Nuevo y sin leer | «Nuevo» = detectado después de tu visita anterior. «Sin leer» = aún no lo abriste. Son marcas independientes |
| Alertas | Vigentes: acontecimiento de los últimos 30 días o con fecha futura. Las demás pasan a «Historial». Clases: urgente, movimiento competitivo, seguimiento y por verificar |
