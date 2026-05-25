"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { CheckCircle2, Sparkles, Layers, Heart, Zap, Palette, Home as HomeIcon, MapPin, Leaf, Bot, Network, Watch } from "lucide-react";
import { useLanguage } from "@/lib/i18n";

export default function Ecosystem() {
  const { language, t } = useLanguage();

  const propositions = language === "zh" 
    ? [
        {
          category: "时间革命",
          items: [
            { id: 1, title: "提升生活品质", description: "AI作为家庭照料者，建立类亲属关系，填补社会原子化真空", icon: Heart },
            { id: 2, title: "协同人类工作", description: "终结异化劳动，AI以一人企业形态，让个体从执行转向定义", icon: Zap },
            { id: 3, title: "辅助美学创作", description: "AI作为创作伙伴，挖掘深层精神，实现自传体实践艺术", icon: Palette },
          ],
        },
        {
          category: "空间重塑",
          items: [
            { id: 4, title: "居住空间升级", description: "让物理环境成为心境延伸，实现诗意栖居", icon: HomeIcon },
            { id: 5, title: "未来城市治理", description: "城市成为黑灯运行的精密仪器，实时优化交通与能源", icon: MapPin },
            { id: 6, title: "生态可持续和谐", description: "利用AI毫秒级精准控制碳排放，实现技术对自然的反哺", icon: Leaf },
          ],
        },
        {
          category: "本体延伸",
          items: [
            { id: 7, title: "未来具身智能伙伴", description: "探索与拥有躯体的AI建立伦理契约，重构社会关系", icon: Bot },
            { id: 8, title: "物理空间智能协同", description: "智能体通过协议实现零损耗自组织运行", icon: Network },
            { id: 9, title: "穿戴设备能力延展", description: "技术成为精神义肢，通过感官翻译改变主观世界体验", icon: Watch },
          ],
        },
      ]
    : [
        {
          category: "Time Revolution",
          items: [
            { id: 1, title: "Enhance Quality of Life", description: "AI as family caregiver, building quasi-kinship, filling social atomization vacuum", icon: Heart },
            { id: 2, title: "Collaborative Work", description: "End alienated labor, AI as one-person enterprise, shifting from execution to definition", icon: Zap },
            { id: 3, title: "Aesthetic Creation", description: "AI as creative partner, exploring deep spirit, realizing autobiographical practice art", icon: Palette },
          ],
        },
        {
          category: "Space Reshaping",
          items: [
            { id: 4, title: "Living Space Upgrade", description: "Let physical environment become extension of mind, achieving poetic dwelling", icon: HomeIcon },
            { id: 5, title: "Future Urban Governance", description: "Cities as precision instruments in lights-out mode, real-time optimization", icon: MapPin },
            { id: 6, title: "Ecological Sustainability", description: "Use AI millisecond-level precision to control carbon emissions", icon: Leaf },
          ],
        },
        {
          category: "Body Extension",
          items: [
            { id: 7, title: "Future Embodied AI Partners", description: "Explore ethical contracts with embodied AI, reconstructing social relationships", icon: Bot },
            { id: 8, title: "Physical Space Intelligent Collaboration", description: "Intelligent agents achieve zero-loss self-organized operation", icon: Network },
            { id: 9, title: "Wearable Device Capability Extension", description: "Technology as mental prosthesis, changing subjective experience", icon: Watch },
          ],
        },
      ];

  const cooperationModels = language === "zh"
    ? [
        { level: "全球独家总冠名", price: "400万", features: ["5个月全域覆盖", "独家掌握4000+项目BP", "加入评审主席团", "成为联盟副理事长单位"] },
        { level: "命题总决赛独家承办", price: "100万/命题", features: ["企业独家冠名命题", "定制赛题方向", "生态对接会", "创始人加入联盟理事会"] },
        { level: "技术基建独家合作", price: "100万", features: ["官方推荐技术底座", "所有参赛项目标注", "技术生态主旨演讲", "成为联席理事单位"] },
        { level: "产业赛题悬赏", price: "30万起", features: ["定制赛题悬赏", "获取全部参赛BP", "人才库共建", "独立VIP洽谈室"] },
      ]
    : [
        { level: "Global Exclusive Title Sponsor", price: "4M", features: ["5-month full coverage", "Exclusive access to 4000+ BPs", "Join review committee", "Become vice-chairman unit"] },
        { level: "Exclusive Proposition Sponsor", price: "1M/proposition", features: ["Enterprise exclusive title", "Custom proposition direction", "Ecosystem matching", "Founder joins council"] },
        { level: "Exclusive Tech Infrastructure", price: "1M", features: ["Official recommended tech stack", "All projects marked", "Tech keynote", "Become co-council member"] },
        { level: "Industry Proposition Award", price: "300K+", features: ["Custom proposition award", "Get all competition BPs", "Talent pool co-construction", "VIP room"] },
      ];

  return (
    <div className="min-h-screen pt-24 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              {t("ecosystemTitle")}
            </span>
          </h1>
          <p className="text-xl text-muted max-w-3xl mx-auto">{t("ecosystemSubtitle")}</p>
        </motion.div>

        <div className="mb-20">
          {propositions.map((category, catIndex) => (
            <div key={catIndex} className="mb-16">
              <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="mb-8">
                <div className="flex items-center space-x-3">
                  <div className="h-2 w-8 bg-gradient-to-r from-primary to-secondary rounded-full" />
                  <h2 className="text-2xl md:text-3xl font-bold">{category.category}</h2>
                </div>
              </motion.div>

              <div className="grid md:grid-cols-3 gap-6">
                {category.items.map((item, itemIndex) => (
                  <motion.div key={item.id} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: itemIndex * 0.1 }} className="group">
                    <div className="bg-card border border-border rounded-2xl p-6 hover:border-primary/50 transition-all h-full">
                      <div className="h-14 w-14 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                        <item.icon className="text-primary" size={28} />
                      </div>
                      <div className="text-sm text-muted mb-2">{t("newsAll")} {item.id}</div>
                      <h3 className="text-xl font-semibold mb-3">{item.title}</h3>
                      <p className="text-muted text-sm leading-relaxed">{item.description}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div>
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">{t("ecosystemCooperationTitle")}</h2>
            <p className="text-muted">{t("newsSubtitle")}</p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {cooperationModels.map((model, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="relative">
                <div className={`bg-card border border-border rounded-2xl p-6 h-full flex flex-col ${i === 0 ? 'border-primary/50 ring-1 ring-primary/30' : ''}`}>
                  {i === 0 && (
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                      <span className="px-4 py-1 bg-gradient-cyan-magenta text-white text-sm rounded-full font-medium">
                        {language === "zh" ? "最高级别" : "Top Tier"}
                      </span>
                    </div>
                  )}
                  <div className="mb-6">
                    <h3 className="text-xl font-bold mb-2">{model.level}</h3>
                    <div className="text-3xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">{model.price}</div>
                  </div>
                  <ul className="space-y-3 flex-1">
                    {model.features.map((feature, j) => (
                      <li key={j} className="flex items-start space-x-2">
                        <CheckCircle2 className="text-primary shrink-0 mt-0.5" size={18} />
                        <span className="text-muted text-sm">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <Link href="/members#join" className="mt-6 w-full py-3 border border-border rounded-xl font-medium hover:border-primary/50 hover:bg-primary/5 transition-all text-center block">
                    {t("newsReadMore")}
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mt-20">
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-primary/10 via-secondary/10 to-primary/10 p-1">
            <div className="bg-background rounded-[22px] p-8 md:p-12">
              <div className="grid md:grid-cols-3 gap-8">
                <div className="text-center">
                  <div className="h-16 w-16 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
                    <Sparkles className="text-primary" size={32} />
                  </div>
                  <h3 className="text-xl font-bold mb-2">{t("ecosystemValueEmpower")}</h3>
                  <p className="text-muted text-sm">
                    {language === "zh" ? "解决企业实际业务痛点，获取创新解决方案" : "Solve enterprise business pain points"}
                  </p>
                </div>
                <div className="text-center">
                  <div className="h-16 w-16 bg-secondary/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
                    <Layers className="text-secondary" size={32} />
                  </div>
                  <h3 className="text-xl font-bold mb-2">{t("ecosystemValueBuild")}</h3>
                  <p className="text-muted text-sm">
                    {language === "zh" ? "链接全球顶尖技术团队与人才，构建专属智能体生态" : "Connect with top global tech teams"}
                  </p>
                </div>
                <div className="text-center">
                  <div className="h-16 w-16 bg-gradient-cyan-magenta rounded-2xl flex items-center justify-center mx-auto mb-4">
                    <CheckCircle2 className="text-white" size={32} />
                  </div>
                  <h3 className="text-xl font-bold mb-2">{t("ecosystemValueBrand")}</h3>
                  <p className="text-muted text-sm">
                    {language === "zh" ? "利用大赛平台提升AI领域行业地位与全球影响力" : "Enhance AI industry status & global influence"}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
