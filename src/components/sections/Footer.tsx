"use client";

import Link from "next/link";
import { Twitter, Linkedin, Github, Mail, MapPin, Globe } from "lucide-react";
import { useLanguage } from "@/lib/i18n";

export function Footer() {
  const { language, t } = useLanguage();

  return (
    <footer className="bg-card border-t border-border/50 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-12">
          <div className="lg:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              <div className="h-10 w-10 rounded-lg bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
                <span className="text-white font-bold text-xl">P</span>
              </div>
              <div>
                <div className="font-bold text-lg tracking-tight">
                  P.A.N.D.A.
                </div>
                <div className="text-xs text-muted">
                  {language === "zh" ? "泛亚太人工智能合作与发展联盟" : "Pan-Asia Pacific AI Cooperation & Development Alliance"}
                </div>
              </div>
            </div>
            <p className="text-muted text-sm max-w-sm">
              {language === "zh"
                ? "构建去中心化、安全合规、普惠发展的全球AI生态第三极，连接中国AI产业积淀与全球市场。"
                : "Building a decentralized, secure & compliant, inclusive global AI ecosystem third pole, connecting China's AI industry with global markets."}
            </p>
            <div className="flex space-x-4 mt-6">
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="text-muted hover:text-primary transition-colors">
                <Twitter size={20} />
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="text-muted hover:text-primary transition-colors">
                <Linkedin size={20} />
              </a>
              <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="text-muted hover:text-primary transition-colors">
                <Github size={20} />
              </a>
            </div>
          </div>

          <div>
            <h3 className="font-semibold mb-4">{t("footerQuickLinks")}</h3>
            <ul className="space-y-3">
              <li><Link href="/about" className="text-muted hover:text-white text-sm transition-colors">{t("navAbout")}</Link></li>
              <li><Link href="/ecosystem" className="text-muted hover:text-white text-sm transition-colors">{t("navEcosystem")}</Link></li>
              <li><Link href="/events" className="text-muted hover:text-white text-sm transition-colors">{t("navEvents")}</Link></li>
              <li><Link href="/news" className="text-muted hover:text-white text-sm transition-colors">{t("navNews")}</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4">{t("footerResources")}</h3>
            <ul className="space-y-3">
              <li><Link href="/news" className="text-muted hover:text-white text-sm transition-colors">
                {language === "zh" ? "研究报告" : "Research Reports"}
              </Link></li>
              <li><Link href="/news" className="text-muted hover:text-white text-sm transition-colors">
                {language === "zh" ? "白皮书" : "White Papers"}
              </Link></li>
              <li><Link href="/ecosystem" className="text-muted hover:text-white text-sm transition-colors">
                {language === "zh" ? "行业标准" : "Industry Standards"}
              </Link></li>
              <li><Link href="/members#join" className="text-muted hover:text-white text-sm transition-colors">{t("navJoin")}</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4">{t("footerContact")}</h3>
            <ul className="space-y-3">
              <li className="flex items-start space-x-2">
                <MapPin size={18} className="text-muted mt-0.5 shrink-0" />
                <span className="text-muted text-sm">{t("footerAddress")}</span>
              </li>
              <li className="flex items-center space-x-2">
                <Mail size={18} className="text-muted shrink-0" />
                <a href="mailto:contact@panda-ai.org" className="text-muted hover:text-white text-sm transition-colors">
                  contact@panda-ai.org
                </a>
              </li>
              <li className="flex items-center space-x-2">
                <Globe size={18} className="text-muted shrink-0" />
                <span className="text-muted text-sm">www.panda-ai.org</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-border/50 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-muted text-sm">
            {t("footerCopyright")}
          </p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <Link href="/about" className="text-muted hover:text-white text-sm">{t("footerPrivacy")}</Link>
            <Link href="/about" className="text-muted hover:text-white text-sm">{t("footerTerms")}</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
