/**
 * ACADEMIA PREUNIVERSITARIA FLORES · CICLO VERANO 2027
 * Backend en la nube: Google Sheets + Google Apps Script
 *
 * Funciones:
 * - Recibe inscripciones vía POST (URLSearchParams) desde la landing page.
 * - Usa LockService para evitar choques con envíos simultáneos.
 * - Genera códigos únicos secuenciales (FLO-2027-0001, FLO-2027-0002...).
 * - Crea automáticamente 4 pestañas formateadas (#612132 / #FCC803):
 *   "Preuniversitario", "Escolar", "COAR" y "Todas".
 * - Guarda DNI y celulares como texto (sin perder ceros iniciales).
 * - Agrega lista desplegable de Estado ("Pendiente", "Contactado", "Matriculado").
 * - Opcional: envía aviso por correo a la academia y confirmación al estudiante.
 */

// ====== CONFIGURACIÓN DE RESGUARDO POR CORREO ======
var CONFIG = {
  ZONA_HORARIA: "America/Lima",
  ENVIAR_CORREO_ACADEMIA: true, // Activado: envía copia de respaldo de cada inscripción al correo
  CORREO_ACADEMIA: "", // Si se deja vacío "", usa automáticamente el Gmail dueño de este Google Sheets
  ENVIAR_CORREO_ESTUDIANTE: false,
  PREFIJO_CODIGO: "FLO-2027-",
  PREFIJO_BECA: "BECA-2026-",
};

var HEADERS_BECAS = [
  "Fecha y Hora (Lima)",
  "Código",
  "Estado",
  "Nombres Completos",
  "DNI / CE",
  "Celular Postulante",
  "Grado / Condición",
  "Colegio de Procedencia",
  "Sede del Examen",
  "Celular Apoderado",
  "Derecho Inscripción",
  "Origen Lead (UTM)",
];

// ====== DEFINICIÓN DE COLUMNAS POR PESTAÑA ======
var HEADERS_PRE = [
  "Fecha y Hora (Lima)",
  "Código",
  "Estado",
  "Nombres Completos",
  "DNI / CE",
  "Fecha Nacimiento",
  "Edad",
  "Celular Estudiante",
  "Dirección (Opcional)",
  "Distrito (Opcional)",
  "¿Exalumno?",
  "Sede de Preferencia",
  "Colegio de Procedencia",
  "Grado / Año Egreso",
  "Carrera y Universidad",
  "Área Académica",
  "¿Rindió Exámenes?",
  "Apoderado",
  "DNI Apoderado",
  "Celular Apoderado",
  "Parentesco",
  "Precio Calculado",
  "Descuento",
  "Origen Lead (UTM)",
];

var HEADERS_ESCOLAR = [
  "Fecha y Hora (Lima)",
  "Código",
  "Estado",
  "Nombres Completos",
  "DNI / CE",
  "Fecha Nacimiento",
  "Edad",
  "Celular Estudiante",
  "Dirección (Opcional)",
  "Distrito (Opcional)",
  "¿Exalumno?",
  "Sede de Preferencia",
  "Colegio de Procedencia",
  "Grado Actual (Secundaria)",
  "Apoderado",
  "DNI Apoderado",
  "Celular Apoderado",
  "Parentesco",
  "Precio Calculado",
  "Descuento",
  "Origen Lead (UTM)",
];

var HEADERS_COAR = [
  "Fecha y Hora (Lima)",
  "Código",
  "Estado",
  "Nombres Completos",
  "DNI / CE",
  "Fecha Nacimiento",
  "Edad",
  "Celular Estudiante",
  "Dirección (Opcional)",
  "Distrito (Opcional)",
  "¿Exalumno?",
  "Sede de Preferencia",
  "Colegio de Origen",
  "Grado Escolar Actual",
  "Promedio / Rendimiento",
  "Apoderado",
  "DNI Apoderado",
  "Celular Apoderado",
  "Parentesco",
  "Precio Calculado",
  "Descuento",
  "Origen Lead (UTM)",
];

var HEADERS_TODAS = [
  "Fecha y Hora (Lima)",
  "Código",
  "Estado",
  "Programa",
  "Nombres Completos",
  "DNI / CE",
  "Fecha Nacimiento",
  "Edad",
  "Celular Estudiante",
  "Dirección (Opcional)",
  "Distrito (Opcional)",
  "¿Exalumno?",
  "Sede de Preferencia",
  "Colegio",
  "Grado",
  "Carrera / Universidad",
  "Área Académica",
  "¿Rindió Exámenes?",
  "Promedio / Rendimiento",
  "Apoderado",
  "DNI Apoderado",
  "Celular Apoderado",
  "Parentesco",
  "Precio Calculado",
  "Descuento",
  "Origen Lead (UTM)",
];

/**
 * Endpoint GET de prueba para verificar que la Web App está activa.
 */
function doGet() {
  return jsonResponse({
    ok: true,
    service: "Academia Preuniversitaria Flores · Inscripciones Verano 2027",
    status: "online",
  });
}

/**
 * Endpoint POST que procesa cada inscripción del formulario.
 */
function doPost(e) {
  var lock = LockService.getScriptLock();
  try {
    lock.waitLock(15000);
  } catch (err) {
    return jsonResponse({
      ok: false,
      message: "El servidor está ocupado, intenta nuevamente en unos segundos.",
    });
  }

  try {
    var p = (e && e.parameter) ? e.parameter : {};

    // 1. Honeypot anti-spam
    if (p.website && String(p.website).trim() !== "") {
      return jsonResponse({ ok: true, codigo: CONFIG.PREFIJO_CODIGO + "0000" });
    }

    // 2. Validación en el servidor
    var programa = String(p.programa || "").toLowerCase().trim();
    var nombres = String(p.nombresCompletos || "").trim();
    var dni = String(p.dniEstudiante || "").trim();
    var celular = String(p.telefonoEstudiante || "").trim();

    if (!programa || ["preuniversitario", "escolar", "coar", "examen_becas"].indexOf(programa) === -1) {
      return jsonResponse({ ok: false, message: "Programa inválido." });
    }
    if (nombres.length < 3 || !/^\d{8,12}$/.test(dni) || !/^9\d{8}$/.test(celular)) {
      return jsonResponse({
        ok: false,
        message: "Datos obligatorios incompletos o con formato inválido.",
      });
    }

    // 3. Generar código único secuencial y fecha/hora en Lima
    var codigo =
      programa === "examen_becas"
        ? generarCodigoBecaSecuencial()
        : generarCodigoSecuencial();
    var timestamp = Utilities.formatDate(
      new Date(),
      CONFIG.ZONA_HORARIA,
      "dd/MM/yyyy HH:mm:ss"
    );

    var ss = SpreadsheetApp.getActiveSpreadsheet();

    // Helper para forzar texto (conserva ceros iniciales en DNI/celulares)
    var asText = function (val) {
      var s = String(val || "").trim();
      return s ? "'" + s : "";
    };

    // 4. Insertar en la pestaña específica del programa
    if (programa === "preuniversitario") {
      var sheetPre = obtenerOCrearHoja(ss, "Preuniversitario", HEADERS_PRE);
      insertarFilaConEstado(sheetPre, [
        timestamp,
        codigo,
        "Pendiente",
        nombres,
        asText(dni),
        p.fechaNacimiento || "",
        p.edad || "",
        asText(celular),
        p.direccionActual || "",
        p.distrito || "",
        p.esExalumno || "No",
        p.sedePreferencia || "",
        p.colegio || "",
        p.grado || "",
        p.carreraUniversidad || "",
        p.areaAcademica || "",
        p.rindioExamenes || "",
        p.apoderadoNombres || "",
        asText(p.apoderadoDni),
        asText(p.apoderadoCelular),
        p.apoderadoParentesco || "",
        p.precioCalculado || "",
        p.descuentoAplicado || "",
        p.origenLead || "directo",
      ]);
    } else if (programa === "escolar") {
      var sheetEsc = obtenerOCrearHoja(ss, "Escolar", HEADERS_ESCOLAR);
      insertarFilaConEstado(sheetEsc, [
        timestamp,
        codigo,
        "Pendiente",
        nombres,
        asText(dni),
        p.fechaNacimiento || "",
        p.edad || "",
        asText(celular),
        p.direccionActual || "",
        p.distrito || "",
        p.esExalumno || "No",
        p.sedePreferencia || "",
        p.colegio || "",
        p.grado || "",
        p.apoderadoNombres || "",
        asText(p.apoderadoDni),
        asText(p.apoderadoCelular),
        p.apoderadoParentesco || "",
        p.precioCalculado || "",
        p.descuentoAplicado || "",
        p.origenLead || "directo",
      ]);
    } else if (programa === "coar") {
      var sheetCoar = obtenerOCrearHoja(ss, "COAR", HEADERS_COAR);
      insertarFilaConEstado(sheetCoar, [
        timestamp,
        codigo,
        "Pendiente",
        nombres,
        asText(dni),
        p.fechaNacimiento || "",
        p.edad || "",
        asText(celular),
        p.direccionActual || "",
        p.distrito || "",
        p.esExalumno || "No",
        p.sedePreferencia || "",
        p.colegio || "",
        p.grado || "",
        p.promedioRendimiento || "",
        p.apoderadoNombres || "",
        asText(p.apoderadoDni),
        asText(p.apoderadoCelular),
        p.apoderadoParentesco || "",
        p.precioCalculado || "",
        p.descuentoAplicado || "",
        p.origenLead || "directo",
      ]);
    } else if (programa === "examen_becas") {
      var sheetBecas = obtenerOCrearHoja(ss, "Examen_Becas", HEADERS_BECAS);
      insertarFilaConEstado(sheetBecas, [
        timestamp,
        codigo,
        "Pendiente",
        nombres,
        asText(dni),
        asText(celular),
        p.grado || "",
        p.colegio || "",
        p.sedePreferencia || "",
        asText(p.apoderadoCelular),
        p.precioCalculado || "S/ 1.00",
        p.origenLead || "directo",
      ]);
    }

    // 5. Insertar siempre en la pestaña consolidada "Todas"
    var sheetTodas = obtenerOCrearHoja(ss, "Todas", HEADERS_TODAS);
    insertarFilaConEstado(sheetTodas, [
      timestamp,
      codigo,
      "Pendiente",
      p.programaNombre || programa,
      nombres,
      asText(dni),
      p.fechaNacimiento || "",
      p.edad || "",
      asText(celular),
      p.direccionActual || "",
      p.distrito || "",
      p.esExalumno || "No",
      p.sedePreferencia || "",
      p.colegio || "",
      p.grado || "",
      p.carreraUniversidad || "",
      p.areaAcademica || "",
      p.rindioExamenes || "",
      p.promedioRendimiento || "",
      p.apoderadoNombres || "",
      asText(p.apoderadoDni),
      asText(p.apoderadoCelular),
      p.apoderadoParentesco || "",
      p.precioCalculado || "",
      p.descuentoAplicado || "",
      p.origenLead || "directo",
    ]);

    // 6. Notificaciones opcionales por correo
    enviarNotificaciones(codigo, p);

    return jsonResponse({
      ok: true,
      codigo: codigo,
      message: "Inscripción guardada correctamente.",
    });
  } catch (error) {
    return jsonResponse({
      ok: false,
      message: "Error interno al guardar: " + error.message,
    });
  } finally {
    lock.releaseLock();
  }
}

/**
 * Obtiene o crea una pestaña con encabezados corporativos (#612132 / #FCC803) y fila 1 congelada.
 */
function obtenerOCrearHoja(ss, nombre, headers) {
  var sheet = ss.getSheetByName(nombre);
  if (!sheet) {
    sheet = ss.insertSheet(nombre);
  }

  if (sheet.getLastRow() === 0) {
    sheet.appendRow(headers);
    var headerRange = sheet.getRange(1, 1, 1, headers.length);
    headerRange
      .setBackground("#612132")
      .setFontColor("#FCC803")
      .setFontWeight("bold")
      .setVerticalAlignment("middle")
      .setHorizontalAlignment("center");
    sheet.setRowHeight(1, 34);
    sheet.setFrozenRows(1);

    // Ajustar ancho legible por defecto
    for (var i = 1; i <= headers.length; i++) {
      sheet.setColumnWidth(i, 165);
    }
  }
  return sheet;
}

/**
 * Inserta la fila y aplica validación desplegable en la columna 3 ("Estado").
 */
function insertarFilaConEstado(sheet, rowValues) {
  sheet.appendRow(rowValues);
  var lastRow = sheet.getLastRow();
  var estadoCell = sheet.getRange(lastRow, 3);
  var rule = SpreadsheetApp.newDataValidation()
    .requireValueInList(["Pendiente", "Contactado", "Matriculado"], true)
    .setAllowInvalid(false)
    .build();
  estadoCell.setDataValidation(rule);
}

/**
 * Genera código secuencial FLO-2027-0001 usando ScriptProperties.
 */
function generarCodigoSecuencial() {
  var props = PropertiesService.getScriptProperties();
  var current = parseInt(props.getProperty("CONTADOR_INSCRIPCIONES") || "0", 10);
  var next = current + 1;
  props.setProperty("CONTADOR_INSCRIPCIONES", String(next));
  var padded = ("0000" + next).slice(-4);
  return CONFIG.PREFIJO_CODIGO + padded;
}

function generarCodigoBecaSecuencial() {
  var props = PropertiesService.getScriptProperties();
  var current = parseInt(props.getProperty("CONTADOR_BECAS") || "0", 10);
  var next = current + 1;
  props.setProperty("CONTADOR_BECAS", String(next));
  var padded = ("0000" + next).slice(-4);
  return CONFIG.PREFIJO_BECA + padded;
}

/**
 * Envío automático de copia de respaldo por correo vía MailApp.
 * Si CONFIG.CORREO_ACADEMIA está vacío, usa automáticamente el Gmail dueño del Google Sheets.
 */
function enviarNotificaciones(codigo, p) {
  if (CONFIG.ENVIAR_CORREO_ACADEMIA) {
    try {
      var destinatario =
        (CONFIG.CORREO_ACADEMIA && CONFIG.CORREO_ACADEMIA.trim()) ||
        Session.getEffectiveUser().getEmail();
      if (!destinatario) return;

      var programaTitulo = p.programaNombre || p.programa || "Inscripción";
      MailApp.sendEmail({
        to: destinatario,
        subject: "[Respaldo] " + codigo + " · " + programaTitulo + " · " + (p.nombresCompletos || ""),
        body:
          "RESPALDO AUTOMÁTICO DE INSCRIPCIÓN — ACADEMIA PREUNIVERSITARIA FLORES\n" +
          "====================================================================\n\n" +
          "• Código: " + codigo + "\n" +
          "• Programa: " + programaTitulo + "\n" +
          "• Estudiante: " + (p.nombresCompletos || "") + "\n" +
          "• DNI / CE: " + (p.dniEstudiante || "") + "\n" +
          "• Celular / WhatsApp: " + (p.telefonoEstudiante || "") + "\n" +
          "• Grado / Condición: " + (p.grado || "") + "\n" +
          "• Colegio: " + (p.colegio || "") + "\n" +
          "• Sede elegida: " + (p.sedePreferencia || "") + "\n" +
          "• ¿Exalumno?: " + (p.esExalumno || "No") + "\n" +
          "• Apoderado: " + (p.apoderadoNombres || "—") + " | Cel: " + (p.apoderadoCelular || "—") + "\n" +
          "• Inversión / Derecho: " + (p.precioCalculado || "") + "\n" +
          "• Descuento: " + (p.descuentoAplicado || "Ninguno") + "\n" +
          "• Origen (UTM): " + (p.origenLead || "directo") + "\n\n" +
          "Este correo sirve como copia de seguridad automática adicional a tu Google Sheets.",
      });
    } catch (e) {
      // No interrumpir el registro en Sheets si falla el envío de correo
    }
  }
}

function jsonResponse(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(
    ContentService.MimeType.JSON
  );
}
