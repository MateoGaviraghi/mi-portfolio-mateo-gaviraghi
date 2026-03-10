"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";

const navLinks = [
  { href: "/", label: "INICIO" },
  { href: "/about", label: "SOBRE MÍ" },
  { href: "/projects", label: "PROYECTOS" },
  { href: "/skills", label: "HABILIDADES" },
  { href: "/experience", label: "EXPERIENCIA" },
  { href: "/contact", label: "CONTACTO" },
];

export function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-500",
        scrolled
          ? "bg-background/95 backdrop-blur-xl border-b border-border shadow-lg"
          : "bg-transparent",
      )}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <nav className="flex items-center justify-between h-20">
          <Link
            href="/"
            className="text-2xl font-bold tracking-tight text-foreground group"
          >
            <span className="inline-block transition-transform duration-300 group-hover:scale-110">
              MATEO
            </span>
            <span className="text-primary inline-block transition-transform duration-300 group-hover:rotate-12">
              .
            </span>
          </Link>

          {/* Desktop Navigation */}
          <ul className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className={cn(
                    "relative px-4 py-2 text-sm font-medium transition-all duration-300",
                    pathname === link.href
                      ? "text-primary"
                      : "text-muted-foreground hover:text-foreground",
                  )}
                >
                  {link.label}
                  {pathname === link.href && (
                    <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1 h-1 bg-primary rounded-full" />
                  )}
                </Link>
              </li>
            ))}
          </ul>

          {/* CTA Button Desktop */}
          <Link
            href="/contact"
            className="hidden lg:inline-flex items-center gap-2 px-6 py-2.5 bg-primary text-primary-foreground text-sm font-medium rounded-full transition-all duration-300 hover:bg-primary/90 glow-primary-hover"
          >
            Contáctame
          </Link>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden relative w-10 h-10 flex items-center justify-center text-foreground"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
          >
            <div className="relative w-6 h-5">
              <span
                className={cn(
                  "absolute left-0 w-full h-0.5 bg-foreground transition-all duration-300",
                  isOpen ? "top-2 rotate-45" : "top-0",
                )}
              />
              <span
                className={cn(
                  "absolute left-0 top-2 w-full h-0.5 bg-foreground transition-all duration-300",
                  isOpen ? "opacity-0" : "opacity-100",
                )}
              />
              <span
                className={cn(
                  "absolute left-0 w-full h-0.5 bg-foreground transition-all duration-300",
                  isOpen ? "top-2 -rotate-45" : "top-4",
                )}
              />
            </div>
          </button>
        </nav>

        {/* Mobile Navigation */}
        <div
          className={cn(
            "lg:hidden overflow-hidden transition-all duration-500",
            isOpen ? "max-h-[400px] pb-6" : "max-h-0",
          )}
        >
          <ul className="flex flex-col gap-2 pt-4 border-t border-border">
            {navLinks.map((link, index) => (
              <li
                key={link.href}
                style={{ animationDelay: `${index * 50}ms` }}
                className={cn(isOpen && "animate-fade-in-left")}
              >
                <Link
                  href={link.href}
                  className={cn(
                    "block py-3 text-lg font-medium transition-colors duration-200",
                    pathname === link.href
                      ? "text-primary"
                      : "text-muted-foreground hover:text-foreground",
                  )}
                  onClick={() => setIsOpen(false)}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
          <Link
            href="/contact"
            className="mt-4 w-full flex items-center justify-center gap-2 px-6 py-3 bg-primary text-primary-foreground font-medium rounded-full"
            onClick={() => setIsOpen(false)}
          >
            Contáctame
          </Link>
        </div>
      </div>
    </header>
  );
}
