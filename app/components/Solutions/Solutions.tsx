
"use client";

import { motion, useReducedMotion } from "motion/react";
import {
  Code2,
  BrainCircuit,
  Workflow,
  Globe,
  Plug,
  ChartNoAxesCombined,
  ArrowRight,
  ArrowUpRight,
} from "lucide-react";

const solutions = [
  {
    icon: Code2,
    title: "Software a medida",
    description:
      "Diseñamos y desarrollamos sistemas personalizados para resolver las necesidades específicas de tu empresa.",
  },
  {
    icon: BrainCircuit,
    title: "Agentes de IA",
    description:
      "Implementamos asistentes inteligentes capaces de atender clientes, procesar información y automatizar tareas.",
  },
  {
    icon: Workflow,
    title: "Automatización de procesos",
    description:
      "Reducimos tareas repetitivas y conectamos procesos para mejorar la productividad de tu equipo.",
  },
  {
    icon: Globe,
    title: "Desarrollo web y ecommerce",
    description:
      "Creamos plataformas digitales modernas, tiendas online y experiencias web orientadas a resultados.",
  },
  {
    icon: Plug,
    title: "Integraciones de sistemas",
    description:
      "Conectamos plataformas, APIs, herramientas comerciales y bases de datos en un ecosistema digital.",
  },
  {
    icon: ChartNoAxesCombined,
    title: "Business Intelligence",
    description:
      "Centralizamos y visualizamos información estratégica para facilitar la toma de decisiones empresariales.",
  },
];

export default function Solutions() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="soluciones"
      className="relative isolate overflow-hidden
      bg-[#050c18] py-20 lg:py-28"
    >

      {/* FONDO TECNOLÓGICO */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0
        -z-10 opacity-30
        bg-[linear-gradient(rgba(20,45,80,0.2)_1px,transparent_1px),linear-gradient(90deg,rgba(20,45,80,0.2)_1px,transparent_1px)]
        bg-size-[65px_65px]
        [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]"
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
          className="mx-auto mb-14 max-w-[850px]
          text-center lg:mb-16"
        >

          <div
            className="mb-5 flex items-center
            justify-center gap-3 text-[11px]
            font-semibold tracking-[2px]
            text-[#8edcff]"
          >
            <span className="h-px w-7 bg-cyan-400/60" />

            SOLUCIONES EMPRESARIALES

            <span className="h-px w-7 bg-cyan-400/60" />
          </div>

          <h2
            className="font-display
            text-[clamp(32px,4vw,52px)]
            font-bold leading-[1.15]
            tracking-[-1.5px] text-[#f5f8ff]"
          >
            Transformamos desafíos en{" "}

            <span
              className="bg-linear-to-r
              from-[#008cff] to-[#00c8ff]
              bg-clip-text text-transparent"
            >
              soluciones tecnológicas.
            </span>
          </h2>

          <p
            className="mx-auto mt-5 max-w-[650px]
            text-[15px] leading-[1.8]
            text-[#94a3b8] md:text-base"
          >
            Desarrollamos e implementamos tecnología
            adaptada a las necesidades de tu empresa,
            para mejorar su eficiencia y potenciar
            su crecimiento.
          </p>

        </motion.div>

        {/* SOLUCIONES */}

        <div
          className="grid grid-cols-1 gap-5
          md:grid-cols-2 xl:grid-cols-3"
        >

          {solutions.map((solution, index) => {
            const Icon = solution.icon;

            return (
              <motion.article
                key={solution.title}
                initial={
                  reduceMotion
                    ? false
                    : { opacity: 0, y: 20 }
                }
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{
                  once: true,
                  amount: 0.15,
                }}
                transition={{
                  duration: reduceMotion ? 0 : 0.5,
                  delay: reduceMotion
                    ? 0
                    : (index % 3) * 0.1,
                }}
                className="group relative flex
                flex-col rounded-xl
                border border-[#14243b]
                bg-[#07111f]/80 p-7
                transition-colors duration-300
                hover:border-[#008cff]/50
                hover:bg-[#091728]
                lg:p-8"
              >

                {/* ICONO */}

                <div
                  className="mb-6 flex items-center
                  justify-between"
                >
                  <div
                    className="flex h-14 w-14
                    items-center justify-center
                    rounded-lg border border-[#123759]
                    bg-[#09203a] text-[#00b8ff]"
                  >
                    <Icon size={27} strokeWidth={1.5} />
                  </div>

                  <ArrowUpRight
                    aria-hidden="true"
                    size={21}
                    className="text-[#30435c]
                    transition-colors duration-300
                    group-hover:text-cyan-400"
                  />
                </div>

                {/* TÍTULO */}

                <h3
                  className="mb-3 font-display
                  text-[22px] font-semibold
                  tracking-[-0.4px] text-white"
                >
                  {solution.title}
                </h3>

                {/* DESCRIPCIÓN */}

                <p
                  className="mb-6 text-[15px]
                  leading-[1.8] text-[#94a3b8]"
                >
                  {solution.description}
                </p>

                {/* ENLACE */}

                <a
                  href="#contacto"
                  aria-label={`Consultar por ${solution.title}`}
                  className="mt-auto inline-flex
                  w-fit items-center gap-2
                  text-sm font-medium text-[#00b8ff]
                  transition-colors hover:text-white
                  focus-visible:outline-2
                  focus-visible:outline-offset-4
                  focus-visible:outline-cyan-400"
                >
                  Consultar solución

                  <ArrowRight size={16} />
                </a>

              </motion.article>
            );
          })}

        </div>

        {/* LLAMADA A LA ACCIÓN */}

        <motion.div
          initial={
            reduceMotion
              ? false
              : { opacity: 0, y: 15 }
          }
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{
            duration: reduceMotion ? 0 : 0.6,
          }}
          className="mt-14 text-center"
        >

          <p className="mb-6 text-sm text-[#94a3b8]">
            ¿Necesitás una solución específica
            para tu empresa?
          </p>

          <a
            href="#contacto"
            className="group inline-flex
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
            Hablemos de tu proyecto

            <ArrowRight
              size={18}
              className="transition-transform
              motion-safe:group-hover:translate-x-1"
            />
          </a>

        </motion.div>

      </div>

      {/* SEPARADOR */}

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
