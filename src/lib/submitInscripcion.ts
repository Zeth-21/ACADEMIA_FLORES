import { ProgramId } from "@/config/siteConfig";

export interface InscripcionPayload {
  // Paso 0
  programa: ProgramId;
  programaNombre: string;
  // Paso 1: Estudiante
  nombresCompletos: string;
  dniEstudiante: string;
  fechaNacimiento: string;
  edad: string;
  telefonoEstudiante: string;
  direccionActual?: string;
  distrito?: string;
  esExalumno: "Sí" | "No";
  // Paso 2: Datos académicos
  sedePreferencia: string;
  colegio: string;
  grado: string;
  carreraUniversidad?: string;
  areaAcademica?: string;
  rindioExamenes?: "Sí" | "No" | "";
  promedioRendimiento?: string;
  // Paso 3: Apoderado
  apoderadoNombres: string;
  apoderadoDni: string;
  apoderadoCelular: string;
  apoderadoParentesco: "Madre" | "Padre" | "Tutor(a)";
  // Paso 4: Consentimiento
  autorizaContacto: boolean;
  aceptaNormas: boolean;
  aceptaPrivacidad: boolean;
  // Metadatos y antispam
  precioCalculado: string;
  descuentoAplicado: string;
  origenLead: string;
  website?: string; // Honeypot anti-spam
}

export interface BecaPayload {
  nombresCompletos: string;
  dniEstudiante: string;
  telefonoEstudiante: string;
  gradoCondicion: string;
  colegio: string;
  sedeExamen: string;
  apoderadoCelular?: string;
  origenLead: string;
  website?: string;
}

export interface SubmitResult {
  ok: boolean;
  codigoInscripcion: string;
  mode: "cloud" | "demo";
  message?: string;
}

const DEFAULT_APPS_SCRIPT_URL =
  "https://script.google.com/macros/s/AKfycby7PgagEJeMExmgIqy3cQIdsiui_jx1cG3L4FIRudPlllolBEMgfRj3kjm6P6_7ASuw/exec";

function getEndpoint(): string {
  return (
    process.env.NEXT_PUBLIC_APPS_SCRIPT_URL?.trim() || DEFAULT_APPS_SCRIPT_URL
  );
}

/**
 * Envía el POST a Google Apps Script con reintento automático (hasta 2 intentos)
 * ante fallos de red o mala señal 4G. Nunca finge éxito si Google Sheets no confirma ok: true.
 */
async function postWithRetry(
  params: URLSearchParams,
  maxAttempts = 2
): Promise<{ codigo: string; message?: string }> {
  const endpoint = getEndpoint();
  let lastError: Error | null = null;

  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 16000);

    try {
      const response = await fetch(endpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/x-www-form-urlencoded;charset=UTF-8",
        },
        body: params.toString(),
        signal: controller.signal,
      });

      clearTimeout(timeout);

      if (!response.ok) {
        throw new Error(`Error del servidor (${response.status})`);
      }

      const json = (await response.json()) as {
        ok?: boolean;
        status?: string;
        codigo?: string;
        message?: string;
      };

      if (json.ok !== true || json.status === "error" || !json.codigo) {
        throw new Error(
          json.message ||
            "No pudimos confirmar el guardado en la hoja de cálculo. Intenta nuevamente."
        );
      }

      return {
        codigo: json.codigo,
        message: json.message,
      };
    } catch (error) {
      clearTimeout(timeout);
      if (error instanceof DOMException && error.name === "AbortError") {
        lastError = new Error(
          "La conexión tardó demasiado. Verifica tu señal de internet e inténtalo nuevamente."
        );
      } else {
        lastError =
          error instanceof Error
            ? error
            : new Error("Ocurrió un error al guardar tu inscripción.");
      }

      // Esperar brevemente antes del reintento automático
      if (attempt < maxAttempts) {
        await new Promise((resolve) => setTimeout(resolve, 1200));
      }
    }
  }

  throw (
    lastError ||
    new Error(
      "No se pudo conectar con el servidor de inscripciones. Por favor presiona Reintentar."
    )
  );
}

/**
 * Envío exclusivo para el Examen de Becas por Navidad (Sábado 19 de diciembre · S/ 1.00).
 * Sin modo demo silencioso: requiere confirmación real de Google Sheets.
 */
export async function submitBeca(data: BecaPayload): Promise<SubmitResult> {
  // Honeypot anti-spam
  if (data.website && data.website.trim().length > 0) {
    return { ok: true, codigoInscripcion: "BECA-2026-0000", mode: "cloud" };
  }

  const params = new URLSearchParams({
    programa: "examen_becas",
    programaNombre: "Examen de Becas por Navidad (Sábado 19 Dic)",
    nombresCompletos: data.nombresCompletos,
    dniEstudiante: data.dniEstudiante,
    telefonoEstudiante: data.telefonoEstudiante,
    grado: data.gradoCondicion,
    colegio: data.colegio,
    sedePreferencia: data.sedeExamen,
    apoderadoCelular: data.apoderadoCelular || "",
    precioCalculado: "S/ 1.00",
    origenLead: data.origenLead,
    website: data.website || "",
  });

  const saved = await postWithRetry(params, 2);
  return {
    ok: true,
    codigoInscripcion: saved.codigo,
    mode: "cloud",
    message: saved.message,
  };
}

/**
 * Envío para los programas del Ciclo Verano 2027 (Preuniversitario, Escolar y COAR).
 * Sin modo demo silencioso: requiere confirmación real de Google Sheets.
 */
export async function submitInscripcion(
  data: InscripcionPayload
): Promise<SubmitResult> {
  // Honeypot anti-spam
  if (data.website && data.website.trim().length > 0) {
    return { ok: true, codigoInscripcion: "FLO-2027-0000", mode: "cloud" };
  }

  const params = new URLSearchParams();
  Object.entries(data).forEach(([key, value]) => {
    if (value !== undefined && value !== null) {
      params.append(key, String(value));
    }
  });

  const saved = await postWithRetry(params, 2);
  return {
    ok: true,
    codigoInscripcion: saved.codigo,
    mode: "cloud",
    message: saved.message,
  };
}
