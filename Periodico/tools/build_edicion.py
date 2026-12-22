"""Genera data/edicion-inicial.json: la primera edición de Cesde Intelligence.

Todos los hallazgos se verificaron el 4 de diciembre de 2026 abriendo la fuente.
Donde una fuente no se pudo leer o la fecha no es absoluta, se dice en notaConfianza.
Ejecutar: python3 tools/build_edicion.py
"""
import json, pathlib, unicodedata

DET = "2026-12-04"

def F(nombre, url, tipo, fecha=None):
    d = {"nombre": nombre, "url": url, "tipo": tipo}
    if fecha:
        d["fecha"] = fecha
    return d

def C(impacto, competitiva, comercial, urgencia, pertinencia, novedad):
    return dict(impacto=impacto, competitiva=competitiva, comercial=comercial,
                urgencia=urgencia, pertinencia=pertinencia, novedad=novedad)

news = [
 dict(
  id="n-20261122-cupos-itm-pascual-colmayor",
  titular="ITM, Pascual Bravo y Colmayor abren cerca de 13.000 cupos gratuitos para 2027-1 en Medellín",
  subtitulo="Con Matrícula Cero cubriendo hasta el 100 % de la liquidación, la oferta pública cierra inscripciones el 6 y el 9 de diciembre, en plena temporada de matrícula de Cesde.",
  resumen="La Alcaldía de Medellín y Sapiencia anunciaron cerca de 13.000 cupos de primer semestre de 2027 en sus tres instituciones públicas: ITM 8.855, Colmayor 1.950 de pregrado y 190 de posgrado, Pascual Bravo más de 1.900. Matrícula Cero cubre hasta el 100 % de la matrícula.",
  categoria="competencia", naturaleza="movimiento", institucion="ITM, Pascual Bravo y Colmayor (Alcaldía de Medellín, Sapiencia)", competidorId="c-itm",
  territorio="Medellín", fechaEvento="2026-11-22", fechaPublicacion="2026-11-22", fechaDeteccion=DET,
  fuente="Alcaldía de Medellín", fuentes=[F("Alcaldía de Medellín · Sala de prensa (Sapiencia)", "https://www.medellin.gov.co/es/?p=592829", "Oficial", "2026-11-22")],
  criterios=C(85, 95, 85, 85, 75, 80), confianza="alta",
  contexto="Las tres instituciones universitarias del Distrito ofrecen técnica profesional, tecnología y pregrado. Para la población que cumple los requisitos de Sapiencia el costo de matrícula puede ser cero, lo que las convierte en la alternativa directa a un técnico laboral pagado.",
  descripcion="El comunicado del 22 de noviembre de 2026 anuncia cerca de 13.000 cupos para el primer semestre de 2027: 8.855 cupos nuevos en el ITM, 1.950 de pregrado y 190 de posgrado en Colmayor y más de 1.900 en el Pascual Bravo.\nMatrícula Cero cubre hasta el 100 % de la liquidación. Según la Alcaldía se han entregado 67.285 apoyos de 108.000 proyectados (62 %).\nCierres de inscripción: Colmayor el 25 de noviembre (ya cerró), Pascual Bravo el 6 de diciembre e ITM el 9 de diciembre de 2026.",
  antecedentes="La oferta pública de Medellín ha crecido cada semestre: la Alcaldía reportó 11.614 cupos para 2026-1. El ITM además lidera la Alianza Territorial de Formación Dual a la que se unió Cesde en octubre.",
  hechos=["Cerca de 13.000 cupos para 2027-1 en ITM, Pascual Bravo y Colmayor.", "ITM: 8.855 cupos nuevos.", "Matrícula Cero cubre hasta el 100 % de la liquidación.", "Pascual Bravo cierra el 6 de diciembre; ITM, el 9 de diciembre de 2026."],
  hipotesis=["Entre el 10 y el 20 de diciembre habrá aspirantes no admitidos o indecisos que todavía pueden empezar en enero o febrero.", "La gratuidad pública presiona a la baja la disposición a pagar en programas administrativos y de software, donde la oferta se cruza con la de Cesde."],
  impactoCesde="Es la competencia más directa de diciembre: los mismos jóvenes de Medellín y Bello eligen entre un cupo público gratuito y un técnico laboral de Cesde. Cesde no gana en precio, pero sí en tiempo: el Fast-track tarda un año y la Cohorte 2 del Técnico Regular empieza el 15 de febrero, cuando los resultados de admisión ya se conocen. También gana con Grupos Empresariales, que paga hasta un salario mínimo mientras se estudia, algo que un cupo gratuito no da.",
  oportunidades=["Campaña de segunda opción del 10 al 31 de diciembre para quienes no queden en ITM o Pascual Bravo: inicio el 15 de febrero, título en un año (Fast-track) o 3 semestres.", "Destacar Grupos Empresariales (estudiar con apoyo de hasta un salario mínimo) frente a la gratuidad sin ingreso.", "Preparar la ruta de continuidad técnico laboral → tecnología pública como argumento de complementariedad."],
  amenazas=["Canibalización en Asistente Administrativo, Desarrollo de Software y Contaduría, programas que también existen en tecnología pública.", "La percepción de que lo gratis equivale a mejor calidad reduce la conversión de los leads de pago."],
  acciones=["Mercadeo: lanzar antes del 9 de diciembre la pieza «¿Tu cupo no salió? Empieza en febrero» con segmentación Medellín y Bello.", "Comercial: priorizar la recontactación de leads de 2027-1 que declararon estar inscritos en una IES pública.", "Dirección: evaluar un precio o beca de cierre para Cohorte 2 y Fast-track."],
  areas=["Mercadeo", "Comercial", "Dirección"], cifra="13.000", cifraTexto="cupos públicos para 2027-1 en ITM, Pascual Bravo y Colmayor", imagen=None,
 ),
 dict(
  id="n-20261204-matricula-firme",
  titular="MinEducación anuncia «Matrícula FIRME», el reemplazo de la gratuidad en la educación superior pública",
  subtitulo="La ministra Ilva Myriam Hoyos dijo que el nuevo modelo dará más peso al mérito, la permanencia y la graduación. Aún no hay reglas, presupuesto ni régimen de transición.",
  resumen="El Ministerio de Educación anunció ante la red de instituciones técnicas y tecnológicas públicas (RedTTU) que la política de gratuidad dará paso a «Matrícula FIRME» (Florecimiento de la Inteligencia, Reflexividad, Mérito y Excelencia). Es un anuncio, no una norma: no se conocen requisitos de promedio, créditos ni transición.",
  categoria="reformas", naturaleza="regulatorio", estadoNorma="anuncio", institucion="Ministerio de Educación Nacional",
  territorio="Colombia", fechaEvento="", fechaPublicacion="2026-12-04", fechaDeteccion=DET,
  fuente="Publimetro", fuentes=[F("Publimetro", "https://www.publimetro.co/noticias/2026/12/04/se-acaba-la-matricula-cero-asi-funcionara-matricula-firme-el-nuevo-modelo-para-estudiar-en-universidades-publicas/", "Prensa", "2026-12-04"), F("Antioquia Amanece", "https://www.antioquiaamanece.com/matricula-firme-reemplazara-la-politica-de-gratuidad-en-la-educacion-superior-publica/", "Prensa", "2026-12-04"), F("IFM Noticias", "https://ifmnoticias.com/educacion/matricula-firme-reemplazara-la-gratuidad-universitaria-mineducacion-abre-mesa-te/", "Prensa")],
  criterios=C(80, 85, 75, 70, 85, 100), confianza="media",
  notaConfianza="Confirmado por varios medios el 4 dic 2026. No se leyó el comunicado oficial del Ministerio. La fecha exacta de la asamblea no aparece en las notas leídas.",
  contexto="La Ley 2307 de 2023 convirtió la gratuidad en la matrícula de las IES públicas en política de Estado para población vulnerable. El cambio de modelo debe encajar en esa ley, que obliga al Gobierno nacional a financiar la gratuidad.",
  descripcion="La ministra Ilva Myriam Hoyos Castañeda hizo el anuncio en una asamblea extraordinaria de la RedTTU, con el viceministro Diego Fernando Hernández Losada.\nSegún la cobertura, el foco seguirá en estudiantes vulnerables, pero con más peso en el rendimiento académico, la permanencia y la graduación. Se acordó una mesa técnica permanente con los rectores de las instituciones técnicas y tecnológicas públicas, liderada por el Viceministerio de Educación Superior.\nNo se publicaron la fecha de entrada en vigor, el presupuesto, los umbrales de rendimiento ni el régimen de transición. Publimetro cita el artículo 123 de la Ley 2294 de 2023, que protege a quienes ya tienen el beneficio.",
  antecedentes="Medellín tiene además su propio programa municipal, Matrícula Cero, administrado por Sapiencia (67.285 apoyos entregados en 2026). El anuncio nacional no menciona los programas municipales.",
  hechos=["Anuncio de la ministra de Educación ante la RedTTU.", "Mesa técnica permanente con rectores de ITTU.", "Sin reglas, presupuesto ni transición publicados al 4 dic 2026."],
  hipotesis=["Si la gratuidad nacional exige mérito o rendimiento, parte de los aspirantes de estratos 1 a 3 con bajo desempeño académico podría quedar por fuera de la educación superior pública gratuita.", "Ese grupo es público natural del técnico laboral con beca Comfama o Grupos Empresariales.", "La gratuidad municipal de Medellín podría mantenerse y amortiguar el efecto en la ciudad."],
  impactoCesde="Si el cambio avanza, lo gratis deja de ser universal para los vulnerables. Eso le da espacio a la ETDH con apoyo económico: las becas Cesde–Comfama, el crédito ICETEX para formación para el trabajo y Grupos Empresariales. La ventana no es inmediata: es un anuncio sin reglas, y la gratuidad de Medellín (Sapiencia) es un programa distinto.",
  oportunidades=["Preparar mensajes de «ruta segura» para quienes pierdan la gratuidad: técnico laboral en un año con beca o patrocinio empresarial.", "Ofrecer a la RedTTU o a las ITTU convenios de articulación (técnico laboral → tecnología) para estudiantes que necesiten nivelación."],
  amenazas=["Si las ITTU pierden matrícula gratuita, podrían crear ofertas cortas o de extensión que compitan con los técnicos laborales."],
  acciones=["Dirección y Comercial: seguir la mesa técnica y el texto oficial antes de cambiar mensajes públicos.", "Mercadeo: no usar el tema en campañas hasta que haya reglas oficiales, para evitar desinformar.", "Innovación: modelar cuántos leads de 2027-2 provienen de aspirantes a IES públicas con gratuidad."],
  areas=["Dirección", "Comercial", "Mercadeo"], cifra="FIRME", cifraTexto="el modelo que reemplazaría la gratuidad pública", imagen=None,
 ),
 dict(
  id="n-20261117-sena-estrategia-dios",
  titular="El Gobierno lanza la estrategia D.I.O.S. para transformar el SENA entre 2027 y 2030",
  subtitulo="El presidente Abelardo de la Espriella pidió revisar qué programas dan resultados y acercar el SENA a las empresas, con énfasis en IA, datos y automatización.",
  resumen="La Presidencia presentó en Barranquilla una hoja de ruta para modernizar el SENA con cuatro ejes: digital, innovación, oferta pertinente y sostenibilidad. Incluye revisar los contenidos académicos, más participación empresarial en la formación de aprendices y formación continua para trabajadores.",
  categoria="competencia", naturaleza="movimiento", institucion="SENA · Presidencia de la República", competidorId="c-sena",
  territorio="Colombia", fechaEvento="2026-11-17", fechaPublicacion="2026-11-17", fechaDeteccion=DET,
  fuente="El Espectador", fuentes=[F("Presidencia de la República", "https://www.presidencia.gov.co/prensa/Paginas/Presidente-De-La-Espriella-lanzo-estrategia-para-transformar-el-SENA-y-adaptarlo-a-las-necesidades-del-pais-20261117.aspx", "Oficial", "2026-11-17"), F("El Espectador", "https://www.elespectador.com/educacion/abelardo-de-la-espriella-anuncia-cambios-en-el-sena-estas-son-las-claves-de-su-propuesta/", "Prensa"), F("Q'hubo Medellín", "https://qhubomedellin.com/actualidad/local/abelardo-de-la-espriella-estrategia-para-modernizar-el-sena-JC43724418", "Prensa"), F("Café Político", "https://cafepolitico.com.co/estrategia-dios-sena-abelardo-de-la-espriella/nacional/", "Prensa")],
  criterios=C(80, 90, 70, 60, 85, 85), confianza="media",
  notaConfianza="La página de Presidencia no entregó contenido legible al verificar; los hechos provienen de varios medios coincidentes. La inversión de formación continua aparece en un solo reporte.",
  contexto="El SENA es el mayor oferente gratuito de formación técnica del país y el principal referente de contrato de aprendizaje, el mismo terreno de Grupos Empresariales de Cesde.",
  descripcion="El 17 de noviembre de 2026 el presidente Abelardo de la Espriella presentó la estrategia D.I.O.S. (Digital, Innovación, Oferta y Sostenibilidad, según Presidencia; otros medios la expanden como Digitalización, Innovación, Oferta pertinente y Sostenibilidad).\nEl eje digital contempla nuevas herramientas de enseñanza y más formación en sistemas automatizados, análisis de datos e inteligencia artificial. Pidió a la dirección del SENA revisar qué programas dan resultados y cuáles deben actualizarse, y más participación de las empresas en la formación de aprendices.\nUn reporte menciona 34.140 millones de pesos para formación continua de 75.115 trabajadores. Café Político ubica la hoja de ruta en el periodo 2027-2030.",
  antecedentes="La reforma laboral (Ley 2466 de 2025) reforzó el contrato de aprendizaje: el aprendiz recibe 75 % del salario mínimo en etapa lectiva y 100 % en etapa productiva.",
  hechos=["Lanzamiento el 17 de noviembre de 2026.", "Cuatro ejes con énfasis en IA, datos y automatización.", "Revisión de la pertinencia de los programas del SENA."],
  hipotesis=["Un SENA más alineado con las empresas competiría más fuerte por los cupos de aprendices que hoy llenan los Grupos Empresariales.", "La revisión de programas podría cerrar ofertas de baja empleabilidad y dejar nichos para la ETDH privada."],
  impactoCesde="El SENA subirá la vara justo donde Cesde se diferencia: empleabilidad, empresas y tecnología. Si el SENA pone en el centro la IA y la participación empresarial, la promesa de Cesde de técnica con IA, inglés para el trabajo y patrocinio empresarial necesita pruebas visibles, como las cifras de empleabilidad y los casos de formación dual con el Metro de Medellín.",
  oportunidades=["Posicionar a Cesde ante las empresas como aliado más ágil que el SENA para cubrir la cuota de aprendices con programas a la medida.", "Mapear qué programas del SENA en Antioquia se cierran o rediseñan para ocupar esos nichos."],
  amenazas=["Un SENA modernizado y gratuito compite directamente en Desarrollo de Software, Logística y Electromecánica.", "Las empresas podrían preferir aprendices SENA si el SENA mejora su intermediación."],
  acciones=["Innovación: crear una matriz de programas SENA Antioquia frente a Cesde y actualizarla cada trimestre.", "Comercial (empresas): preparar un argumento de valor frente al SENA para la renovación de convenios de Grupos Empresariales en 2027."],
  areas=["Dirección", "Comercial", "Innovación"], cifra="2027–30", cifraTexto="horizonte de la estrategia D.I.O.S. para el SENA", imagen=None,
 ),
 dict(
  id="n-20261126-sena-convocatoria-2027",
  titular="El SENA abrió su primera convocatoria 2027 con inscripciones gratuitas hasta el 2 de diciembre",
  subtitulo="La formación titulada (técnicos, tecnólogos y operarios) arranca en enero de 2027. Los resultados llegarán en plena temporada de matrículas de Cesde.",
  resumen="El SENA abrió del 26 de noviembre al 2 de diciembre de 2026 las inscripciones de su I Convocatoria de formación presencial y a distancia 2027, en betowa.sena.edu.co. En Caldas, por ejemplo, ofreció 1.125 cupos. La formación empieza en enero de 2027.",
  categoria="competencia", naturaleza="movimiento", institucion="SENA", competidorId="c-sena",
  territorio="Colombia", fechaEvento="2026-11-26", fechaPublicacion="2026-11-26", fechaDeteccion=DET,
  fuente="La Patria", fuentes=[F("La Patria", "https://www.lapatria.com/educacion/oportunidad-educativa-para-el-2027-asi-puede-asegurar-su-cupo-de-estudio", "Prensa", "2026-11-26"), F("SENA · Sala de prensa (Arauca)", "https://www.sena.edu.co/sala-de-prensa/noticias/arauca-llego-el-momento-de-formarte-sena-abre-475-cupos-en-su-i-convocatoria-de-formacion-presencial-y-a-distancia-2027", "Oficial")],
  criterios=C(75, 90, 85, 80, 70, 70), confianza="media",
  notaConfianza="Fechas confirmadas en La Patria. La página del SENA no entregó contenido al verificar. Una cifra nacional de más de 60.000 cupos circula en sitios no oficiales y no se incluye.",
  contexto="El SENA es gratuito y su convocatoria de fin de año coincide con la matrícula de Cesde para 2027-1, que empezó el 20 de octubre para estudiantes nuevos.",
  descripcion="Las inscripciones gratuitas se hicieron del 26 de noviembre al 2 de diciembre de 2026 en betowa.sena.edu.co. La oferta incluye programas tecnológicos, técnicos y de operario.\nLa Patria reporta 1.125 cupos en Caldas (Manizales, La Dorada, Chinchiná, Samaná y Viterbo). La formación empieza en enero de 2027.",
  antecedentes="El SENA anunció en paralelo su Banco de Instructores 2027 y la estrategia D.I.O.S. de modernización.",
  hechos=["Inscripciones del 26 nov al 2 dic de 2026.", "Formación gratuita con inicio en enero de 2027."],
  hipotesis=["Los resultados de selección se conocerán en diciembre: los no seleccionados son un público caliente para Cesde.", "El SENA no publica todos los cupos de Antioquia en la misma nota: conviene revisar la regional."],
  impactoCesde="Los jóvenes que no queden en el SENA en diciembre ya decidieron estudiar un técnico en 2027 y no tienen cupo. El Fast-track y la Cohorte 2 de Cesde empiezan el 15 de febrero, a tiempo para absorberlos.",
  oportunidades=["Campaña de recuperación en diciembre y enero dirigida a no seleccionados del SENA: mismo nivel técnico, inicio el 15 de febrero, acompañamiento a empleo.", "Ofrecer orientación vocacional gratuita en sedes durante la publicación de resultados."],
  amenazas=["Los cupos gratuitos del SENA en Administración, Logística y Software capturan parte de la demanda de enero."],
  acciones=["Mercadeo: activar pauta con palabras clave sobre resultados del SENA y Betowa del 10 de diciembre al 15 de enero.", "Comercial: guion de llamada para quienes digan que esperan el resultado del SENA."],
  areas=["Mercadeo", "Comercial"], cifra="Gratis", cifraTexto="SENA 2027-1: inscripción del 26 nov al 2 dic, clases en enero", imagen=None,
 ),
 dict(
  id="n-20261119-becas-jovenes-palante",
  titular="La Gobernación abre 3.000 becas para técnicos laborales en 160 programas fuera del Valle de Aburrá",
  subtitulo="Becas Jóvenes Pa'Lante cubre el 100 % de la matrícula y da hasta $530.000 de apoyo. Excluye a residentes de Medellín, Bello, Envigado, Sabaneta, Itagüí y La Estrella.",
  resumen="La Gobernación de Antioquia abrió una nueva convocatoria de Becas Jóvenes Pa'Lante: 160 programas de formación en 60 municipios, matrícula completa y apoyo económico de hasta $530.000, con una inversión de 6.000 millones de pesos. Pide estratos 1 a 3, grado noveno, Sisbén y no tener título técnico, tecnológico o profesional.",
  categoria="oportunidades", naturaleza="oportunidad", institucion="Gobernación de Antioquia",
  territorio="Antioquia", fechaEvento="2026-11-19", fechaPublicacion="2026-11-19", fechaDeteccion=DET,
  fuente="El Colombiano", fuentes=[F("El Colombiano", "https://www.elcolombiano.com/antioquia/becas-jovenes-pa-lante-gobernacion-antioquia-requisitos-subsidio-GN43822675", "Prensa", "2026-11-19"), F("Teleantioquia", "https://www.teleantioquia.co/estilo-de-vida/quiere-estudiar-gratis-en-antioquia-hay-3-000-becas-y-un-apoyo-economico-de-hasta-530-000-627773", "Prensa")],
  criterios=C(85, 60, 90, 85, 90, 85), confianza="alta",
  notaConfianza="La cifra de 3.000 becas aparece en el titular de El Colombiano y en Teleantioquia. El cierre del 20 de enero de 2027 solo aparece en un agregador y no se confirmó. No se verificó si Cesde es institución oferente.",
  contexto="Es la tercera convocatoria del programa: la primera matriculó 5.100 jóvenes y la segunda 6.128, según El Colombiano.",
  descripcion="La Gobernación invierte 6.000 millones de pesos en 160 programas de formación técnica laboral en 60 municipios. El beneficio cubre el 100 % de la matrícula y un apoyo económico de hasta $530.000.\nRequisitos: estratos 1, 2 o 3, grado noveno aprobado, registro en el Sisbén y no tener título técnico, tecnológico o profesional. No pueden aplicar residentes de Medellín, Bello, Envigado, Sabaneta, Itagüí y La Estrella.",
  antecedentes="En 2025 el programa ofreció 5.700 becas, con la Corporación Gilberto Echeverri Mejía como operadora.",
  hechos=["160 programas en 60 municipios.", "100 % de la matrícula y apoyo de hasta $530.000.", "Excluye seis municipios del Valle de Aburrá, entre ellos Medellín y Bello."],
  hipotesis=["Las sedes de Rionegro y Apartadó atienden municipios elegibles; si Cesde es oferente, es demanda financiada para esas sedes.", "Si Cesde no es oferente, otras ETDH regionales captarán esa demanda con matrícula gratis."],
  impactoCesde="Es dinero público para pagar técnicos laborales exactamente en los territorios donde Cesde tiene sedes fuera del área metropolitana: Rionegro (5 programas) y Apartadó (Seguridad Laboral y Comercio Internacional). Bello queda por fuera. Lo primero es confirmar si Cesde está en el banco de oferentes; si no, es una amenaza regional.",
  oportunidades=["Confirmar con la Gobernación u operador si los programas de Cesde Rionegro y Apartadó son elegibles y comunicarlo antes del cierre.", "Campaña en Oriente y Urabá: «Estudia gratis tu técnico en Cesde con Becas Pa'Lante», si se confirma la elegibilidad."],
  amenazas=["ETDH regionales con becas del 100 % compiten por el mismo público en Rionegro y Apartadó."],
  acciones=["Dirección: confirmar esta semana la condición de Cesde como oferente del programa.", "Mercadeo regional: preparar piezas para Rionegro y Apartadó condicionadas a esa confirmación."],
  areas=["Dirección", "Mercadeo", "Comercial"], cifra="3.000", cifraTexto="becas de técnico laboral en Antioquia, con apoyo de hasta $530.000", imagen=None,
 ),
 dict(
  id="n-20261103-icetex-credito-etdh-2027",
  titular="El ICETEX reabre crédito para 2027-1 e incluye formación para el trabajo: 30 % durante el programa y 70 % al certificarse",
  subtitulo="La convocatoria «Tu talento hace el milagro» abrió el 3 de noviembre con 15.000 cupos nuevos y una meta de 25.000 créditos en 2027.",
  resumen="El ICETEX abrió el 3 de noviembre su convocatoria 2027-1 con 15.000 nuevos beneficiarios y meta de 25.000 en el año. El Observatorio de la Universidad Colombiana reporta una línea para formación para el trabajo (ETDH) en la que el estudiante paga el 30 % durante la formación y el 70 % después de certificarse.",
  categoria="mercado", naturaleza="oportunidad", institucion="ICETEX",
  territorio="Colombia", fechaEvento="2026-11-03", fechaPublicacion="2026-11-03", fechaDeteccion=DET,
  fuente="El Observatorio de la Universidad Colombiana", fuentes=[F("El Observatorio de la Universidad Colombiana", "https://www.universidad.edu.co/icetex-comienza-a-recuperar-su-apoyo-a-estudiantes-de-ies-privadas-tambien-lo-hara-para-formacion-para-el-trabajo/", "Prensa especializada", "2026-11-03"), F("ICETEX · comunicado", "https://web.icetex.gov.co/es/-/icetex-abre-convocatoria-financiar-educacion-superior-15000-nuevos-estudiantes-en-primer-semestre-2027", "Oficial", "2026-10-29"), F("Portafolio", "https://www.portafolio.co/economia/gobierno/icetex-proyecta-entregar-25-000-creditos-educativos-en-2027-y-abrira-convocatoria-desde-el-3-de-noviembre-505488", "Prensa", "2026-10-31")],
  criterios=C(85, 55, 90, 70, 90, 60), confianza="media",
  notaConfianza="La convocatoria y sus cifras están en el comunicado oficial. Las condiciones de la línea ETDH provienen de un medio especializado; no se encontraron en el portal del ICETEX al verificar.",
  contexto="La suspensión de subsidios a la tasa en junio de 2025 afectó 131.166 créditos y la colocación cayó a cerca de 6.000 nuevos créditos en el segundo semestre de 2025, según el Observatorio.",
  descripcion="El ICETEX anunció el 29 de octubre de 2026 en Bucaramanga, con el vicepresidente José Manuel Restrepo, la convocatoria «Tu talento hace el milagro», abierta desde el 3 de noviembre.\nMeta: 15.000 nuevos beneficiarios en 2027-1 y 25.000 en el año. La línea Gente Milagro cobra IPC + 7 puntos, con 30 % pagado durante los estudios y 70 % después. Unos 95.000 beneficiarios pueden renovar hasta el 26 de febrero de 2027.\nSegún el Observatorio, la línea para formación para el trabajo replica el esquema: 30 % durante la formación y 70 % tras la certificación.",
  antecedentes="En convocatorias anteriores el ICETEX financió técnicos laborales con topes de matrícula y plazos de pago de hasta una vez y media la duración del programa.",
  hechos=["Convocatoria 2027-1 abierta desde el 3 de noviembre de 2026.", "15.000 cupos nuevos en 2027-1; 25.000 en 2027.", "Gente Milagro: IPC + 7, 30 % durante y 70 % después."],
  hipotesis=["Si la línea ETDH aplica a técnicos laborales de Cesde, reduce la barrera de pago de contado del Técnico Regular."],
  impactoCesde="Cesde ya ofrece crédito con Comfama, cesantías y pago en dos cuotas en Grupos Empresariales. Una línea ICETEX con 70 % pagadero después de certificarse añade un argumento de financiación que hoy no aparece en la página de opciones de pago.",
  oportunidades=["Verificar si Cesde está habilitada para la línea ETDH del ICETEX 2027-1 y sumarla a «Opciones de pago».", "Mensaje de captación: «Paga el 70 % cuando ya estés certificado»."],
  amenazas=["El crédito ICETEX también financia tecnologías y pregrados privados que compiten por el mismo aspirante."],
  acciones=["Comercial: confirmar con el ICETEX las condiciones vigentes de la línea ETDH y la elegibilidad de los programas de Cesde.", "Mercadeo: actualizar la página de opciones de pago si se confirma."],
  areas=["Comercial", "Mercadeo"], cifra="30/70", cifraTexto="ICETEX formación para el trabajo: 30 % durante, 70 % al certificarse", imagen=None,
 ),
 dict(
  id="n-20261127-cesde-informe-empleabilidad",
  titular="Cesde publica su Informe de Empleabilidad 2025: 6 de cada 10 egresados ya trabajan",
  subtitulo="La cifra encabeza ahora la home de cesde.edu.co. Es menor que el 85 % que Cesde comunicó para 2022 y que el 80 % que se fija como meta la alianza de formación dual.",
  resumen="Cesde publicó el 27 de noviembre su Informe de Empleabilidad 2025, con el titular «6 de cada 10 egresados de Cesde ya trabajan». En junio había reportado que el 66 % de los becarios Cesde–Comfama se conectó con un empleo en su primer año.",
  categoria="empleabilidad", naturaleza="oportunidad", institucion="Cesde",
  territorio="Antioquia", fechaEvento="2026-11-27", fechaPublicacion="2026-11-27", fechaDeteccion=DET,
  fuente="Cesde", fuentes=[F("Cesde · Noticias", "https://cesde.edu.co/noticias/informe-de-empleabilidad-2025-6-de-cada-10-egresados-de-cesde-ya-trabajan/", "Institucional", "2026-11-27"), F("Cesde · 2023: 85 % encontró trabajo en 2022", "https://cesde.edu.co/noticias/cesde-lider-en-empleabilidad-y-exito-para-sus-egresados-un-85-encontro-trabajo-en-2022/", "Institucional", "2023-07-31"), F("Cesde · 66 % de becarios Cesde–Comfama", "https://cesde.edu.co/noticias/66-de-los-estudiantes-de-las-becas-cesde-comfama-se-conecto-con-un-empleo-durante-el-primer-ano-despues-de-graduarse-hay-disponibles-mas-de-1-000-nuevas-becas/", "Institucional", "2026-06-10")],
  criterios=C(85, 75, 85, 60, 90, 85), confianza="alta",
  notaConfianza="Cifra tomada del titular publicado por Cesde. No se revisó la metodología del informe: las cifras de 2022, 2025 y de becarios pueden medir cosas distintas.",
  contexto="La empleabilidad es el centro de la propuesta «Técnica + Humanismo». El SENA, la alianza de formación dual (meta 80 %) y las IES públicas también usan la empleabilidad como argumento.",
  descripcion="El 27 de noviembre de 2026 Cesde publicó su Informe de Empleabilidad 2025 con el titular «6 de cada 10 egresados de Cesde ya trabajan». La cifra se destaca en la home del sitio.\nEl 10 de junio de 2026 Cesde había informado que el 66 % de los becarios Cesde–Comfama se conectó con un empleo durante el primer año tras graduarse. En julio de 2023 comunicó que el 85 % de sus egresados encontró trabajo en 2022.",
  antecedentes="Cesde reporta más de 5.100 jóvenes beneficiados y más de 420 empresas aliadas en Grupos Empresariales.",
  hechos=["Informe publicado el 27 nov 2026: 6 de cada 10 egresados trabajan.", "66 % de becarios Cesde–Comfama conectados con empleo (jun 2026).", "85 % comunicado para 2022 (jul 2023)."],
  hipotesis=["La diferencia frente al 85 % puede deberse a cambios de metodología, de cohorte o del mercado laboral (el desempleo nacional subió a 8,4 % en octubre).", "Competidores con cifras más altas podrían usar la comparación en su contra."],
  impactoCesde="Es el activo de marketing más valioso del cierre de año, pero hay que blindarlo: el mercado verá un 60 % frente al 85 % que Cesde comunicó antes y al 80 % que promete la alianza dual. Mercadeo y Dirección deben poder explicar la metodología y segmentar el dato (por ejemplo, Grupos Empresariales frente a Técnico Regular) antes de que lo haga un tercero.",
  oportunidades=["Publicar la empleabilidad por programa y por modalidad (Grupos Empresariales frente a Técnico Regular) para mostrar los segmentos más fuertes.", "Usar testimonios de egresados empleados en la campaña de cierre 2027-1."],
  amenazas=["Una lectura de «Cesde bajó su empleabilidad» si se compara sin contexto con el 85 % de 2022."],
  acciones=["Dirección: preparar una nota metodológica pública del informe.", "Mercadeo: usar el dato acompañado de su definición (qué cuenta como trabajar y cuándo se mide)."],
  areas=["Dirección", "Mercadeo"], cifra="6 de 10", cifraTexto="egresados de Cesde ya trabajan (Informe 2025)", imagen=None,
 ),
 dict(
  id="n-20261204-mensajes-captacion-2027",
  titular="«Gratis» domina la captación 2027-1; Cesde responde con empleabilidad, referidos y patrocinio empresarial",
  subtitulo="Lectura de los mensajes públicos de captación de noviembre: la oferta pública y las becas hablan de costo cero, Cesde habla de empleo y de estudiar con salario.",
  resumen="Revisión de los mensajes publicados en noviembre de 2026. Alcaldía y Sapiencia promueven cupos con Matrícula Cero «hasta el 100 %». La Gobernación ofrece matrícula completa y $530.000. El SENA convoca con inscripción gratuita y el ICETEX con «Tu talento hace el milagro». Cesde lleva en su home «6 de cada 10» empleados, referidos con premios, crédito y Grupos Empresariales con hasta un salario mínimo.",
  categoria="marketing", naturaleza="tendencia", institucion="Varias (competidores y Cesde)",
  territorio="Antioquia", fechaEvento="2026-11-30", fechaPublicacion="2026-12-04", fechaDeteccion=DET,
  fuente="Análisis Cesde Intelligence", fuentes=[F("Cesde · home (campaña matrículas 2027-1)", "https://cesde.edu.co/", "Institucional", "2026-12-04"), F("Cesde · Grupos Empresariales", "https://cesde.edu.co/empresas/", "Institucional", "2026-12-04"), F("Alcaldía de Medellín · cupos 2027-1", "https://www.medellin.gov.co/es/?p=592829", "Oficial", "2026-11-22"), F("El Colombiano · Becas Pa'Lante", "https://www.elcolombiano.com/antioquia/becas-jovenes-pa-lante-gobernacion-antioquia-requisitos-subsidio-GN43822675", "Prensa", "2026-11-19"), F("ICETEX · Tu talento hace el milagro", "https://web.icetex.gov.co/es/-/icetex-abre-convocatoria-financiar-educacion-superior-15000-nuevos-estudiantes-en-primer-semestre-2027", "Oficial", "2026-10-29")],
  criterios=C(80, 85, 85, 75, 60, 70), confianza="alta",
  notaConfianza="Los mensajes son textuales de las páginas citadas. La lectura estratégica es interpretación. No hubo acceso a Meta Ad Library ni a Google Trends: no hay datos de inversión, alcance ni conversión.",
  contexto="La matrícula de nuevos de Cesde para 2027-1 abrió el 20 de octubre y las clases empiezan el 25 de enero (Cohorte 1) y el 15 de febrero (Cohorte 2 y Fast-track).",
  descripcion="Mensajes observados en las páginas públicas: Alcaldía y Sapiencia, «cerca de 13.000 cupos» con Matrícula Cero que cubre «hasta el 100 %» y «últimas semanas de inscripción». Gobernación, «100 % de la matrícula» y apoyo de hasta $530.000. SENA, inscripción gratuita. ICETEX, «Tu talento hace el milagro».\nCesde, en su home: «Técnica + Humanismo», «6 de cada 10» empleabilidad, «Refiere en formación y gana premios», crédito y financiación, y Grupos Empresariales («Estudia · Trabaja · Conecta») con apoyo de hasta un salario mínimo y más de 1.200 oportunidades.",
  antecedentes="La home de Cesde todavía muestra el calendario 2026-2 (inicios del 22 de junio y 21 de julio) junto a la campaña 2027-1.",
  hechos=["La oferta pública y las becas comunican costo cero.", "Cesde comunica empleabilidad, financiación, referidos y Grupos Empresariales.", "La home de Cesde muestra un calendario 2026-2 desactualizado."],
  hipotesis=["En diciembre el diferencial con más fuerza frente a «gratis» es «estudia y gana»: Grupos Empresariales.", "El calendario desactualizado puede confundir a aspirantes que comparan fechas de inicio."],
  impactoCesde="Cesde no puede ganar la conversación del precio. Sí puede ganar la del ingreso y el tiempo: estudiar con apoyo de hasta un salario mínimo, terminar en un año y salir con empleo. Hoy esos mensajes conviven con un calendario 2026-2 visible en la home, que resta credibilidad en plena campaña.",
  oportunidades=["Poner Grupos Empresariales como mensaje principal de diciembre: «Estudia y gana hasta un salario mínimo».", "Contrastar tiempos: técnico laboral Fast-track en un año frente a tecnologías de tres años."],
  amenazas=["Competir con descuentos sin un mensaje de valor erosiona el margen sin mover la decisión."],
  acciones=["Mercadeo digital: actualizar hoy el bloque de calendario de la home a 2027-1 (25 ene y 15 feb).", "Mercadeo: probar en A/B el mensaje «estudia y gana» frente a «6 de cada 10 trabajan» en pauta de diciembre.", "Innovación: habilitar acceso a Meta Ad Library y Google Trends para medir la competencia publicitaria."],
  areas=["Mercadeo", "Comercial"], cifra="Gratis", cifraTexto="el mensaje que domina la captación pública 2027-1", imagen=None,
 ),
 dict(
  id="n-20261130-dane-desempleo-octubre",
  titular="El desempleo sube a 8,4 % en octubre y el país pierde 325.000 empleos; Medellín resiste con 7,4 %",
  subtitulo="La tasa de ocupación cae a 58,1 % y la desocupación de mujeres llega a 11,1 %. Medellín y Bogotá tienen la menor tasa de las 23 ciudades.",
  resumen="El DANE reportó el 30 de noviembre una desocupación de 8,4 % en octubre de 2026, frente a 8,2 % un año antes, con 325.000 ocupados menos. En el trimestre agosto–octubre, Medellín y Bogotá registraron la tasa más baja: 7,4 %.",
  categoria="empleabilidad", naturaleza="amenaza", institucion="DANE",
  territorio="Colombia", fechaEvento="2026-11-30", fechaPublicacion="2026-11-30", fechaDeteccion=DET,
  fuente="Portafolio", fuentes=[F("Portafolio", "https://www.portafolio.co/economia/desempleo-en-colombia-en-octubre-del-2026-volvio-a-subir-y-se-ubico-en-8-4-segun-el-dane-507382", "Prensa", "2026-11-30"), F("Minuto30", "https://www.minuto30.com/desempleo-colombia-octubre-dane-medellin/1736279/", "Prensa", "2026-11-30")],
  criterios=C(65, 30, 60, 50, 80, 85), confianza="alta",
  notaConfianza="Cifras del DANE reportadas por dos medios coincidentes; no se consultó el boletín original. La desocupación juvenil por ciudad no viene en la presentación de octubre.",
  contexto="Medellín reportó 14,4 % de desocupación juvenil en el trimestre junio–agosto de 2026 (último dato por ciudad citado en prensa, no verificado en esta corrida).",
  descripcion="Desocupación nacional de octubre de 2026: 8,4 % (8,2 % en octubre de 2025; 8,0 % en septiembre). Ocupados: 24,045 millones frente a 24,370 millones un año antes.\nTasa global de participación 63,4 % (65 %) y tasa de ocupación 58,1 % (59,7 %). Informalidad nacional 54,3 %. Desocupación de mujeres 11,1 % y de hombres 6,4 %.\nEn el trimestre agosto–octubre, Bogotá y Medellín tuvieron la menor desocupación (7,4 %) y Quibdó la mayor (23,2 %).",
  antecedentes="El año pasado el salario mínimo subió 23 %, según el Gobierno; la negociación de 2027 está en curso.",
  hechos=["Desocupación nacional de 8,4 % en octubre.", "325.000 ocupados menos que hace un año.", "Medellín: 7,4 % en agosto–octubre."],
  hipotesis=["Un mercado laboral más débil hace más difícil sostener cifras altas de empleabilidad de egresados en 2027.", "También empuja a jóvenes y adultos a formarse para mejorar su empleabilidad."],
  impactoCesde="La promesa central de Cesde (formación conectada con el empleo) se vuelve más valiosa y más difícil de cumplir a la vez. Conviene reforzar la intermediación laboral y las empresas aliadas, y mostrar a Medellín como el mercado más resistente del país.",
  oportunidades=["Mensaje para adultos desempleados: recualificación corta (Fast-track, microcredenciales).", "Usar «Medellín tiene el menor desempleo del país» para conectar la formación con la economía local."],
  amenazas=["Menos vacantes de primer empleo en 2027 presionan la cifra de empleabilidad del próximo informe."],
  acciones=["Empleabilidad: ampliar la base de empresas que contratan egresados en el primer semestre de 2027.", "Innovación: seguir mes a mes la desocupación juvenil de Medellín en los anexos del DANE."],
  areas=["Dirección", "Comercial"], cifra="8,4 %", cifraTexto="desempleo nacional en octubre de 2026 (DANE)", imagen=None,
 ),
 dict(
  id="n-20261127-salario-minimo-2027",
  titular="Salario mínimo 2027: propuestas el 10 de diciembre y acuerdo buscado para mediados de mes",
  subtitulo="La cifra que salga mueve el costo de los aprendices y el apoyo de Grupos Empresariales, que paga hasta un salario mínimo.",
  resumen="El Gobierno conocerá las propuestas de trabajadores y empresarios el 10 de diciembre y busca cerrar el acuerdo a mediados de mes. El salario mínimo de 2026 es $1.750.905. El año pasado se decretó un alza de 23 %.",
  categoria="reformas", naturaleza="regulatorio", estadoNorma="proyecto", institucion="Ministerio del Trabajo · Comisión de Concertación",
  territorio="Colombia", fechaEvento="2026-12-10", fechaPublicacion="2026-11-27", fechaDeteccion=DET,
  fuente="Portafolio", fuentes=[F("Portafolio", "https://www.portafolio.co/economia/gobierno/salario-minimo-2027-el-gobierno-apunta-a-cerrar-acuerdo-a-mitad-de-diciembre-507288", "Prensa", "2026-11-27"), F("Infobae · cronograma", "https://www.infobae.com/colombia/2026/11/18/salario-minimo-del-2027-este-es-el-cronograma-de-las-negociaciones-entre-el-gobierno-los-gremios-y-las-centrales-obreras/", "Prensa", "2026-11-18")],
  criterios=C(75, 40, 80, 75, 60, 80), confianza="alta",
  notaConfianza="Fechas del proceso confirmadas en Portafolio. La fecha del acontecimiento es la presentación de propuestas (futura). Las propuestas de las partes publicadas por otros medios no coinciden entre sí y no se incluyen.",
  contexto="Con la Ley 2466 de 2025 el aprendiz recibe 75 % del salario mínimo en etapa lectiva y 100 % en etapa productiva. Grupos Empresariales de Cesde ofrece hasta un salario mínimo con prestaciones de ley.",
  descripcion="El Gobierno recibirá las propuestas el 10 de diciembre y busca un acuerdo a más tardar a mediados de mes. Si la Comisión de Concertación no llega a consenso, el Gobierno fija el aumento por decreto antes de que termine el año.\nLa ministra del Trabajo, Natalia López, dijo que el alza de 23 % del año pasado benefició a unos 2,9 millones de trabajadores. La mesa suma invitados como trabajadoras domésticas, recicladores y repartidores de plataformas.",
  antecedentes="Salario mínimo 2026: $1.750.905 sin auxilio de transporte.",
  hechos=["Propuestas: 10 de diciembre de 2026.", "Meta de acuerdo: mediados de diciembre.", "Alza del año anterior: 23 %."],
  hipotesis=["Un alza alta encarece cada aprendiz y puede frenar la apertura de nuevos cupos patrocinados en 2027.", "También eleva el valor percibido de «estudiar con un salario mínimo»."],
  impactoCesde="Afecta las dos puntas de Grupos Empresariales: el costo para la empresa patrocinadora y el atractivo para el estudiante. También toca las tarifas 2027 de Cesde y su nómina docente.",
  oportunidades=["Comunicar a las empresas el costo total del aprendiz frente a monetizar la cuota (1,5 salarios mínimos por aprendiz no contratado)."],
  amenazas=["Empresas que reduzcan o monetizan cuotas de aprendices en 2027."],
  acciones=["Comercial (empresas): simular el costo 2027 de un aprendiz con tres escenarios de alza y llevarlo a los aliados en enero.", "Dirección financiera: ajustar tarifas 2027 una vez se conozca el decreto."],
  areas=["Comercial", "Dirección"], cifra="10 dic", cifraTexto="presentación de propuestas del salario mínimo 2027", imagen=None,
 ),
 dict(
  id="n-20261028-alianza-formacion-dual",
  titular="Medellín firma la alianza de formación dual para 40.000 estudiantes; Cesde se suma",
  subtitulo="Alcaldía, Cámara de Comercio, ITM y Proantioquia lideran la iniciativa. El 61 % de los empleadores dice no encontrar el talento que necesita.",
  resumen="La Alianza Territorial para el Cierre de Brechas de Talento Humano y la Formación Dual busca formar 40.000 estudiantes con empresas coformadoras. Cesde anunció su adhesión el 30 de octubre. Las metas publicadas difieren entre fuentes: 200 empresas en 6 años, según la Alcaldía, o 300 en el primer año, según Proantioquia.",
  categoria="oportunidades", naturaleza="oportunidad", institucion="Alcaldía de Medellín · Cámara de Comercio · ITM · Proantioquia",
  territorio="Antioquia", fechaEvento="2026-10-28", fechaPublicacion="2026-11-02", fechaDeteccion=DET,
  fuente="El Colombiano (columna de Proantioquia)", fuentes=[F("Alcaldía de Medellín", "https://www.medellin.gov.co/es/sala-de-prensa/noticias/la-alcaldia-de-medellin-se-une-con-empresas-y-academia-para-impulsar-el-talento-y-el-empleo-en-antioquia/", "Oficial", "2026-10-28"), F("El Colombiano · Juliana Velásquez (Proantioquia)", "https://www.elcolombiano.com/opinion/columnistas/juliana-velasquez-empresas-la-nueva-aula-de-clase-para-formar-el-talento-GB43062646", "Opinión", "2026-11-02"), F("Cesde · adhesión", "https://cesde.edu.co/noticias/cesde-se-une-a-alianza-que-busca-formar-a-40-000-estudiantes-y-fortalecer-el-empleo-en-antioquia/", "Institucional", "2026-10-30")],
  criterios=C(80, 70, 75, 55, 95, 50), confianza="alta",
  notaConfianza="El acontecimiento es de finales de octubre, antes del periodo de 30 días; se incluye por su vigencia y por la columna del 2 de noviembre. Hay discrepancia de metas entre la Alcaldía y Proantioquia.",
  contexto="Cesde tiene experiencia propia en formación dual: certificó técnicos con el Metro de Medellín y AFOS en 2024 y presentó el caso en la Cumbre Líderes por la Educación de Semana (septiembre de 2026).",
  descripcion="Firmantes: Alcaldía de Medellín, Cámara de Comercio de Medellín para Antioquia, ITM y Proantioquia. Meta, según la Alcaldía: 40.000 estudiantes y 200 empresas coformadoras en seis años. La columna de Proantioquia habla de 33 organizaciones y metas de 300 empresas coformadoras, 200 tutores, 200 monitores y 80 % de empleabilidad.\nDiagnóstico citado: más de 330.000 jóvenes de Antioquia no estudian ni trabajan (21,9 % de 15 a 28 años); solo el 45,59 % de los egresados de media pasa de inmediato a educación superior, y el 61 % de los empleadores dice no encontrar el talento que necesita.",
  antecedentes="La Fundación Universitaria Católica del Norte también se adhirió a la alianza.",
  hechos=["Alianza firmada a finales de octubre de 2026.", "Cesde anunció su adhesión el 30 de octubre.", "Meta de 40.000 estudiantes."],
  hipotesis=["El ITM, competidor directo, lidera la alianza y podría captar la mayor parte de las empresas coformadoras.", "Ser de los primeros con casos de formación dual da ventaja en la asignación de empresas."],
  impactoCesde="Es un escenario hecho a la medida de Cesde: formación con empresas y meta de empleabilidad. El riesgo es que el ITM, que lidera la alianza, se quede con el protagonismo. Cesde debe llegar con casos medibles (Metro de Medellín) y ofrecer programas listos para modalidad dual.",
  oportunidades=["Postular a la alianza dos o tres programas de Cesde en modalidad dual (Logística, Electromecánica, Desarrollo de Software).", "Usar la alianza como argumento comercial ante empresas de Grupos Empresariales."],
  amenazas=["Que la alianza se identifique con la oferta pública del ITM."],
  acciones=["Dirección: designar un responsable de Cesde ante la alianza y fijar metas propias para 2027.", "Comunicaciones: documentar el caso Metro de Medellín con cifras para presentarlo en la alianza."],
  areas=["Dirección", "Comercial", "Innovación"], cifra="40.000", cifraTexto="estudiantes en formación dual: meta de la alianza a la que se unió Cesde", imagen=None,
 ),
 dict(
  id="n-20261102-jovenes-ni-estudian-ni-trabajan",
  titular="Uno de cada cuatro jóvenes de Antioquia no estudia ni trabaja: 330.000 posibles estudiantes sin ruta",
  subtitulo="Tres de cada cuatro jóvenes que consiguen empleo por el Servicio Público de Empleo llegan a vacantes que no piden experiencia.",
  resumen="Proantioquia y la Alcaldía de Medellín cifran en más de 330.000 los jóvenes de 15 a 28 años de Antioquia que no estudian ni trabajan (21,9 %). Además, solo el 45,59 % de quienes terminan la media pasa de inmediato a la educación superior.",
  categoria="estudiantes", naturaleza="tendencia", institucion="Proantioquia · Alcaldía de Medellín",
  territorio="Antioquia", fechaEvento="2026-11-02", fechaPublicacion="2026-11-02", fechaDeteccion=DET,
  fuente="El Colombiano", fuentes=[F("El Colombiano · Juliana Velásquez (Proantioquia)", "https://www.elcolombiano.com/opinion/columnistas/juliana-velasquez-empresas-la-nueva-aula-de-clase-para-formar-el-talento-GB43062646", "Opinión", "2026-11-02"), F("Alcaldía de Medellín", "https://www.medellin.gov.co/es/sala-de-prensa/noticias/la-alcaldia-de-medellin-se-une-con-empresas-y-academia-para-impulsar-el-talento-y-el-empleo-en-antioquia/", "Oficial", "2026-10-28")],
  criterios=C(75, 45, 75, 50, 90, 55), confianza="alta",
  contexto="El tránsito inmediato a la educación superior en Antioquia (45,59 %) está por debajo del nacional (47,91 %).",
  descripcion="Más de 330.000 jóvenes en Antioquia no estudian ni trabajan, uno de cada cuatro, según la columna de la presidenta ejecutiva de Proantioquia. La Alcaldía precisa que son el 21,9 % de la población de 15 a 28 años.\nTres de cada cuatro jóvenes colocados por el Servicio Público de Empleo en Antioquia llegan a vacantes que no exigen experiencia. Reemplazar a un trabajador puede costar hasta dos veces su salario anual.",
  antecedentes="Estos datos sustentan la alianza de formación dual a la que se unió Cesde.",
  hechos=["330.000 jóvenes de Antioquia no estudian ni trabajan.", "Tránsito inmediato a la educación superior: 45,59 %."],
  hipotesis=["El principal obstáculo de este grupo es económico y de tiempo: necesita ingresos mientras estudia.", "Los formatos cortos y con ingreso (Grupos Empresariales, Fast-track) encajan mejor que las carreras largas."],
  impactoCesde="Es el mercado no atendido más grande del territorio de Cesde y encaja con su oferta: técnico laboral corto, con empresa y con apoyo económico. Requiere otro tono y otros canales que el aspirante recién graduado de bachiller.",
  oportunidades=["Diseñar un buyer persona de joven fuera del sistema (19 a 28 años, sin estudio ni empleo) con mensajes de ingreso y empleo rápido.", "Alianzas con el Servicio Público de Empleo y las cajas de compensación para remitir jóvenes a Grupos Empresariales."],
  amenazas=["Los programas públicos gratuitos dirigidos a este grupo (Pa'Lante, SENA) llegan primero si Cesde no tiene canales propios."],
  acciones=["Mercadeo: definir el buyer persona y pilotear una campaña en Bello y Medellín en enero.", "Comercial: explorar el convenio de remisión con el Servicio Público de Empleo."],
  areas=["Mercadeo", "Comercial"], cifra="330.000", cifraTexto="jóvenes de Antioquia no estudian ni trabajan (1 de cada 4)", imagen=None,
 ),
 dict(
  id="n-20261120-iudigital-2027-1",
  titular="IU Digital de Antioquia cerró inscripciones 2027-1 con 26 programas 100 % virtuales",
  subtitulo="La institución pública digital ofrece seis tecnologías y doce profesionales, y publicará admitidos el 18 de diciembre. Compite con el nuevo Desarrollo de Software a distancia de Cesde.",
  resumen="La IU Digital de Antioquia tuvo inscripciones abiertas hasta el 20 de noviembre para 2027-1. Ofrece 26 programas: 6 tecnológicos, 12 profesionales, 7 especializaciones y 1 maestría, y reportó más de 12.023 estudiantes en 2025-2.",
  categoria="competencia", naturaleza="movimiento", institucion="IU Digital de Antioquia", competidorId="c-iudigital",
  territorio="Antioquia", fechaEvento="2026-11-20", fechaPublicacion="2026-11-19", fechaDeteccion=DET,
  fuente="Llave Informativa", fuentes=[F("Llave Informativa", "https://www.llaveinformativa.com/queda-solo-un-dia-la-iu-digital-de-antioquia-inscripciones-hasta-el-20-de-noviembre-para-estudiar-una-carrera-profesional-o-tecnologica-en-2027/", "Prensa regional")],
  criterios=C(60, 75, 60, 50, 65, 60), confianza="media",
  notaConfianza="La nota no muestra fecha absoluta de publicación (decía «hace 2 semanas» el 4 dic); la fecha de publicación es aproximada. El cierre del 20 de noviembre está en el titular.",
  contexto="Cesde lanzó en diciembre de 2025 su primer programa a distancia: Asistente en Desarrollo de Software.",
  descripcion="La IU Digital de Antioquia, institución pública 100 % digital, abrió la preinscripción el 20 de octubre y la cerró el 20 de noviembre de 2026. Publicará admitidos el 18 de diciembre.\nOferta: 26 programas (6 tecnológicos, 12 profesionales, 7 especializaciones y 1 maestría). Reportó más de 12.023 estudiantes en el segundo semestre de 2025.",
  antecedentes="En julio de 2026 la IU Digital renovó su programa de Administración de Empresas con enfoque en inteligencia artificial.",
  hechos=["Inscripciones 2027-1 cerradas el 20 nov.", "26 programas, 100 % virtuales.", "Admitidos: 18 dic 2026."],
  hipotesis=["La virtualidad pública y de bajo costo fija la referencia de precio para la oferta a distancia de Cesde."],
  impactoCesde="Si Cesde crece en modalidad a distancia, su referente no es el SENA sino la IU Digital: pública, virtual y con títulos de educación superior. El diferencial de Cesde debe ser la duración corta, el acompañamiento humano y la conexión con empleo.",
  oportunidades=["Campaña para no admitidos de la IU Digital después del 18 de diciembre con el técnico a distancia de Desarrollo de Software."],
  amenazas=["Competencia directa en Antioquia por estudiantes que prefieren estudiar en línea."],
  acciones=["Mercadeo: programar la pieza para no admitidos alrededor del 18 de diciembre.", "Innovación: comparar la experiencia virtual de Cesde con la de la IU Digital."],
  areas=["Mercadeo", "Innovación"], cifra="26", cifraTexto="programas 100 % virtuales de la IU Digital para 2027-1", imagen=None,
 ),
 dict(
  id="n-20261124-sena-banco-instructores",
  titular="El SENA abre más de 20.000 plazas para su Banco de Instructores 2027",
  subtitulo="La preselección corre del 4 al 20 de diciembre. Estar en el banco no garantiza contratación.",
  resumen="El SENA abrió del 23 al 30 de noviembre la inscripción a su Banco de Instructores 2027, con más de 20.000 oportunidades. La verificación y preselección va del 4 al 20 de diciembre de 2026.",
  categoria="competencia", naturaleza="amenaza", institucion="SENA", competidorId="c-sena",
  territorio="Colombia", fechaEvento="2026-11-23", fechaPublicacion="2026-11-24", fechaDeteccion=DET,
  fuente="Infobae", fuentes=[F("Infobae", "https://www.infobae.com/colombia/2026/11/24/el-sena-abrio-mas-de-20000-oportunidades-para-integrar-su-banco-de-instructores-de-2027-asi-puede-participar/", "Prensa", "2026-11-24")],
  criterios=C(50, 55, 25, 45, 60, 70), confianza="alta",
  descripcion="Inscripción del 23 al 30 de noviembre de 2026 en la sección de empleabilidad de sena.edu.co. Cada aspirante puede postularse a un solo perfil y a un solo centro. La verificación y preselección va del 4 al 20 de diciembre. Integrar el banco no equivale a contratación.",
  hechos=["Más de 20.000 oportunidades.", "Preselección del 4 al 20 de diciembre."],
  hipotesis=["Docentes técnicos de Cesde con experiencia sectorial podrían recibir ofertas del SENA para 2027."],
  impactoCesde="El SENA compite también por los docentes. En programas con perfiles escasos (Electromecánica, Enfermería, Desarrollo de Software), perder instructores en enero afecta el arranque de cohortes.",
  oportunidades=["Revisar las condiciones de los docentes clave antes de enero."],
  amenazas=["Rotación de docentes en perfiles escasos."],
  acciones=["Talento Humano y Académico: identificar a los docentes críticos de las cohortes del 25 de enero y del 15 de febrero y confirmar su continuidad."],
  areas=["Dirección", "Académico"], cifra="20.000", cifraTexto="plazas en el Banco de Instructores SENA 2027", imagen=None,
 ),
 dict(
  id="n-20261203-wef-empleos-2032",
  titular="Foro Económico Mundial: 64 de cada 100 trabajadores deberán recualificarse antes de 2032",
  subtitulo="El informe prevé un saldo neto de 89 millones de empleos. Enfermería está entre las ocupaciones que más crecen y la IA deja 18 millones de puestos desactualizados.",
  resumen="Según la cobertura de EFE, el WEF prevé 217 millones de empleos creados y 128 millones destruidos hasta 2032, con encuestas a más de 1.500 empleadores de 55 economías. Catorce de cada cien trabajadores no recibirán la formación que necesitan.",
  categoria="tendencias", naturaleza="tendencia", institucion="Foro Económico Mundial",
  territorio="Internacional", fechaEvento="2026-12-03", fechaPublicacion="2026-12-03", fechaDeteccion=DET,
  fuente="Cooperativa.cl (EFE)", fuentes=[F("Cooperativa.cl (EFE)", "https://www.cooperativa.cl/noticias/tecnologia/industria/ia/foro-economico-mundial-ia-creara-millones-de-empleos-pero-dejara-atras/2026-12-03/114705.html", "Prensa internacional", "2026-12-03")],
  criterios=C(65, 35, 55, 35, 90, 90), confianza="media",
  notaConfianza="Cifras de la nota de EFE; no se leyó el informe original del WEF.",
  descripcion="Saldo neto de +89 millones de empleos a 2032: 217 millones creados y 128 millones destruidos. Encuesta a más de 1.500 empleadores de 55 economías y 28 sectores.\n64 de cada 100 trabajadores necesitarán recualificarse antes de 2032 y 14 no recibirán la formación necesaria. La IA creará 19 millones de empleos y dejará 18 millones desactualizados.\nMayores crecimientos: trabajadores agrícolas (12 millones), construcción (10 millones) y enfermería (8 millones). Cajeros: -11 millones.",
  hechos=["+89 millones de empleos netos a 2032.", "64 % de los trabajadores necesitará recualificarse.", "Enfermería: +8 millones de empleos."],
  hipotesis=["La recualificación de adultos será un mercado más grande que la formación inicial de jóvenes."],
  impactoCesde="Valida dos apuestas de Cesde: Salud y Cuidado (Enfermería, Cuidado de Personas Mayores) y educación continua con microcredenciales para adultos que deben recualificarse. Es un argumento para vender formación corporativa a empresas.",
  oportunidades=["Línea de recualificación para trabajadores de empresas aliadas: microcredenciales en IA aplicada al cargo.", "Reforzar la comunicación de Enfermería y Cuidado de Personas Mayores como ocupaciones con crecimiento global."],
  amenazas=["Los empleos administrativos y de caja que se automatizan coinciden con salidas laborales de algunos técnicos."],
  acciones=["Innovación: revisar los perfiles de salida de los programas administrativos frente a la automatización.", "Comercial (empresas): incluir la cifra del WEF en la propuesta de formación corporativa 2027."],
  areas=["Innovación", "Comercial"], cifra="64 %", cifraTexto="de los trabajadores deberá recualificarse antes de 2032 (WEF)", imagen=None,
 ),
 dict(
  id="n-20261106-medellin-empresas-ia",
  titular="El 81 % de las empresas de Medellín planea usar inteligencia artificial en los próximos tres años",
  subtitulo="Estudio de Ruta N y el C4IR: 38 % ya la usa, 60 % capacita en nivel básico o técnico y 45 % necesita personal avanzado.",
  resumen="Un informe de Ruta N y el C4IR indica que el 81 % de las empresas de Medellín incorporará IA en tres años y el 38 % ya usa IA o analítica avanzada. Catorce instituciones de educación superior integran IA en sus programas.",
  categoria="innovacion", naturaleza="tendencia", institucion="Ruta N · C4IR",
  territorio="Medellín", fechaEvento="2026-11-06", fechaPublicacion="2026-11-06", fechaDeteccion=DET,
  fuente="IFM Noticias", fuentes=[F("IFM Noticias", "https://ifmnoticias.com/medellin/medellin-acelera-su-transformacion-digital-el-81por-ciento-de-las-empresas-adoptara-inteligencia-artificial-para-2029/", "Prensa", "2026-11-06")],
  criterios=C(70, 55, 70, 45, 85, 65), confianza="media",
  notaConfianza="Datos de un medio que reporta el informe; no se leyó el documento original de Ruta N.",
  descripcion="El 81 % de las empresas de Medellín planea integrar IA en los próximos tres años y el 38 % ya usa IA o analítica avanzada. Catorce instituciones de educación superior integran IA en sus programas.\nEl 60 % de las organizaciones capacita en nivel básico o técnico y el 45 % necesita personal avanzado. Hay 1.239 empleos directos en startups de IA.",
  antecedentes="Desde mayo de 2025 Cesde integra IA (con Platzi) e inglés para el trabajo en todos sus programas.",
  hechos=["81 % de empresas planea usar IA en tres años.", "38 % ya usa IA o analítica avanzada.", "60 % capacita en nivel básico o técnico."],
  hipotesis=["La demanda inmediata está en el uso aplicado de IA en cargos técnicos y administrativos, no en perfiles de investigación."],
  impactoCesde="El 60 % de las empresas forma en IA a nivel básico o técnico: ese es el nivel de Cesde. Es una puerta para vender formación a empresas y para respaldar con datos la promesa «IA en todos los programas».",
  oportunidades=["Oferta corporativa «IA aplicada al cargo» para las más de 420 empresas aliadas.", "Usar la cifra del 81 % en la comunicación del programa de Desarrollo de Software."],
  amenazas=["Si 14 IES ya integran IA, la IA deja de ser diferencial por sí sola."],
  acciones=["Comercial (empresas): diseñar un paquete piloto de IA aplicada para tres empresas aliadas en el primer trimestre de 2027."],
  areas=["Comercial", "Innovación"], cifra="81 %", cifraTexto="de las empresas de Medellín usará IA en tres años (Ruta N–C4IR)", imagen=None,
 ),
 dict(
  id="n-20261120-pulso-cti-startups",
  titular="Las startups de Medellín ya captaron US$216 millones en 2026, 38 % más que en todo 2025",
  subtitulo="Pulso CTI 2026 de Ruta N cuenta 17.009 empleos directos en startups, 1.239 de ellos en IA.",
  resumen="Según Pulso CTI 2026, publicado por Ruta N, las startups del Distrito de Ciencia, Tecnología e Innovación recibieron US$216 millones en lo corrido de 2026, frente a US$157 millones en todo 2025.",
  categoria="innovacion", naturaleza="tendencia", institucion="Ruta N",
  territorio="Medellín", fechaEvento="2026-11-20", fechaPublicacion="2026-11-20", fechaDeteccion=DET,
  fuente="Impacto TIC", fuentes=[F("Impacto TIC", "https://impactotic.co/innovacion/distrito-cti-de-medellin-pulso-2026/", "Prensa especializada", "2026-11-20")],
  criterios=C(55, 30, 50, 30, 80, 70), confianza="media",
  notaConfianza="Cifra de 2026 parcial; reportada por un medio a partir de Pulso CTI.",
  descripcion="Las startups recibieron US$216 millones en lo corrido de 2026, un 38 % más que en todo 2025 (US$157 millones en 29 rondas, el 17,5 % del capital del país). Hay 17.009 empleos directos en startups, 1.239 en IA, y un fondo de fondos de US$15 millones con Bancóldex.",
  hechos=["US$216 millones captados en 2026.", "17.009 empleos directos en startups."],
  hipotesis=["El empleo en startups demanda perfiles técnicos de soporte, contenidos digitales y software junior."],
  impactoCesde="Más capital en startups significa más demanda de perfiles técnicos de entrada: soporte de sistemas, desarrollo de software junior y contenidos digitales, todos en el portafolio de Cesde en Medellín.",
  oportunidades=["Convenios de práctica y Grupos Empresariales con startups del Distrito CTI."],
  amenazas=[],
  acciones=["Comercial (empresas): presentar Grupos Empresariales a la red de startups de Ruta N."],
  areas=["Comercial"], cifra="US$216 M", cifraTexto="captados por startups de Medellín en 2026", imagen=None,
 ),
 dict(
  id="n-20261118-explain-ia-medellin",
  titular="Expl-AI-n 2026 reunió en Medellín a NVIDIA, Google y MIT para hablar de la brecha de IA",
  subtitulo="Datos citados: el 92 % de los empleados en Colombia usa IA, pero solo el 0,2 % de las empresas está en nivel avanzado.",
  resumen="Expl-AI-n 2026 se realizó el 25 y 26 de noviembre en Plaza Mayor con expertos de Walmart, NVIDIA, Google y MIT. La agenda citó datos de EY (92 % de los empleados usa IA) y de Endeavor (madurez de IA de 45,6 sobre 100 en 493 empresas).",
  categoria="innovacion", naturaleza="general", institucion="Expl-AI-n",
  territorio="Medellín", fechaEvento="2026-11-25", fechaPublicacion="2026-11-18", fechaDeteccion=DET,
  fuente="ABC Economía", fuentes=[F("ABC Economía", "https://abceconomia.co/2026/11/18/inteligencia-artificial-medellin-expl-ai-n-2026/", "Prensa", "2026-11-18")],
  criterios=C(45, 40, 35, 30, 75, 60), confianza="media",
  descripcion="El evento se realizó el 25 y 26 de noviembre de 2026 en Plaza Mayor. Datos citados: según EY, el 92 % de los empleados en Colombia usa IA y el 34 % a diario. Según Endeavor (Colombia AI Pulse, 493 empresas), el 61 % ve la IA como prioridad, la madurez promedio es 45,6 sobre 100 y solo el 0,2 % está en nivel avanzado. El CONPES 4144 proyecta $479.000 millones de inversión pública hasta 2030.",
  hechos=["Evento del 25 y 26 de noviembre en Plaza Mayor.", "61 % de empresas ve la IA como prioridad; 0,2 % en nivel avanzado."],
  hipotesis=["La brecha entre uso individual (92 %) y madurez empresarial (0,2 % avanzado) abre espacio para formación aplicada."],
  impactoCesde="La conversación de IA en Medellín la ocupan grandes marcas y universidades. Cesde puede posicionarse en el tramo que nadie ocupa: IA práctica para cargos técnicos y operativos.",
  oportunidades=["Participar como ponente o aliado en ediciones futuras con casos de IA aplicada en técnicos laborales."],
  amenazas=[],
  acciones=["Comunicaciones: incluir Expl-AI-n en el calendario de eventos 2027 con una propuesta de participación."],
  areas=["Innovación", "Mercadeo"], cifra="0,2 %", cifraTexto="de empresas colombianas en nivel avanzado de IA (Endeavor)", imagen=None,
 ),
]

competitors = [
 dict(id="c-sena", nombre="SENA", tipo="directo", naturaleza="Pública nacional · formación titulada gratuita", territorio=["Colombia", "Antioquia"], web="https://www.sena.edu.co", redes={},
      propuesta="Formación técnica, tecnológica y de operario gratuita; referente del contrato de aprendizaje. En noviembre de 2026 el Gobierno anunció la estrategia D.I.O.S. para modernizarlo entre 2027 y 2030.",
      oferta=[dict(programa="Formación titulada (técnico, tecnólogo, operario)", nivel="Técnico / Tecnólogo", modalidad="Presencial y a distancia", precio="Gratuito", fuente="https://www.lapatria.com/educacion/oportunidad-educativa-para-el-2027-asi-puede-asegurar-su-cupo-de-estudio")],
      diferenciacion=["Tiempo: inicio el 15 de febrero sin depender de un proceso de selección masivo.", "Patrocinio empresarial con apoyo de hasta un salario mínimo desde el inicio (Grupos Empresariales).", "Acompañamiento humano y grupos pequeños (validar con datos propios)."],
      notas="Principal competidor por volumen y gratuidad. También compite por instructores (Banco de Instructores 2027)."),
 dict(id="c-itm", nombre="ITM · Instituto Tecnológico Metropolitano", tipo="directo", naturaleza="IES pública de Medellín", territorio=["Medellín"], web="https://www.itm.edu.co", redes={},
      propuesta="Educación superior pública tecnológica y profesional con Matrícula Cero. Lidera la Alianza Territorial de Formación Dual.",
      oferta=[dict(programa="Pregrados 2027-1 (8.855 cupos nuevos)", nivel="Tecnología / Profesional", modalidad="Presencial", precio="Hasta 100 % cubierto por Matrícula Cero (beneficiarios Sapiencia)", fuente="https://www.medellin.gov.co/es/?p=592829")],
      diferenciacion=["Duración: técnico laboral en uno a tres semestres frente a tecnologías de tres años.", "Ingreso durante la formación con Grupos Empresariales."],
      notas="Cierre de inscripciones 2027-1: 9 de diciembre de 2026."),
 dict(id="c-pascual", nombre="Institución Universitaria Pascual Bravo", tipo="directo", naturaleza="IES pública de Medellín", territorio=["Medellín"], web="https://www.pascualbravo.edu.co", redes={},
      propuesta="Educación superior pública técnica, tecnológica y profesional con Matrícula Cero.",
      oferta=[dict(programa="Pregrado y posgrado 2027-1 (más de 1.900 cupos)", nivel="Tecnología / Profesional", modalidad="Presencial", precio="Hasta 100 % cubierto por Matrícula Cero (beneficiarios Sapiencia)", fuente="https://www.medellin.gov.co/es/?p=592829")],
      diferenciacion=["Programas de industrias creativas y gastronomía, que la oferta pública cubre poco (validar)."], notas="Cierre de inscripciones 2027-1: 6 de diciembre de 2026."),
 dict(id="c-colmayor", nombre="Colegio Mayor de Antioquia", tipo="directo", naturaleza="IES pública de Medellín", territorio=["Medellín"], web="https://www.colmayor.edu.co", redes={},
      propuesta="Educación superior pública con Matrícula Cero.",
      oferta=[dict(programa="Pregrado 2027-1 (1.950 cupos) y posgrado (190)", nivel="Tecnología / Profesional", modalidad="Presencial", precio="Hasta 100 % cubierto por Matrícula Cero (beneficiarios Sapiencia)", fuente="https://www.medellin.gov.co/es/?p=592829")],
      diferenciacion=["Salud y Cuidado: técnicos laborales de inserción rápida frente a pregrados largos (validar cruce de oferta)."], notas="Cerró inscripciones 2027-1 el 25 de noviembre de 2026."),
 dict(id="c-poli", nombre="Politécnico Colombiano Jaime Isaza Cadavid", tipo="indirecto", naturaleza="IES pública departamental", territorio=["Medellín", "Antioquia"], web="https://www.politecnicojic.edu.co", redes={},
      propuesta="Educación superior pública con sede en Medellín y centros regionales, entre ellos Rionegro.",
      oferta=[], diferenciacion=["En Rionegro: técnico laboral corto frente a la tecnología pública (validar oferta del centro regional)."], notas="Abrió Medicina Veterinaria y Zootecnia en 2026 y Diseño Audiovisual en el Oriente (2026-2)."),
 dict(id="c-iudigital", nombre="IU Digital de Antioquia", tipo="indirecto", naturaleza="IES pública 100 % virtual", territorio=["Antioquia"], web="https://www.iudigital.edu.co", redes={},
      propuesta="Educación superior pública 100 % digital: 26 programas y más de 12.000 estudiantes.",
      oferta=[dict(programa="26 programas (6 tecnologías, 12 profesionales, 7 especializaciones, 1 maestría)", nivel="Tecnología / Profesional / Posgrado", modalidad="Virtual", precio="", fuente="https://www.llaveinformativa.com/queda-solo-un-dia-la-iu-digital-de-antioquia-inscripciones-hasta-el-20-de-noviembre-para-estudiar-una-carrera-profesional-o-tecnologica-en-2027/")],
      diferenciacion=["Acompañamiento humano y prácticas con empresas en la oferta a distancia de Cesde."], notas="Publica admitidos 2027-1 el 18 de diciembre de 2026."),
 dict(id="c-censa", nombre="CENSA", tipo="directo", naturaleza="ETDH privada", territorio=["Medellín", "Antioquia"], web="https://www.censa.edu.co", redes={},
      propuesta="Institución de educación para el trabajo con 13 escuelas y técnicos laborales; se presenta con más de 500.000 personas capacitadas.",
      oferta=[dict(programa="Atención Integral a la Primera Infancia", nivel="Técnico laboral", modalidad="", precio="", fuente="https://www.censa.edu.co/sitio/userfiles/Portafolio_servicios.pdf"), dict(programa="Auxiliar de Archivo", nivel="Técnico laboral", modalidad="", precio="", fuente="https://www.censa.edu.co/sitio/userfiles/Portafolio_servicios.pdf"), dict(programa="Análisis y Programación de Computadores", nivel="Técnico laboral", modalidad="", precio="", fuente="https://www.censa.edu.co/sitio/userfiles/Portafolio_servicios.pdf")],
      diferenciacion=["Cruce directo con Primera Infancia y Desarrollo de Software de Cesde: diferenciar con empleabilidad medida y Grupos Empresariales."], notas="Competidor ETDH privado más parecido a Cesde por modelo. Falta registrar precios y campañas."),
 dict(id="c-polisura", nombre="Polisura", tipo="directo", naturaleza="ETDH privada", territorio=["Medellín"], web="https://www.polisura.edu.co", redes={},
      propuesta="Técnicos laborales por competencias, con oferta 100 % virtual.",
      oferta=[dict(programa="Técnicos laborales por competencias · 100 % virtual", nivel="Técnico laboral", modalidad="Virtual", precio="", fuente="https://www.polisura.edu.co/?p=53986")],
      diferenciacion=["Frente a la ETDH virtual: certificaciones de calidad (ISO 9001, NTC) y conexión con empresas."], notas="Por documentar: programas, precios y campañas."),
 dict(id="c-uniremington", nombre="Corporación Universitaria Remington", tipo="indirecto", naturaleza="IES privada", territorio=["Medellín", "Antioquia"], web="https://www.uniremington.edu.co", redes={},
      propuesta="IES privada con programas profesionales; fue institución oferente de Becas Jóvenes Pa'Lante en 2025.",
      oferta=[dict(programa="Química Farmacéutica (nuevo, presencial)", nivel="Profesional", modalidad="Presencial", precio="", fuente="https://www.uniremington.edu.co/uniremington-presenta-su-nuevo-programa-de-quimica-farmaceutica/")],
      diferenciacion=["Servicios Farmacéuticos de Cesde como ruta corta de inserción laboral en el mismo sector."], notas=""),
 dict(id="c-ucn", nombre="Fundación Universitaria Católica del Norte", tipo="indirecto", naturaleza="IES privada virtual", territorio=["Antioquia", "Colombia"], web="https://www.ucn.edu.co", redes={},
      propuesta="Educación superior virtual. Se adhirió a la Alianza de Formación Dual de Antioquia.", oferta=[], diferenciacion=["Formación dual presencial con empresas de Medellín."], notas="Comparte con Cesde la alianza de formación dual."),
 dict(id="c-tdea", nombre="Tecnológico de Antioquia", tipo="indirecto", naturaleza="IES pública departamental", territorio=["Medellín", "Antioquia"], web="https://www.tdea.edu.co", redes={},
      propuesta="Por documentar con información pública verificable.", oferta=[], diferenciacion=[], notas="Sin movimientos registrados en esta edición."),
]

def S(nombre, url, tipo, territorio, estado):
    base = unicodedata.normalize("NFD", nombre.lower()).encode("ascii", "ignore").decode()
    sid = "s-" + "".join(ch if ch.isalnum() else "-" for ch in base).strip("-")
    while "--" in sid:
        sid = sid.replace("--", "-")
    return dict(id=sid[:60], nombre=nombre, url=url, tipo=tipo, territorio=territorio, activa=True, estado=estado)

OK = "Consultada 4 dic 2026"
NOREAD = "Consultada 4 dic 2026 · sin contenido legible"
NO = "No consultada en la corrida inicial"
NA = "Sin acceso desde la investigación"
sources = [
 S("Cesde · sitio institucional", "https://cesde.edu.co/", "Institucional", "Antioquia", OK),
 S("Ministerio de Educación Nacional", "https://www.mineducacion.gov.co", "Oficial", "Colombia", NO),
 S("Ministerio del Trabajo", "https://www.mintrabajo.gov.co", "Oficial", "Colombia", NO),
 S("DANE", "https://www.dane.gov.co", "Oficial", "Colombia", "Consultada vía prensa; boletín original no leído"),
 S("SENA · Sala de prensa", "https://www.sena.edu.co/sala-de-prensa", "Oficial", "Colombia", NOREAD),
 S("SIET · Sistema de Información de la ETDH", "https://siet.mineducacion.gov.co", "Oficial", "Colombia", NO),
 S("SNIES", "https://snies.mineducacion.gov.co", "Oficial", "Colombia", NO),
 S("Observatorio Laboral para la Educación", "https://ole.mineducacion.gov.co", "Oficial", "Colombia", NO),
 S("Servicio Público de Empleo", "https://www.serviciodeempleo.gov.co", "Oficial", "Colombia", NO),
 S("SUIN-Juriscol", "https://www.suin-juriscol.gov.co", "Oficial", "Colombia", NO),
 S("Función Pública · Gestor Normativo", "https://www.funcionpublica.gov.co/eva/gestornormativo", "Oficial", "Colombia", NO),
 S("Congreso de Colombia", "https://www.camara.gov.co", "Oficial", "Colombia", NO),
 S("Presidencia de la República", "https://www.presidencia.gov.co", "Oficial", "Colombia", NOREAD),
 S("ICETEX", "https://web.icetex.gov.co", "Oficial", "Colombia", OK),
 S("Alcaldía de Medellín · Sala de prensa", "https://www.medellin.gov.co/es/sala-de-prensa/", "Oficial", "Medellín", OK),
 S("Sapiencia", "https://sapiencia.gov.co", "Oficial", "Medellín", "Consultada vía Alcaldía"),
 S("Gobernación de Antioquia", "https://antioquia.gov.co", "Oficial", "Antioquia", "Consultada vía prensa"),
 S("Comfama", "https://www.comfama.com", "Institucional", "Antioquia", NO),
 S("Cámara de Comercio de Medellín para Antioquia", "https://www.camaramedellin.com.co", "Sectorial", "Antioquia", NO),
 S("Ruta N", "https://www.rutanmedellin.org", "Sectorial", "Medellín", "Consultada vía prensa"),
 S("Proantioquia", "https://proantioquia.org.co", "Sectorial", "Antioquia", "Consultada vía El Colombiano"),
 S("El Colombiano", "https://www.elcolombiano.com", "Prensa", "Antioquia", OK),
 S("Portafolio", "https://www.portafolio.co", "Prensa", "Colombia", OK),
 S("La República", "https://www.larepublica.co", "Prensa", "Colombia", NO),
 S("Infobae Colombia", "https://www.infobae.com/colombia/", "Prensa", "Colombia", OK),
 S("Minuto30", "https://www.minuto30.com", "Prensa", "Medellín", OK),
 S("Teleantioquia", "https://www.teleantioquia.co", "Prensa", "Antioquia", NOREAD),
 S("El Observatorio de la Universidad Colombiana", "https://www.universidad.edu.co", "Prensa especializada", "Colombia", OK),
 S("Impacto TIC", "https://impactotic.co", "Prensa especializada", "Colombia", OK),
 S("UNESCO", "https://www.unesco.org/es", "Internacional", "Internacional", NO),
 S("OCDE", "https://www.oecd.org", "Internacional", "Internacional", NO),
 S("Foro Económico Mundial", "https://www.weforum.org", "Internacional", "Internacional", "Consultada vía EFE"),
 S("Meta Ad Library", "https://www.facebook.com/ads/library/", "Plataforma", "Internacional", NA),
 S("Google Trends", "https://trends.google.com", "Plataforma", "Internacional", NA),
 S("LinkedIn (páginas institucionales)", "https://www.linkedin.com", "Plataforma", "Internacional", NA),
] + [S(c["nombre"] + " · sitio oficial", c["web"], "Competidor", ", ".join(c["territorio"]), NO) for c in competitors]
for s in sources:
    if s["nombre"].startswith("SENA ·") and "sitio" in s["nombre"]:
        pass

programas = [
 "Medellín · Asistente en Desarrollo de Software (a distancia, nuevo) · Tecnología y Administración",
 "Medellín · Diseño Gráfico · Industrias Creativas", "Medellín · Producción Audiovisual · Industrias Creativas",
 "Medellín · Producción Fotográfica · Industrias Creativas", "Medellín · Diseño de Modas · Industrias Creativas",
 "Medellín · Desarrollo de Software · Tecnología y Administración", "Medellín · Electromecánica · Tecnología y Administración",
 "Medellín · Administrativo · Tecnología y Administración", "Medellín · Contaduría · Tecnología y Administración",
 "Medellín · Mercadeo · Tecnología y Administración", "Medellín · Talento Humano · Tecnología y Administración",
 "Medellín · Enfermería · Salud y Cuidado", "Medellín · Servicios Farmacéuticos · Salud y Cuidado",
 "Medellín · Arte Culinario · Gastronomía, Turismo y Hospitalidad", "Medellín · Pastelería y Arte Dulce · Gastronomía, Turismo y Hospitalidad",
 "Medellín · Comercio Internacional · Tecnología y Administración", "Medellín · Logística de Centros de Distribución · Tecnología y Administración",
 "Medellín · Publicación de Contenidos Digitales · Industrias Creativas", "Medellín · Soporte de Sistemas Informáticos · Tecnología y Administración",
 "Medellín · Administrativo en Salud · Salud y Cuidado", "Medellín · Eventos y Espectáculos · Industrias Creativas",
 "Medellín · Primera Infancia · Salud y Cuidado", "Medellín · Cuidado de Personas Mayores · Salud y Cuidado",
 "Medellín · Alimentos y Bebidas · Gastronomía, Turismo y Hospitalidad", "Medellín · Almacenamiento de Energía Eléctrica · Tecnología y Administración",
 "Bello · Administrativo · Tecnología y Administración", "Bello · Desarrollo de Software · Tecnología y Administración",
 "Bello · Diseño Gráfico · Industrias Creativas", "Bello · Seguridad Laboral · Tecnología y Administración",
 "Bello · Mercadeo · Tecnología y Administración", "Bello · Asistente Contable · Tecnología y Administración",
 "Rionegro · Administrativo · Tecnología y Administración", "Rionegro · Análisis y Desarrollo de Software · Tecnología y Administración",
 "Rionegro · Diseño Gráfico · Industrias Creativas", "Rionegro · Comercio Internacional · Tecnología y Administración",
 "Rionegro · Suministros y Almacén · Tecnología y Administración",
 "Apartadó · Seguridad Laboral · Tecnología y Administración", "Apartadó · Comercio Internacional · Tecnología y Administración",
 "Grupos Empresariales (Medellín) · Asistente Administrativo, Logística de Centros de Distribución, Alimentos y Bebidas, Asesor Comercial y de Servicios, Desarrollo de Software, Talento Humano, Electromecánica",
 "Grupos Empresariales (Bello y Rionegro) · Auxiliar Administrativo",
]

config = dict(
 weights=dict(impacto=30, competitiva=25, comercial=15, urgencia=15, pertinencia=10, novedad=5),
 thresholds=dict(critica=90, alta=75, media=60, baja=40),
 alertas=dict(umbral=75, naturalezas=["oportunidad", "amenaza", "tendencia", "movimiento", "regulatorio", "general"],
              categorias=["competencia", "mercado", "tendencias", "estudiantes", "empleabilidad", "reformas", "marketing", "innovacion", "oportunidades"]),
 brand=dict(primario="#db2771"),
 programas=programas, personas=[], objetivos=[],
 territorios=["Medellín", "Bello", "Rionegro (Oriente)", "Apartadó (Urabá)", "Bogotá", "Antioquia", "Colombia", "Internacional (solo con implicaciones para Cesde)"],
 temas=["Técnico Regular", "Grupos Empresariales", "Educación técnica y ETDH", "Formación para el trabajo y formación dual", "Empleabilidad de egresados", "Captación de estudiantes", "Relacionamiento empresarial y contrato de aprendizaje", "Innovación educativa e IA aplicada", "Marketing educativo", "Financiación: becas, ICETEX, gratuidad"],
 schedule=dict(diaria="No programada: ver guía", competencia="No programada: ver guía", verificacion="No programada: ver guía", semanal="No programada: ver guía", mensual="No programada: ver guía"),
 fuenteInsumos="Portafolio, sedes, calendario 2027-1 y paleta tomados de cesde.edu.co el 4 dic 2026. Pendientes: buyer personas, objetivos y manual de identidad.",
)

ids = [n["id"] for n in news]
by = {n["id"]: n for n in news}
def pick(*keys):
    return [i for i in ids if any(k in i for k in keys)]

editions = [
 dict(id="diaria-2026-12-04", tipo="diaria", numero=1, fecha="2026-12-04", periodo="Hallazgos del 28 oct al 4 dic de 2026 (edición inaugural)",
      newsIds=ids, lead="n-20261122-cupos-itm-pascual-colmayor",
      sintesis=[
       "Diciembre es el mes en que se decide 2027-1, y la competencia llega con la palabra «gratis»: cerca de 13.000 cupos públicos en ITM, Pascual Bravo y Colmayor (cierran el 6 y el 9 de diciembre), la convocatoria gratuita del SENA y 3.000 becas de la Gobernación fuera del Valle de Aburrá.",
       "Cesde no compite en precio: compite en tiempo y en ingreso. La Cohorte 2 y el Fast-track empiezan el 15 de febrero, después de que se conozcan los resultados públicos, y Grupos Empresariales paga hasta un salario mínimo mientras se estudia. Ese es el mensaje que hoy falta en primer plano.",
       "En política pública hay dos señales para leer con cuidado: el anuncio de «Matrícula FIRME», que reemplazaría la gratuidad nacional (todavía sin reglas), y la estrategia D.I.O.S. para modernizar el SENA. Ambas pueden mover el mercado en 2027, pero no justifican cambiar mensajes antes de ver los textos oficiales.",
       "El Informe de Empleabilidad 2025 (6 de cada 10 egresados trabajan) es el mejor activo de la temporada, pero debe salir con su metodología: el mercado lo comparará con el 85 % de 2022 y con un desempleo nacional que subió a 8,4 %.",
      ],
      acciones=[
       dict(texto="Lanzar la campaña de segunda opción para no admitidos de ITM, Pascual Bravo, SENA e IU Digital (inicio el 15 de febrero).", areas=["Mercadeo", "Comercial"], plazo="Antes del 9 de diciembre", nota="n-20261122-cupos-itm-pascual-colmayor"),
       dict(texto="Confirmar si Cesde es oferente de Becas Jóvenes Pa'Lante para Rionegro y Apartadó.", areas=["Dirección"], plazo="Esta semana", nota="n-20261119-becas-jovenes-palante"),
       dict(texto="Actualizar el calendario de la home a 2027-1 y poner Grupos Empresariales como mensaje principal.", areas=["Mercadeo"], plazo="Inmediato", nota="n-20261204-mensajes-captacion-2027"),
       dict(texto="Publicar la nota metodológica del Informe de Empleabilidad 2025.", areas=["Dirección", "Mercadeo"], plazo="Diciembre", nota="n-20261127-cesde-informe-empleabilidad"),
       dict(texto="Verificar la elegibilidad de los programas de Cesde en la línea ETDH del ICETEX 2027-1.", areas=["Comercial"], plazo="Diciembre", nota="n-20261103-icetex-credito-etdh-2027"),
      ]),
 dict(id="semanal-2026-11-30", tipo="semanal", numero=1, fecha="2026-11-30", periodo="Semana del 30 de noviembre al 4 de diciembre de 2026",
      newsIds=[i for i in ids if by[i]["fechaPublicacion"] >= "2026-11-27"] + ["n-20261122-cupos-itm-pascual-colmayor"],
      lead="n-20261204-matricula-firme",
      sintesis=[
       "La semana cerró con el anuncio de Matrícula FIRME y con el dato de desempleo de octubre (8,4 %), mientras corren los últimos días de inscripción de la oferta pública de Medellín.",
       "Cesde publicó su Informe de Empleabilidad 2025 y el SENA cerró su primera convocatoria 2027. Las próximas fechas clave son el 6 y el 9 de diciembre (cierre de Pascual Bravo e ITM), el 10 de diciembre (propuestas del salario mínimo) y el 18 de diciembre (admitidos de la IU Digital).",
      ],
      acciones=[
       dict(texto="Calendario de pauta de diciembre amarrado a los cierres y resultados de la competencia (6, 9, 10 y 18 de diciembre).", areas=["Mercadeo"], plazo="Semana del 7 de diciembre"),
       dict(texto="Escenarios de costo del aprendiz 2027 para Grupos Empresariales.", areas=["Comercial"], plazo="Antes del 15 de diciembre", nota="n-20261127-salario-minimo-2027"),
      ]),
 dict(id="mensual-2026-11", tipo="mensual", numero=1, fecha="2026-11-30", periodo="Noviembre de 2026 (con antecedentes de finales de octubre)",
      newsIds=[i for i in ids if by[i]["fechaPublicacion"] < "2026-12-01"], lead="n-20261117-sena-estrategia-dios",
      sintesis=[
       "Noviembre fue el mes de la oferta gratuita: el ICETEX reabrió crédito (con línea para formación para el trabajo), la Gobernación lanzó 3.000 becas de técnico laboral, Medellín abrió cerca de 13.000 cupos públicos y el SENA abrió su convocatoria 2027.",
       "El Gobierno nacional anunció la modernización del SENA y, al cierre del mes, cambios en la gratuidad. El mercado laboral se enfrió (8,4 % de desempleo en octubre), mientras Medellín mantiene la tasa más baja del país y crece su ecosistema de IA y startups.",
       "Para diciembre: capturar la demanda que no quede en la oferta pública, blindar el dato de empleabilidad y llegar a la alianza de formación dual con casos medibles.",
      ],
      acciones=[
       dict(texto="Matriz trimestral de oferta SENA, IES públicas y ETDH privadas frente a Cesde.", areas=["Innovación"], plazo="Enero de 2027"),
       dict(texto="Buyer persona de joven que no estudia ni trabaja y piloto de captación.", areas=["Mercadeo"], plazo="Enero de 2027", nota="n-20261102-jovenes-ni-estudian-ni-trabajan"),
       dict(texto="Oferta corporativa de IA aplicada para empresas aliadas.", areas=["Comercial", "Innovación"], plazo="Primer trimestre de 2027", nota="n-20261106-medellin-empresas-ia"),
      ]),
]

# --- Hallazgo agregado el 9 dic 2026 a pedido del usuario (verificado abriendo la fuente). Publicado en feb 2026: antecedente, no novedad.
NID_APR = "n-20260224-aprendices-sena-reforma-laboral"
news.append(dict(
  id=NID_APR,
  titular="Denuncian caída de contratos de aprendices SENA por cuenta de la reforma laboral",
  subtitulo="La reforma subió el pago a los aprendices; la monetización de la cuota creció 68 % en 2025 y el SENA discute las cifras de contratación.",
  resumen="Según una denuncia de la representante Catherine Juvinao recogida por El Colombiano, tras la reforma laboral las empresas contratan menos aprendices y prefieren pagar la monetización de la cuota: el recaudo pasó de $262.802 millones en 2024 a $440.455 millones en 2025. El SENA responde que en 2025 hubo 379.800 contratos de aprendizaje, el 103 % de la meta.",
  categoria="reformas", naturaleza="regulatorio", estadoNorma="vigente", institucion="SENA · Congreso de la República",
  territorio="Colombia", fechaEvento="2026-02-24", fechaPublicacion="2026-02-24", fechaDeteccion="2026-12-09",
  fuente="El Colombiano", fuentes=[F("El Colombiano", "https://www.elcolombiano.com/negocios/reforma-laboral-aprendices-sena-caida-contratos-monetizacion-colombia-PL33832519", "Prensa", "2026-02-24")],
  criterios=C(80, 55, 80, 45, 90, 30), confianza="media",
  notaConfianza="Publicado el 24 de febrero de 2026: es un antecedente de hace nueve meses, no una novedad. Las cifras de contratación están en disputa: 342.384 contratos en 2025 según un derecho de petición (informe preliminar) frente a 379.800 según el cierre del SENA (SGVA). La caída de 13 % citada en la denuncia no tiene fuente identificada. No se leyeron los documentos originales del SENA ni del Senado.",
  descripcion="La reforma laboral aprobada en junio de 2025 cambió el contrato de aprendizaje desde el 25 de junio de 2025: el aprendiz recibe el 75 % del salario mínimo en la fase lectiva ($1.313.178 en 2026) y el 100 % en la fase práctica ($1.750.905), frente al 50 % y 75 % anteriores, y tiene afiliación a salud, pensión, ARL, prima y vacaciones. El Ministerio del Trabajo sostiene que no se convierte en contrato laboral.\nLas empresas con más de 15 trabajadores deben vincular un aprendiz por cada 20 trabajadores o pagar la monetización (1,5 salarios mínimos al mes por aprendiz no vinculado, unos $2,63 millones en 2026). Académicos de la Javeriana y los Andes calculan que un aprendiz en fase práctica cuesta entre $2,6 y $2,8 millones al mes, casi lo mismo o más que monetizar.\nMonetización recaudada: $143.193 millones (2021), $170.473 millones (2022), $210.491 millones (2023), $262.802 millones (2024) y $440.455 millones (2025). Contratos de aprendizaje según el derecho de petición: 334.582 (2021), 358.939 (2022), 368.558 (2023), 392.056 (2024) y 342.384 (2025, preliminar).",
  hechos=["La monetización de la cuota pasó de $262.802 millones (2024) a $440.455 millones (2025): +67,6 %.", "Desde el 25 de junio de 2025 el aprendiz recibe el 75 % del mínimo en fase lectiva y el 100 % en fase práctica.", "El SENA reporta 379.800 contratos de aprendizaje en 2025 (103 % de su meta)."],
  hipotesis=["Si monetizar cuesta casi lo mismo que vincular, parte de las empresas aliadas de Cesde podría reducir los patrocinios de aprendices.", "Las empresas que sí vinculan buscarán aprendices que lleguen listos a la fase práctica, lo que favorece a instituciones con buena preparación y seguimiento."],
  impactoCesde="Toca el modelo de Grupos Empresariales: los estudiantes patrocinados estudian con apoyo económico de la empresa, y ese apoyo se encareció con la reforma. Si una empresa ve que monetizar le sale igual o más barato, Cesde puede perder patrocinios. Pero también es un argumento comercial: Cesde puede ofrecer a las empresas aprendices mejor preparados, gestión administrativa del contrato y seguimiento, para que vincular valga más que pagar la cuota.",
  oportunidades=["Propuesta para empresas aliadas: «vincular vale más que monetizar», con apoyo de Cesde en la gestión del contrato de aprendizaje.", "Calculadora de costo real del aprendiz frente a la monetización para la fuerza comercial."],
  amenazas=["Menos patrocinios de empresas por el mayor costo del aprendiz.", "Cifras de contratación en disputa que pueden usarse para cuestionar el contrato de aprendizaje."],
  acciones=["Comercial (Grupos Empresariales): revisar cuántas empresas aliadas redujeron o no renovaron cupos de aprendices desde junio de 2025.", "Comercial y Dirección: preparar escenarios de costo del aprendiz con el salario mínimo 2027 antes de la renovación de convenios."],
  areas=["Comercial", "Dirección"], cifra="+68 %", cifraTexto="creció en 2025 la monetización de la cuota de aprendices (El Colombiano, feb 2026)", imagen=None,
))

runs = [dict(id="r-2026-12-04-inicial", inicio="2026-12-04T16:40:00Z", fin="2026-12-04T17:35:00Z", tipo="Inicial (manual, Claude Code con búsqueda web)", estado="completa con limitaciones",
  consultadas=["cesde.edu.co", "medellin.gov.co", "web.icetex.gov.co", "portafolio.co", "elcolombiano.com", "infobae.com", "minuto30.com", "lapatria.com", "publimetro.co", "antioquiaamanece.com", "universidad.edu.co", "impactotic.co", "ifmnoticias.com", "abceconomia.co", "cooperativa.cl", "llaveinformativa.com", "elespectador.com", "qhubomedellin.com", "cafepolitico.com.co"],
  noDisponibles=["presidencia.gov.co (sin contenido legible)", "sena.edu.co (sin contenido legible)", "teleantioquia.co (sin contenido legible)", "Meta Ad Library (sin acceso)", "Google Trends (sin acceso)", "LinkedIn (requiere sesión)", "SIET y SNIES (no consultados)"],
  hallazgos=len(news) - 1, nuevos=len(news) - 1,
  notas="Primera edición. Ventana: 28 oct – 4 dic 2026. Hallazgos verificados abriendo la fuente; las limitaciones quedan en cada ficha. Sin datos de inversión publicitaria de terceros."),
 dict(id="r-2026-12-09-manual", inicio="2026-12-09T15:00:00Z", fin="2026-12-09T15:10:00Z", tipo="Manual (enlace aportado por el usuario, verificado con Claude Code)", estado="completa",
  consultadas=["elcolombiano.com"], noDisponibles=[], hallazgos=1, nuevos=1,
  notas="Se agregó un antecedente publicado el 24 feb 2026 (reforma laboral y aprendices SENA). No es una novedad del periodo; se marca así en la ficha.")]


# ---------------------------------------------------------------------------
# Cesde Intelligence 2.0 · capa editorial y visual (campos nuevos, compatibles)
# No cambia hechos ni fuentes: agrega presentación, datos destacados y recursos.
# ---------------------------------------------------------------------------
IA_CREDITO = "Ilustración conceptual generada con IA (ElevenLabs · gpt-image-2.5) para Cesde Intelligence"
IA_LICENCIA = "Uso interno. Imagen conceptual: no documenta un lugar, una persona ni un hecho real."
IMG = {
 "campus": dict(imagen="img/campus.webp", imagenAlt="Pasillo soleado de un campus universitario con plantas, casilleros y aulas abiertas, sin personas", imagenCredito=IA_CREDITO, imagenFuente="Generada el 7 dic 2026", imagenLicencia=IA_LICENCIA, imagenTipo="ilustracion-ia", imagenEstado="generada",
   imagenPrompt="Architectural photograph for a magazine: a bright empty corridor of a modern public technical university in Medellín, concrete and brick, tropical plants, morning sun, lockers and open classroom doors. No people, no text, no logos."),
 "documentos": dict(imagen="img/documentos.webp", imagenAlt="Escritorio de madera con una pila de documentos en blanco, una pluma estilográfica y un sello", imagenCredito=IA_CREDITO, imagenFuente="Generada el 7 dic 2026", imagenLicencia=IA_LICENCIA, imagenTipo="ilustracion-ia", imagenEstado="generada",
   imagenPrompt="Editorial still-life photograph: a wooden desk with blank official documents, a fountain pen and a round rubber stamp, soft window light. No people, no readable text, no logos."),
}
def propuesta(prompt):
    return dict(imagen=None, imagenAlt="", imagenCredito="", imagenFuente="", imagenLicencia="", imagenTipo="ilustracion-svg", imagenEstado="propuesta", imagenPrompt=prompt)
def D(valor, etiqueta): return dict(valor=valor, etiqueta=etiqueta)
def G(titulo, unidad, series, fuente, nota=""):
    return dict(tipo="barras", titulo=titulo, unidad=unidad, series=[dict(etiqueta=a, valor=b, texto=c) for a, b, c in series], fuente=fuente, nota=nota)

EDITORIAL = {
 "n-20261122-cupos-itm-pascual-colmayor": dict(titularCorto="13.000 cupos gratis compiten por el aspirante de Cesde", bajadaEditorial="ITM, Pascual Bravo y Colmayor cierran inscripciones el 6 y el 9 de diciembre. Cesde compite en tiempo e ingreso, no en precio.",
   datosDestacados=[D("8.855", "cupos nuevos en el ITM"), D("62 %", "de los apoyos de Matrícula Cero ya entregados (67.285 de 108.000)"), D("9 dic", "cierre de inscripciones del ITM")],
   grafico=G("Cupos de pregrado 2027-1 por institución", "cupos", [("ITM", 8855, "8.855"), ("Colmayor", 1950, "1.950"), ("Pascual Bravo", 1900, "más de 1.900")], "Alcaldía de Medellín, 22 nov 2026", "Pascual Bravo informa «más de 1.900» con posgrado incluido; Colmayor suma 190 cupos de posgrado aparte."), **IMG["campus"]),
 "n-20261204-matricula-firme": dict(titularCorto="Matrícula FIRME: la gratuidad cambiaría de reglas", bajadaEditorial="Es un anuncio, no una norma: no hay requisitos, presupuesto ni transición. Para Cesde la ventana se abriría en 2027, no hoy.",
   datosDestacados=[D("Ley 2307", "de 2023: la gratuidad es política de Estado"), D("67.285", "apoyos de Matrícula Cero en Medellín (programa municipal distinto)")], **IMG["documentos"]),
 "n-20261117-sena-estrategia-dios": dict(titularCorto="El SENA se prepara para competir mejor en 2027", bajadaEditorial="La estrategia D.I.O.S. pone IA, datos y empresas en el centro: justo el terreno donde Cesde se diferencia.",
   datosDestacados=[D("4", "ejes: digital, innovación, oferta y sostenibilidad"), D("2027–2030", "horizonte de la hoja de ruta")], **propuesta("Editorial photograph: an empty vocational training workshop with steel workbenches, neatly arranged tools, a laptop and a small CNC machine, warm morning light. No people, no text, no logos.")),
 "n-20261126-sena-convocatoria-2027": dict(titularCorto="El SENA abrió cupos gratis: los no admitidos llegan en diciembre", bajadaEditorial="Las inscripciones cerraron el 2 de diciembre y las clases empiezan en enero. Cesde arranca el 15 de febrero.",
   datosDestacados=[D("1.125", "cupos en Caldas, un ejemplo regional"), D("15 feb", "inicio de Cohorte 2 y Fast-track en Cesde")], **propuesta("Editorial still-life: an enrollment form, a pen and a smartphone with a dark screen on a classroom desk, soft light. No people, no readable text, no logos.")),
 "n-20261119-becas-jovenes-palante": dict(titularCorto="3.000 becas para técnicos laborales fuera del Valle de Aburrá", bajadaEditorial="Matrícula completa y hasta $530.000 de apoyo. Rionegro y Apartadó, sedes de Cesde, están en municipios elegibles.",
   datosDestacados=[D("$530.000", "apoyo económico máximo por becario"), D("160", "programas en 60 municipios"), D("6.128", "matriculados en la segunda convocatoria")],
   grafico=G("Matriculados por convocatoria de Becas Jóvenes Pa'Lante", "jóvenes", [("1.ª convocatoria", 5100, "5.100"), ("2.ª convocatoria", 6128, "6.128")], "El Colombiano, 19 nov 2026"),
   **propuesta("Landscape photograph: a small Andean town in Antioquia, white houses with colorful doors, green mountains, a modest school with an open gate, soft light. No people, no text, no logos.")),
 "n-20261103-icetex-credito-etdh-2027": dict(titularCorto="Crédito ICETEX para técnicos: paga el 70 % al certificarte", bajadaEditorial="La convocatoria 2027-1 abrió con 15.000 cupos y una línea para formación para el trabajo. Falta confirmar sus condiciones en el portal oficial.",
   datosDestacados=[D("15.000", "créditos nuevos en 2027-1"), D("25.000", "meta de créditos en 2027"), D("95.000", "beneficiarios pueden renovar")], **propuesta("Editorial still-life: an open notebook, a simple calculator and small stacks of coins of increasing height on a wooden table, window light. No people, no readable text, no logos.")),
 "n-20261127-cesde-informe-empleabilidad": dict(titularCorto="6 de cada 10 egresados de Cesde ya trabajan", bajadaEditorial="Es el mejor dato de la temporada, siempre que salga con su metodología: no es comparable sin más con el 85 % de 2022.",
   datosDestacados=[D("6 de 10", "egresados con empleo (Informe 2025)"), D("66 %", "de becarios Cesde–Comfama con empleo en su primer año"), D("420+", "empresas aliadas en Grupos Empresariales")], **propuesta("Editorial still-life: tools of different trades hanging on wooden hooks — a safety helmet, a stethoscope, a chef apron, headphones — warm light. No people, no text, no logos.")),
 "n-20261204-mensajes-captacion-2027": dict(titularCorto="«Gratis» domina la captación; Cesde juega con empleo e ingreso", bajadaEditorial="La oferta pública habla de costo cero. El diferencial de Cesde es estudiar con apoyo de hasta un salario mínimo y terminar en un año.",
   datosDestacados=[D("hasta 1 SMMLV", "apoyo mensual en Grupos Empresariales"), D("1.200+", "oportunidades de patrocinio publicadas por Cesde")], **propuesta("Editorial still-life: a vintage megaphone on a pastel desk among blank flyers and a phone with a dark screen, soft daylight. No people, no readable text, no logos.")),
 "n-20261130-dane-desempleo-octubre": dict(titularCorto="El desempleo sube a 8,4 %; Medellín resiste con 7,4 %", bajadaEditorial="El país tiene 325.000 ocupados menos que hace un año. Medellín comparte con Bogotá la tasa más baja.",
   datosDestacados=[D("8,4 %", "desempleo nacional en octubre"), D("7,4 %", "Medellín, trimestre agosto–octubre"), D("325.000", "ocupados menos en un año")],
   grafico=G("Desempleo nacional mensual (%)", "%", [("Oct 2025", 8.2, "8,2 %"), ("Sep 2026", 8.0, "8,0 %"), ("Oct 2026", 8.4, "8,4 %")], "DANE vía Portafolio y Minuto30, 30 nov 2026", "Tasas mensuales nacionales. Medellín se mide en trimestre móvil y no se compara en esta gráfica.")),
 "n-20261127-salario-minimo-2027": dict(titularCorto="Salario mínimo 2027: el 10 de diciembre llegan las propuestas", bajadaEditorial="La cifra que salga mueve el costo de cada aprendiz y el apoyo de Grupos Empresariales.",
   datosDestacados=[D("$1.750.905", "salario mínimo 2026, sin auxilio de transporte"), D("23 %", "alza decretada el año anterior"), D("10 dic", "propuestas de trabajadores y empresarios")]),
 "n-20261028-alianza-formacion-dual": dict(titularCorto="40.000 estudiantes en formación dual: Cesde está dentro", bajadaEditorial="La alianza la lidera el ITM. Cesde debe llegar con casos medibles, como el del Metro de Medellín.",
   datosDestacados=[D("40.000", "estudiantes: meta de la alianza"), D("61 %", "de empleadores no encuentra el talento que necesita"), D("33", "organizaciones en la alianza")], **propuesta("Editorial photograph: two safety helmets and a tablet on a clean factory workbench next to a training manual, warm light. No people, no text, no logos.")),
 "n-20261102-jovenes-ni-estudian-ni-trabajan": dict(titularCorto="330.000 jóvenes de Antioquia, sin estudio ni empleo", bajadaEditorial="Uno de cada cuatro jóvenes está por fuera. Necesitan formación corta y con ingreso.",
   datosDestacados=[D("21,9 %", "de los jóvenes de 15 a 28 años"), D("45,59 %", "pasa de inmediato a la educación superior en Antioquia")],
   grafico=G("Tránsito inmediato a la educación superior (%)", "%", [("Antioquia", 45.59, "45,59 %"), ("Colombia", 47.91, "47,91 %")], "Alcaldía de Medellín, 28 oct 2026")),
 "n-20261120-iudigital-2027-1": dict(titularCorto="IU Digital: 26 programas virtuales para 2027-1", bajadaEditorial="La referencia de la oferta a distancia en Antioquia es pública y virtual. Publica admitidos el 18 de diciembre.",
   datosDestacados=[D("26", "programas 100 % virtuales"), D("12.023+", "estudiantes en 2025-2")]),
 "n-20261124-sena-banco-instructores": dict(titularCorto="El SENA abre 20.000 plazas para instructores", bajadaEditorial="El SENA también compite por los docentes. La preselección va hasta el 20 de diciembre.",
   datosDestacados=[D("20.000+", "plazas en el Banco de Instructores"), D("20 dic", "cierre de la preselección")]),
 "n-20260224-aprendices-sena-reforma-laboral": dict(titularCorto="Contratar un aprendiz ya cuesta casi lo mismo que pagar la cuota", bajadaEditorial="Antecedente de febrero de 2026: la monetización creció 68 % en 2025. Es la conversación que tendrán las empresas aliadas al renovar convenios.",
   datosDestacados=[D("$440.455 M", "monetización de la cuota en 2025"), D("75 % / 100 %", "del mínimo en fase lectiva / práctica"), D("1,5 SMLMV", "cuota mensual por aprendiz no vinculado")],
   grafico=G("Monetización de la cuota de aprendices (miles de millones de pesos)", "miles de millones", [("2021", 143.2, "$143.193 M"), ("2022", 170.5, "$170.473 M"), ("2023", 210.5, "$210.491 M"), ("2024", 262.8, "$262.802 M"), ("2025", 440.5, "$440.455 M")], "El Colombiano, 24 feb 2026 (cifras oficiales al 31 dic 2025)", "Publicado en febrero de 2026.")),
 "n-20261203-wef-empleos-2032": dict(titularCorto="64 % de los trabajadores deberá recualificarse antes de 2032", bajadaEditorial="El WEF prevé más empleos creados que perdidos. Enfermería está entre las ocupaciones que más crecen.",
   datosDestacados=[D("+89 M", "empleos netos a 2032"), D("+8 M", "empleos en enfermería"), D("14 de 100", "trabajadores no recibirán la formación necesaria")],
   grafico=G("Empleos a 2032 según el WEF (millones)", "millones", [("Creados", 217, "217 M"), ("Destruidos", 128, "128 M")], "Cooperativa.cl (EFE), 3 dic 2026", "Cifras de la nota de EFE; no se leyó el informe original.")),
 "n-20261106-medellin-empresas-ia": dict(titularCorto="El 81 % de las empresas de Medellín usará IA en tres años", bajadaEditorial="El 60 % forma a sus equipos en nivel básico o técnico: el nivel de Cesde.",
   datosDestacados=[D("81 %", "planea usar IA"), D("38 %", "ya usa IA o analítica avanzada"), D("60 %", "capacita en nivel básico o técnico")],
   grafico=G("Empresas de Medellín frente a la IA (%)", "%", [("Planea usar IA", 81, "81 %"), ("Capacita en nivel básico o técnico", 60, "60 %"), ("Necesita personal avanzado", 45, "45 %"), ("Ya usa IA", 38, "38 %")], "IFM Noticias sobre informe de Ruta N y C4IR, 6 nov 2026", "Indicadores distintos de la misma encuesta; no suman 100.")),
 "n-20261120-pulso-cti-startups": dict(titularCorto="Startups de Medellín: US$216 millones en 2026", bajadaEditorial="Más capital significa más demanda de perfiles técnicos de entrada.",
   datosDestacados=[D("+38 %", "frente a todo 2025"), D("17.009", "empleos directos en startups")],
   grafico=G("Capital captado por startups de Medellín (US$ millones)", "US$ M", [("2025 (año completo)", 157, "157"), ("2026 (parcial)", 216, "216")], "Impacto TIC sobre Pulso CTI 2026, 20 nov 2026", "La cifra de 2026 es parcial.")),
 "n-20261118-explain-ia-medellin": dict(titularCorto="Medellín habló de la brecha de IA con NVIDIA, Google y MIT", bajadaEditorial="El 92 % de los empleados usa IA, pero solo el 0,2 % de las empresas está en nivel avanzado.",
   datosDestacados=[D("92 %", "empleados que usan IA (EY)"), D("0,2 %", "empresas en nivel avanzado (Endeavor)")]),
}
DEFAULT_IMG = dict(imagen=None, imagenAlt="", imagenCredito="", imagenFuente="", imagenLicencia="", imagenTipo="ilustracion-svg", imagenEstado="sin-imagen", imagenPrompt="")
def minutos(n):
    txt = " ".join(str(n.get(k, "")) for k in ["resumen", "descripcion", "contexto", "antecedentes", "impactoCesde"]) + " " + " ".join(n.get("oportunidades", []) + n.get("amenazas", []) + n.get("acciones", []) + n.get("hechos", []) + n.get("hipotesis", []))
    return max(2, round(len(txt.split()) / 200))
for n in news:
    extra = EDITORIAL[n["id"]]
    for k, v in {**DEFAULT_IMG, **extra}.items():
        n[k] = v
    n["tiempoLectura"] = minutos(n)
    n.setdefault("grafico", None)
    n["editorialVersion"] = 2
assert all(len(n["titularCorto"]) <= 64 for n in news), [n["titularCorto"] for n in news if len(n["titularCorto"]) > 64]

N = {k: k for k in EDITORIAL}
def T(nid, queOcurrio, porQueImporta, queEvaluar): return dict(newsId=nid, queOcurrio=queOcurrio, porQueImporta=porQueImporta, queEvaluar=queEvaluar)
def O(tipo, texto, nid, porque, siguiente): return dict(tipo=tipo, texto=texto, newsId=nid, porque=porque, siguiente=siguiente)
EDS = {
 "diaria-2026-12-04": dict(tituloEditorial="Diciembre se decide entre lo gratis y lo rápido", subtituloEditorial="13.000 cupos públicos, becas y un SENA que se transforma: así llega la competencia a la temporada 2027-1.", plantillaPortada="A",
   portada="img/campus.webp", portadaAlt=IMG["campus"]["imagenAlt"], portadaCredito=IA_CREDITO, portadaFuente="Generada el 7 dic 2026", portadaLicencia=IA_LICENCIA,
   temasDestacados=["Competencia", "Becas y crédito", "Reformas", "Empleabilidad"],
   destacadosIds=["n-20261119-becas-jovenes-palante", "n-20261117-sena-estrategia-dios", "n-20261204-matricula-firme", "n-20261127-cesde-informe-empleabilidad", "n-20261204-mensajes-captacion-2027"],
   tresMinutos=[
    T("n-20261122-cupos-itm-pascual-colmayor", "ITM, Pascual Bravo y Colmayor abrieron cerca de 13.000 cupos para 2027-1, con matrícula de hasta 100 % cubierta.", "Es la competencia más directa por los jóvenes de Medellín y Bello justo en temporada de matrícula.", "Una campaña de segunda opción para no admitidos, con inicio el 15 de febrero."),
    T("n-20261119-becas-jovenes-palante", "La Gobernación abrió 3.000 becas de técnico laboral con matrícula completa y hasta $530.000 de apoyo, fuera del Valle de Aburrá.", "Rionegro y Apartadó, sedes de Cesde, están en municipios elegibles.", "Confirmar si Cesde es institución oferente del programa."),
    T("n-20261204-matricula-firme", "MinEducación anunció que la gratuidad en la educación superior pública dará paso a «Matrícula FIRME», con más peso en mérito y graduación.", "Si avanza, lo gratis dejaría de ser universal para estudiantes vulnerables.", "Seguir la mesa técnica y esperar el texto oficial antes de cambiar mensajes."),
    T("n-20261127-cesde-informe-empleabilidad", "Cesde publicó que 6 de cada 10 egresados trabajan (Informe de Empleabilidad 2025).", "Es el argumento central frente a la oferta gratuita, pero se comparará con el 85 % de 2022.", "Publicar la metodología y segmentar el dato por modalidad."),
   ],
   oportunidadesEdicion=[
    O("Captación", "Campaña «¿Tu cupo no salió? Empieza en febrero»", "n-20261122-cupos-itm-pascual-colmayor", "Las IES públicas y el SENA cierran inscripciones en diciembre; Cesde inicia el 15 de febrero.", "Mercadeo: pieza y segmentación Medellín y Bello antes del 9 de diciembre."),
    O("Relacionamiento empresarial", "Llevar casos medibles a la alianza de formación dual", "n-20261028-alianza-formacion-dual", "La alianza busca 40.000 estudiantes y la lidera el ITM.", "Dirección: designar responsable y documentar el caso Metro de Medellín."),
    O("Posicionamiento", "«Estudia y gana»: Grupos Empresariales como mensaje principal", "n-20261204-mensajes-captacion-2027", "Frente a «gratis», el diferencial de Cesde es el ingreso durante la formación.", "Mercadeo: prueba A/B frente a «6 de cada 10 trabajan»."),
    O("Captación", "Becas Pa'Lante en Rionegro y Apartadó", "n-20261119-becas-jovenes-palante", "3.000 becas con matrícula completa en municipios elegibles donde Cesde tiene sede.", "Dirección: confirmar elegibilidad esta semana."),
    O("Empleabilidad", "Publicar la empleabilidad por programa y modalidad", "n-20261127-cesde-informe-empleabilidad", "El 6 de cada 10 necesita contexto para no leerse como una caída.", "Dirección: nota metodológica en diciembre."),
    O("Innovación", "Oferta corporativa de IA aplicada al cargo", "n-20261106-medellin-empresas-ia", "El 60 % de las empresas de Medellín capacita en IA a nivel básico o técnico.", "Comercial: piloto con tres empresas aliadas en el primer trimestre."),
   ]),
 "semanal-2026-11-30": dict(tituloEditorial="La semana en que el empleo se enfrió", subtituloEditorial="Desempleo de 8,4 %, el anuncio de Matrícula FIRME y el informe de empleabilidad de Cesde.", plantillaPortada="C",
   dato="8,4 %", datoTexto="desempleo nacional en octubre de 2026 (DANE)", serie=[dict(etiqueta="Oct 2025", valor=8.2, texto="8,2 %"), dict(etiqueta="Sep 2026", valor=8.0, texto="8,0 %"), dict(etiqueta="Oct 2026", valor=8.4, texto="8,4 %")],
   portada=None, portadaAlt="", portadaCredito="", portadaFuente="", portadaLicencia="",
   temasDestacados=["Empleabilidad", "Reformas", "Marketing"],
   destacadosIds=["n-20261127-cesde-informe-empleabilidad", "n-20261204-mensajes-captacion-2027", "n-20261127-salario-minimo-2027", "n-20261203-wef-empleos-2032"],
   tresMinutos=[
    T("n-20261130-dane-desempleo-octubre", "El desempleo nacional subió a 8,4 % en octubre; Medellín marcó 7,4 % en agosto–octubre.", "Un mercado laboral más débil presiona la promesa de empleabilidad.", "Ampliar la base de empresas que contratan egresados en 2027."),
    T("n-20261204-matricula-firme", "MinEducación anunció Matrícula FIRME como reemplazo de la gratuidad.", "Podría cambiar quién accede gratis a la educación superior pública.", "Esperar reglas oficiales."),
    T("n-20261127-salario-minimo-2027", "Las propuestas del salario mínimo 2027 se presentan el 10 de diciembre.", "Mueve el costo de cada aprendiz y el apoyo de Grupos Empresariales.", "Simular tres escenarios de alza para empresas aliadas."),
   ], oportunidadesEdicion=[]),
 "mensual-2026-11": dict(tituloEditorial="Noviembre, el mes de la oferta gratuita", subtituloEditorial="Crédito ICETEX, 3.000 becas, 13.000 cupos públicos y un SENA en transformación movieron el tablero.", plantillaPortada="B",
   portada=None, portadaAlt="", portadaCredito="", portadaFuente="", portadaLicencia="",
   temasDestacados=["Financiación", "Competencia", "Innovación", "Formación dual"],
   destacadosIds=["n-20261119-becas-jovenes-palante", "n-20261103-icetex-credito-etdh-2027", "n-20261028-alianza-formacion-dual", "n-20261106-medellin-empresas-ia", "n-20261102-jovenes-ni-estudian-ni-trabajan"],
   tresMinutos=[
    T("n-20261117-sena-estrategia-dios", "El Gobierno lanzó la estrategia D.I.O.S. para modernizar el SENA entre 2027 y 2030.", "El SENA competirá con más IA y más empresas, el terreno de Cesde.", "Matriz trimestral de oferta SENA frente a Cesde."),
    T("n-20261103-icetex-credito-etdh-2027", "El ICETEX reabrió crédito para 2027-1 con una línea para formación para el trabajo.", "Puede reducir la barrera de pago del Técnico Regular.", "Confirmar elegibilidad de los programas de Cesde."),
    T("n-20261122-cupos-itm-pascual-colmayor", "Medellín abrió cerca de 13.000 cupos públicos para 2027-1.", "Competencia directa por el mismo aspirante.", "Campaña de segunda opción."),
   ], oportunidadesEdicion=[]),
}
for e in editions:
    e.update(EDS[e["id"]])
especial_ids = ["n-20261122-cupos-itm-pascual-colmayor", "n-20261126-sena-convocatoria-2027", "n-20261120-iudigital-2027-1", "n-20261119-becas-jovenes-palante", "n-20261103-icetex-credito-etdh-2027", "n-20261204-matricula-firme", "n-20261204-mensajes-captacion-2027", "n-20261127-cesde-informe-empleabilidad", "n-20261102-jovenes-ni-estudian-ni-trabajan"]
editions.append(dict(id="especial-2026-12-09-matriculas", tipo="especial", numero=1, fecha="2026-12-09", periodo="Selección curada de hallazgos ya registrados (28 oct – 4 dic 2026)",
  newsIds=especial_ids, lead="n-20261122-cupos-itm-pascual-colmayor",
  tituloEditorial="Temporada de matrículas 2027-1", subtituloEditorial="Todo lo que compite por el mismo aspirante entre diciembre y febrero, y dónde puede ganar Cesde.", plantillaPortada="D",
  portada=None, portadaAlt="", portadaCredito="", portadaFuente="", portadaLicencia="",
  temasDestacados=["Cupos públicos", "SENA", "Becas y crédito", "Mensajes de captación"],
  destacadosIds=["n-20261126-sena-convocatoria-2027", "n-20261119-becas-jovenes-palante", "n-20261103-icetex-credito-etdh-2027", "n-20261204-mensajes-captacion-2027"],
  sintesis=["Entre diciembre y febrero, el mismo aspirante recibe ofertas gratuitas del SENA, de las IES públicas de Medellín y de la Gobernación, más crédito del ICETEX. Esta edición especial no trae hallazgos nuevos: reúne los ya registrados que compiten por esa decisión.",
            "El espacio de Cesde está en el calendario y el ingreso: la Cohorte 2 y el Fast-track empiezan el 15 de febrero, después de los resultados públicos, y Grupos Empresariales paga hasta un salario mínimo mientras se estudia."],
  acciones=[dict(texto="Calendario de pauta amarrado a los cierres y resultados de la competencia: 6, 9 y 18 de diciembre.", areas=["Mercadeo"], plazo="Diciembre"),
            dict(texto="Guion comercial para aspirantes que esperan resultados del SENA o de una IES pública.", areas=["Comercial"], plazo="Antes del 10 de diciembre", nota="n-20261126-sena-convocatoria-2027")],
  tresMinutos=[
    T("n-20261126-sena-convocatoria-2027", "El SENA cerró el 2 de diciembre las inscripciones de su primera convocatoria 2027; las clases empiezan en enero.", "Los no seleccionados ya decidieron estudiar un técnico.", "Pauta de recuperación del 10 de diciembre al 15 de enero."),
    T("n-20261120-iudigital-2027-1", "La IU Digital publica admitidos el 18 de diciembre.", "Es el referente de la oferta virtual pública en Antioquia.", "Pieza para no admitidos con el técnico a distancia de Desarrollo de Software."),
    T("n-20261103-icetex-credito-etdh-2027", "El ICETEX tiene una línea para formación para el trabajo: 30 % durante y 70 % al certificarse.", "Responde a la objeción de precio.", "Confirmar elegibilidad y sumarla a opciones de pago."),
  ], oportunidadesEdicion=[]))
for e in editions:
    ids_ = [e.get("lead")] + e.get("destacadosIds", [])
    e["tiempoLectura"] = sum(next(n["tiempoLectura"] for n in news if n["id"] == i) for i in ids_ if i)
    e["editorialVersion"] = 2
config["alertas"]["vigenciaDias"] = 30
config["areas"] = ["Mercadeo", "Comercial", "Dirección", "Innovación", "Empleabilidad", "Comunicaciones"]

# fichas ampliadas y movimientos de competencia (tools/competencia.py)
_cp = pathlib.Path(__file__).resolve().parent.parent / "data" / "competencia.json"
movimientos = []
if _cp.exists():
    _c = json.loads(_cp.read_text(encoding="utf-8"))
    _by = {c["id"]: c for c in competitors}
    for cid, extra in _c["fichas"].items():
        if cid in _by: _by[cid].update(extra)
        else: competitors.append(dict(id=cid, **extra))
    movimientos = _c["movimientos"]
vigilancia = []
_dp = _cp.parent / "directos.json"
if _dp.exists():
    _d = json.loads(_dp.read_text(encoding="utf-8")); _ids = {c["id"]: c for c in competitors}
    for cid, x in {**_d["fichas"], **_d["extra"]}.items():
        if cid in _ids: _ids[cid].update(x)
        else: competitors.append(x)
    movimientos = movimientos + _d["movimientos"]
    vigilancia = [{"id": "estado", "detalle": {k: v["revisado"] for k, v in _d["vigilancia"].items()}}]
out = dict(version=2, generado="2026-12-21", news=news, competitors=competitors, sources=sources, editions=editions, runs=runs, movimientos=movimientos, vigilancia=vigilancia, config=config)
p = pathlib.Path(__file__).resolve().parent.parent / "data" / "edicion-inicial.json"
p.write_text(json.dumps(out, ensure_ascii=False, indent=1), encoding="utf-8")

# reporte de calificaciones con los pesos por defecto
W = config["weights"]
for n in sorted(news, key=lambda n: -sum(W[k] * v for k, v in n["criterios"].items())):
    s = round(sum(W[k] * v for k, v in n["criterios"].items()) / 100)
    print(f"{s:3d}  {n['confianza']:5s}  {n['categoria']:13s} {n['titular'][:80]}")
print(len(news), "noticias ·", len(competitors), "competidores ·", len(sources), "fuentes ·", p.stat().st_size // 1024, "KB")
