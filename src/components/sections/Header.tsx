"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { useState } from "react";
import { EASE_OUT_EXPO } from "@/components/motion/Reveal";
import { NAV_LINKS, PRODUCTS } from "@/content/site";

const dropdowns: Record<string, { label: string; href: string }[]> = {
  Products: PRODUCTS.map((product) => ({ label: product.name, href: `/products/${product.slug}` })),
  Services: [
    { label: "AI and IT Services", href: "/it-services" },
    { label: "Infrastructure and Hardware Services", href: "/hardware-services" },
    { label: "Cybersecurity Services", href: "/cybersecurity" },
    { label: "Patent Gym™", href: "/patent-gym" },
    { label: "IT Staff Augmentation", href: "/it-staff-augmentation" },
  ],
};

const isActive = (pathname: string, href: string) =>
  href.startsWith("/#") ? false : pathname === href || pathname.startsWith(`${href}/`);

export const Header = () => {
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [closedDropdown, setClosedDropdown] = useState<string | null>(null);
  const pathname = usePathname();

  useMotionValueEvent(scrollY, "change", (y) => setScrolled(y > 24));

  return (
    <motion.header
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.9, ease: EASE_OUT_EXPO }}
      className="fixed inset-x-0 top-0 z-50 px-4 pt-3 sm:px-8 sm:pt-4 lg:px-16"
    >
      <div
        className={`mx-auto flex max-w-[1169px] items-center justify-between rounded-2xl py-2 transition-[background-color,box-shadow,padding,backdrop-filter] duration-500 ease-(--ease-out-expo) ${
          scrolled || menuOpen
            ? "bg-white/70 px-3 shadow-[0_8px_30px_rgb(0_0_0/0.06)] ring-1 ring-black/5 backdrop-blur-xl sm:px-4"
            : "px-0"
        }`}
      >
        <Link href="/" className="flex items-center gap-3 py-0.5" aria-label="Wise Work home">
          <Image src="/figma/logo.svg" alt="" width={49} height={38} priority className="h-[30px] w-auto sm:h-[37.5px]" />
          <span className="text-[17px] font-semibold whitespace-nowrap text-[#00283b] sm:text-lg">Wise Work</span>
        </Link>

        <nav className="hidden items-center gap-0.5 lg:flex" aria-label="Primary">
          {NAV_LINKS.map((link) => {
            const active = isActive(pathname, link.href);
            const items = dropdowns[link.label];
            return (
              <div key={link.href} className="group relative" onMouseEnter={() => setClosedDropdown(null)} onMouseLeave={() => setClosedDropdown(link.label)} onFocus={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) setClosedDropdown(null); }}>
              <Link
                href={link.href}
                onClick={() => setClosedDropdown(link.label)}
                aria-current={active ? "page" : undefined}
                className={`rounded-full px-3.5 py-2 text-[15px] whitespace-nowrap transition-colors duration-300 hover:bg-black/[0.04] hover:text-ink ${
                  active ? "bg-black/[0.05] text-ink" : "text-ink/70"
                }`}
              >
                {link.label}
              </Link>
              {items && (
                <div className={`invisible absolute top-full left-0 w-64 pt-2 opacity-0 transition-opacity duration-200 ${closedDropdown !== link.label ? "group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100" : ""}`}>
                  <div className="rounded-2xl bg-white p-2 shadow-[0_8px_30px_rgb(0_0_0/0.12)] ring-1 ring-black/5">
                    {items.map((item) => (
                      <Link key={item.href} href={item.href} onClick={() => setClosedDropdown(link.label)} className="block rounded-xl px-4 py-3 text-sm text-ink/80 transition-colors hover:bg-black/[0.04] hover:text-ink focus-visible:bg-black/[0.04]">
                        {item.label}
                      </Link>
                    ))}
                  </div>
                </div>
              )}
              </div>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href="#contact"
            className="hidden rounded-xl bg-brand px-[18px] py-3 text-[15px] leading-none font-medium whitespace-nowrap text-white transition-[background-color,transform,box-shadow] duration-300 hover:-translate-y-0.5 hover:bg-[#0f66ea] hover:shadow-[0_8px_20px_#9cc3ff] active:scale-[0.97] sm:inline-flex"
          >
            Contact Us
          </a>
          <button
            type="button"
            className="relative flex size-11 items-center justify-center rounded-xl lg:hidden"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span
              className={`absolute h-[1.5px] w-5 rounded bg-ink transition-transform duration-300 ${menuOpen ? "rotate-45" : "-translate-y-[5px]"}`}
            />
            <span
              className={`absolute h-[1.5px] w-5 rounded bg-ink transition-transform duration-300 ${menuOpen ? "-rotate-45" : "translate-y-[5px]"}`}
            />
          </button>
        </div>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            aria-label="Mobile"
            initial={{ opacity: 0, y: -8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.35, ease: EASE_OUT_EXPO }}
            className="mx-auto mt-2 flex max-h-[calc(100dvh-6rem)] max-w-[1169px] origin-top flex-col gap-1 overflow-y-auto rounded-2xl bg-white/90 p-2 shadow-[0_8px_30px_rgb(0_0_0/0.08)] ring-1 ring-black/5 backdrop-blur-xl lg:hidden"
          >
            {[...NAV_LINKS, { label: "Contact Us", href: "#contact" }].map((link, i) => (
              <motion.div
                key={link.href}
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.04 * i, duration: 0.4, ease: EASE_OUT_EXPO }}
              >
                <Link
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="block rounded-xl px-4 py-3 text-base text-ink hover:bg-black/[0.04]"
                >
                  {link.label}
                </Link>
                {dropdowns[link.label] && (
                  <div className="ml-4 border-l border-black/10 pl-2">
                    {dropdowns[link.label].map((item) => (
                      <Link key={item.href} href={item.href} onClick={() => setMenuOpen(false)} className="block rounded-xl px-4 py-2.5 text-sm text-ink/70 hover:bg-black/[0.04]">
                        {item.label}
                      </Link>
                    ))}
                  </div>
                )}
              </motion.div>
            ))}
          </motion.nav>
        )}
      </AnimatePresence>
    </motion.header>
  );
};
