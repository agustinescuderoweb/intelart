import Image from "next/image";

import {
  Camera,
  BriefcaseBusiness,
  Code2,
  MapPin,
  Globe,
  MessageCircle,
  ArrowUp,
} from "lucide-react";

const navigation = [
  { label: "Inicio", href: "#inicio" },
  { label: "Nosotros", href: "#nosotros" },
  { label: "Productos", href: "#productos" },
  { label: "Soluciones", href: "#soluciones" },
  { label: "Contacto", href: "#contacto" },
];

const products = [
  "Automotive",
  "Travel",
  "Real Estate",
  "Agents",
];

const socials = [
  {
    icon: Camera,
    label: "Instagram",
    href: "https://www.instagram.com/agustinintel.art/",
  },
  {
    icon: BriefcaseBusiness,
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/agustinescud/",
  },
  {
    icon: Code2,
    label: "GitHub",
    href: "https://github.com/agustinescuderoweb",
  },
];

const WHATSAPP = "5492612388045";

export default function Footer() {
  const year = 2026;

  return (
    <footer
      className="relative isolate overflow-hidden
      border-t border-[#14243b] bg-[#030711]"
    >

      {/* LÍNEA SUPERIOR */}

      <div
        aria-hidden="true"
        className="absolute left-1/2 top-0
        h-px w-[80%] -translate-x-1/2
        bg-linear-to-r from-transparent
        via-[#008cff]/40 to-transparent"
      />

      <div className="mx-auto w-[92%] max-w-[1440px]">

        {/* CONTENIDO PRINCIPAL */}

        <div
          className="grid grid-cols-1 gap-12
          py-14 sm:grid-cols-2
          lg:grid-cols-[1.5fr_1fr_1fr_1.2fr]
          lg:gap-10 lg:py-20"
        >

          {/* IDENTIDAD INTELART */}

          <div>

            <a
              href="#inicio"
              aria-label="INTELART - Inicio"
              className="inline-flex items-center gap-1"
            >

              <Image
                src="/brand/logo.png"
                alt=""
                width={105}
                height={65}
                className="h-auto w-[85px]"
              />

              <div>

                <div
                  className="font-display text-[28px]
                  font-bold leading-none
                  tracking-[0.5px] text-white"
                >
                  INTEL
                  <span
                    className="bg-linear-to-r
                    from-[#008cff] to-[#00c8ff]
                    bg-clip-text text-transparent"
                  >
                    ART
                  </span>
                </div>

                <div
                  className="mt-2 text-[9px]
                  font-medium tracking-[2.5px]
                  text-white"
                >
                  SOFTWARE & IA
                </div>

              </div>

            </a>

            <p
              className="mt-6 max-w-[310px]
              text-sm leading-[1.9]
              text-[#94a3b8]"
            >
              Desarrollamos software e inteligencia
              artificial para transformar la manera
              en que las empresas operan, venden
              y crecen.
            </p>

            {/* REDES SOCIALES */}

            <div className="mt-7 flex gap-3">

              {socials.map((social) => {
                const Icon = social.icon;

                return (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    className="flex h-10 w-10
                    items-center justify-center
                    rounded-lg border border-[#142d50]
                    bg-[#081321] text-[#94a3b8]
                    transition-all duration-300
                    hover:border-[#009dff]/60
                    hover:bg-[#09203a]
                    hover:text-[#00b8ff]
                    focus-visible:outline-2
                    focus-visible:outline-cyan-400"
                  >
                    <Icon
                      size={18}
                      strokeWidth={1.7}
                    />
                  </a>
                );
              })}

            </div>

          </div>

          {/* NAVEGACIÓN */}

          <div>

            <h3
              className="mb-6 font-display
              text-base font-semibold text-white"
            >
              Empresa
            </h3>

            <ul className="space-y-4">

              {navigation.map((item) => (
                <li key={item.label}>

                  <a
                    href={item.href}
                    className="text-sm text-[#94a3b8]
                    transition-colors duration-300
                    hover:text-[#00b8ff]"
                  >
                    {item.label}
                  </a>

                </li>
              ))}

            </ul>

          </div>

          {/* PRODUCTOS */}

          <div>

            <h3
              className="mb-6 font-display
              text-base font-semibold text-white"
            >
              Productos
            </h3>

            <ul className="space-y-4">

              {products.map((product) => (
                <li key={product}>

                  <a
                    href="#productos"
                    className="text-sm text-[#94a3b8]
                    transition-colors duration-300
                    hover:text-[#00b8ff]"
                  >
                    {product}
                  </a>

                </li>
              ))}

            </ul>

          </div>

          {/* CONTACTO */}

          <div>

            <h3
              className="mb-6 font-display
              text-base font-semibold text-white"
            >
              Contacto
            </h3>

            <div className="space-y-5">

              <div
                className="flex items-start gap-3
                text-sm text-[#94a3b8]"
              >
                <MapPin
                  size={18}
                  strokeWidth={1.7}
                  className="shrink-0 text-[#00b8ff]"
                />

                <span>Mendoza, Argentina</span>
              </div>

              <div
                className="flex items-start gap-3
                text-sm text-[#94a3b8]"
              >
                <Globe
                  size={18}
                  strokeWidth={1.7}
                  className="shrink-0 text-[#00b8ff]"
                />

                <span>Alcance internacional</span>
              </div>

              <a
                href={`https://wa.me/${WHATSAPP}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center
                gap-3 text-sm text-[#94a3b8]
                transition-colors duration-300
                hover:text-[#00b8ff]"
              >
                <MessageCircle
                  size={18}
                  strokeWidth={1.7}
                  className="shrink-0 text-[#00b8ff]"
                />

                Hablemos por WhatsApp
              </a>

            </div>

          </div>

        </div>

        {/* BARRA INFERIOR */}

        <div
          className="flex flex-col items-center
          justify-between gap-5
          border-t border-[#14243b]
          py-6 md:flex-row"
        >

          {/* COPYRIGHT */}

          <p
            className="text-center text-xs
            leading-relaxed text-[#64748b]
            md:text-left"
          >
            © {year} INTELART. Todos los derechos
            reservados.
          </p>

          <div className="flex items-center gap-6">

            {/* ESLOGAN */}

            <span
              className="text-xs font-medium
              tracking-[0.5px] text-[#94a3b8]"
            >
              Designed for the future.
            </span>

            {/* VOLVER ARRIBA */}

            <a
              href="#inicio"
              aria-label="Volver al inicio"
              title="Volver al inicio"
              className="flex h-10 w-10
              items-center justify-center
              rounded-full border border-[#142d50]
              bg-[#081321] text-[#00b8ff]
              transition-all duration-300
              hover:border-cyan-400/50
              hover:bg-[#09203a]
              motion-safe:hover:-translate-y-1
              focus-visible:outline-2
              focus-visible:outline-cyan-400"
            >
              <ArrowUp size={19} />
            </a>

          </div>

        </div>

      </div>

    </footer>
  );
}
