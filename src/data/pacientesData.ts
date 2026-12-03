import type { ConvenioEmpresa, EstadoFinanciero, FormaPago } from "@/types"

export const infoInstitucional = {
  quienesSomos: `OdontoCúcuta S.A. es una clínica diseñada para la prestación de servicios integrales en salud oral, con una infraestructura habilitada por el Ministerio de Salud y Protección Social para la atención de nuestros usuarios, conformada por profesionales nortesantandereanos calificados en todas las especialidades y acreditados por las instancias legales en Colombia.`,
  trayectoriaResumen: `Con trayectoria desde 1992 al servicio de la comunidad, nos hemos consolidado como una de las clínicas odontológicas de mayor experiencia y proyección regional, con tres sedes en Cúcuta (Los Caobos, La Libertad y Atalaya) y una sede en el municipio de Pamplona.`,
  mision:
    "Ser la única clínica odontológica fronteriza que cuenta con una infraestructura, un recurso humano altamente calificado y una tecnología óptima para prestar servicios odontológicos integrales a nuestros usuarios.",
  vision:
    "Ser líderes en servicios de salud oral, obteniendo siempre solidez económica y rentabilidad social.",
  objetivosCalidad: [
    "Disminuir el número de incumplimientos en la programación mensual.",
    "Aumentar el grado de cumplimiento en los lineamientos de bioseguridad.",
    "Disminuir el número de fallas en los equipos odontológicos que perturban la prestación del servicio y la calidad en los procesos.",
    "Implementar acciones correctivas y preventivas que mejoren la calidad de los procesos y servicios de la institución.",
    "Incrementar el grado de satisfacción del usuario con el servicio.",
    "Disponer de personal competente y calificado en cada área.",
  ],
  historia: [
    {
      anio: "Junio 1992",
      titulo: "Nacimiento de OdontoCúcuta S.A.",
      descripcion:
        "Un grupo de destacados profesionales de distintas especialidades de la salud oral se reunió en Cúcuta, articulados con la iniciativa nacional OdontoSalud, para constituir la sociedad anónima OdontoCúcuta S.A. orientada a servicios odontológicos integrales.",
    },
    {
      anio: "2 de Septiembre 1992",
      titulo: "Inauguración Sede Principal Los Caobos",
      descripcion:
        "Se inaugura la primera clínica en el barrio Los Caobos bajo la dirección de la Junta Directiva y Gerencia, con el propósito de ofrecer atención odontológica integral de alta calidad.",
    },
    {
      anio: "Marzo 1996",
      titulo: "Expansión a Ciudadela Juan Atalaya",
      descripcion:
        "Se adquiere y adecua la clínica filial en Atalaya Primera Etapa para acercar los servicios odontológicos especializados al sector occidental de Cúcuta.",
    },
    {
      anio: "Agosto 1997",
      titulo: "Apertura Sede Pamplona",
      descripcion:
        "Como parte del crecimiento regional, se inaugura la sede en el municipio de Pamplona (Condominio Almeyda), fortaleciendo la cobertura en Norte de Santander.",
    },
    {
      anio: "Cobertura Actual",
      titulo: "4 Sedes y 11 Especialidades",
      descripcion:
        "Junto con la Sede La Libertad, operamos cuatro sedes habilitadas en Cúcuta y Pamplona con atención en odontología general, todas las especialidades clínicas, afiliaciones y convenios empresariales.",
    },
  ],
}

export const estadosFinancieros: EstadoFinanciero[] = [
  {
    periodo: "2025 - 2024",
    estadosUrl: "https://odontocucuta.com/wp-content/uploads/2026/04/ESTADOS_2025-2024.pdf",
    dictamenUrl: "https://odontocucuta.com/wp-content/uploads/2026/04/DICTAMEN_REVISOR_FISCAL_2025_2024.pdf",
  },
  {
    periodo: "2024 - 2023",
    estadosUrl: "https://odontocucuta.com/wp-content/uploads/2025/04/ESTADOS_2024_2023.pdf",
    dictamenUrl: "https://odontocucuta.com/wp-content/uploads/2025/04/DICTAMEN_2024_2023.pdf",
  },
  {
    periodo: "2023 - 2022",
    estadosUrl: "https://odontocucuta.com/estados/2023/ESTADOS_2023_2022_CON_NOTAS.pdf",
    dictamenUrl: "https://odontocucuta.com/estados/2023/DICTAMEN_DE_REVISOR_FISCAL_2023_2022.pdf",
  },
  {
    periodo: "2022 - 2021",
    estadosUrl: "https://odontocucuta.com/estados/2022/ESTADOS_2022_2021.pdf",
    dictamenUrl: "https://odontocucuta.com/estados/2022/DICTAMEN_REVISOR_FISCAL_2022_2021.pdf",
  },
  {
    periodo: "2021 - 2020",
    estadosUrl: "https://odontocucuta.com/estados/2021/ESTADOS_2021_2020.pdf",
    dictamenUrl: "https://odontocucuta.com/estados/2021/DICTAMEN_REVISOR_FISCAL_2021_2020.pdf",
    notasUrl: "https://odontocucuta.com/estados/2021/NOTAS_2021_2020.pdf",
  },
  {
    periodo: "2020 - 2019",
    estadosUrl: "https://odontocucuta.com/estados/2020/ESTADOS_2020_2019.pdf",
    dictamenUrl: "https://odontocucuta.com/estados/2020/DICTAMEN_REVISOR_FISCAL_2020_2019.pdf",
    notasUrl: "https://odontocucuta.com/estados/2020/NOTAS_2020_2019.pdf",
  },
  {
    periodo: "2019 - 2018",
    estadosUrl: "https://odontocucuta.com/wp-content/uploads/2020/10/Estados_Financieros_2019_2018.pdf",
    dictamenUrl: "https://odontocucuta.com/wp-content/uploads/2020/10/Dictamen_Estados_Financieros_2019_2018.pdf",
    revelacionesUrl: "https://odontocucuta.com/wp-content/uploads/2020/10/Revelaciones_Estadis_Financieros_2019_2018.pdf",
  },
]

export const afiliateData = {
  titulo: "Afíliate a OdontoCúcuta",
  subtitulo: "Programa anual con beneficios preferenciales para cuidar tu salud oral y la de tu familia durante todo el año.",
  vigencia: "Vigencia de un (1) año",
  nota: "Aplican condiciones y restricciones.",
  beneficios: [
    "Exámenes de diagnóstico y formulación de planes de tratamiento.",
    "Consulta sin costo con todos los especialistas.",
    "Radiografías periapicales (las que requiera tu tratamiento).",
    "Descuento del 30% en todos los tratamientos odontológicos (excepto implantología).",
    "Descuento del 15% en ortodoncia con planes de financiación hasta de 24 meses.",
    "Atención de urgencias no traumáticas.",
    "Vigencia de un (1) año a partir de la afiliación.",
    "8 sellantes incluidos para niños.",
    "50% de descuento en limpieza dental completa.",
    "Descuento en procedimientos de bichectomía.",
    "Acceso al servicio de odontología láser.",
  ],
}

export const formasDePago: FormaPago[] = [
  {
    id: "credito-directo",
    titulo: "Crédito Directo",
    descripcion: "Opciones de financiación directa con la clínica para facilitar el inicio de tu tratamiento.",
    icono: "Building2",
  },
  {
    id: "libranza",
    titulo: "Descuento por Nómina (Libranza)",
    descripcion: "Pago cómodo mediante descuento por nómina o fondo de empleados a través de nuestra red de convenios.",
    icono: "Users",
  },
  {
    id: "credito-48",
    titulo: "Crédito hasta 48 Meses",
    descripcion: "Alternativas de financiación a mediano y largo plazo hasta 48 meses según evaluación.",
    icono: "Calendar",
  },
  {
    id: "tarjetas",
    titulo: "Todas las Tarjetas de Crédito",
    descripcion: "Recibimos todas las tarjetas de crédito y débito en nuestras cuatro sedes.",
    icono: "CreditCard",
  },
  {
    id: "sistecredito",
    titulo: "Sistecrédito",
    descripcion: "Crédito fácil y seguro disponible para tus tratamientos odontológicos.",
    icono: "ShieldCheck",
  },
]

export const requisitosConvenio = [
  "Legalizar el documento de convenio institucional.",
  "Certificado de Cámara de Comercio con vigencia no mayor a 30 días.",
  "Fotocopia de la cédula del Representante Legal.",
  "RUT del Representante Legal o de la entidad.",
]

export const conveniosEmpresariales: ConvenioEmpresa[] = [
  { id: "1", nombre: "Copava", categoria: "cooperativa" },
  { id: "2", nombre: "Aseo Urbano", categoria: "empresa" },
  { id: "3", nombre: "Canapronor", categoria: "cooperativa" },
  { id: "4", nombre: "FESC", categoria: "educacion" },
  { id: "5", nombre: "Confaoriente", categoria: "cooperativa" },
  { id: "6", nombre: "Almacenes Éxito", categoria: "empresa" },
  { id: "7", nombre: "Cerámica Italia", categoria: "empresa" },
  { id: "8", nombre: "Apuestas Cúcuta 75", categoria: "empresa" },
  { id: "9", nombre: "Makro", categoria: "empresa" },
  { id: "10", nombre: "Arroz Gelvez", categoria: "empresa" },
  { id: "11", nombre: "Corponor", categoria: "empresa" },
  { id: "12", nombre: "Proactiva", categoria: "empresa" },
  { id: "13", nombre: "Fonsodi", categoria: "cooperativa" },
  { id: "14", nombre: "Grupo Nova", categoria: "empresa" },
  { id: "15", nombre: "Frescoop", categoria: "cooperativa" },
  { id: "16", nombre: "Coopanamericana", categoria: "cooperativa" },
  { id: "17", nombre: "Preconcretos", categoria: "empresa" },
  { id: "18", nombre: "Funinpro", categoria: "cooperativa" },
  { id: "19", nombre: "Fomanort", categoria: "cooperativa" },
  { id: "20", nombre: "Fonbienestar", categoria: "cooperativa" },
  { id: "21", nombre: "Fedinor", categoria: "cooperativa" },
  { id: "22", nombre: "Coomultrup", categoria: "cooperativa" },
  { id: "23", nombre: "Coohem", categoria: "cooperativa" },
  { id: "24", nombre: "Universidad Libre", categoria: "educacion" },
  { id: "25", nombre: "Universidad de Pamplona", categoria: "educacion" },
  { id: "26", nombre: "Crédito y Cartera UDES", categoria: "educacion" },
  { id: "27", nombre: "Universidad Simón Bolívar", categoria: "educacion" },
  { id: "28", nombre: "Unipamplona IPS", categoria: "salud" },
  { id: "29", nombre: "Faproem UFPS", categoria: "educacion" },
  { id: "30", nombre: "CDM", categoria: "empresa" },
  { id: "31", nombre: "Grupo Sala", categoria: "empresa" },
  { id: "32", nombre: "La Esperanza", categoria: "empresa" },
  { id: "33", nombre: "Fosfonorte", categoria: "empresa" },
  { id: "34", nombre: "Sintraelecol", categoria: "cooperativa" },
  { id: "35", nombre: "Protsein", categoria: "empresa" },
  { id: "36", nombre: "Sanaty", categoria: "salud" },
  { id: "37", nombre: "Calidad Total", categoria: "empresa" },
  { id: "38", nombre: "Metrovivienda Cúcuta", categoria: "empresa" },
  { id: "39", nombre: "Coasmedas", categoria: "cooperativa" },
  { id: "40", nombre: "CUN", categoria: "educacion" },
  { id: "41", nombre: "Secretaría de Educación de Cúcuta", categoria: "educacion" },
]

export const cuidadosPostoperatoriosData = {
  intro:
    "Instrucciones postoperatorias que debes seguir después de una intervención quirúrgica, extracción dental o procedimiento con implantes dentales en OdontoCúcuta S.A.",
  instrucciones: [
    "Muerda una gasa estéril sobre la zona intervenida durante una (1) hora después del procedimiento.",
    "No escupa; hacerlo puede desprender el coágulo y favorecer el sangrado. Si acumula saliva o algo de sangre durante las primeras 24 horas, tráguela suavemente o déjela caer sobre una servilleta.",
    "Evite ingerir alimentos hasta que haya pasado por completo el efecto de la anestesia y tome únicamente la medicación formulada por su odontólogo o cirujano.",
    "Consuma alimentos blandos a temperatura ambiente, hidrátese bien, mastique por el lado contrario a la intervención y evite comidas calientes, condimentadas o irritantes durante los primeros días.",
    "Si durante las primeras horas nota un leve exudado o sangrado en la herida, doble una gasa limpia, colóquela sobre la zona y muérdala suavemente durante 1 hora (puede repetirlo si es necesario).",
    "Mantenga una postura en la que la cabeza quede ligeramente más elevada que el resto del cuerpo al descansar o dormir.",
    "A partir del día siguiente de la intervención puede realizar enjuagues suaves según indicación profesional (como agua tibia con sal o colutorio/gel de clorhexidina durante el tiempo formulado).",
    "Conserve una higiene adecuada en la boca y en la zona intervenida. Pasadas las 24 horas puede utilizar un cepillo dental de cerdas suaves o quirúrgico.",
  ],
  sintomasNormales: [
    "Es normal notar un ligero sangrado o saliva rosada durante las primeras 24 horas, el cual disminuirá progresivamente. Si persiste un sangrado abundante, presione mordiendo una gasa estéril por 1 hora y comuníquese con la clínica.",
    "Durante los primeros 7 días puede presentarse inflamación en la mejilla, hematoma (morado) o dificultad moderada para abrir la boca.",
    "La inflamación suele alcanzar su punto máximo entre las 24 y 72 horas posteriores al procedimiento.",
    "Puede presentarse una elevación leve de la temperatura durante el primer día.",
    "Es normal sentir tensión en los puntos de sutura; una vez retirados (aproximadamente a los 7 días), mantenga una higiene meticulosa durante cerca de un mes.",
    "Evite fumar y consumir tabaco durante todo el proceso de cicatrización, ya que retrasa la curación y aumenta el riesgo de infección.",
  ],
}

export const cuidadoBucodentalData = {
  intro:
    "Mantener una buena higiene bucal es una de las acciones más importantes para proteger tus dientes, tus encías y tu bienestar general.",
  senalesSalud: [
    "Los dientes lucen limpios y libres de restos de alimentos.",
    "Las encías tienen color rosado firme y no duelen ni sangran durante el cepillado o el uso de la seda dental.",
    "El mal aliento no es un problema persistente.",
  ],
  habitosDiarios: [
    "Cepíllese en profundidad y use seda dental por lo menos dos veces al día (idealmente tres veces al día).",
    "Mantenga una dieta equilibrada y reduzca el consumo frecuente de azúcares y refrigerios entre comidas.",
    "Utilice crema dental y productos recomendados con flúor.",
    "Consulte periódicamente con el odontólogo cada 6 meses y siga orientación profesional para el cuidado fluorado en niños menores de 12 años.",
  ],
  tecnicaCepillado: [
    {
      paso: "1. Borde de la encía a 45°",
      detalle:
        "Incline el cepillo en ángulo de 45° contra el borde de la encía y deslícelo suavemente de la encía hacia el borde del diente en todas las caras externas e internas.",
    },
    {
      paso: "2. Superficies de masticación",
      detalle:
        "Cepille las caras masticatorias de molares y premolares con movimientos cortos hacia adelante y hacia atrás.",
    },
    {
      paso: "3. Lengua y mejillas",
      detalle:
        "Cepille suavemente la superficie de la lengua y la cara interna de las mejillas para ayudar a remover bacterias y mantener un aliento fresco.",
    },
  ],
  tecnicaSedaDental: [
    {
      paso: "1. Longitud adecuada",
      detalle:
        "Utilice aproximadamente 45 cm de seda dental, enrollando los extremos en los dedos y dejando de 3 a 5 cm tensos para trabajar.",
    },
    {
      paso: "2. Adaptación interdental",
      detalle:
        "Siga suavemente la curvatura natural de cada diente; al entrar en el espacio interdental, deslícela primero sobre una cara dental y luego sobre la contigua.",
    },
    {
      paso: "3. Cuidado gingival",
      detalle:
        "Limpie suavemente justo debajo de la línea de la encía, evitando golpearla o lesionarla con movimientos bruscos.",
    },
  ],
}

export const seguridadPacienteData = {
  politicaGeneral:
    "OdontoCúcuta S.A. presta servicios de salud oral de forma oportuna, pertinente, humana y segura, mediante la revisión y actualización constante de procesos, guías y protocolos de atención, la confidencialidad de la información clínica, la identificación de factores de riesgo, el mantenimiento preventivo de equipos biomédicos y el análisis oportuno de incidentes y eventos adversos por parte de nuestro Comité de Seguridad del Paciente.",
  verificacionAtencion: [
    "Verifica que tus datos personales estén correctos y actualízalos cada vez que sea necesario.",
    "En la atención odontológica, asegúrate de que el profesional y las auxiliares cuenten con sus barreras de bioseguridad: gorro, tapabocas, guantes y bata.",
    "Durante tu atención debes recibir babero protector y gafas o lentes de protección.",
  ],
  radiografiaPeriapical: [
    "Uso de guantes por parte del personal asistencial.",
    "Colocación del delantal plomado para tu protección radiológica.",
  ],
  protocolosClinicos: [
    "Limpieza y desinfección de la unidad odontológica entre cada paciente.",
    "Lavado y desinfección del área de trabajo antes y después de cada atención en cirugía.",
    "Aplicación de lista de chequeo en cirugía para minimizar riesgos clínicos.",
    "Controles semestrales con odontología general para pacientes en tratamiento de ortodoncia, previniendo caries, resinas desadaptadas o enfermedades gingivales.",
  ],
  recomendacionesAtencion: [
    "Evita usar el teléfono celular durante tu atención clínica; nuestro personal asistencial tampoco debe usarlo salvo en casos de emergencia.",
    "Visita al odontólogo como mínimo cada seis (6) meses.",
    "Cepilla tus dientes mínimo tres veces al día y complementa siempre con seda dental.",
    "Motiva a tus hijos a asistir periódicamente a controles con Odontopediatría.",
    "Si estás en tratamiento de ortodoncia, asiste puntualmente a tus controles mensuales.",
  ],
}

export const derechosDeberesData = {
  actaSaludo:
    "Para todos los miembros de OdontoCúcuta S.A., como prestadores de servicios odontológicos integrales desde 1992 en Cúcuta y Norte de Santander (sedes Los Caobos, Atalaya, La Libertad y Pamplona), es un orgullo que usted y su familia pongan en nuestras manos el cuidado de su salud oral.",
  firmante: "Germán E. Pérez A.",
  cargo: "Gerente — OdontoCúcuta S.A.",
  derechos: [
    "Ser atendido sin ningún tipo de discriminación.",
    "Elegir libremente al odontólogo de su preferencia, siempre y cuando las posibilidades de la clínica lo permitan.",
    "Disfrutar de una comunicación plena y clara con el odontólogo, apropiada a sus condiciones psicológicas y culturales, que le permita obtener toda la información necesaria respecto a su plan de tratamiento, procedimientos, pronóstico y riesgos.",
    "Comunicarse de manera fácil y sencilla con el personal de la clínica sobre cualquier tema que sea de su interés.",
    "Aceptar o rechazar los procedimientos sugeridos por el odontólogo.",
    "Recibir un trato digno, amable y cordial de todo el personal de la clínica.",
    "Que su información clínica sea confidencial y su identidad no se divulgue sin su permiso, salvo impedimento o mandato legal.",
    "Ser atendido en un consultorio limpio y cómodo, con seguridad y privacidad.",
    "Reclamar y sugerir cuando el servicio no haya sido satisfactorio.",
    "Ser informado oportunamente sobre los costos de los servicios.",
    "Solicitar su próxima cita antes de salir de la clínica.",
  ],
  deberes: [
    "Respetar el reglamento interno de la clínica, lo que se hace extensivo a sus familiares y acompañantes.",
    "Informar oportuna, clara y verazmente las circunstancias relacionadas con su estado de salud.",
    "Procurar informarse acerca del funcionamiento de la clínica.",
    "Expresar por escrito su voluntad en caso de no aceptar algún tratamiento o procedimiento.",
    "Acudir cumplidamente a las citas acordadas y avisar mínimo 24 horas antes en caso de no poder asistir.",
    "Tratar con respeto a las personas que le atienden.",
    "Cuidar y hacer uso racional de los recursos físicos, dotación y servicios de la clínica.",
    "Cumplir las recomendaciones dadas por el odontólogo con posterioridad al procedimiento realizado.",
  ],
}

export const proteccionDatosData = {
  titulo: "Aviso de Privacidad y Protección de Datos Personales",
  subtitulo: "Ley 1581 de 2012 y Decreto Reglamentario 1377 / 1367 de 2013 — Habeas Data",
  parrafos: [
    "En OdontoCúcuta S.A. (NIT 800165163-2), nuestro compromiso es el adecuado manejo de los datos e información personal de nuestros pacientes, usuarios, colaboradores y proveedores, custodiando su confidencialidad mediante procesos adecuados de almacenamiento, seguridad y uso responsable.",
    "En cumplimiento de la Ley 1581 de 2012 y sus decretos reglamentarios sobre protección de datos personales en posesión de entidades privadas, OdontoCúcuta S.A. y sus sucursales informan a empleados, clientes, pacientes, proveedores y terceros interesados que cuentan con políticas de tratamiento de datos para que todo titular pueda conocer, actualizar, rectificar y suprimir su información contenida en nuestras bases de datos o archivos, así como ejercer los derechos constitucionales consagrados en los artículos 15 y 20 de la Constitución Política de Colombia.",
    "Los datos personales recolectados son almacenados, protegidos y administrados en cumplimiento de la normativa vigente con el fin de prestar nuestros servicios de salud oral, gestionar agendamiento y seguimiento clínico, informar sobre convenios empresariales o facilidades de crédito/financiación cuando aplique, y cumplir obligaciones legales, tributarias, contables y de vigilancia en salud ante las autoridades competentes.",
    "Recordamos a todo titular de datos personales que, cuando se soliciten datos de carácter sensible, su respuesta es facultativa y se realiza bajo su libre autorización, garantizando en todo caso la reserva legal de la historia clínica.",
  ],
  autorizacionTexto:
    "Manifiesto que he leído el presente aviso de privacidad y autorizo el tratamiento de mis datos personales por parte de OdontoCúcuta S.A. conforme a las finalidades informadas.",
}
