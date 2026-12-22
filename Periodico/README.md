# Cesde Intelligence 2.0

Revista digital de inteligencia estratégica para Mercadeo, Comercial, Dirección e Innovación de Cesde. *Inteligencia que provoca curiosidad.*

- **Artefacto:** https://claude.ai/artifact/NQRpqo2gvCnsCxYGQrfoAB (mismo identificador y misma base de datos de la versión 1; privado hasta que se comparta)
- **Contenido:**
  - 18 historias verificadas (28 oct – 4 dic 2026)
  - 4 ediciones con portada propia: diaria, semanal, mensual y especial
  - 11 competidores y 46 fuentes
- **Versión 1:** respaldada en `respaldo-v1/` y en la etiqueta git `cesde-intelligence-v1`. El historial de versiones del artefacto también la conserva.

## Archivos

| Archivo | Qué es |
|---|---|
| `index.html` | Estructura: barra superior, navegación y contenedores |
| `styles.css` | Sistema visual completo: claro, oscuro y responsive |
| `art.js` | Ilustraciones SVG originales y las 4 plantillas de portada |
| `core.js` | Datos, memoria, calificación, alertas, imágenes, voz e IA |
| `app.js` | Vistas, navegación y eventos |
| `comp.js` | Precios, fotos de banners, calendario, aviso de impacto alto y resumen para jefes |
| `tools/precios.py` | Precios con su fuente → `data/precios.json` |
| `tools/vigia.js`, `tools/foto.js` | Lector diario de sitios y compresor de banners |
| `img/` | Imágenes empaquetadas (2 ilustraciones conceptuales generadas con IA) |
| `data/edicion-inicial.json` | Edición empaquetada (respaldo de solo lectura y formato de importación) |
| `tools/build_edicion.py` | Genera ese JSON con la capa editorial 2.0 |
| `PROMPT-COWORK.md` | Prompt de investigación recurrente 2.0 |
| `DISENO.md` | Sistema de diseño, plantillas de portada y modelo de datos |
| `agente-y-memoria/` | Extractos del agente y la memoria, y copia de la base al 9 dic 2026 |

## Guía rápida

1. **Inicio.** Primero la edición del día: saludo, título editorial y tiempo de lectura. Debajo vienen, en orden:
   - Historia de portada
   - Lo que no te puedes perder (sin repetir la portada)
   - El mercado en 3 minutos (con lectura en voz alta)
   - Radar competitivo
   - Oportunidades para Cesde
   - En tendencia
   - Últimas ediciones
   - Explorar por temas
2. **Navegación.** La barra superior tiene Inicio, Para ti, Competencia, Mercado educativo, Tendencias, Empleabilidad, Marketing, Ediciones y Explorar (Estudiantes, Reformas, Innovación, Oportunidades, Archivo). El botón de cuadrícula abre las herramientas:
   - Observatorio
   - Oportunidades
   - Alertas
   - Mi biblioteca
   - Asistente
   - Datos
   - Fuentes
   - Investigación
   - Configuración
   - Archivo
3. **Ediciones.** Biblioteca de portadas con filtros por tipo, fecha y tema, y una vista de tabla secundaria. Al abrir una edición se ven solo sus historias; lo posterior aparece en un bloque aparte.
4. **Artículo.** Se lee en cuatro niveles: entiende, profundiza, qué significa para Cesde, evidencia y metodología. Además trae:
   - Barra de progreso
   - Guardar, Leer después y Copiar enlace
   - Modo lectura y tamaño de texto
   - Voz
   - «Continuar donde quedaste»
   - «Pregúntale a la noticia»
   - «Convertir en oportunidad»
   - Notas internas
5. **Para ti.** Eliges área, categorías, competidores, temas y territorios. Cada recomendación dice por qué te la muestra, y las alertas urgentes aparecen siempre.
6. **Mi biblioteca.** Guardados, Leer después, Continuar leyendo, Historial y Ediciones guardadas. Es privada para cada persona.
7. **Oportunidades.** Banco de oportunidades y tablero de seguimiento: Por decidir, En marcha y Cerradas, cada una con historial.
8. **Alertas.** Vigentes o históricas. Clases: urgente, movimiento competitivo, seguimiento y por verificar. El estado es compartido; la lectura es personal.

## Estado real de capacidades (9 dic 2026)

| Capacidad | Estado |
|---|---|
| Base compartida (`db`) | **Activa.** 81 documentos migrados a 2.0 sin perder campos. Colección nueva `acciones` |
| Preferencias personales | **Activas** en `data/users/<id>/prefs` (privadas), con copia en el navegador |
| Asistente y «Pregúntale a la noticia» (`sample`) | **Activo** donde el visor permite consultar a Claude. Usa solo los registros y no navega internet |
| Descargas (`downloads`) | **Activas:** CSV, JSON y portadas en SVG. Si el visor no deja descargar, se copia al portapapeles |
| Subida de imágenes (`assets`) | **Activa para editores.** Botones «Cambiar imagen» en artículos y portadas. Exige crédito, licencia y confirmación de derechos |
| Lectura en voz alta | **Web Speech API del navegador:** reproducir, pausar, continuar, detener, velocidad y voz en español si hay. Si el visor no lo soporta, lo dice |
| Imágenes | 2 ilustraciones conceptuales con IA (ElevenLabs, plan gratuito: el tope diario impidió generar las otras 11). El resto usa ilustraciones SVG originales. Las fotografías reales esperan imágenes con licencia |
| Tareas programadas | **Investigación diaria programada** (9 dic 2026): todos los días 6:52 a. m. hora de Bogotá, una sesión nueva de Claude Code por corrida. Semanal, mensual y verificación siguen sin programar |
| Outlook, Teams y SharePoint | Sin conectar |
| Meta Ad Library, Google Trends y LinkedIn | Sin acceso |

## Validación realizada

- 21 vistas probadas en escritorio (1280 px) y celular (390 px): sin errores de JavaScript ni desbordes horizontales.
- Funcionó en navegador:
  - Búsqueda en vivo
  - Menús Explorar y Herramientas
  - Guardar y Leer después
  - Acordeón de 3 minutos
  - Gráfico del artículo
  - Tamaño de texto
  - Registro de posición de lectura
  - Paneles de profundidad
  - Biblioteca
  - Recomendaciones de Para ti
  - Bloque «Publicado después» en ediciones históricas
  - Filtros del archivo
  - Modo oscuro
- La prueba local corre en modo solo lectura. En el visor de claude.ai no se probaron la escritura en la base (alertas, notas, oportunidades), la subida de imágenes ni el asistente.

## Insumos pendientes de Cesde

Buyer personas, objetivos de Mercadeo y Comercial, manual de identidad, fotografías con licencia y validación del listado de competidores.

## Cambios del 9 de diciembre de 2026

- Menú en píldoras separadas y agrupadas (Inicio · Para ti | secciones | Ediciones · Por fecha · Explorar), con contador de nuevas por sección.
- Cuadro «Novedades» en Inicio y botón ✦ en la cabecera: cuántas historias nuevas hay por sección (detectadas después de tu visita anterior y sin leer). Al tocar una sección se abre con el filtro «Solo nuevas». «Marcar como vistas» las limpia.
- Navegación por fecha de publicación: tira de fechas en Inicio, vista `#fechas` y `#fecha-AAAA-MM-DD` con anterior/siguiente. Si el día tiene más de 30 días, la página lo marca como antecedente.
- Logo: «Cesde» con mayúscula inicial (cabecera, pie y portadas).
- Nueva historia verificada: El Colombiano, 24 feb 2026, reforma laboral y aprendices SENA. Se detectó el 9 dic 2026 y se marca como antecedente, no como novedad. No pertenece a ninguna edición existente.
- Tarea programada `Cesde Intelligence: investigación diaria` (6:52 a. m., Bogotá). Limitación: esta organización no permite adjuntar conectores a tareas programadas; si la sesión de la tarea no tiene el conector de artefactos, la corrida termina diciendo qué faltó y no escribe nada.
- Anuncio «Lo más nuevo del día» (14 dic 2026): al abrir Inicio aparece a pantalla completa la historia detectada más recientemente (entre las publicadas en los últimos 30 días; desempata la importancia). Sale una vez por día y por historia en cada navegador; se vuelve a abrir con «✦ Lo más nuevo» en Inicio. Si la detección no es de hoy, dice «Lo más reciente» con su fecha, no «nuevo hoy».
- Anuncio de **Gran impacto** (14 dic 2026): el anuncio elige la historia de mayor importancia (75 o más) detectada en los últimos 7 días (si no hay, 14 días), publicada hace 30 días o menos. Se muestra en negro y morado con acentos magenta y lima (naranja si es crítica), con anillo de puntaje y «Por qué importa a Cesde». Si no hay ninguna de gran impacto, vuelve al anuncio claro de «lo más reciente».
- Portadas por noticia: las historias sin foto muestran una portada propia con su dato principal, la institución y el motivo de su sección, con tres variantes de color. Ya no se usa una ilustración genérica por sección en las tarjetas. Las imágenes IA específicas por noticia quedaron pendientes: ElevenLabs sin créditos, Vercel AI Gateway pide tarjeta, Picsart con 5 créditos y Canva no permite exportar el diseño.
- Anuncio de **Última hora** (14 dic 2026): si hay historias publicadas en las últimas 48 horas, el anuncio muestra la de publicación más reciente (desempata la importancia), con etiqueta roja «Última hora» y la fecha («publicado hoy/ayer»). Si además tiene 75 o más, añade «gran impacto». La tarea diaria ahora busca primero lo publicado en las últimas 48 horas.

## Cambios del 21 de diciembre de 2026

**Seguridad y fiabilidad (bloque 1)**
- Permisos por colección en la base: configuración, noticias, ediciones, competidores, movimientos, fuentes y corridas solo los cambian editores; alertas, notas y oportunidades, los colaboradores. La página oculta los controles según el rol.
- Ediciones simultáneas: la configuración y las fichas de competidores comprueban, antes de guardar, que nadie las haya cambiado; si alguien lo hizo, avisan y recargan la versión vigente. Los historiales (alertas, oportunidades, registros de competidores) se agregan sobre la versión vigente sin borrar lo de otros.
- Todo texto de la base o de la web se limpia (sin etiquetas HTML ni caracteres de control) antes de mostrarse; el color de marca se valida.
- Copia local: cada visita guarda en el navegador la última versión de la base; si la base no responde, la página muestra esa copia (más reciente que la edición empaquetada) y lo dice.
- Probado con una base simulada: 12 pruebas (HTML malicioso, conflicto, historial, permisos de editor y colaborador, copia local).

**Observatorio de competencia**
- Nueva colección `movimientos`: cada acción verificable de un competidor (oferta, precio, convocatoria, campaña, alianza, sede, resultados, institucional) con fuente, impacto y «Para Cesde».
- Observatorio con cinco pestañas: Panorama (últimos movimientos, mapa de posicionamiento costo frente a meses al título, nivel de amenaza), Movimientos (filtros por tipo, competidor e impacto, por mes), Nueva oferta, Mapa de oferta (familias de programas de Cesde frente a cada competidor, con lo gratuito marcado) y Fichas.
- Ficha completa por competidor: amenaza y su razón, oferta con precios y fuentes, precio y financiación, dónde compite con Cesde, fortalezas, debilidades, qué vigilar e hipótesis.
- 16 competidores (nuevos: INDECAP, Comfenalco Antioquia, UCC técnicos laborales, Info Center y la formación gratuita de Sapiencia) y 20 movimientos verificados abriendo la fuente el 21 de diciembre. Datos en `tools/competencia.py` → `data/competencia.json`.
- Automatización: la tarea diaria registra movimientos de competencia; nueva tarea «barrido semanal de competencia» los lunes a las 5:44 a. m. (Bogotá), que revisa sitio oficial y prensa de cada competidor y busca competidores nuevos.
- Pendiente: publicidad pagada de la competencia (Meta Ad Library). Dropkiller está en plan gratuito y no permite consultar anuncios.

**Mapa completo y vigía diario (21 dic 2026)**
- 65 instituciones: a las 16 iniciales se suman 49 institutos y universidades con técnicos laborales en las ciudades de Cesde, tomados del registro oficial del Ministerio (datos.gov.co, SIET, corte nov 2020) y comprobados en su sitio. Lo que solo consta en el registro aparece como «Por confirmar».
- 54 movimientos y 296 cursos cortos o diplomados. Datos en `tools/competencia_directos.py` → `data/directos.json`.
- Observatorio: filtro por ciudad, pestañas «Banners y promociones» y «Cursos cortos» (con buscador), y bloque «Qué movió la competencia» en la portada.
- `tools/vigia.js` lee 63 sitios con un navegador real, los compara con la memoria (`huellas/g0…g7`, solo para administradores) y separa las líneas y los banners nuevos. `vigilancia/estado` guarda la última lectura de cada sitio.
- Tarea «vigía diario de sitios y banners»: todos los días a las 6:21 a. m. (Bogotá). Toma el lector de `huellas/vigia-js` y comprueba su sha256; si cambias `tools/vigia.js`, actualiza ese registro y la huella en la tarea.
- Sin lectura automática: ITM e Info Center (sus sitios no responden desde la nube).

## Cambios del 22 de diciembre de 2026

- **Comparador de precios** (Observatorio › Precios): 37 tarifas de Cesde y 76 filas de 16 competidores, cada una con su fuente y fecha. Compara el valor de terminar el programa con la mediana de la competencia. «Calculado» = semestre × número de semestres; «publicado» = la página da el total. Las tarifas de Cesde son las de 2026 y vencen el 31 de diciembre. Solo 10 competidores publican un precio con el que se puede comparar.
- **Resumen para jefes** (`#resumen`): una página con qué hizo la competencia, qué significa y qué hacer. Se copia como texto o se descarga. Vive en el campo `jefes` de cada edición semanal. Tarea nueva: lunes 7:41 a. m. (Bogotá); primera corrida automática, 28 de diciembre.
- **Foto del banner:** colección `fotos` (WebP de hasta 900 px), con página de origen, fecha y rótulo de uso interno. El vigía guarda las nuevas con `tools/foto.js`, que toma de `huellas/foto-js` y comprueba por sha256.
- **Calendario:** movimientos por mes y tipo, general y por competidor. El seguimiento diario empezó en diciembre de 2026; los patrones se verán con los meses.
- **Aviso de impacto alto:** franja en Inicio, lista en Alertas y primera línea de la notificación de las tareas. Llega cuando termina la corrida de la mañana, no en tiempo real.
- **Registro SIET:** 50 programas confirmados en el sitio del competidor; 157 siguen «Por confirmar». El barrido semanal sigue con 8 fichas por semana.

## Créditos

© 2026 Cristian David Martínez Carmona. Todos los derechos reservados. Concepto, diseño editorial y desarrollo de Cesde Intelligence: Cristian David Martínez Carmona. Las noticias, cifras y marcas citadas pertenecen a sus respectivos medios y titulares.
