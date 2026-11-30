
"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { Menu, X, MessageCircle } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

const navigation = [
  { name: "Inicio", href: "#inicio" },
  { name: "Productos", href: "#productos" },
  { name: "Soluciones", href: "#soluciones" },
  { name: "Nosotros", href: "#nosotros" },
  { name: "Contacto", href: "#contacto" },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("#inicio");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);

      const current = [...navigation].reverse().find(({ href }) => {
        const section = document.getElementById(href.slice(1));

        return section &&
          section.getBoundingClientRect().top <= 110;
      });

      setActive(current?.href ?? "#inicio");
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 z-[100] w-full border-b
        backdrop-blur-xl transition-all duration-300
        ${
          scrolled
            ? "bg-[#030a15]/95 border-cyan-500/10"
            : "bg-[#030a15]/85 border-transparent"
        }`}
    >
      <div
        className="mx-auto flex h-[75px] w-[94%] max-w-[1440px]
        items-center justify-between gap-5
        min-[769px]:h-[88px] min-[769px]:w-[92%]
        min-[1101px]:grid min-[1101px]:grid-cols-[1fr_auto_1fr]"
      >

        {/* LOGO */}

        <a
          href="#inicio"
          className="flex shrink-0 items-center gap-1"
          onClick={() => {
            setActive("#inicio");
            setOpen(false);
          }}
        >
          <Image
            src="/brand/logo.png"
            alt="INTELART"
            width={105}
            height={65}
            priority
            className="h-auto w-[75px] object-contain
            md:w-[85px] xl:w-[100px]"
          />

          <div className="flex flex-col whitespace-nowrap">
            <span
              className="font-display text-[25px] font-bold
              leading-none tracking-[0.2px] text-white
              md:text-[27px] xl:text-[30px]"
            >
              INTEL
              <span
                className="bg-gradient-to-r from-[#008cff]
                to-[#00c8ff] bg-clip-text text-transparent"
              >
                ART
              </span>
            </span>

            <span
              className="mt-1.5 text-[8px] font-medium
              tracking-[2.5px] text-white xl:text-[10px]"
            >
              SOFTWARE & IA
            </span>
          </div>
        </a>

        {/* NAVEGACIÓN ESCRITORIO */}

        <nav
          aria-label="Navegación principal"
          className="hidden items-center justify-center gap-6
          min-[1101px]:flex xl:gap-8"
        >
          {navigation.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setActive(item.href)}
              aria-current={
                active === item.href ? "location" : undefined
              }
              className={`relative whitespace-nowrap py-4
                text-sm font-medium transition-colors
                hover:text-white
                ${
                  active === item.href
                    ? "text-white"
                    : "text-[#c9d3e1]"
                }`}
            >
              {item.name}

              {active === item.href && (
                <motion.span
                  layoutId="header-indicator"
                  className="absolute bottom-0.5 left-0 h-0.5
                  w-full rounded-full bg-gradient-to-r
                  from-blue-600 to-cyan-400"
                  transition={{
                    type: "spring",
                    stiffness: 350,
                    damping: 30,
                  }}
                />
              )}
            </a>
          ))}
        </nav>

        {/* CONTACTO */}

        <a
          href="#contacto"
          className="hidden items-center justify-center gap-2.5
          justify-self-end rounded-full border border-sky-400/60
          bg-blue-600/5 px-6 py-3 text-sm font-medium
          text-sky-400 transition-all hover:bg-blue-600/15
          hover:text-white min-[1101px]:flex"
        >
          <MessageCircle size={20} strokeWidth={1.8} />
          Hablemos
        </a>

        {/* BOTÓN MOBILE */}

        <button
          type="button"
          onClick={() => setOpen(!open)}
          aria-label={open ? "Cerrar menú" : "Abrir menú"}
          aria-expanded={open}
          aria-controls="mobile-navigation"
          className="flex h-11 w-11 items-center justify-center
          rounded-xl border border-white/10 text-white
          hover:border-cyan-400 hover:text-cyan-400
          min-[1101px]:hidden"
        >
          {open ? <X size={27} /> : <Menu size={27} />}
        </button>
      </div>

      {/* MENÚ MOBILE */}

      <AnimatePresence>
        {open && (
          <motion.nav
            id="mobile-navigation"
            aria-label="Navegación móvil"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden border-t border-white/10
            bg-[#030a15] min-[1101px]:hidden"
          >
            <div className="mx-auto w-[92%] pb-6 pt-3">
              {navigation.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => {
                    setActive(item.href);
                    setOpen(false);
                  }}
                  className={`block border-b border-white/5
                    py-4 text-[15px] font-medium
                    ${
                      active === item.href
                        ? "text-cyan-400"
                        : "text-slate-300"
                    }`}
                >
                  {item.name}
                </a>
              ))}

              <a
                href="#contacto"
                onClick={() => setOpen(false)}
                className="mt-5 flex items-center justify-center
                gap-2.5 rounded-full border border-cyan-400
                py-3.5 text-sm font-medium text-cyan-400"
              >
                <MessageCircle size={20} />
                Hablemos
              </a>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
