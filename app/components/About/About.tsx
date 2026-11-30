
"use client";

import { motion, useReducedMotion } from "motion/react";
import {
  Target,
  Telescope,
  Layers,
  ArrowRight,
} from "lucide-react";

const principles = [
  {
    icon: Target,
    title: "Nuestra misión",
    description:
      "Resolver problemas reales mediante software, inteligencia artificial y soluciones que generen valor para las empresas.",
  },
  {
    icon: Telescope,
    title: "Nuestra visión",
    description:
      "Construir productos tecnológicos innovadores, escalables y con alcance global.",
  },
  {
    icon: Layers,
    title: "Nuestra filosofía",
    description:
      "Creemos en la innovación, la simplicidad y el desarrollo de tecnología orientada a resultados.",
  },
];

export default function About() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="nosotros"
      className="relative isolate overflow-hidden
      bg-[#030711] py-20 lg:py-32"
    >

      {/* ILUMINACIÓN AMBIENTAL */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute
        -left-40 top-1/2 -z-10 h-[500px]
        w-[500px] -translate-y-1/2
        rounded-full bg-blue-600/[0.04]
        blur-[140px]"
      />

      {/* CONTENEDOR */}

      <div
        className="mx-auto grid w-[92%]
        max-w-[1440px] items-center
        gap-14 lg:grid-cols-2 lg:gap-24"
      >

        {/* COLUMNA IZQUIERDA */}

        <motion.div
          initial={
            reduceMotion
              ? false
              : { opacity: 0, y: 25 }
          }
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{
            duration: reduceMotion ? 0 : 0.7,
          }}
        >

          {/* ETIQUETA */}

          <div
            className="mb-6 flex items-center
            gap-4 text-[11px] font-semibold
            tracking-[2px] text-[#8edcff]"
          >
            <span className="h-px w-9 bg-cyan-400" />

            SOBRE INTELART
          </div>

          {/* TÍTULO */}

          <h2
            className="font-display
            text-[clamp(36px,4.5vw,62px)]
            font-bold leading-[1.12]
            tracking-[-2px] text-[#f5f8ff]"
          >
            Construimos la tecnología del{" "}

            <span
              className="bg-linear-to-r
              from-[#008cff] to-[#00c8ff]
              bg-clip-text text-transparent"
            >
              mañana.
            </span>
          </h2>

          {/* PRESENTACIÓN */}

          <p
            className="mt-7 max-w-[600px]
            text-base leading-[1.85]
            text-[#b8c6d9] lg:text-lg"
          >
            INTELART nace con el propósito de
            transformar la manera en que las empresas
            utilizan la tecnología.
          </p>

          <p
            className="mt-5 max-w-[600px]
            text-[15px] leading-[1.85]
            text-[#94a3b8] lg:text-base"
          >
            Desarrollamos productos de software,
            soluciones de inteligencia artificial
            y sistemas digitales que permiten a las
            organizaciones evolucionar, optimizar
            sus operaciones y adaptarse a un mundo
            cada vez más conectado.
          </p>

          <p
            className="mt-5 max-w-[600px]
            text-[15px] leading-[1.85]
            text-[#94a3b8] lg:text-base"
          >
            Nuestro objetivo es convertir la
            tecnología en una ventaja competitiva
            para cada negocio.
          </p>

          {/* BOTÓN */}

          <a
            href="#contacto"
            className="group mt-9 inline-flex
            min-h-[52px] items-center
            justify-center gap-3 rounded-full
            bg-linear-to-r from-[#0047ff]
            to-[#009dff] px-8 py-3.5
            text-sm font-semibold text-white
            transition-all duration-300
            hover:shadow-[0_4px_25px_rgba(0,102,255,0.3)]
            motion-safe:hover:-translate-y-0.5
            focus-visible:outline-2
            focus-visible:outline-offset-4
            focus-visible:outline-cyan-400"
          >
            Conectemos

            <ArrowRight
              size={18}
              className="transition-transform
              motion-safe:group-hover:translate-x-1"
            />
          </a>

        </motion.div>

        {/* COLUMNA DERECHA */}

        <div className="relative">

          {/* PRINCIPIOS */}

          {principles.map((principle, index) => {
            const Icon = principle.icon;

            return (
              <motion.article
                key={principle.title}
                initial={
                  reduceMotion
                    ? false
                    : { opacity: 0, y: 20 }
                }
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{
                  once: true,
                  amount: 0.2,
                }}
                transition={{
                  duration: reduceMotion ? 0 : 0.6,
                  delay: reduceMotion ? 0 : index * 0.12,
                }}
                className="group flex items-start
                gap-5 border-b border-[#14243b]
                py-8 first:pt-0 last:border-b-0
                last:pb-0 lg:gap-7 lg:py-10"
              >

                {/* ICONO */}

                <div
                  className="flex h-16 w-16
                  shrink-0 items-center justify-center
                  rounded-xl border border-[#123759]
                  bg-[#09203a] text-[#00b8ff]
                  transition-all duration-300
                  group-hover:border-cyan-400/50
                  group-hover:bg-blue-600/10
                  lg:h-20 lg:w-20"
                >
                  <Icon
                    size={32}
                    strokeWidth={1.5}
                  />
                </div>

                {/* CONTENIDO */}

                <div>

                  <h3
                    className="mb-3 font-display
                    text-[24px] font-semibold
                    tracking-[-0.5px] text-[#f5f8ff]
                    lg:text-[28px]"
                  >
                    {principle.title}
                  </h3>

                  <p
                    className="max-w-[470px]
                    text-[15px] leading-[1.8]
                    text-[#94a3b8] lg:text-base"
                  >
                    {principle.description}
                  </p>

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
