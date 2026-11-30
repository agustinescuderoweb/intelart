
"use client";

import { motion, useReducedMotion } from "motion/react";
import {
  Code2,
  BrainCircuit,
  Workflow,
  ArrowUpRight,
} from "lucide-react";

const capabilities = [
  {
    number: "01",
    icon: Code2,
    title: "Software",
    description:
      "Desarrollamos productos digitales robustos, escalables y adaptados a las necesidades de cada industria.",
    href: "#productos",
  },
  {
    number: "02",
    icon: BrainCircuit,
    title: "Inteligencia artificial",
    description:
      "Integramos sistemas inteligentes que potencian las capacidades de tu empresa y mejoran la toma de decisiones.",
    href: "#soluciones",
  },
  {
    number: "03",
    icon: Workflow,
    title: "Automatización",
    description:
      "Optimizamos procesos, reducimos tareas manuales y mejoramos la productividad de tu negocio.",
    href: "#soluciones",
  },
];

export default function Capabilities() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="tecnologia"
      className="relative isolate overflow-hidden
      bg-[#030711] py-20 lg:py-28"
    >

      {/* ILUMINACIÓN AMBIENTAL */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute
        left-1/2 top-0 -z-10 h-[400px] w-[800px]
        max-w-full -translate-x-1/2 rounded-full
        bg-blue-600/[0.035] blur-[120px]"
      />

      {/* CONTENEDOR PRINCIPAL */}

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
          transition={{ duration: reduceMotion ? 0 : 0.6 }}
          className="mx-auto mb-12 max-w-[760px]
          text-center lg:mb-16"
        >

          {/* ETIQUETA */}

          <div
            className="mb-5 flex items-center
            justify-center gap-3 text-[10px]
            font-semibold tracking-[2px]
            text-[#8edcff] sm:text-xs"
          >
            <span className="h-px w-7 bg-cyan-400/60" />

            NUESTRA TECNOLOGÍA

            <span className="h-px w-7 bg-cyan-400/60" />
          </div>

          {/* TÍTULO */}

          <h2
            className="font-display
            text-[clamp(32px,4vw,52px)]
            font-bold leading-[1.15]
            tracking-[-1.5px] text-[#f5f8ff]"
          >
            Innovación aplicada a{" "}

            <span
              className="bg-linear-to-r
              from-[#008cff] to-[#00c8ff]
              bg-clip-text text-transparent"
            >
              tu negocio.
            </span>
          </h2>

          {/* DESCRIPCIÓN */}

          <p
            className="mx-auto mt-5 max-w-[620px]
            text-[15px] leading-[1.8]
            text-[#94a3b8] md:text-base"
          >
            Combinamos tecnología, inteligencia y
            automatización para impulsar el crecimiento
            empresarial.
          </p>

        </motion.div>

        {/* TARJETAS */}

        <div
          className="grid grid-cols-1 gap-5
          md:grid-cols-2 lg:grid-cols-3 lg:gap-7"
        >

          {capabilities.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.article
                key={item.number}
                initial={
                  reduceMotion
                    ? false
                    : { opacity: 0, y: 25 }
                }
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: reduceMotion ? 0 : 0.6,
                  delay: reduceMotion ? 0 : index * 0.12,
                }}
                className="group relative flex h-full
                flex-col overflow-hidden rounded-2xl
                border border-[#14243b]
                bg-linear-to-br from-[#081321]
                to-[#050b15] p-7
                transition-colors duration-300
                hover:border-[#008cff]/50
                lg:p-9"
              >

                {/* EFECTO SUPERIOR */}

                <div
                  aria-hidden="true"
                  className="absolute left-0 top-0
                  h-px w-full bg-linear-to-r
                  from-transparent via-cyan-400/40
                  to-transparent opacity-0
                  transition-opacity duration-300
                  group-hover:opacity-100"
                />

                {/* ICONO Y NUMERACIÓN */}

                <div
                  className="mb-8 flex items-center
                  justify-between"
                >
                  <div
                    className="flex h-16 w-16
                    items-center justify-center
                    rounded-xl border border-[#123759]
                    bg-[#09203a] text-[#00b8ff]
                    transition-colors duration-300
                    group-hover:border-cyan-400/40
                    group-hover:bg-blue-600/15"
                  >
                    <Icon size={30} strokeWidth={1.5} />
                  </div>

                  <span
                    className="font-display text-2xl
                    font-medium text-[#30435c]"
                  >
                    {item.number}
                  </span>
                </div>

                {/* TÍTULO */}

                <h3
                  className="mb-4 font-display
                  text-[25px] font-semibold
                  tracking-[-0.5px] text-[#f5f8ff]"
                >
                  {item.title}
                </h3>

                {/* DESCRIPCIÓN */}

                <p
                  className="mb-8 text-[15px]
                  leading-[1.8] text-[#94a3b8]"
                >
                  {item.description}
                </p>

                {/* ENLACE */}

                <a
                  href={item.href}
                  className="mt-auto inline-flex
                  w-fit items-center gap-2
                  text-sm font-medium text-[#00b8ff]
                  transition-colors hover:text-white
                  focus-visible:outline-2
                  focus-visible:outline-offset-4
                  focus-visible:outline-cyan-400"
                >
                  Conocer más

                  <ArrowUpRight
                    size={17}
                    strokeWidth={1.8}
                    className="transition-transform
                    duration-300
                    motion-safe:group-hover:-translate-y-0.5
                    motion-safe:group-hover:translate-x-0.5"
                  />
                </a>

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
