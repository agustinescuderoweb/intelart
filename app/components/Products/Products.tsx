
"use client";

import { motion, useReducedMotion } from "motion/react";
import {
  CarFront,
  Plane,
  Building2,
  Bot,
  ArrowUpRight,
  ArrowRight,
} from "lucide-react";

const products = [
  {
    id: "automotive",
    name: "Automotive",
    category: "Concesionarias",
    icon: CarFront,
    description:
      "Centralizá la gestión comercial, el inventario de vehículos y el seguimiento de clientes en una sola plataforma.",
    features: ["CRM comercial", "Inventario", "Ventas"],
  },
  {
    id: "travel",
    name: "Travel",
    category: "Agencias de viajes",
    icon: Plane,
    description:
      "Digitalizá la gestión de paquetes turísticos, reservas, pasajeros y operaciones comerciales.",
    features: ["Reservas", "Paquetes", "Pasajeros"],
  },
  {
    id: "real-estate",
    name: "Real Estate",
    category: "Inmobiliarias",
    icon: Building2,
    description:
      "Gestioná propiedades, clientes y oportunidades comerciales desde un ecosistema digital centralizado.",
    features: ["Propiedades", "CRM", "Contactos"],
  },
  {
    id: "agents",
    name: "Agents",
    category: "Inteligencia artificial",
    icon: Bot,
    description:
      "Implementá agentes inteligentes para automatizar la atención al cliente y potenciar tus procesos comerciales.",
    features: ["Agentes IA", "WhatsApp", "Automatización"],
  },
];

export default function Products() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="productos"
      className="relative isolate overflow-hidden
      bg-[#030711] py-20 lg:py-28"
    >

      {/* ILUMINACIÓN AMBIENTAL */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute
        -right-40 top-0 -z-10 h-[600px]
        w-[600px] rounded-full
        bg-blue-600/[0.035] blur-[140px]"
      />

      <div className="mx-auto w-[92%] max-w-[1440px]">

        {/* ENCABEZADO */}

        <motion.div
          initial={
            reduceMotion
              ? false
              : { opacity: 0, y: 20 }
          }
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{
            duration: reduceMotion ? 0 : 0.6,
          }}
          className="mb-12 flex flex-col gap-6
          lg:mb-16 lg:flex-row
          lg:items-end lg:justify-between"
        >

          <div className="max-w-[750px]">

            {/* ETIQUETA */}

            <div
              className="mb-5 flex items-center
              gap-3 text-[11px] font-semibold
              tracking-[2px] text-[#8edcff]"
            >
              <span className="h-px w-9 bg-cyan-400" />

              NUESTROS PRODUCTOS
            </div>

            {/* TÍTULO */}

            <h2
              className="font-display
              text-[clamp(32px,4vw,54px)]
              font-bold leading-[1.12]
              tracking-[-1.5px] text-[#f5f8ff]"
            >
              Tecnología diseñada para{" "}

              <span
                className="bg-linear-to-r
                from-[#008cff] to-[#00c8ff]
                bg-clip-text text-transparent"
              >
                cada industria.
              </span>
            </h2>

            {/* DESCRIPCIÓN */}

            <p
              className="mt-5 max-w-[620px]
              text-[15px] leading-[1.8]
              text-[#94a3b8] md:text-base"
            >
              Soluciones especializadas para transformar
              la gestión de tu negocio, optimizar tus
              operaciones y potenciar tu crecimiento.
            </p>

          </div>

          <a
            href="#contacto"
            className="group inline-flex w-fit
            shrink-0 items-center gap-3
            rounded-full border border-[#164a70]
            px-6 py-3.5 text-sm font-medium
            text-[#00b8ff] transition-all
            duration-300 hover:border-cyan-400
            hover:bg-cyan-400/5
            focus-visible:outline-2
            focus-visible:outline-offset-4
            focus-visible:outline-cyan-400"
          >
            Solicitar información

            <ArrowRight
              size={18}
              className="transition-transform
              motion-safe:group-hover:translate-x-1"
            />
          </a>

        </motion.div>

        {/* PRODUCTOS */}

        <div className="grid gap-6 md:grid-cols-2">

          {products.map((product, index) => {
            const Icon = product.icon;

            return (
              <motion.article
                key={product.id}
                initial={
                  reduceMotion
                    ? false
                    : { opacity: 0, y: 25 }
                }
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{
                  once: true,
                  amount: 0.15,
                }}
                transition={{
                  duration: reduceMotion ? 0 : 0.6,
                  delay: reduceMotion
                    ? 0
                    : (index % 2) * 0.12,
                }}
                className="group relative isolate
                flex flex-col overflow-hidden
                rounded-2xl border border-[#14243b]
                bg-linear-to-br from-[#081321]
                to-[#050b15] p-7
                transition-colors duration-300
                hover:border-[#008cff]/50
                lg:p-10"
              >

                {/* ICONO DECORATIVO */}

                <Icon
                  aria-hidden="true"
                  strokeWidth={0.6}
                  className="pointer-events-none
                  absolute -right-8 -top-8
                  -z-10 h-56 w-56
                  text-blue-500/[0.045]
                  transition-colors duration-500
                  group-hover:text-blue-500/10"
                />

                {/* ICONO PRINCIPAL */}

                <div
                  className="mb-7 flex h-[64px]
                  w-[64px] items-center
                  justify-center rounded-xl
                  border border-[#123759]
                  bg-[#09203a] text-[#00b8ff]"
                >
                  <Icon size={31} strokeWidth={1.5} />
                </div>

                {/* MARCA DEL PRODUCTO */}

                <div className="mb-6">

                  <div
                    className="font-display
                    text-2xl font-bold
                    tracking-[0.5px] text-white"
                  >
                    INTEL

                    <span className="text-[#009dff]">
                      ART
                    </span>
                  </div>

                  <div
                    className="mt-1 text-[11px]
                    font-semibold uppercase
                    tracking-[3px] text-[#8edcff]"
                  >
                    {product.name}
                  </div>

                </div>

                {/* CATEGORÍA */}

                <h3
                  className="mb-3 font-display
                  text-[26px] font-semibold
                  tracking-[-0.5px] text-white"
                >
                  {product.category}
                </h3>

                {/* DESCRIPCIÓN */}

                <p
                  className="mb-6 max-w-[480px]
                  text-[15px] leading-[1.8]
                  text-[#94a3b8]"
                >
                  {product.description}
                </p>

                {/* FUNCIONALIDADES */}

                <div
                  className="mb-8 flex
                  flex-wrap gap-2"
                >
                  {product.features.map((feature) => (
                    <span
                      key={feature}
                      className="rounded-md
                      border border-[#18304a]
                      bg-[#0b192b] px-3 py-1.5
                      text-xs text-[#a4bad3]"
                    >
                      {feature}
                    </span>
                  ))}
                </div>

                {/* ENLACE */}

                <div
                  className="mt-auto border-t
                  border-[#14243b] pt-6"
                >
                  <a
                    href="#contacto"
                    aria-label={`Consultar por INTELART ${product.name}`}
                    className="flex items-center
                    justify-between text-sm
                    font-medium text-[#00b8ff]
                    transition-colors hover:text-white
                    focus-visible:outline-2
                    focus-visible:outline-offset-4
                    focus-visible:outline-cyan-400"
                  >
                    Consultar por este producto

                    <ArrowUpRight
                      size={20}
                      strokeWidth={1.7}
                      className="transition-transform
                      duration-300
                      motion-safe:group-hover:translate-x-1
                      motion-safe:group-hover:-translate-y-1"
                    />
                  </a>
                </div>

              </motion.article>
            );
          })}

        </div>

      </div>

      {/* SEPARADOR INFERIOR */}

      <div
        aria-hidden="true"
        className="absolute bottom-0 left-1/2
        h-px w-[85%] -translate-x-1/2
        bg-linear-to-r from-transparent
        via-[#142d50] to-transparent"
      />

    </section>
  );
}
