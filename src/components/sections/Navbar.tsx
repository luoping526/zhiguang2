"use client";

import { useState, useEffect, useCallback, useMemo } from "react";
import Link from "next/link";
import { Menu, X, ChevronRight, Globe } from "lucide-react";
import { cn } from "@/lib/utils";
import { useLanguage } from "@/lib/i18n";

const navLinks = [
  { nameKey: "navHome", href: "/" },
  { nameKey: "navAbout", href: "/about" },
  { nameKey: "navEcosystem", href: "/ecosystem" },
  { nameKey: "navEvents", href: "/events" },
  { nameKey: "navMembers", href: "/members" },
  { nameKey: "navNews", href: "/news" },
];

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { language, setLanguage, t } = useLanguage();

  const handleScroll = useCallback(() => {
    setScrolled(window.scrollY > 20);
  }, []);

  useEffect(() => {
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [handleScroll]);

  const closeMenu = useCallback(() => {
    setIsOpen(false);
  }, []);

  const toggleLanguage = useCallback(() => {
    setLanguage(language === "zh" ? "en" : "zh");
  }, [language, setLanguage]);

  const renderedNavLinks = useMemo(() => (
    navLinks.map((link) => (
      <Link
        key={link.nameKey}
        href={link.href}
        className="px-3 py-2 text-sm font-medium text-muted hover:text-white transition-colors"
        onClick={closeMenu}
      >
        {t(link.nameKey)}
      </Link>
    ))
  ), [t, closeMenu]);

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-[100] transition-all duration-300",
        scrolled
          ? "bg-background/95 backdrop-blur-lg border-b border-border/50 shadow-lg"
          : "bg-background/80 backdrop-blur-sm"
      )}
    >
      <div className="absolute inset-0 bg-background" />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2 group">
            <div className="h-10 w-10 rounded-lg bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
              <span className="text-white font-bold text-xl">P</span>
            </div>
            <div className="hidden sm:block">
              <div className="font-bold text-lg tracking-tight">
                P.A.N.D.A.
              </div>
              <div className="text-xs text-muted -mt-1">
                {language === "zh" ? "泛亚太人工智能合作与发展联盟" : "Pan-Asia Pacific AI Cooperation & Development Alliance"}
              </div>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center space-x-1">
            {renderedNavLinks}
          </nav>

          {/* CTA Buttons */}
          <div className="hidden lg:flex items-center space-x-3">
            {/* Language Toggle */}
            <button
              onClick={toggleLanguage}
              className="flex items-center space-x-1 px-3 py-2 text-sm font-medium text-muted hover:text-white hover:bg-border/30 rounded-full transition-all"
            >
              <Globe size={16} />
              <span>{language === "zh" ? "EN" : "中"}</span>
            </button>
            
            <Link
              href="/members#join"
              className="px-4 py-2 text-sm font-medium text-white bg-gradient-to-r from-primary to-secondary rounded-full hover:opacity-90 transition-opacity"
            >
              {t("navJoin")}
            </Link>
            
            <Link
              href="/members#join"
              className="px-4 py-2 text-sm font-medium text-muted hover:text-white transition-colors"
            >
              {t("navContact")}
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex items-center space-x-2 lg:hidden">
            <button
              onClick={toggleLanguage}
              className="p-2 text-muted hover:text-white"
            >
              <Globe size={20} />
            </button>
            <button
              className="p-2 text-muted hover:text-white"
              onClick={() => setIsOpen(!isOpen)}
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav */}
      {isOpen && (
        <div className="lg:hidden bg-card border-t border-border">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 space-y-2">
            {navLinks.map((link) => (
              <Link
                key={link.nameKey}
                href={link.href}
                className="flex items-center justify-between px-4 py-3 text-base font-medium text-muted hover:text-white hover:bg-border/30 rounded-lg transition-all"
                onClick={closeMenu}
              >
                {t(link.nameKey)}
                <ChevronRight size={18} />
              </Link>
            ))}
            <div className="pt-4 space-y-3 border-t border-border">
              <Link
                href="/members#join"
                className="block w-full text-center px-4 py-3 text-sm font-medium text-white bg-gradient-cyan-magenta rounded-full"
                onClick={closeMenu}
              >
                {t("navJoin")}
              </Link>
              <Link
                href="/members#join"
                className="block w-full text-center px-4 py-3 text-sm font-medium text-muted hover:text-white"
                onClick={closeMenu}
              >
                {t("navContact")}
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
