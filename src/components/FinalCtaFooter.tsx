"use client";

import Link from "next/link";
import {
  ArrowRight,
  Clock,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
} from "lucide-react";
import { buildWhatsAppUrl, siteConfig, withBasePath } from "@/config/siteConfig";
import {
  ChristmasLightsGarland,
  ReindeerAccent,
  SantaHat,
} from "./ChristmasDecor";
import { TornPaperEdge } from "./TornPaperEdge";

export function FinalCtaFooter() {
  const waGeneral = buildWhatsAppUrl(
    `Hola Academia Flores, deseo información sobre el ${siteConfig.brand.cycleName}.`
  );

  return (
    <>
      {/* CTA Final */}
      <section className="relative overflow-hidden bg-guinda text-crema">
        <TornPaperEdge
          flip
          fillClass="fill-crema dark:fill-guinda-deep"
          className="relative z-10 -mt-px"
        />

        <div
          aria-hidden="true"
          className="absolute inset-0 bg-cover bg-bottom opacity-35"
          style={{
            backgroundImage: `url('${withBasePath("/img/navidad-fondo-arboles.webp")}')`,
          }}
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-brand-gradient opacity-85"
        />

        {/* Adornos navideños laterales en el CTA Final */}
        <img
          src={withBasePath("/img/navidad-arbol.webp")}
          alt=""
          aria-hidden="true"
          loading="lazy"
          className="pointer-events-none absolute bottom-6 left-4 z-10 hidden w-24 opacity-90 drop-shadow-xl lg:block"
        />
        <img
          src={withBasePath("/img/navidad-regalos2.webp")}
          alt=""
          aria-hidden="true"
          loading="lazy"
          className="pointer-events-none absolute bottom-6 right-4 z-10 hidden w-24 opacity-90 drop-shadow-xl lg:block"
        />

        <div className="relative z-10 mx-auto max-w-4xl px-4 py-16 text-center sm:px-6 sm:py-24 lg:px-8">
          <ChristmasLightsGarland className="mb-4" />
          <div className="mb-3 flex items-center justify-center gap-3">
            <ReindeerAccent className="h-10 w-20 text-dorado" />
            <span className="inline-block rounded-full bg-dorado px-4 py-1 text-xs font-extrabold uppercase tracking-widest text-tinta">
              {siteConfig.brand.cycleName} · Ayacucho
            </span>
          </div>
          <h2
            className="mt-3 font-display font-bold uppercase tracking-tight text-crema"
            style={{ fontSize: "clamp(34px, 5vw, 56px)" }}
          >
            Tu ingreso empieza hoy
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-base text-crema/90 sm:text-lg">
            Asegura tu vacante en menos de 2 minutos y recibe tu código de
            inscripción al instante. ¡Te esperamos, futuro cachimbo! ¡Felices
            Fiestas!
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <a href="#inscripcion" className="btn-gold relative">
              <SantaHat className="absolute -top-4 -left-2 h-8 w-8 -rotate-12" />
              Inscribirme ahora
              <ArrowRight className="h-5 w-5" aria-hidden="true" />
            </a>
            <a
              href={waGeneral}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline-cream"
            >
              <MessageCircle className="h-5 w-5" aria-hidden="true" />
              Consultar por WhatsApp
            </a>
          </div>
        </div>
      </section>

      {/* Footer institucional */}
      <footer className="bg-guinda-dark text-crema/90 border-t-4 border-dorado">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
            {/* Marca */}
            <div>
              <div className="flex items-center gap-3">
                <img
                  src={siteConfig.brand.logo}
                  alt={siteConfig.brand.name}
                  width={56}
                  height={56}
                  className="h-14 w-14 rounded-full bg-white p-0.5 ring-2 ring-dorado"
                />
                <div>
                  <p className="font-display text-xl font-bold uppercase text-crema">
                    Academia <span className="text-dorado">Flores</span>
                  </p>
                  <p className="text-xs italic text-dorado-soft">
                    «{siteConfig.brand.slogan}»
                  </p>
                </div>
              </div>
              <p className="mt-4 text-sm text-crema/80">
                {siteConfig.brand.dreaText}. Formación preuniversitaria, escolar
                y COAR de alto nivel en {siteConfig.brand.city}.
              </p>
              <p className="mt-3 inline-flex items-center gap-1.5 rounded-lg bg-guinda px-3 py-1.5 text-xs font-bold text-dorado">
                <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                {siteConfig.brand.resolution}
              </p>
            </div>

            {/* Sedes Preuniversitario */}
            <div>
              <h3 className="font-display text-lg font-bold uppercase text-dorado">
                Sedes Preuniversitario
              </h3>
              <ul className="mt-3 space-y-2.5 text-sm text-crema/80">
                {siteConfig.sedes
                  .filter((s) => s.group === "preuniversitario")
                  .map((s) => (
                    <li key={s.id} className="flex items-start gap-2">
                      <MapPin
                        className="mt-0.5 h-4 w-4 shrink-0 text-dorado"
                        aria-hidden="true"
                      />
                      <span>{s.reference}</span>
                    </li>
                  ))}
              </ul>
            </div>

            {/* Sedes Escolar y COAR */}
            <div>
              <h3 className="font-display text-lg font-bold uppercase text-dorado">
                Sedes Escolar y COAR
              </h3>
              <ul className="mt-3 space-y-2.5 text-sm text-crema/80">
                {siteConfig.sedes
                  .filter((s) => s.group === "escolar_coar")
                  .map((s) => (
                    <li key={s.id} className="flex items-start gap-2">
                      <MapPin
                        className="mt-0.5 h-4 w-4 shrink-0 text-dorado"
                        aria-hidden="true"
                      />
                      <span>{s.name}</span>
                    </li>
                  ))}
              </ul>
            </div>

            {/* Contacto y redes */}
            <div>
              <h3 className="font-display text-lg font-bold uppercase text-dorado">
                Atención y Redes
              </h3>
              <ul className="mt-3 space-y-2.5 text-sm text-crema/85">
                <li className="flex items-center gap-2">
                  <Phone className="h-4 w-4 text-dorado" aria-hidden="true" />
                  <a
                    href={waGeneral}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-bold hover:text-dorado"
                  >
                    {siteConfig.contact.whatsappDisplayPrimary} /{" "}
                    {siteConfig.contact.whatsappDisplaySecondary}
                  </a>
                </li>
                <li className="flex items-start gap-2">
                  <Clock
                    className="mt-0.5 h-4 w-4 shrink-0 text-dorado"
                    aria-hidden="true"
                  />
                  <span>{siteConfig.contact.officeHours}</span>
                </li>
              </ul>

              <div className="mt-5 flex flex-wrap gap-2.5">
                <a
                  href={siteConfig.contact.social.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-lg border border-dorado/30 bg-guinda px-3 py-1.5 text-xs font-bold text-crema transition hover:border-dorado hover:text-dorado"
                >
                  Facebook
                </a>
                <a
                  href={siteConfig.contact.social.tiktok}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-lg border border-dorado/30 bg-guinda px-3 py-1.5 text-xs font-bold text-crema transition hover:border-dorado hover:text-dorado"
                >
                  TikTok
                </a>
                <a
                  href={siteConfig.contact.social.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-lg border border-dorado/30 bg-guinda px-3 py-1.5 text-xs font-bold text-crema transition hover:border-dorado hover:text-dorado"
                >
                  Instagram
                </a>
              </div>
            </div>
          </div>

          <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-crema/15 pt-6 text-xs text-crema/70 sm:flex-row">
            <p>
              © {new Date().getFullYear()} {siteConfig.brand.name}. Todos los
              derechos reservados.
            </p>
            <div className="flex items-center gap-5">
              <Link
                href="/privacidad"
                className="font-semibold underline-offset-4 hover:text-dorado hover:underline"
              >
                Política de Privacidad (Ley N.° 29733)
              </Link>
              <a href="#inscripcion" className="font-semibold hover:text-dorado">
                Inscripciones
              </a>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
