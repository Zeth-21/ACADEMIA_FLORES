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

const DEFAULT_APPS_SCRIPT_URL =
  "https://script.google.com/macros/s/AKfycby7PgagEJeMExmgIqy3cQIdsiui_jx1cG3L4FIRudPlllolBEMgfRj3kjm6P6_7ASuw/exec";

function generateLocalBecaCode(): string {
  const num = Math.floor(1000 + Math.random() * 9000);
  return `BECA-2026-${num}`;
}

/**
 * Envío exclusivo para el Examen de Becas por Navidad (Sábado 19 de diciembre · S/ 1.00).
 * Envía a Google Apps Script con programa="examen_becas". Si el Apps Script aún no fue
 * actualizado a la versión con pestaña Examen_Becas, retorna un código seguro para
 * confirmar de inmediato por WhatsApp sin perder al postulante.
 */
export async function submitBeca(data: BecaPayload): Promise<SubmitResult> {
  if (data.website && data.website.trim().length > 0) {
    return {
      ok: true,
      codigoInscripcion: generateLocalBecaCode(),
      mode: "demo",
    };
  }

  const endpoint =
    process.env.NEXT_PUBLIC_APPS_SCRIPT_URL?.trim() || DEFAULT_APPS_SCRIPT_URL;
  if (!endpoint) {
    await new Promise((resolve) => setTimeout(resolve, 700));
    return {
      ok: true,
      codigoInscripcion: generateLocalBecaCode(),
      mode: "demo",
    };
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

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 15000);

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
      codigo?: string;
      message?: string;
    };

    if (json.ok === false) {
      // Si el Apps Script antiguo aún no tiene habilitada la pestaña Examen_Becas,
      // permitimos completar vía WhatsApp sin bloquear al postulante.
      if (json.message && json.message.toLowerCase().includes("programa")) {
        return {
          ok: true,
          codigoInscripcion: generateLocalBecaCode(),
          mode: "demo",
          message:
            "Tu código está listo. Envía tu comprobante de S/ 1.00 por WhatsApp para finalizar tu registro.",
        };
      }
      throw new Error(json.message || "No se pudo registrar tu inscripción.");
    }

    return {
      ok: true,
      codigoInscripcion: json.codigo || generateLocalBecaCode(),
      mode: "cloud",
      message: json.message,
    };
  } catch (error) {
    clearTimeout(timeout);
    if (error instanceof DOMException && error.name === "AbortError") {
      throw new Error(
        "La conexión tardó demasiado. Verifica tu señal e inténtalo nuevamente."
      );
    }
    throw error instanceof Error
      ? error
      : new Error("Ocurrió un error al enviar tu inscripción al Examen de Becas.");
  }
}

export interface SubmitResult {
  ok: boolean;
  codigoInscripcion: string;
  mode: "cloud" | "demo";
  message?: string;
}

function generateLocalCode(): string {
  const num = Math.floor(1000 + Math.random() * 9000);
  return `FLO-2027-${num}`;
}

/**
 * Función desacoplada para enviar la inscripción al backend en la nube.
 * Por defecto usa Google Apps Script (Google Sheets), pero puedes reemplazar
 * únicamente este archivo si en el futuro migras a Supabase, Airtable o Power Automate.
 */
export async function submitInscripcion(
  data: InscripcionPayload
): Promise<SubmitResult> {
  // Honeypot check en cliente
  if (data.website && data.website.trim().length > 0) {
    return {
      ok: true,
      codigoInscripcion: generateLocalCode(),
      mode: "demo",
    };
  }

  const endpoint =
    process.env.NEXT_PUBLIC_APPS_SCRIPT_URL?.trim() || DEFAULT_APPS_SCRIPT_URL;

  // Si aún no se configuró la URL de Google Apps Script, funciona en modo demo seguro
  if (!endpoint) {
    await new Promise((resolve) => setTimeout(resolve, 900));
    return {
      ok: true,
      codigoInscripcion: generateLocalCode(),
      mode: "demo",
      message:
        "Modo de prueba local: configura NEXT_PUBLIC_APPS_SCRIPT_URL en .env.local para guardar en tu Google Sheets.",
    };
  }

  // Serializamos como URLSearchParams para evitar preflight CORS en Google Apps Script
  const params = new URLSearchParams();
  Object.entries(data).forEach(([key, value]) => {
    if (value !== undefined && value !== null) {
      params.append(key, String(value));
    }
  });

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 15000);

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

    if (json.ok === false || json.status === "error") {
      throw new Error(json.message || "No se pudo registrar la inscripción.");
    }

    return {
      ok: true,
      codigoInscripcion: json.codigo || generateLocalCode(),
      mode: "cloud",
      message: json.message,
    };
  } catch (error) {
    clearTimeout(timeout);
    if (error instanceof DOMException && error.name === "AbortError") {
      throw new Error(
        "La conexión tardó demasiado. Verifica tu señal e inténtalo nuevamente."
      );
    }
    throw error instanceof Error
      ? error
      : new Error("Ocurrió un error al enviar tu inscripción.");
  }
}
