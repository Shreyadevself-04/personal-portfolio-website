"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "motion/react";
import * as Dialog from "@radix-ui/react-dialog";
import { Menu, Moon, Sun, X } from "lucide-react";
import { CausticButton } from "@/components/ui/CausticButton";
import { scrollState } from "@/lib/motion-state";
import { sectionHref, site } from "@/lib/site";
import { useApp } from "@/providers/app-provider";

const SECTION_IDS = ["hero", ...site.nav.map((n) => n.id)];

export function Navbar() {
  const { theme, toggleTheme, curtainDone, reducedMotion, isMobileMenuOpen, setMobileMenuOpen } = useApp();
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("");
  const pathname = usePathname();
  const current = pathname === "/" ? active : ""; // spy only applies to home sections

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Scroll-spy: highlights the section crossing the viewport midline
  useEffect(() => {
    const els = SECTION_IDS.map((id) => document.getElementById(id)).filter((el): el is HTMLElement => el !== null);
    if (!els.length) return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            setActive(e.target.id);
            scrollState.activeSection = e.target.id;
          }
        }
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [pathname]);

  const closeMenu = () => setMobileMenuOpen(false);
  const toggleLabel = theme === "atelier" ? "Switch to dark theme" : "Switch to light theme";
  const ThemeIcon = theme === "atelier" ? Moon : Sun;
  const iconBtn = "frosted grid h-11 w-11 place-items-center rounded-full";

  return (
    <motion.header
      initial={{ y: -16, opacity: 0 }}
      animate={curtainDone ? { y: 0, opacity: 1 } : undefined}
      // starts after the 600ms curtain wipe + 200ms
      transition={reducedMotion ? { duration: 0.2 } : { duration: 0.5, delay: 0.8, ease: [0.16, 1, 0.3, 1] }}
      data-scrolled={scrolled}
      className="nav-glass sticky top-0 z-40 h-[72px]"
    >
      <div className="mx-auto flex h-full max-w-[80rem] items-center justify-between px-5 md:px-16">
        <Link href="/" aria-label={`${site.name}, home`} className="font-serif text-2xl tracking-tight">
          {site.monogram}
        </Link>

        <div className="flex items-center gap-4">
          <nav aria-label="Primary" className="hidden items-center gap-8 md:flex">
            {site.nav.map((n) => (
              <a
                key={n.id}
                href={sectionHref(pathname, n.id)}
                className="nav-link"
                aria-current={current === n.id ? "true" : undefined}
              >
                {n.label}
              </a>
            ))}
          </nav>

          <button type="button" onClick={toggleTheme} aria-label={toggleLabel} className={iconBtn}>
            <ThemeIcon size={18} strokeWidth={1.5} aria-hidden="true" />
          </button>

          <div className="hidden md:block">
            <CausticButton href={sectionHref(pathname, "contact")}>Let’s Talk</CausticButton>
          </div>

          <Dialog.Root open={isMobileMenuOpen} onOpenChange={setMobileMenuOpen}>
            <Dialog.Trigger asChild>
              <button type="button" aria-label="Open menu" className={`${iconBtn} md:hidden`}>
                <Menu size={18} strokeWidth={1.5} aria-hidden="true" />
              </button>
            </Dialog.Trigger>
            <Dialog.Portal>
              <Dialog.Content
                aria-describedby={undefined}
                className="fixed inset-0 z-50 flex flex-col bg-bg/90 px-5 pt-4 pb-8 backdrop-blur-xl"
              >
                <Dialog.Title className="sr-only">Menu</Dialog.Title>
                <div className="flex h-14 items-center justify-between">
                  <span className="font-serif text-2xl tracking-tight">{site.monogram}</span>
                  <Dialog.Close asChild>
                    <button type="button" aria-label="Close menu" className={iconBtn}>
                      <X size={18} strokeWidth={1.5} aria-hidden="true" />
                    </button>
                  </Dialog.Close>
                </div>
                <nav aria-label="Mobile" className="mt-10 flex flex-1 flex-col gap-4">
                  {site.nav.map((n) => (
                    <a
                      key={n.id}
                      href={sectionHref(pathname, n.id)}
                      onClick={closeMenu}
                      className="font-serif text-[40px] leading-[1.1] tracking-[-0.02em]"
                    >
                      {n.label}
                    </a>
                  ))}
                </nav>
                <CausticButton href={sectionHref(pathname, "contact")} onClick={closeMenu} className="flex w-full">
                  Let’s Talk
                </CausticButton>
              </Dialog.Content>
            </Dialog.Portal>
          </Dialog.Root>
        </div>
      </div>
    </motion.header>
  );
}
