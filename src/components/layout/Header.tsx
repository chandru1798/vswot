"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, X, ChevronDown, Phone } from "lucide-react";
import { mainNav } from "@/data/navigation";
import { siteConfig } from "@/data/siteConfig";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { ThemeToggle } from "@/components/shared/ThemeToggle";

export function Header() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setServicesOpen(false);
  }, [pathname]);

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        scrolled
          ? "bg-paper/90 dark:bg-ink-950/90 backdrop-blur-md shadow-soft border-b border-ink-100 dark:border-ink-700"
          : "bg-paper dark:bg-ink-950 border-b border-transparent"
      }`}
    >
      <Container>
        <div className="flex h-16 sm:h-20 items-center justify-between gap-4">
          <Link href="/" className="flex items-center gap-2.5 shrink-0" aria-label="VSWOT home">
            <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-paper p-1.5 shadow-soft ring-1 ring-ink-100 dark:ring-ink-700">
              <Image
                src="/vs-mark.png"
                alt=""
                width={32}
                height={32}
                priority
                className="h-full w-full object-contain"
              />
            </span>
            <span className="font-display text-lg font-semibold tracking-tight text-ink-900 dark:text-paper">
              VSWOT
            </span>
          </Link>

          {/* Desktop nav */}
          <nav aria-label="Primary" className="hidden lg:flex items-center gap-1">
            {mainNav.map((item) =>
              item.children ? (
                <div
                  key={item.href}
                  className="relative"
                  onMouseEnter={() => setServicesOpen(true)}
                  onMouseLeave={() => setServicesOpen(false)}
                >
                  <button
                    type="button"
                    className="flex items-center gap-1 rounded-md px-3 py-2 text-sm font-medium text-ink-700 dark:text-ink-100 hover:text-signal-600 dark:hover:text-signal-400"
                    aria-expanded={servicesOpen}
                    aria-haspopup="true"
                    onClick={() => setServicesOpen((v) => !v)}
                  >
                    {item.label}
                    <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                  {servicesOpen && (
                    <div className="absolute left-1/2 top-full -translate-x-1/2 pt-2">
                      <div className="grid w-[560px] grid-cols-2 gap-1 rounded-2xl border border-ink-100 dark:border-ink-700 bg-paper dark:bg-ink-900 p-3 shadow-lift">
                        {item.children.map((child) => (
                          <Link
                            key={child.href}
                            href={child.href}
                            className="rounded-lg px-3.5 py-2.5 text-sm font-medium text-ink-700 dark:text-ink-100 hover:bg-signal-50 hover:text-signal-700 dark:hover:bg-ink-800 dark:hover:text-signal-400"
                          >
                            {child.label}
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                <Link
                  key={item.href}
                  href={item.href}
                  className="rounded-md px-3 py-2 text-sm font-medium text-ink-700 dark:text-ink-100 hover:text-signal-600 dark:hover:text-signal-400"
                >
                  {item.label}
                </Link>
              )
            )}
          </nav>

          <div className="hidden lg:flex items-center gap-3">
            <a
              href={`tel:${siteConfig.nap.phone}`}
              className="flex items-center gap-1.5 text-sm font-medium text-ink-700 dark:text-ink-100 hover:text-signal-600 dark:hover:text-signal-400"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              {siteConfig.nap.phoneDisplay}
            </a>
            <ThemeToggle />
            <Button href="/contact" size="sm">
              Free Consultation
            </Button>
          </div>

          {/* Mobile controls */}
          <div className="flex items-center gap-2 lg:hidden">
            <ThemeToggle />
            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-ink-200 dark:border-ink-600 text-ink-900 dark:text-paper"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </Container>

      {/* Mobile menu panel */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-ink-100 dark:border-ink-700 bg-paper dark:bg-ink-950 max-h-[calc(100vh-4rem)] overflow-y-auto">
          <Container className="py-4">
            <nav aria-label="Mobile primary" className="flex flex-col gap-1">
              {mainNav.map((item) => (
                <div key={item.href}>
                  <Link
                    href={item.href}
                    className="block rounded-lg px-3 py-3 text-base font-semibold text-ink-900 dark:text-paper"
                  >
                    {item.label}
                  </Link>
                  {item.children && (
                    <div className="ml-3 flex flex-col gap-0.5 border-l border-ink-100 dark:border-ink-700 pl-3">
                      {item.children.slice(1).map((child) => (
                        <Link
                          key={child.href}
                          href={child.href}
                          className="rounded-md px-3 py-2 text-sm text-ink-500 dark:text-ink-300"
                        >
                          {child.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </nav>
            <div className="mt-4 flex flex-col gap-3 border-t border-ink-100 dark:border-ink-700 pt-4">
              <a
                href={`tel:${siteConfig.nap.phone}`}
                className="flex items-center gap-2 text-sm font-medium text-ink-700 dark:text-ink-100"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                {siteConfig.nap.phoneDisplay}
              </a>
              <Button href="/contact" className="w-full">
                Free Consultation
              </Button>
            </div>
          </Container>
        </div>
      )}
    </header>
  );
}
