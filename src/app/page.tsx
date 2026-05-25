"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Calendar, Sparkles, Users, FileText, Trophy } from "lucide-react";
import { stats, newsItems } from "@/data";
import { Hero } from "@/components/sections/Hero";
import { CountUp } from "@/components/animations/CountUp";
import { useLanguage } from "@/lib/i18n";

export default function Home() {
  const { language, t } = useLanguage();

  // Get news items based on current language
  const currentNewsItems = newsItems[language as keyof typeof newsItems] || newsItems.zh;

  return (
    <div className="min-h-screen">
      <Hero />

      <section className="py-20 bg-card/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center"
              >
                <div className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                  <CountUp to={stat.number} />
                  {stat.suffix}
                </div>
                <div className="text-muted mt-2">{t(stat.labelKey)}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                {t("eventSpotlight")}
              </span>
            </h2>
            <p className="text-muted max-w-2xl mx-auto">
              {t("eventDescription")}
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-8">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-card to-background border border-border group"
            >
              <div className="absolute inset-0 bg-gradient-cyan-magenta opacity-10 animate-gradient" />
              <div className="relative p-8">
                <div className="flex items-center space-x-2 mb-4">
                  <Trophy className="text-primary" size={24} />
                  <span className="text-sm font-medium text-primary">AI Agent 2025</span>
                </div>
                <h3 className="text-2xl font-bold mb-3">{t("eventsTournamentSubtitle")}</h3>
                <p className="text-muted mb-6">
                  {language === "zh"
                    ? "以人类社会九大命题重构赛程，邀请企业成为命题官与共建者，共同推动智能体技术发展"
                    : "Restructuring competition with 9 human society propositions, inviting enterprises as proposition owners & co-builders"}
                </p>
                <div className="flex flex-wrap gap-3 mb-6">
                  <div className="flex items-center space-x-1 text-sm text-muted">
                    <Calendar size={16} />
                    <span>2026.06 - 2026.10</span>
                  </div>
                  <div className="flex items-center space-x-1 text-sm text-muted">
                    <Users size={16} />
                    <span>{language === "zh" ? "全球1000+团队" : "Global 1000+ Teams"}</span>
                  </div>
                </div>
                <Link
                  href="/events"
                  className="inline-flex items-center space-x-2 text-white bg-gradient-cyan-magenta px-6 py-3 rounded-full font-medium hover:opacity-90 transition-opacity"
                >
                  <span>{language === "zh" ? "了解详情" : "Learn More"}</span>
                  <ArrowRight size={18} />
                </Link>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-card to-background border border-border group"
            >
              <div className="absolute inset-0 bg-gradient-cyan-magenta opacity-10 animate-gradient" style={{ animationDelay: "4s" }} />
              <div className="relative p-8">
                <div className="flex items-center space-x-2 mb-4">
                  <Sparkles className="text-secondary" size={24} />
                  <span className="text-sm font-medium text-secondary">2026 深圳 APEC</span>
                </div>
                <h3 className="text-2xl font-bold mb-3">{t("eventsSummit")}</h3>
                <p className="text-muted mb-6">
                  {language === "zh"
                    ? "APEC 先导会议，600+定邀嘉宾，5000平米嘉年华展区，超新星路演会，产业闭门会"
                    : "APEC Pre-conference, 600+ invited guests, 5000㎡ carnival area, supernova roadshow, industry meetings"}
                </p>
                <div className="flex flex-wrap gap-3 mb-6">
                  <div className="flex items-center space-x-1 text-sm text-muted">
                    <Calendar size={16} />
                    <span>2026.08.10 - 11</span>
                  </div>
                  <div className="flex items-center space-x-1 text-sm text-muted">
                    <Users size={16} />
                    <span>6000+ {language === "zh" ? "入场人员" : "Attendees"}</span>
                  </div>
                </div>
                <Link
                  href="/events"
                  className="inline-flex items-center space-x-2 text-white bg-gradient-cyan-magenta px-6 py-3 rounded-full font-medium hover:opacity-90 transition-opacity"
                >
                  <span>{language === "zh" ? "了解详情" : "Learn More"}</span>
                  <ArrowRight size={18} />
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-card/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                  {t("newsSection")}
                </span>
              </h2>
              <p className="text-muted">
                {t("newsSubtitle")}
              </p>
            </motion.div>
            <Link
              href="/news"
              className="mt-4 md:mt-0 inline-flex items-center space-x-2 text-muted hover:text-white transition-colors"
            >
              <span>{t("newsViewAll")}</span>
              <ArrowRight size={18} />
            </Link>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {currentNewsItems.slice(0, 3).map((item, index) => (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group cursor-pointer"
              >
                <Link href={`/news/${item.id}`}>
                  <div className="bg-card border border-border rounded-2xl overflow-hidden hover:border-primary/50 transition-all group-hover:-translate-y-1 duration-300">
                    <div className="aspect-video bg-gradient-to-br from-primary/20 to-secondary/20 relative">
                      <div className="absolute inset-0 flex items-center justify-center">
                        <FileText className="text-muted opacity-30" size={48} />
                      </div>
                    </div>
                    <div className="p-6">
                      <div className="flex items-center space-x-3 mb-3">
                        <span className="px-3 py-1 text-xs font-medium bg-primary/10 text-primary rounded-full">
                          {item.category}
                        </span>
                        <span className="text-xs text-muted">{item.date}</span>
                      </div>
                      <h3 className="text-lg font-semibold mb-2 group-hover:text-primary transition-colors">
                        {item.title}
                      </h3>
                      <p className="text-muted text-sm line-clamp-2">
                        {item.excerpt}
                      </p>
                    </div>
                  </div>
                </Link>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-primary/20 via-secondary/20 to-primary/20 p-1"
          >
            <div className="bg-background rounded-[22px] p-8 md:p-12 text-center">
              <h2 className="text-2xl md:text-3xl font-bold mb-4">
                {t("ctaTitle")}
              </h2>
              <p className="text-muted max-w-xl mx-auto mb-8">
                {t("ctaDescription")}
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link
                  href="/members#join"
                  className="px-8 py-3 bg-gradient-cyan-magenta text-white rounded-full font-medium hover:opacity-90 transition-opacity"
                >
                  {t("ctaJoin")}
                </Link>
                <Link
                  href="/ecosystem"
                  className="px-8 py-3 border border-border rounded-full font-medium hover:border-primary/50 transition-colors"
                >
                  {t("ctaLearnEcosystem")}
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
