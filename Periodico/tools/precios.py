#!/usr/bin/env python3
"""Precios publicados por Cesde y su competencia -> data/precios.json

Todo sale de la página oficial de cada institución (campo fuente), leída el 22 de diciembre de 2026.
semestre  valor del semestre publicado (hasta = tope cuando varía por jornada)
total     valor de terminar el programa; tipo "publicado" (lo dice la página) o "calculado" (semestre x semestres)
total None = la página no permite calcularlo; 0 = gratuito
"""
import json, os
VISTO = '2026-12-22'
def fila(linea, programa, fuente, semestre=None, semestres=None, total=None, hasta=None, tipo=None, **x):
    r = dict(linea=linea, programa=programa, fuente=fuente, visto=VISTO)
    if semestre: r['semestre'] = semestre
    if hasta and hasta != semestre: r['semestreHasta'] = hasta
    if semestres: r['semestres'] = semestres
    if total is None and semestre and semestres and tipo != 'sin-total':
        total, tipo = semestre * semestres, 'calculado'
        if hasta and hasta != semestre: r['totalHasta'] = hasta * semestres
    r['total'] = total
    if total is not None: r['tipo'] = tipo or 'publicado'
    r.update({k: v for k, v in x.items() if v})
    return r

# ---------- Cesde ----------
W = 'https://cesde.edu.co/programas/'
CESDE = [fila(l, p, W + u, s, n, sede=c) for l, p, s, n, c, u in [
 ('software', 'Asistente en Desarrollo de Software', 1847500, 3, 'Medellín', 'medellin/tecnico-laboral-por-competencias-como-asistente-en-desarrollo-de-software-medellin/'),
 ('software', 'Asistente en Desarrollo de Software', 1824800, 3, 'Bello', 'bello/tecnico-laboral-por-competencias-en-asistente-en-desarrollo-de-software-bello/'),
 ('software', 'Análisis y Desarrollo de Software', 1826800, 3, 'Rionegro', 'rionegro/tecnico-laboral-por-competencias-en-auxiliar-en-analisis-y-desarrollo-de-software-rionegro/'),
 ('sistemas', 'Soporte de Sistemas Informáticos', 1677000, 3, 'Medellín', 'medellin/tecnico-laboral-por-competencias-en-soporte-de-sistemas-informaticos-medellin/'),
 ('administrativo', 'Asistente Administrativo', 1722500, 3, 'Medellín', 'medellin/tecnico-laboral-por-competencias-como-asistente-administrativo-medellin/'),
 ('administrativo', 'Asistente Administrativo', 1722500, 3, 'Bello', 'bello/tecnico-laboral-por-competencias-en-asistente-administrativo-bello/'),
 ('administrativo', 'Auxiliar Administrativo', 1608900, 3, 'Rionegro', 'rionegro/tecnico-laboral-por-competencias-como-auxiliar-administrativo-rionegro/'),
 ('contable', 'Asistente en Contaduría', 1722500, 3, 'Medellín', 'medellin/tecnico-laboral-por-competencias-como-asistente-en-contaduria-medellin/'),
 ('contable', 'Asistente Contable', 1722500, 3, 'Bello', 'bello/tecnico-laboral-como-asistente-contable-bello/'),
 ('mercadeo', 'Asistente en Mercadeo', 1722500, 3, 'Medellín', 'medellin/tecnico-laboral-por-competencias-como-asistente-en-mercadeo-medellin/'),
 ('mercadeo', 'Asistente en Mercadeo', 1722500, 3, 'Bello', 'bello/tecnico-laboral-en-asistente-en-mercadeo-bello/'),
 ('talento', 'Auxiliar de Talento Humano', 1708800, 3, 'Medellín', 'medellin/tecnico-laboral-por-competencias-en-auxiliar-de-talento-humano-medellin/'),
 ('logistica', 'Logística de Centros de Distribución', 1722500, 3, 'Medellín', 'medellin/tecnico-laboral-por-competencias-como-asistente-en-logistica-de-centros-de-distribucion-medellin/'),
 ('logistica', 'Suministros y Almacén', 1608900, 3, 'Rionegro', 'rionegro/tecnico-laboral-como-auxiliar-de-suministros-y-almacen-rionegro/'),
 ('comercio', 'Asistente en Comercio Internacional', 1722500, 3, 'Medellín', 'medellin/tecnico-laboral-por-competencias-como-asistente-en-comercio-internacional-medellin/'),
 ('comercio', 'Auxiliar en Comercio Internacional', 1608900, 3, 'Rionegro', 'rionegro/tecnico-laboral-por-competencias-en-auxiliar-en-comercio-internacional-rionegro/'),
 ('comercio', 'Auxiliar en Comercio Internacional', 1529300, 3, 'Apartadó', 'apartado/tecnico-laboral-por-competencias-en-auxiliar-en-comercio-internacional-apartado/'),
 ('sst', 'Auxiliar en Seguridad Laboral', 2327800, 3, 'Bello', 'bello/tecnico-laboral-por-competencias-en-auxiliar-en-seguridad-laboral-bello/'),
 ('sst', 'Auxiliar en Seguridad Laboral', 1517400, 3, 'Apartadó', 'apartado/tecnico-laboral-por-competencias-en-auxiliar-en-seguridad-laboral-apartado/'),
 ('diseno', 'Asistente en Diseño Gráfico', 1847500, 3, 'Medellín', 'medellin/tecnico-laboral-por-competencias-como-asistente-en-diseno-grafico-medellin/'),
 ('diseno', 'Asistente en Diseño Gráfico', 1847500, 3, 'Bello', 'bello/tecnico-laboral-por-competencias-en-asistente-en-diseno-grafico-bello/'),
 ('diseno', 'Auxiliar en Diseño Gráfico', 1722500, 3, 'Rionegro', 'rionegro/tecnico-laboral-por-competencias-como-auxiliar-en-diseno-grafico-rionegro/'),
 ('contenidos', 'Publicación de Contenidos Digitales', 2245200, 3, 'Medellín', 'medellin/tecnico-laboral-por-competencias-como-auxiliar-en-publicacion-de-contenidos-digitales-medellin/'),
 ('audiovisual', 'Producción Audiovisual', 2233800, 3, 'Medellín', 'medellin/tecnico-laboral-por-competencias-como-asistente-en-produccion-audiovisual-medellin/'),
 ('audiovisual', 'Producción Fotográfica', 2313400, 3, 'Medellín', 'medellin/tecnico-laboral-por-competencias-como-asistente-en-produccion-fotografica-medellin/'),
 ('moda', 'Diseño de Modas', 2631500, 3, 'Medellín', 'medellin/tecnico-laboral-por-competencias-como-asistente-en-diseno-de-modas-medellin/'),
 ('eventos', 'Producción de Eventos y Espectáculos', 2001400, 3, 'Medellín', 'medellin/tecnico-laboral-como-asistente-en-produccion-de-eventos-y-espectaculos/'),
 ('enfermeria', 'Auxiliar en Enfermería', 4301900, 3, 'Medellín', 'medellin/tecnico-laboral-por-competencias-como-auxiliar-en-enfermeria-medellin/'),
 ('farmacia', 'Auxiliar en Servicios Farmacéuticos', 2813400, 3, 'Medellín', 'medellin/tecnico-laboral-por-competencias-como-auxiliar-en-servicios-farmaceuticos-medellin/'),
 ('adminsalud', 'Auxiliar Administrativo en Salud', 2086100, 3, 'Medellín', 'medellin/tecnico-laboral-por-competencias-como-auxiliar-en-administrativo-en-salud-medellin/'),
 ('mayores', 'Atención y Cuidado a Personas Mayores', 2006600, 3, 'Medellín', 'medellin/tecnico-laboral-en-atencion-y-cuidado-a-personas-mayores-medellin/'),
 ('infancia', 'Atención Integral a la Primera Infancia', 1415700, 3, 'Medellín', 'medellin/tecnico-laboral-en-atencion-integral-a-la-primera-infancia-medellin/'),
 ('cocina', 'Arte Culinario', 3529200, 3, 'Medellín', 'medellin/tecnico-laboral-por-competencias-en-arte-culinario-medellin/'),
 ('pasteleria', 'Pastelería y Arte Dulce', 3574300, 2, 'Medellín', 'medellin/tecnico-laboral-por-competencias-pasteleria-y-arte-dulce-medellin/'),
 ('alimentos', 'Servicios de Alimentos y Bebidas', 2108800, 3, 'Medellín', 'medellin/tecnico-laboral-en-servicios-de-alimentos-y-bebidas-medellin/'),
 ('electro', 'Asistente en Electromecánica', 1677000, 3, 'Medellín', 'medellin/tecnico-laboral-por-competencias-como-asistente-en-electromecanica-medellin/'),
 ('energia', 'Montaje y Operación de Sistemas de Generación Eléctrica', 1677000, 3, 'Medellín', 'medellin/tecnico-laboral-en-montaje-y-operacion-de-sistemas-de-generacion-electrica-medellin/'),
]]
for r in CESDE:  # el 15 % es solo de la modalidad intensiva y solo existe en estos programas (cesde.edu.co/fast-track)
    if r['sede'] == 'Medellín' and r['linea'] in ('administrativo', 'software', 'infancia'): r['descuento'] = '15 % en la matrícula, solo en modalidad intensiva (Fast-track)'

# ---------- competencia ----------
C = {}
def a(cid, *f): C.setdefault(cid, []).extend(f)

cz = 'https://censa.edu.co/sitio/escuelas/tecnico-laboral-en-'
pp = 'Con subsidio CENSA; pronto pago mensual'
for l, p, u, t, s in [
 ('software', 'Análisis y Desarrollo de Software', 'asistente-en-analisis-y-desarrollo-de-software', 2990000, 3), ('sistemas', 'Ensamble y Mantenimiento de Equipos de Cómputo', 'ensamble-y-mantenimiento-de-equipos-de-computo', 2990000, 3),
 ('administrativo', 'Procedimientos Administrativos', 'procedimientos-administrativos', 2990000, 3), ('contable', 'Procedimientos Contables', 'procedimientos-contables', 2990000, 3), ('mercadeo', 'Asistente en Mercadeo', 'asistente-en-mercadeo', 2990000, 3),
 ('talento', 'Auxiliar de Recursos Humanos', 'auxiliar-de-recursos-humanos', 2990000, 3), ('logistica', 'Logística de Centros de Distribución', 'asistente-en-logistica-de-centros-de-distribucion', 2990000, 3), ('comercio', 'Auxiliar de Comercio Exterior', 'auxiliar-de-comercio-exterior', 2990000, 3),
 ('diseno', 'Diseño Gráfico Digital', 'auxiliar-en-diseno-grafico-digital', 3952000, 3), ('mayores', 'Atención Integral al Adulto Mayor', 'atencion-integral-al-adulto-mayor', 2990000, 3), ('infancia', 'Atención Integral a la Primera Infancia', 'atencion-integral-a-la-primera-infancia', 2990000, 3)]:
    a('c-censa', fila(l, p, cz + u, None, s, t, tipo='publicado', descuento='$5.000 menos por mensualidad pagada en los 5 primeros días', financiacion='Matrícula más mensualidades desde $130.000', nota='Valor del programa completo con subsidio CENSA'))
for l, p, u, sem, t, cuo in [('enfermeria', 'Auxiliar en Enfermería', 'auxiliar-en-enfermeria', 2700000, 8480000, 'Inicial de $500.000 y 5 de $440.000'), ('farmacia', 'Servicios Farmacéuticos', 'auxiliar-en-servicios-farmaceuticos', 1200000, 3980000, 'Inicial de $300.000 y 5 de $180.000'),
 ('adminsalud', 'Administrativo en Salud', 'auxiliar-en-administrativo-en-salud', 1050000, 3530000, 'Inicial de $250.000 y 5 de $160.000'), ('saludoral', 'Auxiliar en Salud Oral', 'auxiliar-en-salud-oral', 1550000, 5030000, 'Inicial de $500.000 y 5 de $210.000')]:
    a('c-censa', fila(l, p, cz + u, sem, 3, t, tipo='publicado', descuento='10 % de contado antes de la fecha límite', financiacion=cuo, nota='Valor del programa completo con subsidio CENSA'))

an = 'https://politecnicoaltonivel.edu.co/'
for l, p, u, lo, hi, d in [('infancia', 'Educación para la Primera Infancia', 'programa-tecnico-auxiliar-en-educacion-para-la-primera-infancia/', 582000, 800000, 65), ('talento', 'Auxiliar de Talento Humano', 'programa-tecnico-auxiliar-de-talento-humano/', 582000, 800000, 65),
 ('administrativo', 'Auxiliar Administrativo', 'programa-tecnico-auxiliar-administrativo/', 582000, 800000, 65), ('sistemas', 'Mantenimiento de Computadores y Redes', 'programa-tecnico-mantenimiento-de-computadores-y-redes/', 669000, 800000, 65),
 ('adminsalud', 'Administrativo en Salud', 'programa-tecnico-auxiliar-administrativo-en-salud/', 782000, 1248000, 65), ('software', 'Asistente en Desarrollo de Software', 'programa-tecnico-asistente-en-desarrollo-de-software/', 613000, 847000, 65),
 ('contable', 'Auxiliar Contable y Financiero', 'programa-tecnico-auxiliar-contable-y-financiero/', 582000, 800000, 65), ('saludoral', 'Auxiliar en Salud Oral', 'programa-tecnico-auxiliar-en-salud-oral/', 1368000, 1497000, 40)]:
    a('c-altonivel', fila(l, p, an + u, lo, 3, hasta=hi, descuento=f'{d} % en la matrícula inicial, ya incluido', financiacion='3 cuotas mensuales' if l == 'saludoral' else '4 cuotas mensuales', nota='Varía por jornada; conserva la tarifa del primer semestre'))
ps = 'https://politecnicosuperior.edu.co/'

ct = 'https://cetasdi.edu.co/admisiones'
for l, p, s in [('administrativo', 'Administración', 1706115), ('contable', 'Auxiliar Contable y Financiero', 1706115), ('talento', 'Asistente en Gestión Humana', 1706115), ('logistica', 'Suministros y Almacén', 1706115), ('mercadeo', 'Mercadeo y Ventas', 1706115),
 ('sistemas', 'Sistemas Informáticos', 1706115), ('diseno', 'Diseñador Gráfico', 1706115), ('contenidos', 'Auxiliar de Publicaciones', 1817730), ('infancia', 'Atención Integral a la Primera Infancia', 1706115), ('sst', 'Seguridad en el Trabajo', 1706115), ('pasteleria', 'Panadería y Pastelería', 1706115), ('veterinaria', 'Clínica Veterinaria', 1918715)]:
    a('c-cetasdi', fila(l, p, ct, s, 3, contado=s - 500000, descuento='Nuevos: $500.000 menos de contado o $300.000 a crédito. Antiguos: 20 % o 10 %', financiacion='40 % inicial y 3 cuotas, directo con CETASDI', sede='Rionegro', vigencia='2027-1'))

ed = 'https://edesa.edu.co/wp-content/uploads/2026/'
fe = 'Directa: inicial y 5 cuotas, con recargo frente al contado'
a('c-edesa', fila('enfermeria', 'Auxiliar en Enfermería', ed + '07/Precio-Auxiliar-en-Enfermeria-en-Edesa.pdf', 2122500, None, 8490000, hasta=3464000, tipo='calculado', totalHasta=10392000, financiacion=fe, nota='Domingo: 4 semestres; entre semana: 3. Servicios complementarios aparte ($270.000 a $500.000 por semestre)'),
 fila('farmacia', 'Servicios Farmacéuticos', ed + '07/Precio-Auxiliar-en-Servicios-Farmaceuticos.pdf', 1127500, 3, financiacion=fe, nota='Precio de contado. Servicios complementarios aparte: $130.000 por semestre'),
 fila('adminsalud', 'Administrativo en Salud', ed + '07/Precio-Auxiliar-Administrativo-en-Salud.pdf', 1127500, 3, financiacion=fe, nota='Precio de contado. Servicios complementarios aparte: $130.000 por semestre'),
 fila('saludoral', 'Auxiliar en Salud Oral', ed + '07/Precio-Auxiliar-en-Salud-Oral.pdf', 1846250, 3, financiacion=fe, nota='Precio de contado. Servicios complementarios aparte: $350.000 por semestre'),
 fila('veterinaria', 'Auxiliar en Veterinaria', ed + '07/Precio-Auxiliar-en-Veterinaria.pdf', 1846250, 3, financiacion=fe, nota='Precio de contado. Servicios complementarios aparte: $350.000 por semestre'),
 fila('infancia', 'Atención a la Primera Infancia', ed + '10/Atencion-a-la-primera-infancia-La-Ceja.pdf', 1050000, 3, descuento='5 % de contado', financiacion='Inicial de $200.000 y 5 de $184.000', sede='La Ceja'),
 fila('sst', 'Seguridad en el Trabajo', ed + '10/SEGURIDAD-EN-EL-TRABAJO-La-Ceja.pdf', 1050000, 3, descuento='5 % de contado', financiacion='Inicial de $200.000 y 5 de $184.000', sede='La Ceja', nota='Jornada entre semana'))

ic = 'https://icct.edu.co/programa/tecnico-laboral-en-'
fi = 'Crédito CEDECO: inicial y 4 cuotas'
a('c-icct', fila('enfermeria', 'Auxiliar en Enfermería', ic + 'auxiliar-en-enfermeria/', 2583000, 3, descuento='10 % por matricularse ya', financiacion='Inicial de $420.000 y 4 de $540.750'),
 fila('farmacia', 'Servicios Farmacéuticos', ic + 'auxiliar-en-servicios-farmaceuticos/', 1800000, 3, financiacion=fi, nota='Su resolución de costos 2026 fija $6.290.210 para el programa completo'),
 fila('talento', 'Auxiliar de Talento Humano', ic + 'auxiliar-de-talento-humano/', 1398000, 2, financiacion=fi, nota='Coincide con su resolución de costos 2026 ($2.797.839)'),
 fila('mercadeo', 'Auxiliar en Mercadeo', ic + 'auxiliar-en-mercadeo/', 1398000, 2, financiacion=fi, nota='Coincide con su resolución de costos 2026 ($2.797.839)'),
 fila('software', 'Codificación de Software', 'https://icct.edu.co/programa/tecnico-laboral-por-competencias-en-manejo-de-herramientas-para-codificacion-de-software/', 1700000, 3, financiacion=fi, nota='Su resolución de costos 2026 fija $7.882.500 para el programa completo'),
 fila('energia', 'Montaje y Operación de Sistemas de Generación Eléctrica', ic + 'montaje-y-operacion-de-sistemas-de-generacion-y-almacenamiento-de-energia-electrica/', 2000000, 3, financiacion=fi, nota='Su resolución de costos 2026 fija $9.459.000 para el programa completo'))

ci = 'https://ciandco.edu.co/programas/tecnico-laboral-'
nc = 'Formulario ($34.500), carpeta y uniforme (desde $240.000) aparte'
a('c-ciandco', fila('enfermeria', 'Auxiliar en Enfermería', ci + 'auxiliar-enfermeria-medellin/', 2700000, 3, nota=nc), fila('saludoral', 'Auxiliar en Salud Oral', ci + 'auxiliar-salud-oral-medellin/', 1830000, 3, nota=nc),
 fila('veterinaria', 'Asistencia Veterinaria', ci + 'en-asistencia-veterinaria/', 1830000, 4, nota='Formulario ($34.500), carpeta y uniforme (desde $294.000) aparte'))

for l, p, u, lo, hi in [('diseno', 'Asistente en Diseño Gráfico', 'programa-tecnico-en-asistente-en-diseno-grafico/', 701000, 1030000), ('mercadeo', 'Auxiliar de Mercadeo', 'programa-tecnico-en-auxiliar-de-mercadeo/', 584000, 1030000), ('veterinaria', 'Asistencia Veterinaria', 'programa-tecnico-en-asistencia-veterinaria/', 584000, 1498000)]:
    a('c-polisuperior', fila(l, p, ps + u, lo, 3, hasta=hi, descuento='50 % en la matrícula inicial, ya incluido', financiacion='4 cuotas mensuales', nota='Varía por jornada; conserva la tarifa del primer semestre'))

ce = 'https://ceipa.edu.co/tecnico/'
for l, p, u in [('administrativo', 'Auxiliar Administrativo', 'tecnica-laboral-en-auxiliar-administrativo/'), ('mercadeo', 'Asesor Comercial', 'tecnico-laboral-en-asesor-comercial/'), ('logistica', 'Auxiliar de Almacén', 'tecnico-laboral-auxiliar-de-almacen/')]:
    a('c-ceipa', fila(l, p, ce + u, total=4009380, tipo='publicado', meses=12, financiacion='Varias opciones según la página', vigencia='2026'))

po = 'https://www.polisura.edu.co/tecnicas'
for l, p in [('talento', 'Auxiliar en Gestión Humana'), ('mercadeo', 'Auxiliar de Mercadeo y Ventas'), ('contable', 'Auxiliar Contable'), ('administrativo', 'Técnico Administrativo')]:
    a('c-polisura', fila(l, p, po, 1882100, 2, nota='Valor que la página da para sus técnicas presenciales; duración de 1 año'))

a('c-ime', fila('sst', 'Seguridad en el Trabajo', 'https://ime.edu.co/tecnico-laboral-en-auxiliar-de-seguridad-en-el-trabajo/', total=4000000, tipo='publicado', meses=7, nota='La página pone la misma cifra como «valor total» y «valor por nivel»: un nivel teórico y uno de práctica, 817 horas'))
a('c-itea', fila('logistica', 'Auxiliar en Logística', 'https://itea.edu.co/tecnicas-laborales/', 1200000, tipo='sin-total', sede='Apartadó', nota='La página no dice si es por semestre o por todo el programa'))
a('c-ucc', fila('enfermeria', 'Auxiliar en Enfermería', 'https://ucc.edu.co/programas/tecnicos-laborales/Paginas/Medell%C3%ADn%20-%20Envigado/tecnico-laboral-en-auxiliar-en-enfermeria-medellin.aspx', 2976792, 3, tipo='sin-total', nota='Solo publica el valor del nivel 1'))

# gratuitos (cupos limitados y requisitos propios)
g = dict(total=0, tipo='publicado', nota='Gratis, con cupos limitados y convocatoria')
sn = 'https://ifmnoticias.com/educacion/sena-antioquia-abrio-convocatoria-para-2027-con-mas-de-6700-cupos-de-formacion-gratuita/'
for l, p in [('enfermeria', 'Técnico en Enfermería'), ('cocina', 'Técnico en Cocina'), ('talento', 'Técnico en Talento Humano'), ('administrativo', 'Técnico en Asistencia Administrativa'), ('software', 'Tecnólogo en Análisis y Desarrollo de Software'), ('moda', 'Tecnólogo en Desarrollo de Colecciones para la Moda')]: a('c-sena', fila(l, p, sn, **g))
md = 'https://www.medellin.gov.co/es/sala-de-prensa/noticias/gracias-a-recursos-de-pp-medellin-dispone-de-750-oportunidades-para-estudiar-tecnicas-laborales-y-cursos-sin-costo/'
a('c-colmayor', fila('contenidos', 'Publicación de Contenidos Digitales', md, **g), fila('contable', 'Auxiliar Contable y Financiero', md, **g))
es = 'https://www.medellin.gov.co/es/sala-de-prensa/noticias/alcaldia-de-medellin-abre-cupos-en-tecnicas-laborales-como-dj-iot-marketing-digital-edicion-de-musica-y-audio-desarrollo-de-software-y-mas/'
for l, p in [('software', 'EstudIA: Desarrollo de Software'), ('mercadeo', 'EstudIA: Marketing Digital'), ('diseno', 'EstudIA: Diseño Gráfico')]: a('c-sapiencia', fila(l, p, es, **g))
a('c-infocenter', fila('sistemas', 'Auxiliar de Informática y Reparación de Computadores', 'https://www.minuto30.com/asi-es-como-puede-asegurar-su-futuro-estudiando-gratis-sin-tanto-requisito-y-con-horarios-flexibles/1712705/', **g))

out = dict(
 cesde=dict(id='cesde', visto=VISTO, vigencia='Tarifas 2026, vigentes hasta el 31 de diciembre de 2026', fuente='https://cesde.edu.co/matriculas-general/',
   financiacion='Crédito Comfama, Valcredit, Sistecrédito, JFK Cooperativa, Monet y Addi', financiacionFuente='https://cesde.edu.co/opciones-de-pago/',
   precios=CESDE),
 competidores=C)
p = os.path.join(os.path.dirname(__file__), '..', 'data', 'precios.json')
json.dump(out, open(p, 'w'), ensure_ascii=False, indent=1)
from collections import defaultdict
L = defaultdict(list)
for k, v in C.items():
    for r in v: L[r['linea']].append((r['total'], k[2:]))
for l in sorted({r['linea'] for r in CESDE} | set(L)):
    c = [r['total'] for r in CESDE if r['linea'] == l]; print(l, c, sorted(L[l], key=lambda x: (x[0] is None, x[0] or 0)))
print(len(CESDE), sum(map(len, C.values())), len(C))
