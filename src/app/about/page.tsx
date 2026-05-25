"use client";

import { motion } from "framer-motion";
import { Users, Globe, Shield, Target, ChevronRight, Building2, Award } from "lucide-react";

export default function About() {
  return (
    <div className="min-h-screen pt-24 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Hero */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              关于联盟
            </span>
          </h1>
          <p className="text-xl text-muted max-w-3xl mx-auto">
            构建去中心化、安全合规、普惠发展的全球AI生态第三极
          </p>
        </motion.div>

        {/* Mission & Vision */}
        <div className="grid md:grid-cols-2 gap-12 mb-20">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-card border border-border rounded-3xl p-8"
          >
            <div className="h-14 w-14 bg-gradient-to-br from-primary to-secondary rounded-2xl flex items-center justify-center mb-6">
              <Target className="text-white" size={28} />
            </div>
            <h2 className="text-2xl font-bold mb-4">使命</h2>
            <p className="text-muted leading-relaxed">
              在全球算力霸权转向生态主权博弈的背景下，依托香港的国际化优势和中国的产业积淀，
              打造连接中国AI产业与全球市场的信任锚点，成为输出AI治理东方方案的规则制定者。
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-card border border-border rounded-3xl p-8"
          >
            <div className="h-14 w-14 bg-gradient-to-br from-secondary to-primary rounded-2xl flex items-center justify-center mb-6">
              <Globe className="text-white" size={28} />
            </div>
            <h2 className="text-2xl font-bold mb-4">愿景</h2>
            <p className="text-muted leading-relaxed">
              3年内主导制定5项国际AI互联标准（智能座舱、工业机器人、跨境金融），
              利用香港18C章程每年辅导10家成员在港上市，汇聚全球Top 1%科学家发布产业白皮书，
              在河套深港科技创新合作区建立AI跨境数据与伦理沙盒。
            </p>
          </motion.div>
        </div>

        {/* Core Values */}
        <div className="mb-20">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl font-bold text-center mb-12"
          >
            核心定位
          </motion.h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: Shield,
                title: "去中心化",
                desc: "建立多方参与的治理结构，避免单一主体控制"
              },
              {
                icon: Globe,
                title: "安全合规",
                desc: "依托香港法治优势，探索AI跨境数据治理"
              },
              {
                icon: Users,
                title: "普惠发展",
                desc: "让AI技术红利惠及更多国家和地区"
              }
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-card border border-border rounded-2xl p-6 hover:border-primary/50 transition-all"
              >
                <div className="h-12 w-12 bg-primary/10 rounded-xl flex items-center justify-center mb-4">
                  <item.icon className="text-primary" size={24} />
                </div>
                <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
                <p className="text-muted text-sm">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Governance Structure */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl font-bold text-center mb-12">治理架构</h2>
          <div className="bg-card border border-border rounded-3xl p-8">
            <div className="space-y-8">
              {/* Council */}
              <div className="flex flex-col md:flex-row gap-6 items-center">
                <div className="flex-shrink-0">
                  <div className="h-20 w-20 bg-gradient-to-br from-primary to-secondary rounded-2xl flex items-center justify-center">
                    <Award className="text-white" size={32} />
                  </div>
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-bold mb-2">理事会</h3>
                  <p className="text-muted">最高决策机构，由龙头科技企业CEO及国际代表组成</p>
                </div>
              </div>

              <div className="h-px bg-border mx-10" />

              {/* Advisory */}
              <div className="flex flex-col md:flex-row gap-6 items-center">
                <div className="flex-shrink-0">
                  <div className="h-20 w-20 bg-gradient-to-br from-secondary to-primary rounded-2xl flex items-center justify-center">
                    <Users className="text-white" size={32} />
                  </div>
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-bold mb-2">顾问委员会</h3>
                  <p className="text-muted">由全球顶尖科学家及政策专家组成，提供战略咨询</p>
                </div>
              </div>

              <div className="h-px bg-border mx-10" />

              {/* Secretariat */}
              <div className="flex flex-col md:flex-row gap-6 items-center">
                <div className="flex-shrink-0">
                  <div className="h-20 w-20 bg-gradient-to-br from-primary via-white to-secondary rounded-2xl flex items-center justify-center">
                    <Building2 className="text-primary" size={32} />
                  </div>
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-bold mb-2">秘书处</h3>
                  <p className="text-muted">常设执行机构，总部设于香港，下设深港联合办公室及九大专业委员会</p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Core Assets */}
        <div className="mt-20">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl font-bold text-center mb-12"
          >
            三大核心资产
          </motion.h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "数据底座",
                desc: "全球最大的智能体资产蓄水池，已实名聚合全球1800+前沿智能体项目"
              },
              {
                title: "制度保障",
                desc: "深港双轮驱动，香港财政司、创新科技及工业局、数码港高度支持"
              },
              {
                title: "领袖网络",
                desc: "学术界泰斗（沈向洋、李泽湘、吴恩达）及科技巨头领袖齐聚"
              }
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-card to-background border border-border p-8"
              >
                <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-primary/10 to-secondary/10 rounded-full blur-2xl" />
                <div className="relative">
                  <div className="text-4xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent mb-4">
                    0{i + 1}
                  </div>
                  <h3 className="text-xl font-semibold mb-3">{item.title}</h3>
                  <p className="text-muted text-sm">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
