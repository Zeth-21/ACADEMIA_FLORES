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
    resolution: "CON.R.D.R: 0373-2025",
    dreaText: "Autorizada por la DREA · R.D.R. N.° 373-2025",
    cycleName: "Ciclo Verano 2027",
    city: "Ayacucho, Perú",
    logo: withBasePath("/img/logo-flores.png"),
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

  // Contadores del Hero — SIN cifras inventadas. Completa los marcadores con tus datos reales.
  heroStats: [
    {
      value: null as number | null,
      placeholder: "[COMPLETAR: N.° ingresantes]",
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
      value: null as number | null,
      placeholder: "[COMPLETAR: años]",
      suffix: "",
      label: "Años formando cachimbos",
    },
  ],

  // 3 Programas principales (datos exactos del PDF Formularios_inscripcion_corregido.pdf y afiches)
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
        "Preparación intensiva por áreas académicas con simulacros tipo admisión, material actualizado y plana de 21 docentes especialistas.",
      schedule: "Inicios: 28 de diciembre y 04 de enero",
      highlights: [
        "Duración de 12 semanas intensivas",
        "Descuento de S/ 50 para exalumnos Flores hasta el 27 de diciembre (S/ 450)",
        "Simulacros semanales tipo examen de admisión UNSCH",
        "Acceso al Sistema Virtual y reporte de notas al apoderado",
      ],
      formNote:
        "Referencia Ciclo Verano 2027 – Preuniversitario: Duración de 12 semanas | Inversión: S/ 500.00 (Descuento de S/ 50.00 para exalumnos Flores hasta el 27 de diciembre).",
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
      alumniDiscount: 0,
      targetAudience: "Estudiantes de 3.°, 4.° y 5.° de secundaria",
      description:
        "Enfocado en reforzamiento y adelanto escolar en Matemática, Ciencias y Comunicación para destacar en el año escolar y construir base preuniversitaria.",
      schedule: "Inicio: 04 de enero · 8:00 a. m. a 1:00 p. m.",
      highlights: [
        "Duración de 8 semanas (del 04 de enero al 19 de febrero)",
        "Reforzamiento y adelanto en Aritmética, Álgebra, Geometría, Física, Química y Comunicación",
        "Evaluaciones continuas y seguimiento académico personalizado",
        "Reporte de notas y asistencia por WhatsApp al apoderado",
      ],
      formNote:
        "Referencia Ciclo Verano 2027 – Escolar (3.°, 4.° y 5.° de secundaria): Enfocado en reforzamiento y adelanto escolar. Duración de 8 semanas | Inversión: S/ 400.00.",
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
      price: 350, // Según Formularios_inscripcion_corregido.pdf (pág. 4). Cambia a null si deseas mostrar "Consultar".
      priceLabel: "S/ 350",
      alumniDiscount: 0,
      targetAudience: "Estudiantes de alto rendimiento postulantes al COAR",
      description:
        "Preparación especializada dirigida a estudiantes destacados que postulan al Colegio de Alto Rendimiento, con evaluaciones adaptadas a las competencias COAR.",
      schedule: "Inicio: 04 de enero · 8 semanas",
      highlights: [
        "Evaluaciones adaptadas a las competencias del proceso único de admisión COAR",
        "Razonamiento lógico-matemático, comprensión lectora y entrevista personal",
        "Acompañamiento cercano y retroalimentación semanal",
        "Reportes de progreso directo al padre o apoderado",
      ],
      formNote:
        "Programa COAR: Dirigido a estudiantes de alto rendimiento que postulan o se preparan para el Colegio de Alto Rendimiento, con evaluaciones adaptadas a las competencias del proceso COAR. Duración de 8 semanas | Inversión: S/ 350.00.",
      sedes: [
        "IEP José Abelardo Quiñones",
        "IEP San Ramón",
        "IEP Señor de los Milagros",
      ],
      accentColor: "dorado",
    },
  ] as ProgramConfig[],

  // Beneficios "¿Por qué Academia Flores?"
  benefits: [
    {
      icon: "clipboard-check",
      title: "Simulacros tipo admisión",
      description:
        "Evaluaciones periódicas con estructura, tiempo y nivel real de examen UNSCH y COAR para medir tu avance cada semana.",
    },
    {
      icon: "laptop",
      title: "Sistema Virtual integrado",
      description:
        "Acceso con tu correo electrónico a material académico, resultados de exámenes y recursos de repaso desde cualquier dispositivo.",
    },
    {
      icon: "message-square-heart",
      title: "Reportes al apoderado por WhatsApp",
      description:
        "Los padres reciben reportes oportunos de notas en línea, asistencia y coordinaciones para un acompañamiento transparente.",
    },
    {
      icon: "users",
      title: "Plana de 21 docentes especialistas",
      description:
        "Profesores con amplia experiencia en preparación preuniversitaria y escolar en ciencias, letras y aptitud académica.",
    },
    {
      icon: "shield-check",
      title: "Autorizada por la DREA",
      description:
        "Respaldo institucional con Resolución Directoral Regional R.D.R. N.° 373-2025 en Ayacucho.",
    },
    {
      icon: "trending-up",
      title: "Seguimiento académico continuo",
      description:
        "Orientación constante por áreas académicas, refuerzo en puntos débiles y disciplina positiva para alcanzar tu vacante.",
    },
  ],

  // Sedes oficiales con fotos extraídas de los afiches
  sedes: [
    {
      id: "av-cusco",
      name: "Sede Av. Cusco",
      reference: "Av. Cusco – Frente al Parque Ecológico, Ayacucho",
      group: "preuniversitario",
      image: withBasePath("/img/sede-av-cusco.webp"),
      mapsQuery: "Av. Cusco frente al Parque Ecologico Ayacucho Peru",
      mapsUrl:
        "https://www.google.com/maps/search/?api=1&query=Av.+Cusco+Parque+Ecologico+Ayacucho+Peru",
    },
    {
      id: "mariano-bellido",
      name: "Sede San Juan Bautista",
      reference:
        "Jr. Mariano Bellido N.° 119 (Frente a la Municipalidad Distrital de San Juan Bautista)",
      group: "preuniversitario",
      image: withBasePath("/img/sede-mariano-bellido.webp"),
      mapsQuery:
        "Jr. Mariano Bellido 119 San Juan Bautista Ayacucho Peru",
      mapsUrl:
        "https://www.google.com/maps/search/?api=1&query=Jr.+Mariano+Bellido+119+San+Juan+Bautista+Ayacucho+Peru",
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
      mapsQuery: "IEP San Ramon Ayacucho Peru",
      mapsUrl:
        "https://www.google.com/maps/search/?api=1&query=IEP+San+Ramon+Ayacucho+Peru",
    },
    {
      id: "iep-milagros",
      name: "IEP Señor de los Milagros",
      reference: "Sede Escolar y COAR · Ayacucho",
      group: "escolar_coar",
      image: withBasePath("/img/sede-milagros.webp"),
      mapsQuery: "IEP Senor de los Milagros Ayacucho Peru",
      mapsUrl:
        "https://www.google.com/maps/search/?api=1&query=IEP+Senor+de+los+Milagros+Ayacucho+Peru",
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
        "En el Ciclo Escolar Secundaria el horario es de 8:00 a. m. a 1:00 p. m. (Primaria de 8:00 a. m. a 12:30 p. m.). En el programa Preuniversitario contamos con turnos mañana y tarde según sede; puedes indicar tu turno de preferencia en el formulario.",
    },
    {
      question: "¿Cómo funciona el descuento de S/ 50 para exalumnos?",
      answer:
        "Si estudiaste antes en Academia Preuniversitaria Flores y te inscribes al programa Preuniversitario hasta el 27 de diciembre, accedes automáticamente a S/ 50 de descuento (inversión de S/ 450 en lugar de S/ 500). Solo marca 'Sí' en la pregunta de exalumno del formulario y validaremos tu registro.",
    },
    {
      question: "¿Qué formas de pago aceptan?",
      answer:
        "Aceptamos pagos por Yape al 926 030 085 (a nombre de Guzman Benigno Flores Pure), transferencias y pago presencial en nuestras sedes. Al enviar tu inscripción en línea, recibirás tu código único para confirmar tu matrícula y modalidad de pago por WhatsApp.",
    },
    {
      question: "¿Qué incluye la inscripción?",
      answer:
        "Incluye clases presenciales con nuestra plana docente especializada, material de estudio, simulacros y evaluaciones periódicas, acceso al Sistema Virtual mediante tu correo electrónico y reportes continuos de notas y asistencia al WhatsApp del apoderado.",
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
    programId === "preuniversitario" &&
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
