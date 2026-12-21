"""Competidores directos (institutos técnicos) leídos en su propio sitio web el 21 de diciembre de 2026.

Entradas (carpeta de trabajo del rastreo): ext.json / ext2.json (tools/vigia.js + extractor) y ant.json
(registro oficial de programas ETDH, MinEducación, datos.gov.co 2v94-3ypi, corte nov 2020).
Uso: python3 tools/competencia_directos.py CARPETA  -> data/directos.json
"""
import json, re, sys, pathlib, unicodedata, hashlib, glob
W = pathlib.Path(sys.argv[1]); HOY = "2026-12-21"
nz = lambda s: re.sub(r"\s+", " ", unicodedata.normalize("NFD", s or "").encode("ascii", "ignore").decode().lower()).strip()
X = json.load(open(W / "vig/ext.json")); X2 = json.load(open(W / "vig/ext2.json")); SIET = json.load(open(W / "etdh/ant.json"))
FAM = dict(software=r"sistemas inform|software|computad|informatic|programacion|soporte.*tecnolog|soporte de sist|soporte tic|\btic\b|codific|analisis.*datos|visualizacion de datos|aplicaciones|redes y tele|multimedia y web|tecnologia digital",
 salud=r"enfermer|salud(?! en el| y la)(?! ocup)|farmac|salud oral|dental", infancia=r"infancia|adulto mayor|geriatr|preescolar|pedagog",
 gastro=r"cocin|gastron|panader|pasteler|reposter|culinar|mesa y bar", creativas=r"disen|grafic|moda|fotogra|audiovis|contenidos dig|publicidad|sonido|locucion|television|musica|patron|confec",
 admin=r"administra|contab|contable|financ|secretar|archivo|documental|oficin", mercadeo=r"mercade|marketing|ventas|comerciales", talento=r"talento|gestion humana|recursos humanos|nomina|auxiliar de personal|asistente de personal",
 logistica=r"logist|comercio ext|comercio intern|almacen|bodeg|suministros|distribucion(?! y uso)|portuari", electro=r"electr|mecatron|mecanica ind|automatiz|energia|refriger|soldad|instrumentacion", sst=r"seguridad (y salud )?en el trabajo|seguridad ocup|seguridad en el tra|riesgo lab|salud ocup")
fam = lambda t: [k for k, r in FAM.items() if re.search(r, nz(t))]
# id: (nombre, sigla, sedes, segmento, tipo, patrón SIET, sitio principal, municipio SIET)
I = {
 "ceipa": ("CEIPA · técnicos laborales y educación continua", "CEIPA", ["Sabaneta", "Virtual"], "privada", "directo", ""),
 "cedenorte": ("Cedenorte Institución Técnica", "CDN", ["Bello", "Rionegro"], "etdh", "directo", "cedenorte"),
 "asdi": ("Politécnico ASDI", "ASDI", ["Rionegro"], "etdh", "directo", r"asdi\b(?!.*cetasdi)"),
 "cetasdi": ("Politécnico CETASDI", "CTSD", ["Rionegro"], "etdh", "directo", "cetasdi"),
 "asys": ("Politécnico ASYS", "ASYS", ["Rionegro"], "etdh", "directo", r"^asys$"),
 "fesni": ("Fundación Educativa San Nicolás (FESNI)", "FESNI", ["Rionegro", "Marinilla"], "etdh", "directo", "fesni"),
 "coredi": ("Tecnológico COREDI", "CRD", ["Marinilla", "Rionegro"], "privada", "directo", "coredi"),
 "uco": ("Universidad Católica de Oriente · técnicos y extensión", "UCO", ["Rionegro"], "privada", "indirecto", "catolica de oriente"),
 "polimayor": ("Politécnico Mayor", "PMY", ["Medellín"], "etdh", "directo", "politecnico mayor"),
 "ime": ("IME Escuelas Técnicas", "IME", ["Medellín"], "etdh", "directo", "metropolitano de educacion ime"),
 "cafor": ("Politécnico CAFOR", "CAFOR", ["Medellín"], "etdh", "directo", "cafor"),
 "funca": ("FUNCA", "FUNCA", ["Itagüí"], "etdh", "directo", "funca"),
 "ciandco": ("Politécnico CIANDCO", "CIAN", ["Medellín", "Bello"], "etdh", "directo", "ciandco|centro de investigacion y capacitacion odont"),
 "cedes": ("CEDES · Educación en Salud", "CEDES", ["Medellín", "Rionegro"], "etdh", "directo", "cedes"),
 "edesa": ("EDESA", "EDESA", ["Medellín", "La Ceja"], "etdh", "directo", "edesa"),
 "compuedu": ("Compuedu", "CEDU", ["Medellín"], "etdh", "directo", "compuedu"),
 "metroant": ("Instituto Metropolitano de Antioquia", "IMA", ["Bello"], "etdh", "directo", "metropolitano de antioquia"),
 "upa": ("UPA · Unidos por Antioquia", "UPA", ["Bello"], "etdh", "directo", "unidos por antioquia"),
 "polintegral": ("Politécnico Integral Colombiano", "PIC", ["Envigado"], "etdh", "directo", "integral colombiano"),
 "intesa": ("INTESA", "INT", ["Itagüí"], "etdh", "directo", "intesa"),
 "compucec": ("Compucec", "CPC", ["Medellín", "Itagüí"], "etdh", "directo", "compucec"),
 "api": ("Academia Politécnica Interactiva", "API", ["Itagüí"], "etdh", "directo", "politecnica interactiva"),
 "corpoempresarial": ("Corpoempresarial", "CTE", ["Itagüí", "Medellín"], "etdh", "directo", "tecnologica empresarial"),
 "poliantioquia": ("Politécnico de Antioquia", "PDA", ["Medellín"], "etdh", "directo", r"politecnico de antioquia"),
 "compuestudio": ("Compuestudio", "CPE", ["Medellín"], "etdh", "directo", "formal y de educacion para el trabajo"),
 "icct": ("ICCT · Capacitación Técnica", "ICCT", ["Medellín"], "etdh", "directo", "icct$"),
 "andinoibero": ("Politécnico Andino Iberoamericano", "PAI", ["Medellín"], "etdh", "directo", "andino iberoamericano"),
 "altonivel": ("Politécnico Alto Nivel", "PAN", ["Medellín"], "etdh", "directo", "politecnico de colombia"),
 "polisuperior": ("Politécnico Superior de Colombia", "PSC", ["Medellín", "Virtual"], "etdh", "directo", "superior de colombia"),
 "multitecnico": ("Centro de Estudios Multitécnico", "MULT", ["Medellín"], "etdh", "directo", "multitecnico"),
 "cencala": ("Cencala", "CNC", ["Medellín", "La Ceja"], "etdh", "directo", "cencala"),
 "centrolatino": ("Centro Latino", "CLAT", ["Medellín"], "etdh", "directo", "centro latino"),
 "cemped": ("CEMPED", "CMP", ["Medellín"], "etdh", "directo", "cemped"),
 "enlaces": ("Enlaces Centro de Formación", "ENL", ["Medellín"], "etdh", "directo", "enlaces"),
 "etdea": ("Escuela de Tecnologías de Antioquia (ETdeA)", "ETA", ["Medellín"], "privada", "directo", "tecnologias de antioquia"),
 "esditec": ("ESDITEC · Escuela de Diseño Técnico", "ESD", ["Medellín"], "etdh", "directo", "esditec"),
 "asa": ("Academia Superior de Artes", "ASA", ["Medellín"], "privada", "directo", "academia superior de artes"),
 "eas": ("Escuela de Audio y Sonido (EAS)", "EAS", ["Envigado"], "etdh", "directo", "audio y sonido"),
 "debora": ("Tecnológico de Artes Débora Arango", "DA", ["Envigado", "Rionegro"], "publica", "indirecto", "debora arango"),
 "marianomoreno": ("Instituto Mariano Moreno · Gastronomía", "MM", ["Medellín"], "etdh", "directo", "mariano moreno"),
 "itse": ("ITSE", "ITSE", ["Medellín"], "etdh", "directo", "sintesis electronica"),
 "salesiano": ("Instituto Salesiano Pedro Justo Berrío", "PJB", ["Medellín"], "etdh", "directo", "pedro justo"),
 "siigo": ("Fundación Siigo", "SIIGO", ["Medellín"], "programa", "directo", ""),
 "unisabaneta": ("Unisabaneta · técnicas laborales", "UNIS", ["Sabaneta"], "privada", "directo", ""),
 "uniminuto": ("UNIMINUTO · Bello, Itagüí, Rionegro y Urabá", "UMD", ["Bello", "Itagüí", "Rionegro", "Apartadó"], "privada", "directo", "minuto de dios"),
 "fesu": ("FESU · Urabá", "FESU", ["Apartadó"], "privada", "directo", "estudios superiores universitarios uraba"),
 "itea": ("ITEA · Instituto Técnico Educativo Americano", "ITEA", ["Apartadó", "Medellín"], "etdh", "directo", "educativo americano"),
 "ecosesa": ("Ecosesa", "ECO", ["Apartadó"], "etdh", "directo", "ecosesa$"),
 "uniban": ("Instituto Técnico Unibán", "UNB", ["Apartadó", "Carepa"], "etdh", "directo", "uniban"),
}
MANUAL = {  # leído en banners o páginas que el extractor no lista
 "ceipa": ["Técnico Laboral Auxiliar Administrativo", "Técnico Laboral Auxiliar de Almacén"],
 "asys": [], "intesa": ["Técnico en Desarrollo de Software"], "centrolatino": ["Técnico laboral en auxiliar de sistemas informáticos"],
 "unisabaneta": ["Acompañamiento Lúdico e Inclusivo para la Primera Infancia", "Desarrollo de Multimedia y Web", "Soporte y Tecnología Digital", "Marketing Digital", "Programación de Aplicaciones para Dispositivos Móviles", "Redes y Telecomunicaciones", "Instructor en Preparación Física y Entrenamiento Deportivo"],
 "ime": ["Técnico Laboral en Auxiliar de Seguridad en el Trabajo", "Programa técnico en Locución", "Técnico Laboral en Montaje, Producción Técnica y Amplificación de Sonido en Vivo"],
 "eas": ["Producción Musical", "DJ Productor", "Artes de la Voz y el Canto", "Música para la Industria"],
 "siigo": ["Técnico laboral en Contabilidad y Finanzas", "Asistente de Programación de TIC", "Centros de Distribución", "Técnico Laboral en Seguridad Ocupacional", "Auxiliar Administrativo", "Auxiliar de Gestión Humana"],
}
CMAN = {"edesa": ["Curso de Toma de Muestras", "Curso de Primeros Auxilios", "Curso de Código Fucsia", "Curso de RCP Básico", "Curso de Inyectología"],
 "fesni": ["Creación de colecciones de moda comercial (12 h)", "Marketing digital desde cero (12 h)", "Fotografía desde cero (12 h)", "Fotografía de producto (12 h)", "Formación de auditores internos (4 h)", "Presentaciones con Prezi y Canva (8 h)", "Capacitación para meseros (12 h)", "Taller de decoración navideña (8 h)"],
 "cafor": ["Diplomado IA aplicada a la Electricidad (120 h, virtual)", "Diplomado IA aplicada a la Electrónica (120 h, virtual)", "Diplomado IA aplicada a la Mecánica (120 h, virtual)", "Diplomado en Analizadores de Red (120 h, virtual)"],
 "ime": ["Curso virtual Produciendo el Hit de TechHouse en FL Studio ($69.900 de lanzamiento)"], "asdi": ["Cursos Cisco"], "ceipa": ["Diplomado Fintech", "Diplomado SAGRILAFT"]}
BADT = re.compile(r"^(tecnico laboral (en|en auxiliar|en auxiliar en|en asistencia|en atencion)|tecnologia (y|e) .*|tecnicas (de|para) .*|programa tecnico \d.*|tecnicos y bach.*|tecnicos academicos.*|tecnicos? .*en bogota|tecnico en mecanica de motos dura.*|auxiliar .*\d+ (hrs|semestres).*|.*perfil pensum|auxiliar administrativa extension|tecnologia de la informacion y la com.*|auxiliar .*, 3 semestres.*|tecnico laboral mercadeo|programa tecnico (de|en) .*)$")
CES = {"Medellín", "Bello", "Rionegro", "Apartadó"}

# ---- movimientos leídos en el sitio de cada competidor (banner = texto leído en la imagen) ----
def M(c, slug, tipo, tit, det, imp, url, cesde, prog=(), nota="", fecha=HOY, banner=False):
    d = dict(id=f"m-{fecha.replace('-', '')}-{c}-{slug}", competidorId="c-" + c, fecha=fecha, fechaDeteccion=HOY, tipo=tipo, titulo=tit, detalle=det, impacto=imp, programas=list(prog), fuente=dict(nombre="Sitio oficial", url=url), cesde=cesde, verificado=True)
    if banner: d["banner"] = True
    d["nota"] = nota or ("Texto leído en un banner del sitio; sin fecha de publicación, observado el 21 de diciembre." if banner else "Página sin fecha de publicación; observada el 21 de diciembre.")
    return d
MV = [
 M("asdi", "nuevos-programas", "oferta", "ASDI lanza dos técnicos nuevos para 2027 en Rionegro: Audiovisual y Energía", "Banner «Matrículas 2027 · Nuevos Programas»: Diseño y Comunicación Audiovisual, y Sistemas de Distribución y Uso Final de Energía. El sitio publica 90 % de estudiantes vinculados a empresas tras la práctica.", "alto", "https://www.asdi.edu.co/", "Entra directo contra Producción Audiovisual y Electromecánica de Cesde en Rionegro: conviene comparar pensum, precio y empleabilidad antes de la cohorte del 15 de febrero.", ["Diseño y Comunicación Audiovisual", "Sistemas de Distribución y Uso Final de Energía"], banner=True),
 M("asdi", "a-distancia", "oferta", "ASDI ofrece técnicas a distancia (EDUMOVIR)", "Banner «¡A distancia!»: Técnicas Administrativas, Mercadeo Digital, Hotelería y Turismo, y Artes Gráficas Digitales.", "medio", "https://www.asdi.edu.co/", "Compite con la oferta a distancia de Cesde en el Oriente antioqueño.", ["Técnicas Administrativas", "Mercadeo Digital", "Artes Gráficas Digitales"], banner=True),
 M("cetasdi", "descuento-2027", "precio", "CETASDI (Rionegro): $500.000 menos para nuevos que paguen de contado", "Matrículas 2027-1 del 15 de noviembre al 15 de febrero. Nuevos: $500.000 menos de contado o $300.000 a crédito; antiguos: 20 % o 10 %. Financiación directa: 40 % inicial y tres cuotas del 20 %. 22 técnicos presenciales de dos o tres semestres.", "alto", "https://cetasdi.edu.co/", "Mismo municipio, misma ventana y mismas familias de programas que Cesde Rionegro: hace falta un argumento de cierre propio antes del 15 de febrero.", ["Administración", "Sistemas informáticos", "Diseñador gráfico", "Comercio exterior", "Primera infancia"]),
 M("polimayor", "matricula-cero", "precio", "Politécnico Mayor: «matrícula gratis», solo se paga el formulario de $35.000", "La inicial del crédito educativo es $0 y el valor del semestre se financia en 5 cuotas mensuales. Banner «Matrículas abiertas 2027-1».", "alto", "https://www.politecnicomayor.edu.co/cyr-matricula-gratis/", "«Matrícula gratis» es en realidad cuota inicial en $0. Es un gancho fuerte frente a la tarifa por semestre de Cesde: mostrar con claridad el plan de pagos propio."),
 M("polimayor", "diplomados-nuevos", "curso", "Politécnico Mayor publica cinco diplomados nuevos", "En «Nuevos cursos o diplomados»: Ley de Insolvencia, Brigadas de Emergencia, Fotografía Móvil, Ventas sin Fricción, y Protocolo de Atención a Víctimas de Violencias Sexuales.", "medio", "https://www.politecnicomayor.edu.co/", "Fotografía Móvil y Ventas cruzan con educación continua de Cesde en creativas y mercadeo.", ["Ley de Insolvencia", "Brigadas de Emergencia", "Fotografía Móvil", "Ventas sin Fricción"]),
 M("cafor", "diplomados-ia", "curso", "CAFOR lanza diplomados de inteligencia artificial para oficios técnicos", "Banner «¡Lanzamiento! Diplomados nuevos»: IA aplicada a la Electricidad, a la Electrónica y a la Mecánica, y Analizadores de Red. 100 % virtuales, 120 horas.", "alto", "https://cafor.edu.co/", "Lleva la IA a los oficios antes que Cesde: idea directa para una microcredencial de IA en Electromecánica, Logística o Enfermería.", ["IA aplicada a la Electricidad", "IA aplicada a la Electrónica", "IA aplicada a la Mecánica", "Analizadores de Red"], banner=True),
 M("cafor", "empresas-2027", "campana", "CAFOR ofrece a empresas «tarifa 2026 congelada» y diagnóstico gratis para el plan 2027", "Banner «Para empresas · Plan 2027»: técnicos laborales, módulos, diplomados y cursos a la medida.", "medio", "https://cafor.edu.co/", "Apunta al mismo cliente que Grupos Empresariales.", banner=True),
 M("cafor", "matriculas-2027", "campana", "CAFOR: matrículas 2027 con kit del programa incluido y sello «matrícula gratis»", "Banner de matrículas 2027.", "medio", "https://cafor.edu.co/", "Compite con Electromecánica de Cesde usando el kit como valor agregado.", ["Electricista Industrial", "Mantenimiento Mecatrónico"], banner=True),
 M("intesa", "software", "oferta", "INTESA (Itagüí) anuncia un nuevo Técnico en Desarrollo de Software", "Banner «Nuevo programa: Técnico en Desarrollo de Software». Era una institución enfocada en salud.", "medio", "", "Un instituto de salud se mueve hacia software, donde Cesde ya compite con diez instituciones.", ["Desarrollo de Software"], nota="Leído en un banner sin fecha. El sitio de INTESA tiene enlaces de casinos insertados (parece intervenido): no se enlaza y conviene confirmar por teléfono.", banner=True),
 M("altonivel", "descuento-65", "precio", "Politécnico Alto Nivel: «últimos días» con hasta 65 % de descuento en técnicos", "Descuento sobre el valor de la matrícula y crédito directo sin codeudor y sin intereses. Técnicos presenciales en Medellín.", "alto", "https://politecnicoaltonivel.edu.co/programas-tecnicos-carreras-tecnicas-medellin/", "Descuento muy agresivo en administrativo, contable, talento humano y primera infancia. Responder con valor total y empleo, no con otro descuento."),
 M("altonivel", "diplomados-gratis", "curso", "Alto Nivel y Politécnico Superior usan diplomados virtuales gratis como puerta de entrada", "Inscripción y estudio gratis; el certificado cuesta $80.000. Áreas: salud, tecnología, educación, administración, finanzas, mercadeo, talento humano y diseño.", "medio", "https://politecnicoaltonivel.edu.co/diplomados-virtuales-gratis/", "Es el mismo embudo de Polisura: capta datos con lo gratis y vende el técnico."),
 M("unisabaneta", "modo-prima", "precio", "Unisabaneta: «Modo Prima», hasta 20 % de bono en matrícula para nuevos", "Banner navideño: «¡Que tu prima te ponga en modo universidad!». Aplica a estudiantes nuevos; inscripciones abiertas 2027-1 para técnicas laborales, pregrados y especializaciones.", "alto", "https://unisabaneta.edu.co/", "Aprovecha el pago de la prima de diciembre. Cesde puede usar el mismo momento hasta el 31 de diciembre con su tarifa 2026.", banner=True),
 M("unisabaneta", "becas-palante", "convocatoria", "Unisabaneta ofrece siete técnicas con Becas Jóvenes Pa'Lante hasta el 20 de enero", "Primera Infancia, Multimedia y Web, Soporte y Tecnología Digital, Marketing Digital, Aplicaciones Móviles, Redes y Telecomunicaciones, y Entrenamiento Deportivo.", "alto", "https://unisabaneta.edu.co/", "Técnicas gratuitas para el estudiante en cuatro áreas que Cesde también vende.", ["Marketing Digital", "Aplicaciones Móviles", "Multimedia y Web", "Primera Infancia"], banner=True),
 M("censa", "promotor-estrella", "campana", "CENSA paga $50.000 por cada persona referida: «Promotor Estrella»", "Banner principal del sitio: «$50.000 por cada persona que refieras en CENSA».", "medio", "https://www.censa.edu.co/sitio/inicio", "Convierte a sus estudiantes en vendedores. Comparar con el plan de referidos de Cesde.", banner=True),
 M("ime", "referidos", "campana", "IME: gana $50.000 por cada referido que se matricule", "«Refiere a un amigo o familiar y, si se matricula, ganas $50.000». Matrículas abiertas y doble certificación.", "medio", "https://ime.edu.co/", "Segundo competidor con el mismo incentivo de $50.000: ya es un estándar del mercado."),
 M("ime", "sst", "oferta", "IME promueve su Técnico en Seguridad en el Trabajo: $4.000.000 por nivel", "Página del programa con imagen cargada en diciembre de 2026 y valor por nivel de $4.000.000.", "medio", "https://ime.edu.co/tecnico-laboral-en-auxiliar-de-seguridad-en-el-trabajo/", "Referencia de precio para Seguridad Laboral de Cesde en Bello y Apartadó.", ["Auxiliar de Seguridad en el Trabajo"], nota="La página no dice si el programa es nuevo; la imagen del programa se cargó en diciembre de 2026."),
 M("metroant", "media-beca", "precio", "Metropolitano de Antioquia (Bello): media beca en Auxiliar en Enfermería", "«Matricúlate y obtén media beca». El saldo se paga en 15 cuotas mensuales; la página escribe «230.00 pesos» cada una.", "alto", "https://www.metropolitanodeantioquia.edu.co/", "Compite por Enfermería en Bello, donde Cesde tiene sede.", ["Auxiliar en Enfermería"], nota="La cifra de la cuota aparece como «230.00 pesos»; probablemente son $230.000, por confirmar. Página sin fecha."),
 M("poliantioquia", "nuevos", "oferta", "Politécnico de Antioquia anuncia dos técnicos en preparación", "Banner «Estamos trabajando en nuevos programas»: Auxiliar de Servicios en Actividad Física, Deporte y Recreación, y Técnico Laboral en Gestión Humana.", "medio", "https://politecnicodeantioquia.edu.co/", "Gestión Humana cruza con Talento Humano de Cesde. Aún no abre: hay tiempo.", ["Gestión Humana", "Actividad Física"], banner=True),
 M("poliantioquia", "ia-datos", "curso", "Politécnico de Antioquia ofrece diplomados virtuales de IA y datos", "Power BI, Big Data, IA para el análisis de datos en empresas, Herramientas de IA para empresas, Marketing Digital y Seguridad Digital, entre 16 publicados.", "medio", "https://politecnicodeantioquia.edu.co/", "Educación continua en IA para empresas: el mismo terreno de la oferta corporativa de Cesde.", ["Power BI", "Big Data", "IA para empresas"]),
 M("funca", "ia", "curso", "FUNCA (Itagüí) ofrece un curso de Herramientas de IA de 48 horas y diplomados contables", "Campaña «Que el 2027 te encuentre estudiando». Diplomados de Impuestos, Documentos Electrónicos, Adulto Mayor y Salas de Cirugía.", "medio", "https://funca.edu.co/", "Curso corto de IA para público general, formato fácil de replicar.", ["Herramientas de Inteligencia Artificial", "Adulto Mayor", "Impuestos"]),
 M("cencala", "credito", "precio", "Cencala: crédito sin interés en Medellín y La Ceja", "Banner «Paga a crédito y sin interés», con horarios de noche, sábados y domingos.", "medio", "https://www.cencala.edu.co/", "Horario dominical y cero interés para quien trabaja.", banner=True),
 M("edesa", "sin-bancos", "precio", "EDESA financia sin bancos y sin intereses en Medellín y La Ceja", "«Olvídate de los bancos»: cuota inicial y saldo en 5 cuotas durante el semestre, sin intereses.", "medio", "https://edesa.edu.co/", "Tercer instituto de salud con crédito propio sin intereses (con INDECAP y CEDES): la financiación directa ya es la norma en Enfermería."),
 M("andinoibero", "becas-80", "precio", "Politécnico Andino Iberoamericano: beca del 80 % de lo financiado si el estudiante se certifica", "Fondo con Lumni y Fundacer: cubre hasta el 100 % del semestre, manutención de hasta $500.000 por semestre y pagos de $30.000 mientras estudia.", "alto", "https://www.poliandino.edu.co/becaslumnifundacer", "Premia graduarse: argumento potente frente a quien teme endeudarse.", nota="Página sin fecha; confirmar si la convocatoria está abierta."),
 M("uniminuto", "subsidio-63", "precio", "UNIMINUTO: subsidios de hasta 63 % para matrículas antes del 31 de diciembre", "Banner navideño para pregrado y posgrado; el subsidio depende del programa y la sede.", "alto", "https://www.uniminuto.edu/", "Presente en Bello, Itagüí, Rionegro y Urabá, con el mismo cierre del 31 de diciembre que la tarifa 2026 de Cesde.", banner=True),
 M("marianomoreno", "gastronomia", "curso", "Mariano Moreno: cursos y diplomados de gastronomía con inicio en febrero de 2027", "Cocina, Panadería y Pastelería, Maestros del Fuego, Vinos, y bootcamps de Chocolatería y Parrilla. Financiación directa y sin intereses. Precios desde $3.318.000 o 5 cuotas de $705.600 (oferta hasta el 20 de diciembre).", "medio", "https://ismm.com.co/", "Compite con Arte Culinario y Pastelería de Cesde y muestra que los bootcamps cortos se venden solos.", ["Diplomado en Cocina", "Panadería, Pastelería y Repostería", "Bootcamp de Chocolatería"], nota="Tiene sedes en Medellín, Cali y Bogotá; la página no separa la sede de cada precio. La oferta venció el 20 de diciembre."),
 M("eas", "matriculas-2027", "convocatoria", "Escuela de Audio y Sonido (Envigado) inicia clases el 1 de febrero de 2027", "Matrículas 2027-1 en Producción Musical, DJ Productor, Voz y Canto, y Música para la Industria. Cursos de DJ, FL Studio y Sonido en Vivo; club de DJs desde $250.000 al mes.", "bajo", "https://eas.edu.co/", "Cruce parcial con Industrias Creativas y Producción Audiovisual."),
 M("fesu", "inscripciones", "convocatoria", "FESU (Apartadó) abre inscripciones gratis para técnicas laborales, tecnologías y educación continua", "Banner «Inscripciones abiertas · Inscríbete gratis» y línea de cursos, diplomados y seminarios para empresas.", "alto", "https://fesu.edu.co/", "Competidor directo de Cesde Apartadó, con ruta de técnico a profesional en la misma ciudad.", banner=True),
 M("uniban", "becas", "convocatoria", "Instituto Técnico Unibán se suma a Becas Jóvenes Pa'Lante en Carepa", "Programas técnicos laborales gratuitos a través de la Gobernación.", "medio", "https://fundauniban.org.co/", "Oferta gratuita en Urabá, área de influencia de Cesde Apartadó."),
 M("colmayor", "admitidos", "resultado", "Colmayor ya publicó los resultados de admisión 2027-1", "Banner «Ya puedes consultar los resultados del proceso de admisión». Mantiene inscripción gratuita para tecnologías presenciales, virtuales y territoriales.", "alto", "https://www.colmayor.edu.co/", "Hay no admitidos desde ya: activar la campaña de segunda opción.", banner=True),
 M("sapiencia", "no-preseleccionados", "campana", "Sapiencia ofrece «más opciones» a quienes no fueron preseleccionados: 28 universidades aliadas", "Banner «¡Ya son 28 universidades que hacen parte de nuestra alianza! Si no quedaste preseleccionado en los Fondos Sapiencia 2027-1, tenemos más opciones para ti».", "alto", "https://sapiencia.gov.co/", "Es la misma audiencia de segunda opción que busca Cesde. Preguntar cómo entrar a esa alianza.", banner=True),
 M("debora", "admitidos", "resultado", "Débora Arango publicó los admitidos de la segunda convocatoria 2027-1 en Envigado", "Banner con el listado de admitidos y asesorías de matrícula del 16 al 23 de diciembre.", "medio", "https://deboraarango.edu.co/", "No admitidos con perfil creativo: público para Producción Audiovisual, Diseño Gráfico y Fotografía.", banner=True),
 M("ceipa", "tecnicos", "oferta", "CEIPA compite en técnicos laborales: Auxiliar Administrativo, además de cursos y diplomados", "Técnico Laboral Auxiliar Administrativo con registro vigente por 5 años en Sabaneta (2 dic 2024) y Barranquilla (16 may 2025). Educación continua con cursos, microcredenciales y diplomados.", "medio", "https://ceipa.edu.co/tecnico/tecnica-laboral-en-auxiliar-administrativo/", "Marca de escuela de negocios en el técnico administrativo, con continuidad hacia pregrado.", ["Auxiliar Administrativo"], nota="No es un lanzamiento reciente: se registra como línea base. La página no publica precio ni fecha de inicio 2027."),
 M("cedenorte", "base", "oferta", "Cedenorte compite en Bello y Rionegro con diez técnicos y catorce diplomados", "Enfermería, Salud Oral, Administrativo en Salud, Servicios Farmacéuticos, Recursos Humanos, Diseño Gráfico, Contable, Seguridad en el Trabajo, Clínica Veterinaria y Emergencias.", "alto", "https://cedenorte.edu.co/programas-tecnicos-sede-bello/", "Está en dos de las cuatro ciudades de Cesde, con Enfermería, Farmacia, Diseño Gráfico y Talento Humano.", ["Enfermería", "Servicios Farmacéuticos", "Diseño Gráfico", "Recursos Humanos"], nota="Línea base: la página no indica cuáles son nuevos ni publica precios."),
 M("cedes", "cursos-salud", "curso", "CEDES ofrece 27 cursos y diplomados de salud en Medellín y Rionegro", "RCP, Triage, Urgencias, Seguridad del Paciente, Víctimas de Violencia Sexual y Primeros Auxilios, entre otros, con crédito directo.", "medio", "https://cedes.edu.co/", "Los cursos obligatorios de salud son una venta recurrente a egresados: oportunidad para Salud y Cuidado de Cesde.", ["RCP", "Urgencias", "Triage Hospitalario"], nota="Línea base: no se sabe cuáles son nuevos."),
]
bymov = {}
for m in MV: bymov.setdefault(m["competidorId"], []).append(m)

F = {}
for k, (nom, sig, sedes, seg, tipo, pat) in I.items():
    cid = "c-" + k; e = [x for x in (X.get(cid), X2.get("c2-" + k)) if x]; url = e[0]["url"] if e else ""
    tec, vis = [], set()
    def add(n, u, src=""):
        n = re.sub(r"\s+", " ", n).strip(" .-–"); n = n.capitalize() if n.isupper() else n
        base = re.sub(r"^(programa )?(tecnic[oa] |tecnico )?(laboral )?(por competencias )?(en |como )?(auxiliar |asistente )?(en |de )?", "", nz(n))
        if len(base) < 4 or BADT.match(nz(n)) or base in vis: return
        vis.add(base); tec.append(dict(programa=n[:110], nivel="Tecnología" if nz(n).startswith("tecnologia") else "Técnico laboral", modalidad="", duracion="", precio="", fuente=u if k != "intesa" else "", **({"registro": src} if src else {})))
    for n in MANUAL.get(k, []): add(n, url)
    for x in e if k != "siigo" else []:
        for n, u in x["tec"]: add(n, u)
    delsitio = len(tec)
    if len(tec) < 4 and pat:
        for d in SIET:
            if re.search(pat, nz(d["nombre_institucion"])) and "LABORAL" in d["tipo_certificado"].upper() and "BELLEZA" not in d["nombre_rpograma"]:
                add(d["nombre_rpograma"].capitalize(), "https://www.datos.gov.co/d/2v94-3ypi", "SIET, corte nov 2020")
    tec = tec[:24]; cur, cv = [], set()
    for n in CMAN.get(k, []): cur.append(dict(nombre=n, fuente=url)); cv.add(nz(n))
    for x in e:
        for n, u in x["cur"]:
            n = n.split(" - Polit")[0]; n = n.capitalize() if n.isupper() else n
            if nz(n) in cv or re.search(r"certificaci[oó]n (de|y)|prueba para|^taller (de )?confecci[oó]n i+$|horas (diplomado|herram)|siigo$", nz(n)) or re.search(r"^(curso|diplomado) \d+ horas", nz(n)): continue
            cv.add(nz(n)); cur.append(dict(nombre=n[:110], fuente=u))
    ff = sorted({f for t in tec for f in fam(t["programa"])}, key=list(FAM).index)
    enc = [s for s in sedes if s in CES]; mv = bymov.get(cid, []); pts = (1 if enc else 0) + (2 if len(ff) >= 5 else 1 if len(ff) >= 3 else 0) + (1 if any(m["impacto"] == "alto" for m in mv) else 0) + (1 if any(m["tipo"] == "oferta" and m["impacto"] in ("alto", "medio") for m in mv) else 0)
    am = "alta" if pts >= 4 else "media" if pts >= 2 else "baja"
    por = f"Cruza con {len(ff)} de las 11 familias de programas de Cesde" + (f" y está en {', '.join(enc)}, donde Cesde tiene sede" if enc else "") + ("; hoy mueve oferta o precio para 2027" if any(m["impacto"] == "alto" for m in mv) else "") + "."
    if k == "ceipa": am, por = "media", "Marca reconocida de escuela de negocios que entró a los técnicos laborales y vende cursos, microcredenciales y diplomados; por ahora cruza en administración y almacén."
    F[cid] = dict(id=cid, nombre=nom, sigla=sig, tipo=tipo, naturaleza={"etdh": "ETDH privada", "privada": "IES privada con técnicos o cursos", "publica": "IES pública", "programa": "Fundación"}[seg], segmento=seg, web=url if k != "intesa" else "", territorio=sedes, sedes=sedes, familias=ff,
        propuesta=(f"{len(tec)} programas registrados" + (f" y {len(cur)} cursos o diplomados" if cur else "") + f" · {', '.join(sedes)}."), amenaza=am, amenazaPor=por, oferta=tec, cursos=cur[:60], redes={}, diferenciacion=[], ultimaRevision=HOY,
        notas=("Agregado el 21 de diciembre de 2026 a partir de su sitio web." if delsitio >= 4 or not pat else "Agregado el 21 de diciembre de 2026. Su sitio no lista los programas en texto: los marcados con registro SIET (corte noviembre de 2020) están por confirmar.") + (" Nivel de amenaza calculado con una regla fija (cruce de familias, sede compartida y movimientos), por validar con el equipo."))

# cursos y diplomados de competidores que ya existían
EX = {}
for k in ("censa", "indecap", "polisura", "pascual", "colmayor", "iudigital", "tdea", "poli", "ucn", "uniremington", "ucc"):
    x = X.get("c-" + k); c = []
    for n, u in (x or {}).get("cur", []):
        if not re.search(r"^(curso|diplomado) \d+ horas|certificaci[oó]n (de|y)", nz(n)): c.append(dict(nombre=(n.capitalize() if n.isupper() else n)[:110], fuente=u))
    if c: EX["c-" + k] = dict(cursos=c[:60])

# línea base del vigía: huella de cada línea y de cada banner
def huella(s): return hashlib.sha1(re.sub(r"\s+", " ", s).strip().lower().encode()).hexdigest()[:8]
BT = {m["competidorId"]: [] for m in MV}
for m in MV:
    if m.get("banner"): BT[m["competidorId"]].append(dict(texto=m["titulo"], detalle=m["detalle"], desde=HOY, movId=m["id"]))
VG = {}
OUT = set(F) | {"c-" + k for k in "censa indecap polisura comfenalco ucc pascual colmayor sena uniremington ucn iudigital tdea poli sapiencia".split()}
for cid in sorted(OUT):
    p = W / "vig/out" / (cid + ".json")
    if not p.exists(): continue
    d = json.load(open(p)); pg = [q["url"] for q in d["paginas"] if q["estado"] == 200]
    if not pg: continue
    hs = list(dict.fromkeys(huella(l) for q in d["paginas"] for l in q["lineas"]))
    VG[cid] = dict(id=cid, url=d["url"], paginas=pg, revisado=d["revisado"], huellas=hs[:3500], claves=[b["clave"] for b in d["banners"]], anuncia=BT.get(cid, []))
out = dict(generado=HOY, fichas=F, extra=EX, movimientos=MV, vigilancia=VG)
q = pathlib.Path(__file__).resolve().parent.parent / "data" / "directos.json"; q.write_text(json.dumps(out, ensure_ascii=False), encoding="utf-8")
print(len(F), "fichas |", len(MV), "movimientos |", len(VG), "sitios vigilados |", sum(len(f["cursos"]) for f in F.values()) + sum(len(x["cursos"]) for x in EX.values()), "cursos |", q.stat().st_size // 1024, "KB")
for cid, f in sorted(F.items(), key=lambda z: z[1]["amenaza"]): print(f"{f['amenaza']:5} {f['nombre'][:42]:42} p{len(f['oferta']):2} c{len(f['cursos']):2} fam{len(f['familias'])} {','.join(f['familias'])[:70]}{' *SIET' if any(o.get('registro') for o in f['oferta']) else ''}")
