export type ProgramId = "preuniversitario" | "escolar" | "coar";

export interface ProgramConfig {
  id: ProgramId;
  name: string;
  shortName: string;
  badge: string;
  duration: string;
  price: number | null; // null => "Consultar"
  priceLabel: string;
  alumniDiscount: number; // S/ 50 para exalumnos en Preuniversitario hasta el 27/12
  targetAudience: string;
  description: string;
  schedule: string;
  highlights: string[];
  formNote: string;
  sedes: string[];
  accentColor: "guinda" | "rojo" | "dorado";
}

export interface SedeConfig {
  id: string;
  name: string;
  reference: string;
  group: "preuniversitario" | "escolar_coar";
  image: string;
  mapsQuery: string;
  mapsUrl: string;
  embedUrl?: string;
}

export interface IngresanteItem {
  id: string;
  name: string;
  career: string;
  achievement?: string;
  university: string;
  year: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  subtitle: string;
  image: string;
  year: string;
  university: string;
  category: "ingresantes" | "docentes" | "talleres" | "afiche";
}

export interface TestimonialItem {
  id: string;
  name: string;
  career: string;
  university: string;
  year: string;
  quote: string;
  photo: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH || "";

export function withBasePath(path: string): string {
  if (!path.startsWith("/")) return path;
  return `${BASE_PATH}${path}`;
}

export const siteConfig = {
  brand: {
    name: "Academia Preuniversitaria Flores",
    shortName: "Academia Flores",
    slogan: "Donde tu talento florece",
    resolution: "R.D.R. N.° 373-2025",
    dreaText: "Autorizada por la DREA · R.D.R. N.° 373-2025",
    cycleName: "Ciclo Verano 2027",
    city: "Ayacucho, Perú",
    logo: withBasePath("/img/logo-flores.webp"),
    logoWebp: withBasePath("/img/logo-flores.webp"),
  },

  // Fechas clave (zona horaria Perú UTC-5)
  dates: {
    // Descuento exalumnos hasta el 27 de diciembre 2026, 23:59:59 hora Perú
    alumniDiscountDeadlineISO: "2026-12-27T23:59:59-05:00",
    alumniDiscountDeadlineLabel: "27 de diciembre",
    // Inicio de clases oficial de los afiches
    classesStartPrimaryISO: "2026-12-28T08:00:00-05:00",
    classesStartSecondaryISO: "2027-01-04T08:00:00-05:00",
    classesStartLabel: "28 de diciembre y 04 de enero",
    escolarDurationLabel: "Del 04 de enero al 19 de febrero",
  },

  // Contacto y redes sociales (fácil de editar)
  contact: {
    whatsappPrimary: "51926030085", // Número oficial del afiche y Yape
    whatsappDisplayPrimary: "926 030 085",
    whatsappDisplaySecondary: "910 331 906",
    yapeHolder: "Guzman Benigno Flores Pure",
    yapeQr: withBasePath("/img/yape-qr.webp"),
    email: "[COMPLETAR: correo@academiaflores.edu.pe]",
    officeHours: "Lunes a sábado · 8:00 a. m. a 6:00 p. m.",
    social: {
      facebook: "https://www.facebook.com/", // [COMPLETAR: URL oficial Facebook]
      tiktok: "https://www.tiktok.com/", // [COMPLETAR: URL oficial TikTok]
      instagram: "https://www.instagram.com/", // [COMPLETAR: URL oficial Instagram]
    },
  },

  // Banderas de funcionalidades (Fase 2 lista para activar)
  features: {
    enableHeroVideo: false, // Cambiar a true cuando se suba /video/hero-flores.mp4
    heroVideoSrc: withBasePath("/video/hero-flores.mp4"),
    heroVideoPoster: withBasePath("/img/hero-1.webp"),
    enableVideoTestimonials: false, // Cambiar a true cuando se agreguen videos testimoniales
    showUrgencyBadge: true, // "¡Vacantes limitadas!" (figura en el afiche oficial)
    showCursorHalo: true,
  },

  // Slides del Hero (reemplazables por tus fotos /img/hero-1.jpg, hero-2.jpg, hero-3.jpg)
  heroSlides: [
    {
      src: withBasePath("/img/hero-1.webp"),
      alt: "Ingresantes de Academia Preuniversitaria Flores con polos institucionales",
    },
    {
      src: withBasePath("/img/hero-2.webp"),
      alt: "Plana docente especializada de Academia Preuniversitaria Flores Ayacucho",
    },
    {
      src: withBasePath("/img/hero-3.webp"),
      alt: "Talleres y actividades formativas del Ciclo Verano 2027 en Ayacucho",
    },
  ],

  // Contadores del Hero (cifras reales confirmadas)
  heroStats: [
    {
      value: 100 as number | null,
      placeholder: "",
      suffix: "+",
      label: "Ingresantes UNSCH y universidades",
    },
    {
      value: 21 as number | null,
      placeholder: "",
      suffix: "",
      label: "Docentes especialistas",
    },
    {
      value: 6 as number | null,
      placeholder: "",
      suffix: "",
      label: "Sedes en Ayacucho",
    },
    {
      value: 2 as number | null,
      placeholder: "",
      suffix: "",
      label: "Años formando cachimbos",
    },
  ],

  // 3 Programas principales (todos con acceso al Sistema Académico y descuento S/ 50 exalumnos)
  programs: [
    {
      id: "preuniversitario",
      name: "Preuniversitario",
      shortName: "Preuniversitario",
      badge: "Más elegido · UNSCH 2027",
      duration: "12 semanas",
      price: 500,
      priceLabel: "S/ 500",
      alumniDiscount: 50,
      targetAudience: "Postulantes a la UNSCH y otras universidades",
      description:
        "Preparación intensiva por áreas académicas con simulacros tipo admisión, material actualizado, acceso al Sistema Académico y plana de 21 docentes especialistas.",
      schedule: "Inicios: 28 de diciembre y 04 de enero",
      highlights: [
        "Duración de 12 semanas intensivas",
        "Descuento de S/ 50 para exalumnos Flores hasta el 27 de diciembre (S/ 450)",
        "Acceso al Sistema Académico para consultar notas, asistencia y material",
        "Simulacros semanales tipo examen de admisión UNSCH con seguimiento continuo",
      ],
      formNote:
        "Referencia Ciclo Verano 2027 – Preuniversitario: Duración de 12 semanas | Inversión: S/ 500.00 (Descuento de S/ 50.00 para exalumnos Flores hasta el 27 de diciembre). Incluye acceso al Sistema Académico.",
      sedes: [
        "Av. Cusco – Frente al Parque Ecológico",
        "Jr. Mariano Bellido N.° 119 (Frente a la Municipalidad Distrital de San Juan Bautista)",
        "Jr. Sol N.° 481 – Frente a Mibanco",
      ],
      accentColor: "guinda",
    },
    {
      id: "escolar",
      name: "Escolar Preuniversitario",
      shortName: "Escolar",
      badge: "3.°, 4.° y 5.° de secundaria",
      duration: "8 semanas",
      price: 400,
      priceLabel: "S/ 400",
      alumniDiscount: 50,
      targetAudience: "Estudiantes de 3.°, 4.° y 5.° de secundaria",
      description:
        "Enfocado en reforzamiento y adelanto escolar en Matemática, Ciencias y Comunicación con acceso al Sistema Académico para destacar en el año escolar.",
      schedule: "Inicio: 04 de enero · 8:00 a. m. a 1:00 p. m.",
      highlights: [
        "Duración de 8 semanas (del 04 de enero al 19 de febrero)",
        "Descuento de S/ 50 para exalumnos Flores hasta el 27 de diciembre (S/ 350)",
        "Acceso al Sistema Académico para estudiantes y padres de familia",
        "Reforzamiento y adelanto en Matemática, Ciencias y Comunicación con seguimiento en el sistema",
      ],
      formNote:
        "Referencia Ciclo Verano 2027 – Escolar (3.°, 4.° y 5.° de secundaria): Enfocado en reforzamiento y adelanto escolar. Duración de 8 semanas | Inversión: S/ 400.00 (Descuento de S/ 50.00 para exalumnos hasta el 27 de diciembre). Incluye acceso al Sistema Académico.",
      sedes: [
        "IEP José Abelardo Quiñones",
        "IEP San Ramón",
        "IEP Señor de los Milagros",
      ],
      accentColor: "rojo",
    },
    {
      id: "coar",
      name: "Programa COAR",
      shortName: "COAR",
      badge: "Alto Rendimiento",
      duration: "8 semanas",
      price: 350,
      priceLabel: "S/ 350",
      alumniDiscount: 50,
      targetAudience: "Estudiantes de alto rendimiento postulantes al COAR",
      description:
        "Preparación especializada dirigida a estudiantes destacados que postulan al Colegio de Alto Rendimiento, con evaluaciones tipo COAR y acceso al Sistema Académico.",
      schedule: "Inicio: 04 de enero · 8 semanas",
      highlights: [
        "Evaluaciones adaptadas a las competencias del proceso único de admisión COAR",
        "Descuento de S/ 50 para exalumnos Flores hasta el 27 de diciembre (S/ 300)",
        "Acceso al Sistema Académico con consulta de notas y asistencia para padres",
        "Razonamiento lógico-matemático, comprensión lectora y acompañamiento cercano",
      ],
      formNote:
        "Programa COAR: Dirigido a estudiantes de alto rendimiento que postulan al Colegio de Alto Rendimiento, con evaluaciones adaptadas a las competencias COAR. Duración de 8 semanas | Inversión: S/ 350.00 (Descuento de S/ 50.00 para exalumnos hasta el 27 de diciembre). Incluye acceso al Sistema Académico.",
      sedes: [
        "IEP José Abelardo Quiñones",
        "IEP San Ramón",
        "IEP Señor de los Milagros",
      ],
      accentColor: "dorado",
    },
  ] as ProgramConfig[],

  // Beneficios "¿Por qué Academia Flores?" (con imágenes 4:3 en WebP)
  benefits: [
    {
      icon: "clipboard-check",
      title: "Simulacros tipo admisión",
      image: withBasePath("/img/beneficio-simulacros.webp"),
      description:
        "Evaluaciones periódicas con estructura, tiempo y nivel real de examen UNSCH y COAR para medir tu avance cada semana.",
    },
    {
      icon: "laptop",
      title: "Sistema Académico en todos los programas",
      image: withBasePath("/img/beneficio-sistema.webp"),
      description:
        "Todos los programas incluyen acceso a nuestro Sistema Académico con material de estudio, resultados de evaluaciones y seguimiento continuo.",
    },
    {
      icon: "message-square-heart",
      title: "Seguimiento para padres en el sistema",
      image: withBasePath("/img/beneficio-padres.webp"),
      description:
        "Los padres y apoderados pueden consultar en cualquier momento las notas, asistencia y avance académico de sus hijos directamente desde nuestro Sistema Académico.",
    },
    {
      icon: "users",
      title: "Plana de 21 docentes especialistas",
      image: withBasePath("/img/beneficio-docentes.webp"),
      description:
        "Profesores con amplia experiencia en preparación preuniversitaria y escolar en ciencias, letras y aptitud académica.",
    },
    {
      icon: "shield-check",
      title: "Autorizada por la DREA",
      image: withBasePath("/img/beneficio-drea.webp"),
      description:
        "Respaldo institucional con Resolución Directoral Regional R.D.R. N.° 373-2025 en Ayacucho.",
    },
    {
      icon: "trending-up",
      title: "Seguimiento académico continuo",
      image: withBasePath("/img/beneficio-seguimiento.webp"),
      description:
        "Orientación constante por áreas académicas, refuerzo en puntos débiles y disciplina positiva para alcanzar tu vacante.",
    },
  ],

  // Sedes oficiales con fotos en alta resolución y ubicaciones exactas de Google Maps
  sedes: [
    {
      id: "av-cusco",
      name: "Sede Av. Cusco",
      reference: "Av. Cusco – Frente al Parque Ecológico, Ayacucho",
      group: "preuniversitario",
      image: withBasePath("/img/sede-av-cusco.webp"),
      mapsQuery: "-13.1729598,-74.2071211",
      mapsUrl: "https://maps.app.goo.gl/JtV3BGPhZnpo6ex17",
    },
    {
      id: "mariano-bellido",
      name: "Sede San Juan Bautista",
      reference:
        "Jr. Mariano Bellido N.° 119 (Frente a la Municipalidad Distrital de San Juan Bautista)",
      group: "preuniversitario",
      image: withBasePath("/img/sede-mariano-bellido.webp"),
      mapsQuery: "-13.166642,-74.223533",
      mapsUrl: "https://maps.app.goo.gl/BE2fQjhy2WgaBDBH6",
    },
    {
      id: "jr-sol",
      name: "Sede Jr. Sol",
      reference: "Jr. Sol N.° 481 – Frente a Mibanco, Ayacucho",
      group: "preuniversitario",
      image: withBasePath("/img/sede-jr-sol.webp"),
      mapsQuery: "Jr. Sol 481 Ayacucho Peru",
      mapsUrl:
        "https://www.google.com/maps/search/?api=1&query=Jr.+Sol+481+Ayacucho+Peru",
    },
    {
      id: "iep-quinones",
      name: "IEP José Abelardo Quiñones",
      reference: "Sede Escolar y COAR · Ayacucho",
      group: "escolar_coar",
      image: withBasePath("/img/sede-quinones.webp"),
      mapsQuery: "IEP Jose Abelardo Quinones Ayacucho Peru",
      mapsUrl:
        "https://www.google.com/maps/search/?api=1&query=IEP+Jose+Abelardo+Quinones+Ayacucho+Peru",
    },
    {
      id: "iep-san-ramon",
      name: "IEP San Ramón",
      reference: "Sede Escolar y COAR · Ayacucho",
      group: "escolar_coar",
      image: withBasePath("/img/sede-san-ramon.webp"),
      mapsQuery: "-13.1708643,-74.2273749",
      mapsUrl: "https://maps.app.goo.gl/Wrz4FtN2QG9C3hrX7",
    },
    {
      id: "iep-milagros",
      name: "IEP Señor de los Milagros",
      reference: "Sede Escolar y COAR · Ayacucho",
      group: "escolar_coar",
      image: withBasePath("/img/sede-milagros.webp"),
      mapsQuery: "-13.1567603,-74.2162386",
      mapsUrl: "https://maps.app.goo.gl/wDwCrPv8aX24giRU9",
    },
  ] as SedeConfig[],

  // Ingresantes REALES tomados textualmente del afiche oficial (afiche_pre_parte1.png)
  ingresantesDestacados: [
    {
      id: "ing-1",
      name: "Yudi Edith Quispe Mendoza",
      career: "Obstetricia",
      achievement: "1er Puesto · 4to Puesto Cómputo General",
      university: "UNSCH",
      year: "2026",
    },
    {
      id: "ing-2",
      name: "Favio Leonido Medina Mendoza",
      career: "Derecho",
      achievement: "1er Puesto (Modalidad Exonerados)",
      university: "UNSCH",
      year: "2026",
    },
    {
      id: "ing-3",
      name: "Jhorch Joseph De la Cruz Llallahui",
      career: "Ingeniería Agroindustrial",
      achievement: "1er Puesto",
      university: "UNSCH",
      year: "2026",
    },
    {
      id: "ing-4",
      name: "Ruth Mauli Quispe",
      career: "Biología",
      achievement: "2do Puesto",
      university: "UNSCH",
      year: "2026",
    },
    {
      id: "ing-5",
      name: "Flor Melyna Sulca Gutiérrez",
      career: "Educación Secundaria",
      achievement: "4to Puesto",
      university: "UNSCH",
      year: "2026",
    },
    {
      id: "ing-6",
      name: "Jhoan Anyelo Torres Silvera",
      career: "Ingeniería Civil",
      achievement: "5to Puesto",
      university: "UNSCH",
      year: "2026",
    },
    {
      id: "ing-7",
      name: "Juan José Espinoza Gómez",
      career: "Medicina Humana",
      achievement: "Ingresante",
      university: "Universidad Científica",
      year: "2026",
    },
    {
      id: "ing-8",
      name: "Wilker Hinostroza Escalante",
      career: "Arquitectura",
      university: "UNSCH",
      year: "2026",
    },
    {
      id: "ing-9",
      name: "Amir Fabrizzio Bardales Huamán",
      career: "Ingeniería de Sistemas",
      university: "UNSCH",
      year: "2026",
    },
    {
      id: "ing-10",
      name: "Bayron Pompeyo Rumin Torres",
      career: "Ingeniería Geológica",
      university: "UNSCH",
      year: "2026",
    },
  ] as IngresanteItem[],

  // Galería con Lightbox (puedes añadir aquí /img/aula-1.jpg, /img/simulacro-1.jpg, etc.)
  gallery: [
    {
      id: "gal-ingresantes",
      title: "Plana de Ingresantes · Primeros Puestos",
      subtitle: "Cachimbos UNSCH y Universidad Científica · Ciclo Verano 2027",
      image: withBasePath("/img/ingresantes-2027.webp"),
      year: "2027",
      university: "UNSCH",
      category: "ingresantes",
    },
    {
      id: "gal-docentes",
      title: "Excelente Plana de 21 Docentes",
      subtitle: "Nivel Preuniversitario · Ciclo UNSCH 2027",
      image: withBasePath("/img/docentes-2027.webp"),
      year: "2027",
      university: "UNSCH",
      category: "docentes",
    },
    {
      id: "gal-vacacional",
      title: "Ciclo Vacacional y Talleres",
      subtitle: "Ajedrez, fulbito, vóley, natación, oratoria y más",
      image: withBasePath("/img/vacacional-2027.webp"),
      year: "2027",
      university: "Escolar",
      category: "talleres",
    },
    {
      id: "gal-escolar",
      title: "Ciclo Escolar Verano 2027",
      subtitle: "Horarios, duración y sedes IEP en Ayacucho",
      image: withBasePath("/img/escolar-2027.webp"),
      year: "2027",
      university: "Escolar",
      category: "afiche",
    },
  ] as GalleryItem[],

  // Testimonios: SOLO reales. Mientras este arreglo esté vacío [], la sección se oculta automáticamente.
  // Ejemplo de formato cuando agregues testimonios reales:
  // {
  //   id: "test-1",
  //   name: "Nombre real del estudiante",
  //   career: "Carrera",
  //   university: "UNSCH",
  //   year: "2026",
  //   quote: "Testimonio real textual...",
  //   photo: "/img/testimonio-1.jpg",
  // }
  testimonials: [] as TestimonialItem[],

  // Preguntas frecuentes
  faqs: [
    {
      question: "¿Cuándo inician las clases del Ciclo Verano 2027?",
      answer:
        "Para el programa Preuniversitario tenemos dos fechas de inicio: 28 de diciembre y 04 de enero (duración de 12 semanas). Para el programa Escolar (3.°, 4.° y 5.° de secundaria) y COAR el inicio es el 04 de enero (duración de 8 semanas).",
    },
    {
      question: "¿Cuáles son los horarios de clases?",
      answer:
        "En el Ciclo Escolar Secundaria el horario es de 8:00 a. m. a 1:00 p. m. (Primaria de 8:00 a. m. a 12:30 p. m.). En el programa Preuniversitario contamos con horarios organizados por sede; al confirmar tu matrícula por WhatsApp te indicaremos tu aula y horario exacto.",
    },
    {
      question: "¿Cómo funciona el descuento de S/ 50 para exalumnos?",
      answer:
        "Si estudiaste antes en Academia Preuniversitaria Flores y te inscribes en cualquiera de nuestros programas (Preuniversitario, Escolar o COAR) hasta el 27 de diciembre, accedes automáticamente a S/ 50 de descuento. Solo marca 'Sí' en la pregunta de exalumno del formulario y validaremos tu registro.",
    },
    {
      question: "¿Qué formas de pago aceptan?",
      answer:
        "Aceptamos pagos por Yape al 926 030 085 (a nombre de Guzman Benigno Flores Pure), transferencias y pago presencial en nuestras sedes. Al enviar tu inscripción en línea, recibirás tu código único para confirmar tu matrícula y modalidad de pago por WhatsApp.",
    },
    {
      question: "¿Qué incluye la inscripción?",
      answer:
        "Incluye clases presenciales con nuestra plana docente especializada, material de estudio, simulacros y evaluaciones periódicas, y acceso al Sistema Académico en todos los programas para que estudiantes y padres consulten notas, asistencia y avance en línea.",
    },
    {
      question: "¿Qué requisitos se necesitan para el programa COAR?",
      answer:
        "Está dirigido a estudiantes de alto rendimiento académico que cursan o culminan el grado correspondiente para postular al Colegio de Alto Rendimiento (COAR). En el formulario solo debes indicar tu colegio de origen, grado escolar actual y tu promedio o rendimiento académico.",
    },
  ] as FaqItem[],

  // Opciones auxiliares del formulario
  formOptions: {
    areasAcademicas: [
      "Ingenierías y Ciencias Exactas",
      "Ciencias de la Salud / Biomédicas",
      "Ciencias Sociales, Derecho y Letras",
      "Ciencias Económicas y Administrativas",
      "Aún por definir",
    ],
    turnos: [
      "Mañana · Inicio 28 de diciembre",
      "Mañana · Inicio 04 de enero",
      "Tarde · Inicio 28 de diciembre",
      "Tarde · Inicio 04 de enero",
    ],
    turnosEscolarCoar: [
      "Mañana (8:00 a. m. – 1:00 p. m.) · Inicio 04 de enero",
      "Turno tarde (consultar disponibilidad)",
    ],
    gradosEscolar: ["3.° de secundaria", "4.° de secundaria", "5.° de secundaria"],
    parentescos: ["Madre", "Padre", "Tutor(a)"] as const,
  },
} as const;

/**
 * Calcula el precio final según programa, condición de exalumno y fecha actual.
 */
export function calculateInvestment(
  programId: ProgramId,
  isAlumni: boolean,
  now: Date = new Date()
): {
  basePrice: number | null;
  discount: number;
  finalPrice: number | null;
  discountApplied: boolean;
  label: string;
} {
  const program = siteConfig.programs.find((p) => p.id === programId);
  if (!program || program.price === null) {
    return {
      basePrice: null,
      discount: 0,
      finalPrice: null,
      discountApplied: false,
      label: "Consultar",
    };
  }

  const deadline = new Date(siteConfig.dates.alumniDiscountDeadlineISO);
  const eligible =
    isAlumni &&
    program.alumniDiscount > 0 &&
    now.getTime() <= deadline.getTime();

  const discount = eligible ? program.alumniDiscount : 0;
  const finalPrice = program.price - discount;

  return {
    basePrice: program.price,
    discount,
    finalPrice,
    discountApplied: eligible,
    label: `S/ ${finalPrice.toFixed(2)}`,
  };
}

/**
 * Construye un enlace wa.me con mensaje prellenado.
 */
export function buildWhatsAppUrl(message: string): string {
  const phone = siteConfig.contact.whatsappPrimary.replace(/\D/g, "");
  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
}
