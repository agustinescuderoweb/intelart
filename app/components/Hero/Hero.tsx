
"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import { ArrowRight } from "lucide-react";

export default function Hero() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="inicio"
      className="relative isolate overflow-hidden
      bg-[#030711] pt-[var(--header-height)]"
    >

      {/* IMAGEN DE FONDO COMPLETA */}

      <div className="absolute inset-0 -z-20 bg-[#030711]">

        <Image
          src="/brand/hero-background.png"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-[70%_center]
          lg:object-contain lg:object-bottom"
        />

      </div>

      {/* DEGRADADO IZQUIERDO */}

      <div
       aria-hidden="true"
       className="pointer-events-none absolute
       inset-0 -z-10
       bg-[linear-gradient(90deg,#030711_0%,rgba(3,7,17,0.85)_20%,rgba(3,7,17,0.55)_38%,rgba(3,7,17,0.1)_60%,transparent_80%)]"
       />

      {/* DEGRADADO INFERIOR */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute
        inset-0 -z-10
        bg-[linear-gradient(0deg,#030711_0%,rgba(3,7,17,0.35)_12%,transparent_35%)]"
      />

      {/* PROTECCIÓN DE TEXTO EN MÓVILES */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute
        inset-0 -z-10 bg-[#030711]/50 lg:hidden"
      />

      {/* CONTENEDOR PRINCIPAL */}

      <div
        className="relative mx-auto flex
        min-h-[620px] w-[92%] max-w-[1440px]
        items-center py-20
        lg:min-h-[640px]
        2xl:min-h-[700px]"
        >

        <motion.div
          initial={
            reduceMotion
              ? false
              : { opacity: 0, y: 20 }
          }
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: reduceMotion ? 0 : 0.8,
          }}
          className="relative z-10
          w-full lg:w-[52%]"
        >

          {/* ETIQUETA */}

          <div
            className="mb-7 flex items-center
            gap-4 text-[10px] font-semibold
            tracking-[1.8px] text-[#8edcff]
            sm:text-xs"
          >
            SOFTWARE & INTELIGENCIA ARTIFICIAL

            <span
              className="hidden h-px w-10
              bg-cyan-400 sm:block"
            />
          </div>

          {/* TÍTULO */}

          <h1
            className="font-display
            text-[clamp(34px,7vw,52px)]
            font-bold leading-[1.1]
            tracking-[-1.5px] text-[#f5f8ff]
            lg:text-[clamp(44px,4.1vw,70px)]
            lg:tracking-[-2.5px]"
          >

            <span className="block">
              Tecnología que
            </span>

            <span className="block">
              potencia
            </span>

            <span
              className="block bg-linear-to-r
              from-[#008cff] to-[#00c8ff]
              bg-clip-text text-transparent"
            >
              negocios reales.
            </span>

          </h1>

          {/* DESCRIPCIÓN */}

          <p
            className="mt-7 max-w-[490px]
            text-base leading-[1.8]
            text-[#d1dbea] lg:text-[17px]"
          >
            Creamos software e inteligencia artificial
            para transformar la manera en que las
            empresas operan, venden y crecen.
          </p>

          {/* BOTONES */}

          <div
            className="mt-9 flex flex-col
            gap-4 sm:flex-row sm:flex-wrap"
          >

            <a
              href="#productos"
              className="group inline-flex
              min-h-[52px] items-center
              justify-center gap-3 rounded-full
              bg-linear-to-r from-[#0047ff]
              to-[#009dff] px-7 py-3.5
              text-sm font-semibold text-white
              shadow-[0_4px_25px_rgba(0,102,255,0.18)]
              transition-all duration-300
              hover:shadow-[0_4px_30px_rgba(0,102,255,0.35)]
              motion-safe:hover:-translate-y-0.5
              focus-visible:outline-2
              focus-visible:outline-offset-4
              focus-visible:outline-cyan-400"
            >
              Explorar productos

              <ArrowRight
                size={18}
                className="transition-transform
                duration-300
                motion-safe:group-hover:translate-x-1"
              />
            </a>

            <a
              href="#soluciones"
              className="inline-flex min-h-[52px]
              items-center justify-center gap-3
              rounded-full border border-[#164a70]
              bg-[#030711]/40 px-7 py-3.5
              text-sm font-semibold text-white
              backdrop-blur-sm
              transition-all duration-300
              hover:border-cyan-400/60
              hover:bg-cyan-400/5
              hover:text-cyan-400
              focus-visible:outline-2
              focus-visible:outline-offset-4
              focus-visible:outline-cyan-400"
            >
              Nuestras soluciones
            </a>

          </div>

        </motion.div>

      </div>

      {/* SEPARADOR INFERIOR */}

      <div
        aria-hidden="true"
        className="absolute bottom-0 left-0
        h-px w-full bg-linear-to-r
        from-transparent via-[#142d50]
        to-transparent"
      />

    </section>
  );
}
