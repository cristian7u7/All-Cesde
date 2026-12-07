# Cesde Intelligence

Periódico digital de inteligencia competitiva, educativa y de mercado para los equipos de Mercadeo, Comercial, Dirección e Innovación de Cesde.

- **Artefacto publicado:** https://claude.ai/artifact/NQRpqo2gvCnsCxYGQrfoAB (privado hasta que se comparta desde el menú Compartir de claude.ai)
- **Edición inaugural:** viernes 4 de diciembre de 2026. Trae 18 hallazgos verificados (28 oct – 4 dic), 11 competidores y 46 fuentes.

## Archivos

| Archivo | Qué es |
|---|---|
| `index.html` | Estructura y estilos. La retícula editorial está adaptada de la referencia de Pinterest (rediseño de la revista PRINT) y usa la paleta pública de cesde.edu.co. |
| `app.js` | Toda la lógica: portada, secciones, artículo, observatorio, alertas, archivo, datos, fuentes, configuración, investigación y asistente. |
| `data/edicion-inicial.json` | La edición inaugural empaquetada. Sirve de respaldo de solo lectura cuando la base compartida no está disponible y de formato de referencia para importar. |
| `tools/build_edicion.py` | Genera ese JSON. Cada hallazgo lleva su fuente, fechas y nota de verificación. |
| `PROMPT-COWORK.md` | Prompt para la investigación recurrente. |
| `thumb.png` | Imagen de vista previa del artefacto. |

## Guía breve de uso

1. **General y menú de secciones.** La barra de navegación tiene dos entradas. **General** es la página de inicio y reúne todo: arriba, la portada de la edición elegida (noticia principal, secundarias, breves, Radar del día, «Lo que Cesde debe saber», Movimientos de la competencia, En tendencia y Oportunidades para Cesde); debajo, «Todas las secciones», donde cada noticia aparece una vez en su sección, con atajos para saltar a cada bloque. **Secciones** despliega el menú con las 9 secciones del periódico (cada una con su descripción y número de noticias) y las herramientas (Alertas, Archivo, Datos, Fuentes, Asistente, Investigar ahora y Configuración). El botón muestra en qué sección estás; se cierra con Esc o al elegir una opción.
2. **Artículo.** Clic en cualquier titular. La ficha trae las tres fechas (acontecimiento, publicación y detección), fuentes, hechos frente a hipótesis, el bloque «¿Qué significa esto para Cesde?», acciones recomendadas, la calificación desglosada y notas internas compartidas.
3. **Calificación.** Importancia de 0 a 100 con los pesos 30/25/15/15/10/5, editables en Configuración. La confiabilidad (alta, media o baja) se muestra aparte. Una noticia crítica sin confirmación suficiente se marca «Por verificar».
4. **Competencia.** Es el observatorio: filtros, comparación de hasta 3 instituciones, ficha por competidor, registro manual de cambios observables (con URL https obligatoria) y alta o edición de competidores.
5. **Alertas.** Se genera una alerta por hallazgo, sin duplicados, cuando la importancia supera el umbral (75 por defecto). El estado (revisada, en seguimiento, resuelta) es del equipo; la lectura es personal. La campana del encabezado es el centro de notificaciones.
6. **Archivo.** Búsqueda y filtros combinables: fecha, categoría, competidor, importancia, fuente, territorio, tipo de impacto, leídas, favoritos y edición. Exporta a CSV o JSON y permite navegar ediciones por fecha.
7. **Datos.** Tablero secundario calculado en vivo con los registros: categorías, evolución, actividad de competidores, importancia, oportunidades y amenazas, alertas críticas y fuentes. Cada barra abre el archivo filtrado.
8. **Asistente.** Responde preguntas con los registros del periódico y cita titular y fuente. No navega internet.
9. **Configuración y Fuentes.** Insumos institucionales, pesos, umbrales, alertas, color de marca y el directorio editable de fuentes (agregar, activar, desactivar y eliminar).
10. **Investigar ahora.** Muestra el estado real de la automatización, el prompt para ejecutar una investigación y la importación manual de resultados.

## Estado real de automatizaciones e integraciones (4 dic 2026)

| Pieza | Estado |
|---|---|
| Almacenamiento compartido | **Activo.** Base de datos del artefacto (capacidad `db`) con 80 documentos. Noticias, ediciones, competidores, fuentes, configuración, alertas, notas e historial quedan compartidos; favoritos y lecturas son privados por persona. |
| Asistente | **Activo** donde el visor permite consultar a Claude (capacidad `sample`). Cada persona autoriza la primera consulta. |
| Exportación | **Activa** (capacidad `downloads`). Si el visor no permite descargas, copia los datos al portapapeles. |
| Investigación desde el artefacto | **No es posible.** El navegador bloquea cualquier conexión externa desde la página. El botón «Investigar ahora» lleva al prompt y a la importación; no simula una búsqueda. |
| Tareas programadas (diaria 7:00, alertas cada 4 h, semanal lunes 8:00, mensual primer día hábil) | **No programadas.** Las tareas de Claude que tengan el conector de artefactos sí pueden escribir directamente en esta base (`db_write`), como se hizo con la edición inaugural. Falta crearlas con `PROMPT-COWORK.md`. |
| Outlook, Teams, Microsoft 365, SharePoint y correo | **Sin conectar al artefacto.** El conector de Microsoft 365 existe en la cuenta, pero la página no lo usa. Opción viable: que la tarea programada envíe el resumen de cada edición por Outlook o Teams después de escribir en la base. Requiere aprobación. |
| Meta Ad Library, Google Trends y LinkedIn | **Sin acceso** desde la investigación. No hay datos de inversión ni de alcance de terceros. |

## Insumos pendientes de Cesde

Buyer personas, objetivos estratégicos de Mercadeo y Comercial, manual de identidad visual y la validación del listado de competidores (la clasificación directo o indirecto es una propuesta). El portafolio, las sedes, el calendario 2027-1 y la paleta se tomaron de cesde.edu.co el 4 de diciembre de 2026.

## Referencia visual

https://pin.it/2aoc21WNP: «Redesigning the Print Online Magazine». Se adaptaron el rótulo en grotesca negra, los titulares en serif condensada, las etiquetas de sección con contorno de color, la retícula de columnas desiguales con filetes finos, el bloque de llamado a la acción en color pleno y el pie negro de bordes redondeados. No hay fotografías autorizadas, así que cada noticia usa una infografía tipográfica con su dato clave.
