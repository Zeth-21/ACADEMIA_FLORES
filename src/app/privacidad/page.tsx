import Link from "next/link";
import { ArrowLeft, ShieldCheck } from "lucide-react";
import { siteConfig } from "@/config/siteConfig";

export const metadata = {
  title: `Política de Privacidad | ${siteConfig.brand.name}`,
  description:
    "Política de Privacidad y Protección de Datos Personales conforme a la Ley N.° 29733 del Perú.",
};

export default function PrivacidadPage() {
  return (
    <main className="min-h-screen bg-crema px-4 py-12 text-tinta dark:bg-guinda-deep dark:text-crema">
      <div className="mx-auto max-w-3xl">
        <Link
          href="/"
          className="mb-8 inline-flex items-center gap-2 rounded-full bg-guinda px-4 py-2 text-sm font-bold text-crema transition hover:bg-guinda-light"
        >
          <ArrowLeft className="h-4 w-4" />
          Volver a la página principal
        </Link>

        <article className="card-poster paper-texture p-6 sm:p-10">
          <div className="mb-6 flex items-center gap-3 border-b-2 border-guinda/15 pb-5 dark:border-dorado/20">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-guinda text-dorado">
              <ShieldCheck className="h-6 w-6" />
            </div>
            <div>
              <p className="text-xs font-extrabold uppercase tracking-wider text-rojo-afiche dark:text-dorado">
                Ley N.° 29733 · Perú
              </p>
              <h1 className="font-display text-3xl font-bold uppercase text-guinda dark:text-crema">
                Política de Privacidad
              </h1>
            </div>
          </div>

          <div className="space-y-5 text-[16px] leading-relaxed text-tinta/90 dark:text-crema/90">
            <p>
              <strong>{siteConfig.brand.name}</strong> ({siteConfig.brand.resolution}),
              con sedes en {siteConfig.brand.city}, garantiza la confidencialidad y
              protección de los datos personales proporcionados por los estudiantes,
              padres de familia y apoderados a través de nuestro formulario de
              inscripción, en cumplimiento de la{" "}
              <strong>
                Ley N.° 29733, Ley de Protección de Datos Personales
              </strong>{" "}
              y su Reglamento (D.S. N.° 003-2013-JUS).
            </p>

            <section>
              <h2 className="mb-2 font-display text-xl font-bold uppercase text-guinda dark:text-dorado">
                1. Finalidad del tratamiento de datos
              </h2>
              <ul className="list-disc space-y-1.5 pl-5">
                <li>
                  Gestionar el proceso de preinscripción y matrícula en los
                  programas Preuniversitario, Escolar Preuniversitario y COAR del{" "}
                  {siteConfig.brand.cycleName}.
                </li>
                <li>
                  Habilitar el acceso del estudiante a nuestro Sistema Académico.
                </li>
                <li>
                  Permitir a los padres o apoderados el seguimiento de notas,
                  asistencia y avance académico directamente en nuestro Sistema
                  Académico, así como coordinaciones administrativas.
                </li>
                <li>
                  Validar la condición de exalumno para la aplicación de descuentos
                  vigentes.
                </li>
              </ul>
            </section>

            <section>
              <h2 className="mb-2 font-display text-xl font-bold uppercase text-guinda dark:text-dorado">
                2. Datos recopilados y menores de edad
              </h2>
              <p>
                Recopilamos únicamente los datos necesarios para la inscripción
                académica (nombres, documento de identidad, fecha de nacimiento,
                contacto, colegio/grado y datos del apoderado). Para estudiantes
                menores de edad, la inscripción requiere obligatoriamente los datos y
                autorización del padre, madre o tutor legal.
              </p>
            </section>

            <section>
              <h2 className="mb-2 font-display text-xl font-bold uppercase text-guinda dark:text-dorado">
                3. Seguridad y confidencialidad
              </h2>
              <p>
                Los registros se almacenan en repositorios en la nube con acceso
                restringido únicamente al personal administrativo autorizado de{" "}
                {siteConfig.brand.name}. No vendemos ni cedemos datos personales a
                terceros con fines comerciales.
              </p>
            </section>

            <section>
              <h2 className="mb-2 font-display text-xl font-bold uppercase text-guinda dark:text-dorado">
                4. Derechos ARCO
              </h2>
              <p>
                El titular de los datos o su apoderado puede ejercer en cualquier
                momento sus derechos de Acceso, Rectificación, Cancelación y
                Oposición (ARCO) comunicándose a nuestros canales oficiales de
                atención: WhatsApp{" "}
                <strong>{siteConfig.contact.whatsappDisplayPrimary}</strong> o de
                forma presencial en nuestras sedes en Ayacucho.
              </p>
            </section>
          </div>
        </article>
      </div>
    </main>
  );
}
