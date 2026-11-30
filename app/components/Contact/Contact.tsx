
"use client";

import { useState, type FormEvent } from "react";
import { motion, useReducedMotion } from "motion/react";
import {
  MessageCircle,
  Mail,
  Globe,
  ArrowRight,
} from "lucide-react";

const WHATSAPP = "5492612388045";

const interests = [
  "INTELART Automotive",
  "INTELART Travel",
  "INTELART Real Estate",
  "INTELART Agents",
  "Software a medida",
  "Inteligencia artificial",
  "Automatización de procesos",
  "Desarrollo web y ecommerce",
  "Integraciones de sistemas",
  "Business Intelligence",
  "Otra consulta",
];

const inputClass = `
  w-full rounded-lg border border-[#20344c]
  bg-[#050c18] px-4 py-3.5
  text-sm text-white
  placeholder:text-[#52647b]
  outline-none transition-colors
  focus:border-[#009dff]
  focus:ring-2 focus:ring-blue-500/10
`;

export default function Contact() {
  const reduceMotion = useReducedMotion();

  const [form, setForm] = useState({
    name: "",
    email: "",
    company: "",
    phone: "",
    interest: "",
    message: "",
  });

  function updateField(
    field: keyof typeof form,
    value: string
  ) {
    setForm((previous) => ({
      ...previous,
      [field]: value,
    }));
  }

  function handleSubmit(
    event: FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();

    const message = [
      "Hola INTELART, quisiera realizar una consulta.",
      "",
      `Nombre: ${form.name}`,
      `Email: ${form.email}`,
      `Empresa: ${form.company || "No indicada"}`,
      `Teléfono: ${form.phone || "No indicado"}`,
      `Interés: ${form.interest}`,
      "",
      "Sobre mi proyecto:",
      form.message,
    ].join("\n");

    const url =
      `https://wa.me/${WHATSAPP}?text=` +
      encodeURIComponent(message);

    window.open(url, "_blank", "noopener,noreferrer");
  }

  return (
    <section
      id="contacto"
      className="relative isolate overflow-hidden
      bg-[#030711] py-20 lg:py-28"
    >

      {/* ILUMINACIÓN AMBIENTAL */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute
        right-0 top-1/2 -z-10 h-[600px]
        w-[600px] max-w-full -translate-y-1/2
        rounded-full bg-blue-600/[0.05]
        blur-[150px]"
      />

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
              : { opacity: 0, y: 20 }
          }
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{
            duration: reduceMotion ? 0 : 0.6,
          }}
        >

          {/* ETIQUETA */}

          <div
            className="mb-6 flex items-center
            gap-4 text-[11px] font-semibold
            tracking-[2px] text-[#8edcff]"
          >
            <span className="h-px w-9 bg-cyan-400" />

            CONTACTO
          </div>

          {/* TÍTULO */}

          <h2
            className="font-display
            text-[clamp(36px,4.5vw,62px)]
            font-bold leading-[1.12]
            tracking-[-2px] text-white"
          >
            Construyamos algo{" "}

            <span
              className="bg-linear-to-r
              from-[#008cff] to-[#00c8ff]
              bg-clip-text text-transparent"
            >
              extraordinario.
            </span>
          </h2>

          <p
            className="mt-7 max-w-[520px]
            text-base leading-[1.85]
            text-[#94a3b8] lg:text-lg"
          >
            Contanos qué necesita tu empresa.
            Transformemos tus ideas en soluciones
            tecnológicas que generen valor real.
          </p>

          {/* CANALES DE CONTACTO */}

          <div className="mt-12 space-y-8">

            {/* WHATSAPP */}

            <a
              href={`https://wa.me/${WHATSAPP}`}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-5"
            >
              <div
                className="flex h-14 w-14
                shrink-0 items-center justify-center
                rounded-xl border border-[#123759]
                bg-[#09203a] text-[#00b8ff]
                transition-colors
                group-hover:border-cyan-400/50"
              >
                <MessageCircle
                  size={26}
                  strokeWidth={1.5}
                />
              </div>

              <div>
                <h3 className="font-semibold text-white">
                  WhatsApp
                </h3>

                <p className="mt-1 text-sm text-[#94a3b8]">
                  Contacto comercial directo
                </p>
              </div>
            </a>

            {/* CORREO */}

            <div className="flex items-center gap-5">

              <div
                className="flex h-14 w-14
                shrink-0 items-center justify-center
                rounded-xl border border-[#123759]
                bg-[#09203a] text-[#00b8ff]"
              >
                <Mail size={26} strokeWidth={1.5} />
              </div>

              <div>
                <h3 className="font-semibold text-white">
                  Consultas comerciales
                </h3>

                <p className="mt-1 text-sm text-[#94a3b8]">
                  Productos, servicios y proyectos
                </p>
              </div>
            </div>

            {/* UBICACIÓN */}

            <div className="flex items-center gap-5">

              <div
                className="flex h-14 w-14
                shrink-0 items-center justify-center
                rounded-xl border border-[#123759]
                bg-[#09203a] text-[#00b8ff]"
              >
                <Globe size={26} strokeWidth={1.5} />
              </div>

              <div>
                <h3 className="font-semibold text-white">
                  Alcance internacional
                </h3>

                <p className="mt-1 text-sm text-[#94a3b8]">
                  Mendoza, Argentina · Global
                </p>
              </div>
            </div>

          </div>

        </motion.div>

        {/* FORMULARIO */}

        <motion.div
          initial={
            reduceMotion
              ? false
              : { opacity: 0, y: 25 }
          }
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{
            duration: reduceMotion ? 0 : 0.7,
          }}
          className="rounded-2xl border border-[#142d50]
          bg-linear-to-br from-[#081321]
          to-[#050b15] p-6 sm:p-9 lg:p-10"
        >

          <h3
            className="font-display text-2xl
            font-semibold text-white"
          >
            Contanos tu proyecto
          </h3>

          <p
            className="mb-8 mt-3 text-sm
            leading-relaxed text-[#94a3b8]"
          >
            Completá el formulario para iniciar
            una conversación con nosotros.
          </p>

          <form
            onSubmit={handleSubmit}
            className="space-y-5"
          >

            {/* NOMBRE */}

            <div>
              <label
                htmlFor="contact-name"
                className="mb-2 block text-sm
                font-medium text-[#b8c6d9]"
              >
                Nombre y apellido *
              </label>

              <input
                id="contact-name"
                type="text"
                autoComplete="name"
                required
                placeholder="Tu nombre"
                value={form.name}
                onChange={(event) =>
                  updateField("name", event.target.value)
                }
                className={inputClass}
              />
            </div>

            {/* EMAIL */}

            <div>
              <label
                htmlFor="contact-email"
                className="mb-2 block text-sm
                font-medium text-[#b8c6d9]"
              >
                Correo electrónico *
              </label>

              <input
                id="contact-email"
                type="email"
                autoComplete="email"
                required
                placeholder="nombre@empresa.com"
                value={form.email}
                onChange={(event) =>
                  updateField("email", event.target.value)
                }
                className={inputClass}
              />
            </div>

            {/* EMPRESA Y TELÉFONO */}

            <div className="grid gap-5 sm:grid-cols-2">

              <div>
                <label
                  htmlFor="contact-company"
                  className="mb-2 block text-sm
                  font-medium text-[#b8c6d9]"
                >
                  Empresa
                </label>

                <input
                  id="contact-company"
                  type="text"
                  autoComplete="organization"
                  placeholder="Tu empresa"
                  value={form.company}
                  onChange={(event) =>
                    updateField(
                      "company",
                      event.target.value
                    )
                  }
                  className={inputClass}
                />
              </div>

              <div>
                <label
                  htmlFor="contact-phone"
                  className="mb-2 block text-sm
                  font-medium text-[#b8c6d9]"
                >
                  WhatsApp
                </label>

                <input
                  id="contact-phone"
                  type="tel"
                  autoComplete="tel"
                  placeholder="+54 9..."
                  value={form.phone}
                  onChange={(event) =>
                    updateField(
                      "phone",
                      event.target.value
                    )
                  }
                  className={inputClass}
                />
              </div>

            </div>

            {/* PRODUCTO O SERVICIO */}

            <div>
              <label
                htmlFor="contact-interest"
                className="mb-2 block text-sm
                font-medium text-[#b8c6d9]"
              >
                ¿Qué solución necesitás? *
              </label>

              <select
                id="contact-interest"
                required
                value={form.interest}
                onChange={(event) =>
                  updateField(
                    "interest",
                    event.target.value
                  )
                }
                className={`${inputClass} scheme-dark`}
              >
                <option value="" disabled>
                  Seleccioná una opción
                </option>

                {interests.map((interest) => (
                  <option
                    key={interest}
                    value={interest}
                  >
                    {interest}
                  </option>
                ))}
              </select>
            </div>

            {/* MENSAJE */}

            <div>
              <label
                htmlFor="contact-message"
                className="mb-2 block text-sm
                font-medium text-[#b8c6d9]"
              >
                Sobre tu proyecto *
              </label>

              <textarea
                id="contact-message"
                required
                rows={5}
                maxLength={2000}
                placeholder="Contanos qué necesitás desarrollar o mejorar..."
                value={form.message}
                onChange={(event) =>
                  updateField(
                    "message",
                    event.target.value
                  )
                }
                className={`${inputClass} resize-y`}
              />
            </div>

            {/* BOTÓN */}

            <button
              type="submit"
              className="group flex min-h-[54px]
              w-full items-center justify-center
              gap-3 rounded-full bg-linear-to-r
              from-[#0047ff] to-[#009dff]
              px-7 py-4 text-sm font-semibold
              text-white transition-all duration-300
              hover:shadow-[0_4px_25px_rgba(0,102,255,0.3)]
              focus-visible:outline-2
              focus-visible:outline-offset-4
              focus-visible:outline-cyan-400"
            >
              Enviar consulta por WhatsApp

              <ArrowRight
                size={19}
                className="transition-transform
                motion-safe:group-hover:translate-x-1"
              />
            </button>

            <p
              className="text-center text-xs
              leading-relaxed text-[#94a3b8]"
            >
              Se abrirá WhatsApp con los datos de tu
              consulta para que puedas enviarla.
            </p>

          </form>

        </motion.div>

      </div>
    </section>
  );
}
