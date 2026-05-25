"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";
import { ParticleBackground } from "@/components/animations/ParticleBackground";
import { Countdown } from "@/components/animations/Countdown";

export function Hero() {
  const targetDate = new Date("2026-06-15T00:00:00");

  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      <ParticleBackground />
      <div className="absolute inset-0 bg-grid" />
      <div className="absolute inset-0 bg-gradient-to-b from-background via-background/95 to-background" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center space-x-2 px-4 py-2 rounded-full bg-card border border-border mb-6">
              <Sparkles className="text-primary" size={16} />
              <span className="text-sm text-muted">构建全球AI生态第三极</span>
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6">
              <span className="block">泛亚太人工智能</span>
              <span className="bg-gradient-to-r from-primary via-white to-secondary bg-clip-text text-transparent">
                合作与发展联盟
              </span>
            </h1>
            <p className="text-lg text-muted max-w-xl mb-8">
              去中心化、安全合规、普惠发展，连接中国AI产业积淀与全球市场，
              打造世界级智能体生态平台
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href="/about"
                className="px-8 py-4 bg-gradient-cyan-magenta text-white rounded-full font-medium hover:opacity-90 transition-opacity inline-flex items-center justify-center space-x-2"
              >
                <span>了解联盟</span>
                <ArrowRight size={18} />
              </Link>
              <Link
                href="/events"
                className="px-8 py-4 border border-border rounded-full font-medium hover:border-primary/50 hover:bg-card/50 transition-all inline-flex items-center justify-center"
              >
                查看赛事
              </Link>
            </div>

            <div className="mt-12 grid grid-cols-3 gap-6 border-t border-border pt-8">
              <div>
                <div className="text-2xl font-bold text-primary">1800+</div>
                <div className="text-sm text-muted">智能体项目</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-secondary">30+</div>
                <div className="text-sm text-muted">龙头企业</div>
              </div>
              <div>
                <div className="text-2xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                  1亿
                </div>
                <div className="text-sm text-muted">专项基金</div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative"
          >
            <div className="relative">
              <div className="bg-card border border-border rounded-3xl p-8 relative overflow-hidden glow">
                <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
                <div className="relative space-y-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="text-sm text-muted">距离全球启动</div>
                      <div className="text-3xl font-bold">倒计时</div>
                    </div>
                    <div className="h-12 w-12 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
                      <span className="text-white font-bold text-xl">P</span>
                    </div>
                  </div>
                  <Countdown targetDate={targetDate} />
                  <div className="pt-4 border-t border-border">
                    <div className="text-sm text-muted mb-2">即将开始</div>
                    <div className="text-lg font-semibold">2026.06 · 香港数码港</div>
                  </div>
                </div>
              </div>

              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 3, repeat: Infinity }}
                className="absolute left-1/2 -translate-x-1/2 -top-6 bg-card border border-border rounded-2xl p-4 shadow-xl"
              >
                <div className="text-sm text-muted">AI Agent 2025</div>
                <div className="font-semibold">全球大赛</div>
              </motion.div>
              <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 4, repeat: Infinity, delay: 1 }}
                className="absolute -right-4 bottom-1/4 bg-card border border-border rounded-2xl p-4 shadow-xl"
              >
                <div className="text-sm text-muted">APEC</div>
                <div className="font-semibold">深圳·2026</div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
