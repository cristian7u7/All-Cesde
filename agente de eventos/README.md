# CESDE EVENT RADAR

Agente de eventos y oportunidades comerciales para Mercadeo y Comercial de Cesde.

- **Artefacto publicado:** https://claude.ai/artifact/YQH9HfT4eMUMy1dkbHeEFM (privado hasta que lo compartas desde el menú Compartir).
- **Código:** `app/index.html`, `app/app.js`, `app/data/base.json` (investigación inicial del 7 dic 2026, ventana al 7 mar 2027).

## Guía rápida

| Sección | Para qué |
|---|---|
| Inicio | Radar de 90 días por línea, «¿Dónde debería estar Cesde?», indicadores (clic = filtro), destacados, próximos días y alertas. |
| Inicio · pendientes y correo | Franja con los insumos de Cesde que faltan. Botón «Agenda semanal por correo» crea el borrador en Outlook para enviarlo al equipo. |
| Inicio · anuncio | Cuando entra un evento nuevo (detectado en los últimos 7 días) aparece arriba como **anuncio**, con botón de inscripción o página oficial. Se puede pasar entre anuncios u ocultarlos (se recuerda en cada navegador). |
| Calendario | Mes, semana o agenda. Por defecto muestra solo lo **relevante para Cesde** (prioridad alta/crítica, admisiones de universidades públicas y fechas clave); botón «Todos» para ver el resto. Periodos largos van en una franja arriba (no llenan las celdas). Eventos recurrentes sin fecha 2027 (Campus U, Empleo Fest, Medayoung, Comic Con, Biz Fest, exámenes UNAL/UdeA) aparecen como «Esperados este mes». Filtro por línea. Cada evento lleva una etiqueta de tipo (ADM admisiones, EDU ferias educativas, EMP empleo, MAR presencia de marca, JUV juvenil, BEC becas, NEG empresas, PAD padres, CES interno); la leyenda sirve de filtro. Borde punteado = fecha por confirmar. Clic = ficha lateral. |
| Explorar eventos | Búsqueda, filtros combinables, filtros guardados, orden, favoritos, descartar, comparar hasta 3. |
| Técnico Regular, Grupos Empresariales, Padres, Colegios | Vista por línea con su buyer persona y mejores oportunidades. |
| Oportunidades | Ranking con recomendación completa y «lo que podríamos estar dejando pasar». |
| Seguimiento | Kanban de 8 estados (arrastrar o selector). En la ficha: responsable, tareas, comentarios, decisiones, historial. |
| Alertas | Alertas de cada investigación + calculadas (cierres a 14 días, inicia en 7 días, prioritaria sin gestionar). Estados nueva/leída/en seguimiento/resuelta. |
| Cómo inscribirse | Cada ficha trae el bloque «Cómo inscribirse»: botón directo al formulario oficial si existe; si no, a quién contactar y la página oficial. Las tarjetas muestran «Inscribirse» cuando hay formulario. Si el agente encuentra que se abrió una inscripción, crea una alerta «Inscripción abierta». |
| Fuentes | Cada evento dice si su dato viene de la página oficial de la institución («Fuente oficial») o de un medio («Fuente: medio»). Un evento solo cuenta como confirmado con fuente oficial. Explorar tiene filtro por tipo de fuente. El agente revisa a diario las páginas oficiales de admisiones (UdeA, UNAL, ITM, Pascual Bravo, Colmayor, TdeA), Sapiencia, Secretaría de Educación, Alcaldía, Comfama y Cesde. |
| Resultados | En la ficha → Seguimiento → «Resultados del evento» se registran personas atendidas, leads, matrículas y costo. Informes → Resultados compara por tipo de evento (costo por lead y por matrícula) y la ficha muestra lo que rindieron eventos parecidos. |
| Informes | Agenda semanal, calendario mensual, oportunidades, gestión. Copiar, descargar .md o borrador en Outlook. |
| Buyer personas | Técnico Regular: 4 perfiles de la encuesta Cesde (oct. 2026) + padre/acudiente decisor, con mensaje clave y pregunta guía. Grupos Empresariales: «Aprendiz que estudia y trabaja» y «Empresa que contrata aprendices», armados con lo que Cesde publica (sin encuesta) **por validar**. Colegios: criterios exploratorios **por validar**. Afinidad por tipo de evento editable; al cambiarla cambian los puntajes. |
| Fuentes | Directorio editable con fecha de consulta, resultado, disponibilidad y observaciones. |
| Configuración | Pesos de la calificación, municipios, equipo, estado real de automatización e integraciones, importar/exportar JSON, exportar .ics. |
| Asistente | Preguntas sobre los datos del radar (Claude con herramientas de consulta; sin Claude, reglas fijas). |

**Calificación (0–100):** afinidad 35, captación 20, relevancia estratégica 15, audiencia 10, viabilidad 10, geográfica 5, temporal 5 (editables). 90+ crítica, 75–89 alta, 60–74 media, 40–59 baja, <40 no prioritario. Si falta más del 25 % del peso el evento queda en «Datos insuficientes»: no se inventa puntaje.

## Estado real de automatización e integraciones

| Componente | Estado |
|---|---|
| Base compartida del equipo | Activa. La primera vez que el dueño abre el artefacto se carga sola la investigación inicial. |
| Investigación diaria | Tarea programada creada: todos los días 6:53 a. m. hora Colombia, aviso al teléfono. Busca también eventos de **presencia de marca** (Feria de las Flores, Fiesta del Libro, Altavoz, fiestas municipales, F-AIR, Colombiamoda, Gamers MED). Recorre el Valle de Aburrá y el Oriente antioqueño por zonas (Medellín diario; sur lunes y jueves; norte martes y viernes; Oriente miércoles, sábado y domingo). Los lunes agrega agenda semanal; el primer día hábil del mes, calendario mensual. |
| Escritura automática en el radar | **Funciona.** Las corridas del 8 y 9 dic 2026 escribieron directo en la base. Si una corrida no puede escribir, entrega un JSON para «Investigar eventos → Importar JSON». |
| Botón «Investigar eventos» | Lanza la tarea programada si tienes el conector Claude Code Remote; si no, da el prompt para pedirlo en el chat e importar el resultado. |
| Outlook (Microsoft 365) | Crear evento en tu calendario (como provisional) y borradores de correo. No envía correos solo. |
| Exportar .ics | Disponible (Outlook / Google Calendar). |
| Teams, SharePoint, recordatorios por correo | No implementados. |

## Insumos que faltan de Cesde

Validar el buyer persona de Grupos Empresariales (ya hay propuesta en el radar), perfil de estudiantes potenciales (la encuesta de oct. 2026 es de estudiantes ya matriculados), objetivos comerciales del periodo, portafolio vigente, manual de identidad (colores de marca).

## Créditos

© 2026 Cristian David Martínez Carmona. Todos los derechos reservados.
CESDE EVENT RADAR: diseño y desarrollo de Cristian David Martínez Carmona.
