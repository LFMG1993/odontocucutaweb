import type { Servicio, BlogPost, Sede, Estadistica } from "@/types"
import {
  Shield,
  Zap,
  Headphones,
  Building2,
  Users,
  Award,
  GraduationCap,
  MapPin,
  Smile,
  AlignCenterHorizontal,
  Bone,
  Microscope,
  Baby,
  Puzzle,
  HeartPulse,
  Brain,
  Scissors,
  Sparkles,
  Stethoscope,
} from "lucide-react"
import { sedesConfig, siteConfig } from "@/data/siteConfig"
import img1 from "@/assets/images/1.webp"
import img2 from "@/assets/images/2.webp"
import img3 from "@/assets/images/3.webp"
import img4 from "@/assets/images/4.webp"
import img5 from "@/assets/images/5.webp"
import img6 from "@/assets/images/6.webp"
import img7 from "@/assets/images/7.webp"
import img8 from "@/assets/images/8.webp"
import img9 from "@/assets/images/9.webp"

export const iconMap = {
  Shield,
  Zap,
  Headphones,
  Building2,
  Users,
  Award,
  GraduationCap,
  MapPin,
  Smile,
  AlignCenterHorizontal,
  Bone,
  Microscope,
  Baby,
  Puzzle,
  HeartPulse,
  Brain,
  Scissors,
  Sparkles,
  Stethoscope,
} as const

export const servicios: Servicio[] = [
  {
    slug: "odontologia-general",
    titulo: "Odontología General",
    descripcionCorta: "Restauración dental, prevención y mantenimiento de la salud bucal integral.",
    descripcionLarga: `La odontología general es la responsable de la prevención, diagnóstico y restauración de los dientes con lesiones de caries, alteraciones en la forma o el color y fracturas, devolviendo el aspecto natural y la función a cada pieza dental.

En OdontoCúcuta S.A. contamos con odontólogos dedicados a esta área, respaldados por materiales de alta calidad adaptados a cada caso clínico para lograr una rehabilitación dental efectiva y duradera.`,
    imagen: img1,
    icono: "Stethoscope",
    modalidad: "Presencial en nuestras 4 sedes",
    caracteristicas: [
      "Exámenes de diagnóstico y plan de tratamiento integral",
      "Limpieza dental profesional y profilaxis",
      "Restauraciones estéticas por caries y fracturas",
      "Sellantes de fosas y fisuras",
      "Aplicación tópica de flúor y barniz fluorado",
      "Controles periódicos cada 6 meses y educación en higiene oral",
    ],
    beneficios: [
      "Prevención oportuna de caries y enfermedades de las encías",
      "Restauración de la forma, color y función dental",
      "Valoración inicial y remisión coordinada a especialistas",
      "Atención integral para toda la familia",
    ],
  },
  {
    slug: "cirugia-maxilofacial",
    titulo: "Cirugía Maxilofacial",
    descripcionCorta: "Especialidad médico-quirúrgica para la cavidad bucal, maxilares y territorio craneofacial.",
    descripcionLarga: `La cirugía maxilofacial es la especialidad médico-quirúrgica que se ocupa de la prevención, estudio, diagnóstico, tratamiento y rehabilitación de las patologías de la cavidad bucal, del territorio craneofacial y de las estructuras cervicales relacionadas.

El cirujano maxilofacial atiende procedimientos de implantología y patología oral como la extracción de muelas del juicio (cordales), quistes bucomaxilofaciales, alteraciones de la mucosa oral y disfunción craneomandibular.`,
    imagen: img2,
    icono: "Scissors",
    modalidad: "Valoración quirúrgica especializada",
    caracteristicas: [
      "Exodoncia quirúrgica de cordales (muelas del juicio)",
      "Dientes retenidos, incluidos o supernumerarios",
      "Manejo de quistes y patología bucomaxilofacial",
      "Cirugía de tejidos blandos y mucosa oral",
      "Apoyo quirúrgico en implantología dental",
      "Valoración de trastornos de la articulación temporomandibular",
    ],
    beneficios: [
      "Atención realizada por cirujanos maxilofaciales especialistas",
      "Prevención de complicaciones nerviosas e infecciones",
      "Protocolo de chequeo quirúrgico y lavado de área por paciente",
      "Acompañamiento e instrucciones postoperatorias detalladas",
    ],
  },
  {
    slug: "ortodoncia",
    titulo: "Ortodoncia General",
    descripcionCorta: "Alineación dental estética y funcional con brackets convencionales, estéticos y autoligado.",
    descripcionLarga: `La ortodoncia consiste en enderezar los dientes considerando dos pilares fundamentales: la estética —para lograr dientes alineados y una sonrisa armónica— y la funcionalidad —corrigiendo alteraciones en la articulación, masticación, deglución y fonación que pueden ocasionar dolor de cabeza o desgaste dental.

En OdontoCúcuta ofrecemos diferentes alternativas según tu caso clínico: brackets metálicos, brackets estéticos cerámicos de color similar al diente y sistema de autoligado (Sistema Damon), junto con controles periódicos acompañados de seguimiento con odontología general cada 6 meses.`,
    imagen: img3,
    icono: "AlignCenterHorizontal",
    modalidad: "Controles mensuales y financiación",
    caracteristicas: [
      "Ortodoncia convencional con brackets metálicos",
      "Brackets estéticos cerámicos discretos y confortables",
      "Brackets de autoligado (Sistema Damon, sin ligaduras elásticas)",
      "Corrección de mordida, apiñamiento y alineación dental",
      "Controles semestrales preventivos con odontología general",
      "Planes de financiación disponibles y retención post-tratamiento",
    ],
    beneficios: [
      "Sonrisa alineada y armónica",
      "Mejora en la masticación, deglución y fonación",
      "Menor molestia y mayor higiene con opciones de autoligado",
      "Seguimiento integral para evitar caries y enfermedades gingivales durante el tratamiento",
    ],
  },
  {
    slug: "implantologia",
    titulo: "Implantología",
    descripcionCorta: "Implantes dentales de titanio para sustituir raíces naturales con ajuste, confort y estética.",
    descripcionLarga: `La implantología es la especialidad encargada de la planificación, colocación y mantenimiento de implantes dentales óseos: dispositivos de titanio diseñados para sustituir las raíces de los dientes naturales ausentes.

Sirven de soporte seguro para la conexión con los componentes protésicos y la restauración definitiva, brindando confort, ajuste firme y una alternativa estable frente a prótesis que se mueven o generan dolor.`,
    imagen: img4,
    icono: "Bone",
    modalidad: "Planificación especializada y rehabilitación",
    caracteristicas: [
      "Evaluación clínica e imagenológica previa",
      "Colocación de implantes dentales de titanio",
      "Soporte para coronas unitarias y rehabilitaciones protésicas",
      "Reemplazo estable frente a prótesis removibles inestables",
      "Mantenimiento y control periimplantario periódico",
    ],
    beneficios: [
      "Recupera la capacidad de masticar, reír y hablar con confianza",
      "Evita los espacios vacíos en la dentadura",
      "Mayor confort y estabilidad que las prótesis convencionales",
      "Apariencia estética y natural",
    ],
  },
  {
    slug: "endodoncia",
    titulo: "Endodoncia",
    descripcionCorta: "Tratamiento de conductos radiculares para conservar piezas dentales afectadas.",
    descripcionLarga: `Conocida comúnmente como tratamiento de conductos, la endodoncia es el procedimiento especializado para eliminar la pulpa dental afectada y sellar herméticamente el conducto radicular.

La pulpa es el tejido blando interior del diente que contiene los nervios y vasos sanguíneos. Las causas más frecuentes de lesión pulpar son las caries profundas, traumatismos o golpes y el desgaste severo de las piezas dentales.`,
    imagen: img5,
    icono: "Microscope",
    modalidad: "Atención especializada y urgencias de dolor",
    caracteristicas: [
      "Tratamiento de conductos en dientes anteriores y posteriores",
      "Atención de pulpitis e infecciones de origen dental",
      "Manejo de traumatismos y desgaste dental profundo",
      "Sellado radicular previo a restauración definitiva",
      "Manejo prioritario de dolor dental agudo",
    ],
    beneficios: [
      "Permite conservar el diente natural en boca",
      "Elimina el dolor y detiene la infección",
      "Prepara el diente para su rehabilitación protésica o restauradora",
    ],
  },
  {
    slug: "odontopediatria",
    titulo: "Odontopediatría",
    descripcionCorta: "Manejo odontológico integral para niños y adolescentes de 3 a 14 años.",
    descripcionLarga: `Es la especialidad encargada del manejo odontológico integral del paciente pediátrico (niños de 3 a 14 años). El odontopediatra lidera la prevención, el diagnóstico y el tratamiento oportuno de las patologías bucales y del complejo maxilofacial desde edades tempranas.

Su enfoque incluye el manejo de maloclusiones iniciales, tratamiento restaurador de traumatismos dentales, aplicación de barniz de flúor y selladores preventivos en los surcos y fisuras de las piezas dentales.`,
    imagen: img6,
    icono: "Baby",
    modalidad: "Atención pediátrica preventiva y restauradora",
    caracteristicas: [
      "Atención especializada para niños de 3 a 14 años",
      "Selladores preventivos en surcos y fisuras",
      "Aplicación de barniz de flúor para prevención de caries",
      "Manejo de traumatismos en dientes temporales y permanentes",
      "Detección temprana de maloclusiones",
      "Educación en higiene bucal para niños y padres",
    ],
    beneficios: [
      "Protege los dientes de leche y guía la erupción de los permanentes",
      "Fomenta hábitos saludables desde la infancia",
      "Experiencia cercana y respetuosa para los más pequeños",
    ],
  },
  {
    slug: "rehabilitacion-oral",
    titulo: "Rehabilitación Oral",
    descripcionCorta: "Devolvemos función, estética y armonía mediante coronas y prótesis fijas, removibles o totales.",
    descripcionLarga: `La rehabilitación oral es la rama de la odontología encargada de devolver la función masticatoria, la estética y la armonía oral en pacientes con pérdida dental o deterioro estructural.

Nuestros especialistas diseñan soluciones adaptadas a cada necesidad mediante coronas individuales, puentes, prótesis fijas, prótesis removibles o prótesis totales.`,
    imagen: img7,
    icono: "Puzzle",
    modalidad: "Diagnóstico protésico integral",
    caracteristicas: [
      "Coronas dentales unitarias y múltiples",
      "Prótesis fijas sobre dientes naturales o implantes",
      "Prótesis parciales removibles",
      "Prótesis totales funcionales y estéticas",
      "Evaluación oclusal y armonización de la mordida",
    ],
    beneficios: [
      "Recuperación de la función masticatoria y fonética",
      "Armonía facial y estética dental natural",
      "Soluciones adaptadas al caso y presupuesto del paciente",
    ],
  },
  {
    slug: "periodoncia",
    titulo: "Periodoncia",
    descripcionCorta: "Cuidado especializado de las encías y los tejidos de soporte del diente.",
    descripcionLarga: `La periodoncia trata las enfermedades que afectan las encías y el hueso que soporta al diente. El periodoncista está capacitado para remover los cálculos acumulados debajo de la encía que no se observan a simple vista, pero que si no se tratan deterioran el soporte óseo y producen movilidad y pérdida dental.

En estadios iniciales, enfermedades como la gingivitis o la periodontitis se controlan mediante enseñanza de higiene oral, limpiezas profundas y alisados radiculares.`,
    imagen: img8,
    icono: "HeartPulse",
    modalidad: "Prevención y terapia periodontal",
    caracteristicas: [
      "Diagnóstico de gingivitis y periodontitis",
      "Remoción de cálculos subgingivales",
      "Raspado y alisado radicular",
      "Control de sangrado gingival y movilidad dental",
      "Tratamientos periodontales asistidos por láser",
      "Programa de enseñanza y mantenimiento en higiene oral",
    ],
    beneficios: [
      "Protege el hueso y tejidos de soporte dental",
      "Previene la pérdida prematura de dientes",
      "Encías sanas, sin inflamación ni sangrado",
    ],
  },
  {
    slug: "estomatologia",
    titulo: "Estomatología",
    descripcionCorta: "Diagnóstico y manejo médico o quirúrgico de patologías del aparato estomatognático.",
    descripcionLarga: `Especialidad encargada de prevenir, diagnosticar y dar tratamiento médico o quirúrgico a las enfermedades, traumatismos, lesiones o defectos —congénitos o adquiridos— que afectan al aparato estomatognático.

Esto comprende las glándulas salivares, los músculos de la masticación, las articulaciones de la mandíbula y zonas vecinas como los músculos del cuello y los senos maxilares, atendiendo tanto el aspecto funcional como el estético.`,
    imagen: img9,
    icono: "Brain",
    modalidad: "Consulta diagnóstica especializada",
    caracteristicas: [
      "Diagnóstico de lesiones de mucosa oral y tejidos blandos",
      "Manejo de afecciones en glándulas salivares",
      "Evaluación de trastornos de la articulación mandibular",
      "Atención de alteraciones en músculos de la masticación",
      "Valoración de compromiso en senos maxilares y estructuras vecinas",
    ],
    beneficios: [
      "Detección temprana y manejo especializado de patologías orales",
      "Enfoque integral médico y quirúrgico",
      "Alivio de molestias funcionales en mandíbula y cavidad oral",
    ],
  },
  {
    slug: "bichectomia",
    titulo: "Bichectomía",
    descripcionCorta: "Intervención quirúrgica menor para estilizar el contorno facial reduciendo las bolas de Bichat.",
    descripcionLarga: `La bichectomía es un procedimiento de cirugía estética facial que permite dar al rostro una apariencia más estilizada y angular.

Consiste en la extracción, mediante una intervención quirúrgica de carácter menor, de las llamadas bolsas o bolas de Bichat: glándulas de tejido graso ubicadas en las mejillas justo debajo de los pómulos, cuya reducción ayuda a perfilar el contorno facial sin cicatrices externas visibles.`,
    imagen: img1,
    icono: "Sparkles",
    modalidad: "Procedimiento ambulatorio menor",
    caracteristicas: [
      "Extracción controlada de las bolsas grasas de Bichat",
      "Acceso intraoral sin cicatrices externas visibles",
      "Valoración previa de armonía y contorno facial",
      "Descuento preferencial para afiliados a OdontoCúcuta",
    ],
    beneficios: [
      "Rostro más definido, estilizado y armónico",
      "Intervención ambulatoria de carácter menor",
      "Seguimiento postoperatorio en clínica",
    ],
  },
  {
    slug: "odontologia-laser",
    titulo: "Odontología Láser",
    descripcionCorta: "Tecnología láser aplicada en aclaramiento, ortodoncia, dolor crónico y tejidos blandos.",
    descripcionLarga: `La odontología láser incorpora una tecnología de alta precisión con múltiples aplicaciones clínicas que mejoran el confort del paciente y optimizan los tiempos de atención y recuperación.

En OdontoCúcuta ofrecemos servicio de odontología láser en tratamientos estéticos, periodontales, ortodóncicos y de alivio sintomático, disponible también con beneficios especiales para nuestros afiliados.`,
    imagen: img2,
    icono: "Zap",
    modalidad: "Disponible con agenda previa",
    caracteristicas: [
      "Aclaramiento dental asistido por láser en una sola cita",
      "Ortodoncia láser para apoyar el movimiento dental",
      "Alivio sintomático en cuadros de dolor crónico",
      "Tratamientos periodontales: recorte de frenillo y encía",
      "Alargamiento de coronas y manejo de úlceras y aftas",
      "Complemento en procedimientos de diseño de sonrisa",
    ],
    beneficios: [
      "Mayor precisión clínica en tejidos blandos y duros",
      "Resultados estéticos rápidos como aclaramiento en una sesión",
      "Efecto positivo en manejo de dolor y recuperación tisular",
    ],
  },
]

export const blogPosts: BlogPost[] = [
  {
    slug: "barniz-fluor-fluoruro",
    titulo: "¿Qué es el barniz de flúor o fluoruro?",
    extracto: "El barniz de flúor es un tratamiento seguro que ayuda a prevenir la caries dental, reducirlas o evitar que empeoren especialmente en niños.",
    contenido: `El barniz de flúor es un tratamiento para los dientes que ayuda a prevenir las caries, a reducirlas o a evitar que empeoren. Su efecto preventivo es aún mayor cuando el niño también se cepilla los dientes con la cantidad apropiada de pasta dental con fluoruro, utiliza la seda dental, visita al odontólogo con regularidad y lleva una alimentación sana.

**¿Es seguro el barniz de flúor?**
Sí. El barniz de flúor es seguro y se utiliza ampliamente para proteger la dentición infantil frente a la caries dental. En cada aplicación se emplea únicamente una pequeña cantidad y prácticamente no se ingiere fluoruro, ya que se aplica y endurece rápidamente sobre el diente.

**¿Cómo se aplica en los dientes?**
El barniz de flúor se pinta con un pequeño pincel o escobilla en la superficie y a los lados de cada diente. Al aplicarse resulta ligeramente adherente, pero se endurece de inmediato al entrar en contacto con la saliva. El niño puede sentir el recubrimiento sobre sus dientes con la lengua, sin poder retirarlo.

**Cuidados después de la aplicación:**
- El niño puede comer y beber tan pronto como finalice la consulta, procurando ofrecer alimentos blandos y comidas o bebidas frías o templadas (no calientes).
- Evitar cepillar los dientes o usar seda dental durante las primeras 4 a 6 horas posteriores a la aplicación.`,
    imagen: img6,
    autor: "OdontoCúcuta S.A.",
    fecha: "2018-02-27",
    categoria: "Prevención",
    tags: ["barniz de flúor", "prevención", "caries", "niños", "odontopediatría"],
    tiempoLectura: "3 min",
  },
  {
    slug: "importancia-exodoncia-cordales",
    titulo: "La importancia de la exodoncia de cordales",
    extracto: "Conoce por qué es necesario evaluar los terceros molares con un cirujano maxilofacial y qué cuidados ayudan a una mejor recuperación.",
    contenido: `A la edad de 18 años, un adulto tiene en promedio 32 piezas dentarias: 16 en el maxilar superior y 16 en el maxilar inferior. Con el paso del tiempo, el crecimiento de los maxilares ha tendido a disminuir debido al cambio hacia dietas más blandas, generando menor espacio disponible para los terceros molares o cordales.

**¿Por qué puede ser necesaria la cirugía de cordales?**
- Falta de espacio en las arcadas dentarias, provocando presión y dolor al intentar erupcionar.
- Infecciones recurrentes derivadas de cordales retenidas que no logran salir al exterior.
- Desequilibrio en el alineamiento natural de los demás dientes y alteraciones de la mordida.
- Riesgo de desarrollo de quistes o lesiones asociadas en el hueso maxilar.

**¿Requiere un cirujano maxilofacial?**
Sí, porque las secuelas de un procedimiento inadecuado pueden ser irreversibles. Como toda intervención quirúrgica, existen riesgos que un cirujano maxilofacial especialista sabe controlar y prevenir: hemorragia aguda en consulta, lesión de nervios sensoriales faciales o infecciones que puedan complicarse.

**Consejos para recuperarse tras la extracción:**
- **Gasa estéril para el sangrado:** mantener una gasa estéril doblada sobre la zona mordiendo con la boca cerrada durante 15 a 30 minutos (o según indicación clínica) hasta controlar el sangrado.
- **Compresas frías:** durante las primeras dos horas, aplicar hielo envuelto en una servilleta o toalla (nunca directo sobre la piel) en intervalos de 5 minutos de frío por 15 minutos de descanso para reducir la inflamación y el dolor.
- **Ejercicios suaves:** es normal sentir dificultad para abrir la boca los primeros días; abrir y cerrar suavemente y de manera progresiva ayuda a recuperar el movimiento mandibular.`,
    imagen: img2,
    autor: "OdontoCúcuta S.A.",
    fecha: "2017-05-17",
    categoria: "Cirugía",
    tags: ["cordales", "cirugía maxilofacial", "exodoncia", "cuidados"],
    tiempoLectura: "5 min",
  },
  {
    slug: "prevencion-infecciones-odontologia",
    titulo: "Prevención de infecciones en odontología",
    extracto: "Protocolos de barreras de protección, esterilización en autoclave y desinfección de instrumental para una atención odontológica segura.",
    contenido: `La manipulación de la cavidad oral implica contacto directo entre el paciente y el personal asistencial, generando exposición permanente a sangre, saliva, mucosas y piezas dentarias. Por ello, las medidas de prevención y control de infecciones tienen como objetivo reducir el riesgo de transmisión tanto entre el personal de salud y el paciente como de infecciones cruzadas entre pacientes.

**Mecanismos de transmisión y barreras:**
Las infecciones pueden transmitirse por contacto directo con sangre o secreciones, por contacto indirecto con instrumental contaminado o por los aerosoles generados durante los procedimientos. En consecuencia, es obligatorio el uso de barreras de protección personal (gorro, tapabocas, guantes y bata) y ambiental, junto con la adecuada disposición de desechos.

**Clasificación del instrumental y esterilización:**
- **Artículos críticos:** instrumentos quirúrgicos o cortopunzantes que penetran tejidos blandos o duros (cirugía, endodoncia, periodoncia). Deben esterilizarse en autoclave entre cada uso.
- **Artículos semicríticos:** instrumentos en contacto con mucosas o fluidos sin penetrarlos (examen, operatoria, ortodoncia, prótesis).
- **Artículos no críticos:** elementos o superficies de la unidad en contacto frecuente con aerosoles o manos del operador (controles del sillón, lámpara de fotocurado, mangueras, jeringa triple), los cuales requieren desinfección de nivel intermedio entre paciente y paciente.

**Procesamiento y estandarización por paciente:**
Antes de la esterilización en autoclave, el instrumental se lava cuidadosamente para eliminar materia orgánica utilizando barreras protectoras. Se recomienda emplear un set individual estandarizado por paciente, esterilizar las piezas de mano de alta y baja velocidad y contraángulos entre atenciones, purgar las jeringas triples y desinfectar las fibras ópticas con alcohol al 70% y cubierta protectora.`,
    imagen: img8,
    autor: "OdontoCúcuta S.A.",
    fecha: "2017-01-11",
    categoria: "Bioseguridad",
    tags: ["bioseguridad", "esterilización", "autoclave", "seguridad del paciente"],
    tiempoLectura: "5 min",
  },
  {
    slug: "visite-al-odontologo",
    titulo: "Visite al odontólogo con regularidad",
    extracto: "Las revisiones cada seis meses y las limpiezas profesionales mantienen tus dientes y encías sanos y evitan problemas mayores.",
    contenido: `El primer paso para cuidar tu salud oral es contar con un equipo odontológico de confianza y programar tus controles periódicos. La mayoría de las consultas preventivas son revisiones de rutina que permiten detectar cambios a tiempo.

Las revisiones regulares —idealmente cada seis meses— y las limpiezas profesionales ayudan a que tus dientes y encías permanezcan limpios, conserven su salud por más tiempo y eviten la aparición de caries avanzadas o enfermedades periodontales.

**¿Traerás a los más pequeños?**
La atención odontopediátrica busca ofrecer un ambiente amigable y tranquilo para que los niños se sientan cómodos desde su llegada. Un entorno positivo ayuda a eliminar el temor al consultorio dental y convierte el cuidado de los dientes en un hábito agradable para toda la vida.`,
    imagen: img1,
    autor: "OdontoCúcuta S.A.",
    fecha: "2016-10-22",
    categoria: "Prevención",
    tags: ["prevención", "limpieza dental", "control", "odontopediatría"],
    tiempoLectura: "2 min",
  },
  {
    slug: "cuidado-bucal-ninos",
    titulo: "Cuidado bucal en niños",
    extracto: "Desde antes de la salida del primer diente hasta la erupción de los permanentes: guía práctica para padres.",
    contenido: `Incluso antes de que aparezca el primer diente, es recomendable limpiar las encías del bebé con una toallita húmeda limpia o un masajeador de goma infantil. Una vez erupcionan los primeros dientes, deben cepillarse dos veces al día con un cepillo de cerdas suaves.

Debajo de los dientes de leche se forman y posicionan las raíces de los dientes permanentes. Diversos estudios señalan que los niños que presentan caries en sus dientes temporales tienen mayor probabilidad de desarrollarlas en la edad adulta; por eso es fundamental cuidarlos y priorizar la higiene cuando comienzan a salir los dientes permanentes que los acompañarán toda la vida.

**Hábitos saludables en casa:**
- Reducir los refrigerios altos en azúcares o harinas refinadas entre comidas.
- Limitar las bebidas azucaradas y evitar que el niño se duerma con el biberón con líquidos azucarados durante la siesta o la noche.
- Acudir a revisiones odontológicas periódicas: los niños también cuentan con opciones preventivas y diagnósticas como selladores dentales, radiografías de control y seguimiento ortodóncico temprano.`,
    imagen: img6,
    autor: "OdontoCúcuta S.A.",
    fecha: "2016-10-22",
    categoria: "Odontopediatría",
    tags: ["niños", "odontopediatría", "higiene infantil", "dientes de leche"],
    tiempoLectura: "3 min",
  },
]

function formatTelefonoLocal(tel: string): string {
  if (!tel) return ""
  if (tel.length === 10 && tel.startsWith("607")) {
    return `${tel.slice(0, 3)} ${tel.slice(3, 6)} ${tel.slice(6)}`
  }
  return tel
}

function formatCelularLocal(cel: string): string {
  if (cel.length === 10) {
    return `${cel.slice(0, 3)} ${cel.slice(3, 6)} ${cel.slice(6)}`
  }
  return cel
}

export const sedes: Sede[] = sedesConfig.map((s) => ({
  id: s.id,
  nombre: s.nombre,
  nombreCorto: s.nombreCorto,
  direccion: s.direccion,
  telefono: formatTelefonoLocal(s.telefono),
  celular: formatCelularLocal(s.celular),
  email: s.email,
  horario: s.horarioTexto,
  mapaUrl: s.mapaUrl,
}))

const aniosTrayectoria = Math.max(30, new Date().getFullYear() - siteConfig.anioInicio)

export const estadisticas: Estadistica[] = [
  { label: `Años de trayectoria (desde ${siteConfig.anioInicio})`, valor: `${aniosTrayectoria}+`, icono: "Award" },
  { label: "Sedes en Norte de Santander", valor: "4", icono: "MapPin" },
  { label: "Especialidades odontológicas", valor: "11", icono: "Stethoscope" },
  { label: "Convenios empresariales activos", valor: "41", icono: "Building2" },
]
