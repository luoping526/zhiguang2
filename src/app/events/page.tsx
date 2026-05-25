"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Calendar, Users, Trophy, Sparkles, MapPin, Clock } from "lucide-react";
import { timelineEvents } from "@/data";
import { useLanguage } from "@/lib/i18n";

export default function Events() {
  const { language, t } = useLanguage();
  const currentTimeline = timelineEvents[language as keyof typeof timelineEvents] || timelineEvents.zh;

  return (
    <div className="min-h-screen pt-24 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              {t("eventsTitle")}
            </span>
          </h1>
          <p className="text-xl text-muted max-w-3xl mx-auto">
            {t("eventsSubtitle")}
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 mb-20">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-card border border-border rounded-3xl p-8"
          >
            <div className="flex items-center space-x-3 mb-6">
              <div className="h-12 w-12 bg-gradient-to-br from-primary to-secondary rounded-xl flex items-center justify-center">
                <Trophy className="text-white" size={24} />
              </div>
              <div>
                <h2 className="text-2xl font-bold">{t("eventsTournament")}</h2>
                <p className="text-muted text-sm">{t("eventsTournamentSubtitle")}</p>
              </div>
            </div>
            
            <div className="space-y-4 mb-6">
              <div className="flex items-center space-x-3 text-muted">
                <Calendar size={20} />
                <span>2026{language === "zh" ? "年" : ""}6{language === "zh" ? "月" : ""} - 10{language === "zh" ? "月" : ""}</span>
              </div>
              <div className="flex items-center space-x-3 text-muted">
                <MapPin size={20} />
                <span>{language === "zh" ? "香港 · 深圳" : "Hong Kong · Shenzhen"}</span>
              </div>
              <div className="flex items-center space-x-3 text-muted">
                <Users size={20} />
                <span>{language === "zh" ? "首轮1150+团队报名" : "1150+ teams in first round"}</span>
              </div>
            </div>

            <p className="text-muted leading-relaxed mb-6">
              {language === "zh"
                ? "以人类社会九大命题重构赛程，邀请企业成为命题官与共建者。首轮已吸引全球1150支团队报名，462个项目入围选拔，119强进入线下巅峰赛。"
                : "Restructuring competition with 9 human society propositions, inviting enterprises as proposition owners & co-builders. First round attracted 1150+ global teams, 462 projects selected, 119 finalists."}
            </p>

            <div className="grid grid-cols-3 gap-4 mb-6">
              {[
                { label: language === "zh" ? "参赛" : "Prize", value: language === "zh" ? "1亿" : "100M", sub: language === "zh" ? "专项基金" : "Special Fund" },
                { label: language === "zh" ? "合作" : "Partners", value: "50+", sub: language === "zh" ? "龙头企业" : "Leading Enterprises" },
                { label: language === "zh" ? "辅导" : "Mentorship", value: language === "zh" ? "10家/年" : "10/year", sub: language === "zh" ? "香港上市" : "HK IPO" }
              ].map((stat, i) => (
                <div key={i} className="bg-background rounded-xl p-4 text-center border border-border">
                  <div className="text-2xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                    {stat.value}
                  </div>
                  <div className="text-sm text-muted">{stat.label}</div>
                  <div className="text-xs text-muted">{stat.sub}</div>
                </div>
              ))}
            </div>

            <Link
              href="/members#join"
              className="block w-full py-3 bg-gradient-cyan-magenta text-white rounded-xl font-medium hover:opacity-90 transition-opacity text-center"
            >
              {t("eventsRegister")}
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-card border border-border rounded-3xl p-8"
          >
            <div className="flex items-center space-x-3 mb-6">
              <div className="h-12 w-12 bg-gradient-to-br from-secondary to-primary rounded-xl flex items-center justify-center">
                <Sparkles className="text-white" size={24} />
              </div>
              <div>
                <h2 className="text-2xl font-bold">{t("eventsSummit")}</h2>
                <p className="text-muted text-sm">{t("eventsSummitSubtitle")}</p>
              </div>
            </div>

            <div className="space-y-4 mb-6">
              <div className="flex items-center space-x-3 text-muted">
                <Calendar size={20} />
                <span>2026{language === "zh" ? "年" : ""}8{language === "zh" ? "月" : ""}10{language === "zh" ? "日" : ""}-11{language === "zh" ? "日" : ""}</span>
              </div>
              <div className="flex items-center space-x-3 text-muted">
                <MapPin size={20} />
                <span>{language === "zh" ? "中国·深圳" : "Shenzhen, China"}</span>
              </div>
              <div className="flex items-center space-x-3 text-muted">
                <Users size={20} />
                <span>600+{language === "zh" ? "定邀嘉宾" : "invited guests"} · 5000{language === "zh" ? "㎡展区" : "㎡ exhibition"}</span>
              </div>
            </div>

            <div className="space-y-3 mb-6">
              {[
                language === "zh" ? "峰会主会场：全球知名科学家报告、CEO演讲、圆桌论坛" : "Main Venue: Global renowned scientists, CEO speeches, roundtable forums",
                language === "zh" ? "嘉年华展区：300+全球智能体前沿项目 · 80+AI基建/硬件/产业龙头" : "Carnival Exhibition: 300+ cutting-edge AI agent projects · 80+ AI infrastructure/hardware/industry leaders",
                language === "zh" ? "超新星路演会：甄选自1800+项目资源库，定向对接600+投资机构" : "Supernova Roadshow: Selected from 1800+ project database, connecting with 600+ investment institutions",
                language === "zh" ? "产业闭门会：精准对接AI基建生态、AI硬件平台、垂直产业龙头" : "Industry Closed Meetings: Precise matching with AI infrastructure, hardware platforms, vertical industry leaders"
              ].map((item, i) => (
                <div key={i} className="flex items-start space-x-2">
                  <div className="h-2 w-2 bg-primary rounded-full mt-2 shrink-0" />
                  <span className="text-muted text-sm">{item}</span>
                </div>
              ))}
            </div>

            <Link
              href="/members#join"
              className="block w-full py-3 border border-border rounded-xl font-medium hover:border-primary/50 hover:bg-primary/5 transition-all text-center"
            >
              {t("eventsLearnMore")}
            </Link>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl font-bold text-center mb-12">{t("eventsTimelineTitle")}</h2>
          <div className="relative">
            <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-border transform md:-translate-x-1/2" />

            <div className="space-y-12">
              {currentTimeline.map((event, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: i % 2 === 0 ? -20 : 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className={`relative flex items-center ${i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}
                >
                  <div className={`w-full md:w-1/2 ${i % 2 === 0 ? 'md:pr-12 md:text-right' : 'md:pl-12'}`}>
                    <div className="bg-card border border-border rounded-2xl p-6 inline-block">
                      <div className="text-sm text-primary font-medium mb-1">{event.date}</div>
                      <h3 className="text-xl font-bold mb-2">{event.title}</h3>
                      <p className="text-muted text-sm">{event.description}</p>
                      <div className="mt-3 inline-flex items-center space-x-1 text-xs px-3 py-1 bg-primary/10 text-primary rounded-full">
                        <Clock size={12} />
                        <span>{event.status}</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="absolute left-4 md:left-1/2 transform -translate-x-1/2 h-4 w-4 bg-gradient-to-br from-primary to-secondary rounded-full border-4 border-background z-10" />
                  
                  <div className="w-full md:w-1/2" />
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
