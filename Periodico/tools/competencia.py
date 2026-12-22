"""Fichas ampliadas de competidores y movimientos verificados · Cesde Intelligence.

Cada dato sale de una página abierta el 21 de diciembre de 2026 (o de una historia ya
verificada en la revista, enlazada con newsId). Lo que la fuente no dice queda vacío.
Ejecutar: python3 tools/competencia.py  -> data/competencia.json
"""
import json, pathlib

HOY = "2026-12-21"

def O(programa, nivel="", modalidad="", duracion="", precio="", fuente="", nuevo=False, desde=""):
    d = dict(programa=programa, nivel=nivel, modalidad=modalidad, duracion=duracion, precio=precio, fuente=fuente)
    if nuevo:
        d.update(nuevo=True, desde=desde)
    return d

# ---------------- fichas (se fusionan con las existentes; los campos que no aparecen aquí se conservan) ----------------
U_CENSA = "https://censa.edu.co/sitio/escuelas/tecnico-laboral-en-auxiliar-en-enfermeria"
U_CENSA_IDX = "https://www.censa.edu.co/sitio/escuelas-indice/"
U_INDECAP = "https://indecap.edu.co/programas/enfermeria"
U_UCC = "https://ucc.edu.co/programas/tecnicos-laborales/Paginas/Medell%C3%ADn%20-%20Envigado/tecnico-laboral-en-auxiliar-en-enfermeria-medellin.aspx"
U_COMF = "https://encajacomfenalcoantioquia.net/estudia-en-2027-con-tarifas-de-2026/"
U_POLI = "https://www.polisura.edu.co/tecnicas"
U_KIEN = "https://www.kienyke.com/regiones/medellin-ofrece-13000-cupos-para-estudiar-en-2027"
U_CENTRO = "https://www.centropolismedellin.com/en-pocos-dias-cierran-las-convocatorias-para-13-000-cupos-de-educacion-superior-en-medellin/"
U_TDEA = "https://www.elcolombiano.com/medellin/tecnologico-antioquia-medellin-carreras-oferta-educativa-HA40733037"
U_PASCUAL = "https://pascualbravo.edu.co/ya-estan-abiertas-las-inscripciones-en-pascual-bravo-para-2027-1/"
U_SENA_ANT = "https://ifmnoticias.com/educacion/sena-antioquia-abrio-convocatoria-para-2027-con-mas-de-6700-cupos-de-formacion-gratuita/"
U_SENA_RES = "https://www.eltiempo.com/amp/vida/educacion/sena-inicio-las-pruebas-de-seleccion-para-su-primera-convocatoria-presencial-de-2027-se-contemplan-cerca-de-300-programas-de-diferentes-areas-3607683"
U_INFOC = "https://www.minuto30.com/asi-es-como-puede-asegurar-su-futuro-estudiando-gratis-sin-tanto-requisito-y-con-horarios-flexibles/1712705/"
U_PP = "https://www.medellin.gov.co/es/sala-de-prensa/noticias/gracias-a-recursos-de-pp-medellin-dispone-de-750-oportunidades-para-estudiar-tecnicas-laborales-y-cursos-sin-costo/"
U_ORACLE = "https://www.medellin.gov.co/es/sala-de-prensa/noticias/en-medellin-se-mantienen-abiertas-las-inscripciones-para-2-500-cupos-gratuitos-en-cursos-de-tecnologia/"
U_ESTUDIA = "https://www.medellin.gov.co/es/sala-de-prensa/noticias/alcaldia-de-medellin-abre-cupos-en-tecnicas-laborales-como-dj-iot-marketing-digital-edicion-de-musica-y-audio-desarrollo-de-software-y-mas/"

fichas = {
 "c-censa": dict(segmento="etdh", amenaza="alta", costo="medio", tiempoMeses=18, modalidades=["presencial"],
   amenazaPor="Es el ETDH privado más parecido a Cesde: escuelas de salud, sistemas y primera infancia, y una red de sedes en Antioquia que incluye Bello, Rionegro y Apartadó.",
   sedes=["Medellín", "Bello", "Itagüí", "Rionegro", "Apartadó", "Caldas", "Barbosa", "Caucasia", "+ otras"],
   familias=["salud", "infancia", "software", "admin"],
   precioTexto="Enfermería: $2.700.000 por semestre (2026)",
   financiacion="Enfermería 2026: costo autorizado $11.561.386; con subsidio CENSA $8.480.000. Cuota inicial de $500.000 y cinco mensualidades de $440.000; 10 % de descuento de contado antes de la fecha límite; formulario $44.000. La página dice «te subsidia hasta el 65 %», cifra que no cuadra con los montos publicados.",
   oferta=[O("Técnico Laboral en Auxiliar en Enfermería", "Técnico laboral", "Presencial", "3 semestres", "$2.700.000 por semestre (2026)", U_CENSA),
           O("Auxiliar en Administrativo en Salud", "Técnico laboral", "", "", "", U_CENSA_IDX), O("Auxiliar en Servicios Farmacéuticos", "Técnico laboral", "", "", "", U_CENSA_IDX),
           O("Atención Integral al Adulto Mayor", "Técnico laboral", "", "", "", U_CENSA_IDX), O("Auxiliar en Salud Oral", "Técnico laboral", "", "", "", U_CENSA_IDX),
           O("Auxiliar en Salud Pública", "Técnico laboral", "", "", "", U_CENSA_IDX), O("Auxiliar de Tanatopraxia", "Técnico laboral", "", "", "", U_CENSA_IDX),
           O("Atención Integral a la Primera Infancia", "Técnico laboral", "", "", "", "https://www.censa.edu.co/sitio/userfiles/Portafolio_servicios.pdf"),
           O("Análisis y Programación de Computadores", "Técnico laboral", "", "", "", "https://www.censa.edu.co/sitio/userfiles/Portafolio_servicios.pdf"),
           O("Auxiliar de Archivo", "Técnico laboral", "", "", "", "https://www.censa.edu.co/sitio/userfiles/Portafolio_servicios.pdf")],
   fortalezas=["Siete técnicos en su Escuela de Salud, más amplia que la de Cesde en ese frente.", "Presencia en municipios donde Cesde no tiene sede (Caucasia, Barbosa, Segovia, Yarumal, entre otros).", "Financiación propia con cuota inicial baja."],
   debilidades=["Mensajes de precio confusos: el subsidio anunciado no cuadra con los valores publicados.", "No publica fechas de inicio 2027 en la página del programa."],
   vigilar=["Precios 2027 de Enfermería y su «convocatoria de programas en salud».", "Apertura de sedes o programas en Bello y Rionegro.", "Campañas de subsidio en enero."]),
 "c-polisura": dict(segmento="etdh", amenaza="media", costo="medio", tiempoMeses=12, modalidades=["presencial", "virtual"],
   amenazaPor="Técnicos de un año en Medellín e Itagüí y una oferta virtual amplia; usa diplomados gratuitos como puerta de entrada.",
   sedes=["Medellín (Estación Suramericana)", "Itagüí"], familias=["admin", "mercadeo", "talento", "sst", "creativas"],
   precioTexto="$1.882.100 por semestre, presencial (año no indicado)",
   financiacion="La página no detalla descuentos ni financiación para los técnicos. Los diplomados virtuales son gratuitos y solo se paga el certificado ($80.000).",
   oferta=[O("Auxiliar de Personal y Riesgo Laboral", "Técnico laboral", "Presencial · Medellín", "1 año", "$1.882.100 por semestre", U_POLI), O("Auxiliar en Gestión Humana", "Técnico laboral", "Presencial · Medellín", "1 año", "", U_POLI),
           O("Auxiliar de Mercadeo y Ventas", "Técnico laboral", "Presencial · Medellín", "1 año", "", U_POLI), O("Auxiliar Contable", "Técnico laboral", "Presencial · Medellín", "1 año", "", U_POLI),
           O("Técnico Administrativo", "Técnico laboral", "Presencial · Medellín", "1 año", "", U_POLI), O("Instructor en Entrenamiento Físico-Deportivo y Fitness", "Técnico laboral", "Presencial · Medellín e Itagüí", "1 año", "", U_POLI),
           O("Auxiliar en Clínica Veterinaria", "Técnico laboral", "Presencial · Itagüí", "1 año y medio", "", U_POLI), O("Diseño de Modas", "Técnico laboral", "Virtual", "", "", U_POLI),
           O("Audio y Sonido", "Técnico laboral", "Virtual", "", "", U_POLI), O("Auxiliar Judicial", "Técnico laboral", "Virtual", "", "", U_POLI)],
   fortalezas=["Técnicos de un año, igual que el Fast-track de Cesde.", "Embudo de diplomados gratuitos que capta datos de aspirantes."],
   debilidades=["Tabla de precios contradictoria en la modalidad virtual.", "Sin oferta de salud ni gastronomía en las páginas revisadas."],
   vigilar=["Precios 2027 y descuentos de enero.", "Nuevos técnicos virtuales que crucen con Cesde a distancia."]),
 "c-indecap": dict(nombre="INDECAP · Instituto de Ciencias Aplicadas", tipo="directo", naturaleza="ETDH privada", segmento="etdh", amenaza="alta", costo="medio", tiempoMeses=18, modalidades=["presencial"],
   web="https://indecap.edu.co", territorio=["Medellín", "Antioquia"], sedes=["Medellín (Cl. 56)", "Envigado", "Caldas"], familias=["salud", "software", "mercadeo"],
   propuesta="Técnicos laborales por competencias con «práctica desde el inicio» y crédito directo sin codeudor. Mensaje: «Puedes estar trabajando en 18 meses».",
   amenazaPor="Compite de frente en Enfermería en el sur del Valle de Aburrá, con inscripciones 2027 abiertas y financiación sin bancos.",
   precioTexto="Cuota inicial desde $350.000 (sin precio total publicado)",
   financiacion="Crédito directo con INDECAP: sin codeudor, sin papeles y sin bancos; cuota inicial desde $350.000 y el resto mes a mes, sin intereses según el programa.",
   oferta=[O("Auxiliar en Enfermería", "Técnico laboral", "Presencial", "3 ciclos · 1.650 horas", "Cuota inicial desde $350.000", U_INDECAP),
           O("Auxiliar de Sistemas Informáticos", "Técnico laboral", "", "", "", "https://sapiencia.gov.co/wp-content/uploads/2025/02/resolucion-conformacion-banco-academico-ietdh.pdf"),
           O("Asistente de Mercadeo Digital", "Técnico laboral", "", "", "", "https://sapiencia.gov.co/wp-content/uploads/2025/02/resolucion-conformacion-banco-academico-ietdh.pdf")],
   fortalezas=["Financiación sin codeudor: elimina la barrera de entrada para estratos 1 a 3.", "Sedes en Envigado y Caldas, donde Cesde no está."],
   debilidades=["No publica precio total ni fecha de inicio 2027.", "Programas de sistemas y mercadeo documentados en 2025; falta confirmar la oferta vigente."],
   vigilar=["Fechas de inicio 2027 y precio total de Enfermería.", "Expansión a otros municipios del Valle de Aburrá."],
   diferenciacion=["Frente al crédito sin codeudor: convenios de financiación y becas Comfama visibles en la primera pantalla.", "Empleabilidad medida (66 % en el primer año) frente al «trabajando en 18 meses» sin cifra."],
   notas="Agregado al observatorio el 21 de diciembre de 2026."),
 "c-comfenalco": dict(nombre="Comfenalco Antioquia · Educación", tipo="directo", naturaleza="Caja de compensación", segmento="caja", amenaza="alta", costo="bajo", tiempoMeses=12, modalidades=["presencial"],
   web="https://www.comfenalcoantioquia.com.co", territorio=["Antioquia"], sedes=["Medellín", "Aburrá Sur", "Oriente", "Occidente", "Urabá", "Magdalena Medio", "Norte", "Nordeste", "Bajo Cauca", "Suroeste"],
   familias=["gastro", "software", "admin"],
   propuesta="Educación de la caja de compensación: Escuela de Gastronomía, Escuela de Belleza, Escuela de Innovación y Tecnología, Lenguas Extranjeras y Técnicas Laborales, con tarifas por categoría de afiliado.",
   amenazaPor="Es la otra caja de compensación de Antioquia: compite por las mismas familias afiliadas, con tarifas subsidiadas y presencia en las nueve subregiones.",
   precioTexto="Tarifas 2026 para matrículas 2027 (afiliados)",
   financiacion="Temporada de matrículas 2027 desde el 30 de noviembre: quien se matricule paga las tarifas de 2026. En 2024 ofreció a afiliados A y B el segundo semestre sin costo al pagar el primero (condición de 2024, sin confirmar para 2027).",
   oferta=[O("Técnicas laborales (varias)", "Técnico laboral", "Presencial", "", "Tarifa 2026 para 2027", U_COMF), O("Escuela de Gastronomía", "Cursos y técnicos", "Presencial", "", "", U_COMF),
           O("Escuela de Innovación y Tecnología", "Cursos", "Presencial", "", "", U_COMF), O("Escuela de Belleza", "Cursos", "Presencial", "", "", U_COMF)],
   fortalezas=["Tarifas subsidiadas por categoría de afiliado.", "Cobertura en las nueve subregiones de Antioquia.", "Mismo argumento de cierre que Cesde: congelar precios de 2026."],
   debilidades=["La página no detalla qué técnicas laborales abre en 2027 ni sus precios.", "Oferta de salud no visible en lo revisado."],
   vigilar=["Revistas de matrícula 2027 por región (PDF por subregión).", "Beneficio de segundo semestre gratis si se repite en 2027.", "Gastronomía: cruce directo con Arte Culinario y Pastelería de Cesde."],
   diferenciacion=["Gastronomía y tecnología: mostrar resultados de empleabilidad y prácticas que una escuela de cursos no ofrece."],
   notas="Agregado al observatorio el 21 de diciembre de 2026."),
 "c-ucc": dict(nombre="Universidad Cooperativa de Colombia · Técnicos laborales", tipo="directo", naturaleza="IES privada con técnicos laborales", segmento="privada", amenaza="media", costo="medio", tiempoMeses=18, modalidades=["presencial"],
   web="https://ucc.edu.co", territorio=["Medellín", "Envigado"], sedes=["Campus Medellín-Envigado"], familias=["salud"],
   propuesta="Universidad privada que ofrece técnicos laborales en Medellín-Envigado, con jornada mixta de lunes a viernes.",
   amenazaPor="Ofrece Auxiliar en Enfermería con respaldo de marca universitaria y un precio de nivel 1 menor al semestre de Cesde.",
   precioTexto="Enfermería: $2.976.792 nivel 1 (año no indicado)",
   oferta=[O("Técnico Laboral en Auxiliar en Enfermería", "Técnico laboral", "Presencial · jornada mixta", "3 semestres · 1.776 horas", "$2.976.792 (nivel 1)", U_UCC, True, "2026-06-05")],
   fortalezas=["Marca universitaria y ruta hacia pregrado.", "Registro del programa renovado en junio de 2026."],
   debilidades=["Una sola sede (Envigado) para este programa.", "Precio sin año en la página."],
   vigilar=["Otros técnicos laborales de la UCC en salud.", "Precio 2027."],
   diferenciacion=["Enfermería de Cesde: práctica, sedes y empresas aliadas frente a la marca universitaria."],
   notas="Agregado al observatorio el 21 de diciembre de 2026. Registro del programa: Secretaría de Educación de Medellín, 5 de junio de 2026."),
 "c-infocenter": dict(nombre="Info Center", tipo="directo", naturaleza="ETDH con técnicos gratuitos", segmento="etdh", amenaza="media", costo="gratis", tiempoMeses=10, modalidades=["presencial"],
   web="https://infocenter.edu.co", territorio=["Medellín"], sedes=["Medellín"], familias=["software", "admin"],
   propuesta="Técnicos laborales gratuitos y presenciales para residentes de Medellín, en jornadas de mañana, tarde y para trabajadores.",
   amenazaPor="Gratis y con requisitos mínimos (noveno grado, recibo de servicios de Medellín): compite por el aspirante sensible al precio en sistemas y comercio.",
   precioTexto="Gratis", financiacion="Formación «completamente gratuita». La nota no dice quién la financia.",
   oferta=[O("Técnico Laboral en Operaciones Comerciales y Financieras", "Técnico laboral", "Presencial", "Agosto–noviembre y enero–junio", "Gratis", U_INFOC),
           O("Técnico Laboral en Auxiliar de Informática y Reparación de Computadores", "Técnico laboral", "Presencial", "Agosto–noviembre y enero–junio", "Gratis", U_INFOC)],
   fortalezas=["Gratuidad.", "Horarios para trabajadores (noches y sábados)."],
   debilidades=["No publica quién financia ni cuántos cupos hay.", "Oferta corta: dos programas."],
   vigilar=["Si abre nueva cohorte gratuita en enero de 2027.", "Origen de la financiación (¿recursos públicos?)."],
   diferenciacion=["Frente a lo gratis: titulación con empresas aliadas y apoyo económico en Grupos Empresariales."],
   notas="Agregado al observatorio el 21 de diciembre de 2026. Fuente: nota de Minuto30 del 10 de julio de 2026, sin marca de contenido patrocinado."),
 "c-sapiencia": dict(nombre="Alcaldía de Medellín · Sapiencia (formación gratuita)", tipo="indirecto", naturaleza="Programa público gratuito", segmento="programa", amenaza="media", costo="gratis", tiempoMeses=8, modalidades=["presencial", "virtual"],
   web="https://sapiencia.gov.co", territorio=["Medellín"], sedes=["Medellín"], familias=["software", "creativas", "mercadeo", "admin"],
   propuesta="La Alcaldía financia técnicas laborales y cursos gratuitos a través de instituciones ETDH, el Colegio Mayor y alianzas como Oracle; además opera Matrícula Cero para las IES públicas.",
   amenazaPor="Paga a instituciones de la competencia para dar técnicas laborales gratis en áreas digitales y creativas que Cesde vende.",
   precioTexto="Gratis", financiacion="Recursos públicos: EstudIA (más de $1.985 millones en 2025), Presupuesto Participativo (más de $2.337 millones en 2026) y la alianza con Oracle.",
   oferta=[O("EstudIA: 20 técnicas laborales ETDH (software, datos, diseño gráfico, mercadeo digital, música y video)", "Técnico laboral", "50 % práctica presencial", "600 horas o más", "Gratis", U_ESTUDIA),
           O("Técnicas por Presupuesto Participativo (contenidos digitales, construcción, contable y financiero, servicio social)", "Técnico laboral", "", "", "Gratis", U_PP),
           O("22 cursos de Oracle University (nube, IA, ciberseguridad, bases de datos)", "Curso", "Virtual", "", "Gratis", U_ORACLE)],
   fortalezas=["Gratuidad y alcance territorial por comunas.", "Alianzas con empresas tecnológicas."],
   debilidades=["Convocatorias por temporadas, con cupos limitados y requisitos de residencia."],
   vigilar=["Nueva convocatoria EstudIA 2027 y qué instituciones quedan en su banco académico.", "Si Cesde puede ser oferente del banco académico ETDH de Sapiencia."],
   diferenciacion=["Postular programas de Cesde al banco académico ETDH: convertir la amenaza en canal."],
   notas="Agregado al observatorio el 21 de diciembre de 2026. No es una institución educativa: es el comprador público de formación gratuita."),
 "c-sena": dict(segmento="nacional", amenaza="alta", costo="gratis", tiempoMeses=24, modalidades=["presencial", "virtual"],
   amenazaPor="Gratis, con 6.735 cupos en Antioquia en 96 programas que incluyen Enfermería, Cocina, Talento Humano y Desarrollo de Software.",
   sedes=["15 centros en Antioquia", "24 municipios (incluye Medellín, Rionegro, Apartadó)"], familias=["salud", "gastro", "software", "admin", "talento", "creativas", "electro", "logistica"],
   precioTexto="Gratis",
   oferta=[O("I Convocatoria 2027: 96 programas en Antioquia (auxiliar, operario, técnico, profundización técnica y tecnólogo)", "Varios", "Presencial", "", "Gratis", U_SENA_ANT, True, "2026-11-26"),
           O("Técnico en Enfermería", "Técnico", "Presencial", "", "Gratis", U_SENA_ANT), O("Técnico en Cocina", "Técnico", "Presencial", "", "Gratis", U_SENA_ANT),
           O("Técnico en Talento Humano", "Técnico", "Presencial", "", "Gratis", U_SENA_ANT), O("Técnico en Asistencia Administrativa", "Técnico", "Presencial", "", "Gratis", U_SENA_ANT),
           O("Tecnólogo en Análisis y Desarrollo de Software", "Tecnólogo", "Presencial", "", "Gratis", U_SENA_ANT), O("Tecnólogo en Desarrollo de Colecciones para la Industria de la Moda", "Tecnólogo", "Presencial", "", "Gratis", U_SENA_ANT)],
   fortalezas=["Gratuidad y escala nacional.", "Contrato de aprendizaje como norma de referencia para las empresas."],
   debilidades=["Selección por pruebas: muchos aspirantes quedan por fuera.", "Calendario rígido: inicio el 20 de enero."],
   vigilar=["No seleccionados de la I Convocatoria (resultados el 21 de diciembre).", "Segunda convocatoria 2027 y la estrategia D.I.O.S."]),
 "c-itm": dict(segmento="publica", amenaza="alta", costo="gratis", tiempoMeses=24, modalidades=["presencial", "virtual"],
   amenazaPor="8.855 cupos con Matrícula Cero y dos técnicas profesionales nuevas (Operaciones Comerciales y Manufactura Sostenible) que entran al terreno del técnico corto.",
   sedes=["Medellín"], familias=["software", "logistica", "electro", "mercadeo", "sst"], precioTexto="Hasta 100 % con Matrícula Cero",
   oferta=[O("Técnica Profesional en Operaciones Comerciales", "Técnica profesional", "", "", "Matrícula Cero", U_KIEN, True, "2027-1"),
           O("Técnica Profesional en Operaciones de Manufactura Sostenible", "Técnica profesional", "", "", "Matrícula Cero", U_KIEN, True, "2027-1"),
           O("Especialización en Seguridad y Salud en el Trabajo", "Especialización", "", "", "", U_KIEN, True, "2027-1"),
           O("Especialización en IoT con Redes Programables", "Especialización", "", "", "", U_KIEN, True, "2027-1")],
   fortalezas=["Gratuidad con Matrícula Cero.", "Lidera la Alianza Territorial de Formación Dual."],
   debilidades=["Inscripciones cerradas el 9 de diciembre: quien no entró espera al 2027-2."],
   vigilar=["Los otros nuevos programas del ITM (7 en total; solo 4 nombrados en prensa).", "Resultados de admisión 2027-1 y no admitidos."]),
 "c-pascual": dict(segmento="publica", amenaza="media", costo="gratis", tiempoMeses=36, modalidades=["presencial", "virtual", "distancia"],
   amenazaPor="45 programas con Matrícula Cero, fuertes en electromecánica, mecatrónica y diseño.", sedes=["Medellín (Robledo)"], familias=["electro", "creativas", "logistica", "software"],
   precioTexto="Inscripción $112.800; matrícula hasta 100 % con Matrícula Cero",
   oferta=[O("Tecnología en Sistemas Electromecánicos", "Tecnología", "", "", "", U_PASCUAL), O("Tecnología en Sistemas Mecatrónicos", "Tecnología", "", "", "", U_PASCUAL),
           O("Tecnología en Electrónica Industrial", "Tecnología", "", "", "", U_PASCUAL), O("Tecnología en Gestión del Mantenimiento Aeronáutico", "Tecnología", "", "", "", U_PASCUAL),
           O("Ingeniería en Logística", "Profesional", "", "", "", U_PASCUAL)],
   fortalezas=["21 tecnologías gratuitas para beneficiarios de Matrícula Cero."], debilidades=["Tecnologías de tres años frente al técnico de uno."],
   vigilar=["Programas en formación dual en producción y diseño (propuesta rectoral, sin confirmar)."]),
 "c-colmayor": dict(segmento="publica", amenaza="media", costo="gratis", tiempoMeses=36, modalidades=["presencial", "virtual"],
   amenazaPor="1.950 cupos de pregrado con Matrícula Cero y técnicas laborales gratuitas por Presupuesto Participativo en comunas.", sedes=["Medellín"], familias=["admin", "creativas", "salud"],
   precioTexto="Hasta 100 % con Matrícula Cero",
   oferta=[O("Técnica laboral en Publicación de Contenidos Digitales (PP)", "Técnico laboral", "", "", "Gratis (PP)", U_PP), O("Técnica laboral Auxiliar Contable y Financiero (PP)", "Técnico laboral", "", "", "Gratis (PP)", U_PP),
           O("Técnica laboral Auxiliar en Construcción (PP)", "Técnico laboral", "", "", "Gratis (PP)", U_PP)],
   fortalezas=["Gratuidad en pregrado y en técnicas por comunas."], debilidades=["Convocatorias de PP limitadas a comunas priorizadas."],
   vigilar=["Convocatoria de PP 2027 (en 2026 abrió en febrero-marzo)."]),
 "c-tdea": dict(segmento="publica", amenaza="baja", costo="bajo", tiempoMeses=30, modalidades=["presencial"],
   propuesta="IES pública departamental con sede en Medellín e Itagüí; abre programas industriales y de sostenibilidad para 2027.",
   amenazaPor="Su oferta nueva es industrial y química; cruce bajo con el portafolio de Cesde.", sedes=["Medellín", "Itagüí"], familias=["admin", "software"],
   oferta=[O("Profesional en Biotecnología Industrial", "Profesional", "Presencial", "8 semestres", "", U_TDEA, True, "2027-1"),
           O("Tecnología en Gestión Química Industrial", "Tecnología", "Presencial", "5 semestres", "", U_TDEA, True, "2027-1")],
   vigilar=["Oferta técnica en Itagüí."]),
 "c-iudigital": dict(segmento="publica", amenaza="media", costo="gratis", tiempoMeses=36, modalidades=["virtual"], sedes=["Virtual (Antioquia)"], familias=["software", "admin"],
   amenazaPor="La referencia pública de la educación virtual en Antioquia: 26 programas 100 % virtuales."),
 "c-poli": dict(segmento="publica", amenaza="baja", costo="bajo", tiempoMeses=36, modalidades=["presencial"], sedes=["Medellín", "Rionegro", "Apartadó"], familias=["admin", "electro"],
   amenazaPor="Pregrados públicos largos; presencia en Rionegro y Apartadó, donde Cesde tiene sede."),
 "c-ucn": dict(segmento="privada", amenaza="baja", costo="medio", tiempoMeses=36, modalidades=["virtual"], familias=["admin"], amenazaPor="Virtual y de pregrado; comparte con Cesde la alianza de formación dual."),
 "c-uniremington": dict(segmento="privada", amenaza="baja", costo="alto", tiempoMeses=48, modalidades=["presencial", "virtual"], sedes=["Medellín"], familias=["salud", "creativas", "admin"],
   amenazaPor="Profesional y de mayor costo; aliada de Becas Jóvenes Pa'Lante en 2025 con técnicos de diseño y software."),
}
SIGLAS = {'c-censa': 'CENSA', 'c-polisura': 'PS', 'c-indecap': 'IND', 'c-comfenalco': 'COMF', 'c-ucc': 'UCC', 'c-infocenter': 'IC', 'c-sapiencia': 'SAP', 'c-sena': 'SENA', 'c-itm': 'ITM', 'c-pascual': 'PB', 'c-colmayor': 'CM', 'c-tdea': 'TdeA', 'c-iudigital': 'IUD', 'c-poli': 'PJIC', 'c-ucn': 'UCN', 'c-uniremington': 'UR'}
for k, v in fichas.items():
    v["ultimaRevision"] = HOY
    v["sigla"] = SIGLAS.get(k, "")

# ---------------- movimientos ----------------
def M(id, comp, fecha, tipo, titulo, detalle, impacto, fuente, url, programas=(), cesde="", newsId="", nota="", det=HOY):
    d = dict(id=id, competidorId=comp, fecha=fecha, fechaDeteccion=det, tipo=tipo, titulo=titulo, detalle=detalle, impacto=impacto,
             programas=list(programas), fuente=dict(nombre=fuente, url=url), cesde=cesde, verificado=True)
    if newsId: d["newsId"] = newsId
    if nota: d["nota"] = nota
    return d

movs = [
 M("m-20261221-sena-resultados", "c-sena", "2026-12-21", "convocatoria", "El SENA publica hoy los resultados de su I Convocatoria 2027",
   "Los seleccionados se matriculan del 4 al 19 de enero y empiezan el 20 de enero. La convocatoria nacional tiene cerca de 300 programas.", "alto", "El Tiempo", U_SENA_RES,
   cesde="Desde hoy hay aspirantes no seleccionados: es la ventana de la campaña de segunda opción con inicio el 15 de febrero.", newsId="n-20261209-sena-pruebas-resultados"),
 M("m-20261128-sena-antioquia-cupos", "c-sena", "2026-11-28", "convocatoria", "SENA Antioquia: 6.735 cupos gratuitos en 96 programas para 2027",
   "15 centros de formación en 24 municipios y siete subregiones. Cinco niveles: auxiliar, operario, técnico, profundización técnica y tecnólogo. Inscripciones del 26 de noviembre al 2 de diciembre; clases desde el 20 de enero.", "alto", "IFM Noticias", U_SENA_ANT,
   programas=["Enfermería", "Cocina", "Talento Humano", "Asistencia Administrativa", "Análisis y Desarrollo de Software", "Moda"],
   cesde="Cruza con Enfermería, Arte Culinario, Talento Humano, Administrativo, Desarrollo de Software y Diseño de Modas de Cesde, gratis y en Medellín, Rionegro y Apartadó.",
   nota="Dato atribuido al director regional (e) del SENA Antioquia; la nota no enlaza un comunicado oficial."),
 M("m-20261126-sena-convocatoria", "c-sena", "2026-11-26", "convocatoria", "El SENA abrió su primera convocatoria 2027 con inscripciones gratuitas", "", "alto", "La Patria",
   "https://www.lapatria.com/educacion/oportunidad-educativa-para-el-2027-asi-puede-asegurar-su-cupo-de-estudio", newsId="n-20261126-sena-convocatoria-2027", det="2026-12-04"),
 M("m-20261124-sena-instructores", "c-sena", "2026-11-24", "institucional", "El SENA abre más de 20.000 plazas en su Banco de Instructores 2027",
   "Compite también por los docentes técnicos.", "medio", "Infobae", "https://www.infobae.com/colombia/2026/11/24/el-sena-abrio-mas-de-20000-oportunidades-para-integrar-su-banco-de-instructores-de-2027-asi-puede-participar/",
   newsId="n-20261124-sena-banco-instructores", det="2026-12-04"),
 M("m-20261117-sena-dios", "c-sena", "2026-11-17", "institucional", "Estrategia D.I.O.S. para transformar el SENA entre 2027 y 2030", "IA, datos y empresas en el centro.", "medio", "El Espectador",
   "https://www.elespectador.com/", newsId="n-20261117-sena-estrategia-dios", det="2026-12-04", nota="Ver la historia para el enlace exacto de la fuente."),
 M("m-20261210-comfenalco-tarifas", "c-comfenalco", "2026-12-10", "precio", "Comfenalco Antioquia: «Estudia en 2027 con tarifas de 2026»",
   "Temporada de matrículas 2027 desde el 30 de noviembre: quien se matricule paga las tarifas vigentes de 2026. Incluye Gastronomía, Belleza, Innovación y Tecnología, Lenguas y Técnicas Laborales, en diez subregiones.", "alto", "Comfenalco Antioquia", U_COMF,
   programas=["Técnicas laborales", "Gastronomía", "Tecnología"], cesde="Es el mismo argumento de Cesde («tarifas 2026 hasta el 31 de diciembre»): la diferencia debe estar en empleabilidad y prácticas, no en el congelamiento."),
 M("m-20261221-indecap-2027", "c-indecap", "2026-12-21", "precio", "INDECAP abre inscripciones 2027 con crédito directo sin codeudor",
   "Auxiliar en Enfermería, 3 ciclos y 1.650 horas, con práctica desde el inicio. Cuota inicial desde $350.000 y el resto mes a mes, sin bancos. Sedes en Medellín, Envigado y Caldas. Mensaje: «Puedes estar trabajando en 18 meses».", "alto", "INDECAP", U_INDECAP,
   programas=["Auxiliar en Enfermería"], cesde="La barrera que elimina es el codeudor: Cesde debería mostrar sus opciones de financiación y las becas Comfama en la misma pantalla del programa.",
   nota="Página sin fecha de publicación; observada el 21 de diciembre de 2026."),
 M("m-20261221-censa-enfermeria", "c-censa", "2026-12-21", "precio", "CENSA publica la inversión 2026 de Auxiliar en Enfermería: $2.700.000 por semestre",
   "Costo autorizado 2026: $11.561.386; con «subsidio CENSA», $8.480.000 el programa completo. Cuota inicial de $500.000 y cinco cuotas de $440.000; 10 % de descuento de contado.", "medio", "CENSA", U_CENSA,
   programas=["Auxiliar en Enfermería"], cesde="Cesde publica $4.301.900 por semestre en Enfermería (tarifa 2026): CENSA se ve más barato por semestre; hay que comunicar el valor total y la empleabilidad.",
   nota="Las cifras de subsidio de la página no cuadran entre sí (65 % anunciado; 73 % calculado). Página sin fecha; observada el 21 de diciembre."),
 M("m-20260605-ucc-enfermeria", "c-ucc", "2026-06-05", "oferta", "La UCC renueva su Técnico Laboral en Auxiliar en Enfermería en Medellín-Envigado",
   "Registro de la Secretaría de Educación de Medellín del 5 de junio de 2026. 3 semestres, 1.776 horas, jornada mixta. Valor nivel 1: $2.976.792.", "medio", "Universidad Cooperativa de Colombia", U_UCC,
   programas=["Auxiliar en Enfermería"], cesde="Otra Enfermería con marca universitaria al sur del Valle de Aburrá, más barata por semestre que la tarifa 2026 de Cesde.", nota="El año del valor no aparece en la página."),
 M("m-20261122-itm-nuevos", "c-itm", "2026-11-22", "oferta", "ITM: 8.855 cupos y siete programas nuevos para 2027-1",
   "Entre los nuevos: técnicas profesionales en Operaciones Comerciales y en Operaciones de Manufactura Sostenible, maestría en Ingeniería y especializaciones en Seguridad y Salud en el Trabajo y en IoT con Redes Programables. Matrícula Cero hasta el 100 %.", "alto", "Centrópolis", U_CENTRO,
   programas=["Operaciones Comerciales", "Manufactura Sostenible", "Seguridad y Salud en el Trabajo", "IoT"], cesde="La técnica profesional gratuita en Operaciones Comerciales compite con los técnicos de comercio, mercadeo y logística de Cesde.",
   nota="La prensa nombra cuatro de los siete programas nuevos.", newsId="n-20261122-cupos-itm-pascual-colmayor"),
 M("m-20261122-colmayor-cupos", "c-colmayor", "2026-11-22", "convocatoria", "Colmayor: 1.950 cupos de pregrado y 190 de posgrado para 2027-1",
   "Unos 40 programas; inscripciones cerradas el 25 de noviembre. Matrícula Cero hasta el 100 %.", "medio", "Centrópolis", U_CENTRO),
 M("m-20260902-pascual-2027", "c-pascual", "2026-09-02", "convocatoria", "Pascual Bravo abre inscripciones 2027-1 con 45 programas",
   "21 tecnologías, 10 profesionales y una técnica profesional, en modalidades presencial, virtual y a distancia. Inscripción de $112.800; cierre el 6 de diciembre.", "medio", "Pascual Bravo", U_PASCUAL,
   programas=["Sistemas Electromecánicos", "Sistemas Mecatrónicos", "Electrónica Industrial", "Ingeniería en Logística"], cesde="Cruza con Electromecánica y Logística de Cesde; Cesde gana en tiempo (un año frente a tres).",
   nota="Datos tomados de un resumen de la página oficial; el texto completo no se pudo leer literalmente."),
 M("m-20260907-tdea-nuevos", "c-tdea", "2026-09-07", "oferta", "TdeA abre Biotecnología Industrial y Tecnología en Gestión Química Industrial para 2027",
   "Profesional de 8 semestres y tecnología de 5 semestres, presenciales en Medellín e Itagüí.", "bajo", "El Colombiano", U_TDEA, programas=["Biotecnología Industrial", "Gestión Química Industrial"]),
 M("m-20261120-iudigital-2027", "c-iudigital", "2026-11-19", "convocatoria", "IU Digital: 26 programas 100 % virtuales para 2027-1", "Publica admitidos el 18 de diciembre.", "medio", "Llave Informativa",
   "https://www.llaveinformativa.com/queda-solo-un-dia-la-iu-digital-de-antioquia-inscripciones-hasta-el-20-de-noviembre-para-estudiar-una-carrera-profesional-o-tecnologica-en-2027/", newsId="n-20261120-iudigital-2027-1", det="2026-12-04"),
 M("m-20261028-alianza-dual", "c-itm", "2026-10-28", "alianza", "El ITM lidera la alianza de formación dual para 40.000 estudiantes (Cesde y la UCN son parte)", "", "medio", "Alcaldía de Medellín",
   "https://www.medellin.gov.co/", newsId="n-20261028-alianza-formacion-dual", det="2026-12-04", nota="Ver la historia para el enlace exacto."),
 M("m-20260710-infocenter-gratis", "c-infocenter", "2026-07-10", "campana", "Info Center abre técnicos laborales gratuitos y presenciales en Medellín",
   "Operaciones Comerciales y Financieras, y Auxiliar de Informática y Reparación de Computadores. Jornadas de mañana, tarde y para trabajadores; requisito: noveno grado y recibo de servicios de Medellín.", "medio", "Minuto30", U_INFOC,
   programas=["Operaciones Comerciales y Financieras", "Auxiliar de Informática"], cesde="Compite por precio en los técnicos administrativos y de soporte de sistemas de Cesde.",
   nota="La nota no dice quién financia ni el número de cupos, y no tiene marca de contenido patrocinado."),
 M("m-20261221-polisura-tecnicas", "c-polisura", "2026-12-21", "campana", "Polisura promueve técnicos de un año y diplomados virtuales «gratis»",
   "Técnicos presenciales en Medellín e Itagüí a $1.882.100 por semestre y oferta virtual (Diseño de Modas, Audio y Sonido, Auxiliar Judicial). Los diplomados son gratuitos y se paga solo el certificado ($80.000).", "medio", "Polisura", U_POLI,
   programas=["Gestión Humana", "Mercadeo y Ventas", "Auxiliar Contable", "Diseño de Modas"], cesde="Usa lo gratuito como gancho para captar datos y vender el técnico: revisar si Cesde tiene una puerta de entrada equivalente.",
   nota="Página sin fecha; el año del precio no aparece. Observada el 21 de diciembre."),
 M("m-20260318-colmayor-pp", "c-colmayor", "2026-03-18", "oferta", "Colmayor ofrece 750 cupos gratis en técnicas laborales y cursos por Presupuesto Participativo",
   "Contenidos digitales, auxiliar en construcción, auxiliar contable y financiero y servicio social. Para residentes de siete comunas y tres corregimientos priorizados.", "medio", "Alcaldía de Medellín", U_PP,
   programas=["Contenidos digitales", "Auxiliar contable"], cesde="Antecedente: la convocatoria de 2026 cerró en abril. Vigilar la de 2027."),
 M("m-20260127-sapiencia-oracle", "c-sapiencia", "2026-01-27", "alianza", "Medellín y Oracle: 2.500 cupos gratuitos en cursos de tecnología",
   "22 cursos virtuales de Oracle University en nube, IA, ciberseguridad y bases de datos, inscritos desde la Ciudadela Digital @Medellín.", "bajo", "Alcaldía de Medellín", U_ORACLE,
   cesde="Antecedente: competencia gratuita en formación corta de tecnología."),
 M("m-20250523-sapiencia-estudia", "c-sapiencia", "2025-05-23", "oferta", "EstudIA: 600 cupos gratis en 20 técnicas laborales digitales y creativas",
   "Programas de 600 horas o más en software, datos, diseño gráfico, mercadeo digital, música y video, dictados por instituciones ETDH.", "medio", "Alcaldía de Medellín", U_ESTUDIA,
   programas=["Desarrollo de software", "Diseño gráfico", "Mercadeo digital"], cesde="Antecedente de 2025: Cesde puede postularse como oferente en próximas convocatorias."),
]

# fuente exacta desde la historia enlazada, cuando existe
_snap = json.loads((pathlib.Path(__file__).resolve().parent.parent / "data" / "edicion-inicial.json").read_text(encoding="utf-8"))
_news = {n["id"]: n for n in _snap["news"]}
for m in movs:
    n = _news.get(m.get("newsId", ""))
    if n and n.get("fuentes") and m["fuente"]["url"].rstrip("/").count("/") <= 2:
        f = n["fuentes"][0]; m["fuente"] = dict(nombre=f["nombre"], url=f["url"])
        if m.get("nota", "").startswith("Ver la historia"): m.pop("nota")
        if not m["detalle"]: m["detalle"] = n.get("resumen", "")[:400]
out = dict(generado=HOY, fichas=fichas, movimientos=movs)
p = pathlib.Path(__file__).resolve().parent.parent / "data" / "competencia.json"
p.write_text(json.dumps(out, ensure_ascii=False, indent=1), encoding="utf-8")
print(len(fichas), "fichas ·", len(movs), "movimientos ·", p.stat().st_size // 1024, "KB")
