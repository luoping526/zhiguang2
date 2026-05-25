"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowLeft, Calendar, Share2, FileText, ChevronRight, ExternalLink } from "lucide-react";
import { newsItems } from "@/data";
import { useLanguage } from "@/lib/i18n";

// Read the MD files content for news detail
const allianceContent = `
## 泛亚太人工智能合作与发展联盟

我们的使命是构建去中心化、安全合规、普惠发展的全球AI生态第三极。联盟总部位于香港，在河套深港科技创新合作区设有深港联合办公室。

### 使命与愿景
- **使命**：连接中国AI产业积淀与全球市场，提供信任数据底座、制度保障、全球领袖网络
- **愿景**：成为全球AI产业的第三极，推动AI技术的普惠发展

### 治理架构
- **决策单位**：全球理事会（企业、高校、机构代表）
- **执行单位**：全球秘书处
- **专业委员会**：技术、伦理、安全、投资

### 核心资产
1. **数据底座**：合规跨境数据流通基础设施
2. **制度保障**：政策、标准、法律的制定权和话语权
3. **全球领袖网络**：全球顶尖科学家与企业家联盟
`;

const tournamentContent = `
## AI Agent 2025 第二轮巡回赛

### 赛事亮点
- **首轮成果**：1150+团队报名，462个项目入围，119强线下巅峰赛
- **赛程创新**：以人类社会九大命题重构赛程
- **生态共创**：邀请企业成为命题官与共建者

### 九大命题
1. **时间革命**：提升生活品质、协同人类工作、辅助美学创作
2. **空间重塑**：居住空间升级、未来城市治理、生态可持续和谐
3. **本体延伸**：未来具身智能伙伴、物理空间智能协同、穿戴设备能力延展

### 参赛福利
- **资本助力**：大赛合作基金直投
- **技术资源**：AI大模型与工具链支持
- **生态对接**：大企业真实业务场景合作
`;

const summitContent = `
## 全球智能体生态峰会

作为APEC先导会议，峰会将于2026年8月10-11日在深圳举办。

### 峰会亮点
- **600+定邀嘉宾**：全球顶尖科学家、企业家、投资人
- **5000+入场人员**：行业从业者与爱好者
- **5000㎡嘉年华展区**：300+全球智能体前沿项目
- **600+投资机构**：超新星路演会
- **产业闭门会**：精准对接合作

### 活动议程
1. **主论坛**：全球知名科学家报告、CEO演讲、圆桌论坛
2. **嘉年华**：80+AI基建、硬件、垂直产业龙头
3. **路演会**：从1800+项目资源库中甄选出的优秀项目
`;

const businessContent = `
## 产业生态合作

### 合作模式
我们提供多层次的合作方案，助力企业参与全球AI生态建设。

1. **全球独家总冠名**（400万）
   - 5个月全域覆盖
   - 独家掌握4000+项目BP
   - 加入评审主席团
   - 成为联盟副理事长单位

2. **命题总决赛独家承办**（100万/命题）
   - 企业独家冠名命题
   - 定制赛题方向
   - 生态对接会
   - 创始人加入联盟理事会

3. **技术基建独家合作**（100万）
   - 官方推荐技术底座
   - 所有参赛项目标注
   - 技术生态主旨演讲
   - 成为联席理事单位

4. **产业赛题悬赏**（30万起）
   - 定制赛题悬赏
   - 获取全部参赛BP
   - 人才库共建
   - 独立VIP洽谈室
`;

const getExtendedContent = (id: number, language: string) => {
  if (language === "zh") {
    switch (id) {
      case 1:
        return allianceContent;
      case 2:
        return tournamentContent;
      case 3:
        return summitContent;
      case 4:
      case 5:
      case 6:
        return businessContent;
      default:
        return "";
    }
  } else {
    // English content (simplified)
    return `
## Detailed Content

This section contains comprehensive information about the news item, sourced from our official documentation. For more details, please contact us directly.

### Key Highlights
- Comprehensive coverage of the topic
- Insights from industry leaders
- Actionable information for stakeholders
`;
  }
};

export default function NewsDetail({ params }: { params: { id: string } }) {
  const { language, t } = useLanguage();
  const newsId = parseInt(params.id);
  const currentNews = newsItems[language as keyof typeof newsItems];
  const news = currentNews.find((item) => item.id === newsId);

  if (!news) {
    return (
      <div className="min-h-screen pt-24 pb-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-2xl font-bold mb-4">
            {language === "zh" ? "新闻未找到" : "News not found"}
          </h1>
          <Link href="/news" className="text-primary hover:underline">
            {t("newsDetailBack")}
          </Link>
        </div>
      </div>
    );
  }

  const extendedContent = getExtendedContent(newsId, language);

  return (
    <div className="min-h-screen pt-24 pb-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          {/* Back button */}
          <Link
            href="/news"
            className="inline-flex items-center space-x-2 text-muted hover:text-white mb-8 transition-colors"
          >
            <ArrowLeft size={20} />
            <span>{t("newsDetailBack")}</span>
          </Link>

          <article>
            {/* Metadata */}
            <div className="flex items-center space-x-3 mb-4">
              <span className="px-3 py-1 text-xs font-medium bg-primary/10 text-primary rounded-full">
                {news.category}
              </span>
              <span className="text-sm text-muted flex items-center space-x-1">
                <Calendar size={14} />
                <span>{news.date}</span>
              </span>
            </div>

            {/* Title */}
            <h1 className="text-3xl md:text-4xl font-bold mb-8">
              {news.title}
            </h1>

            {/* Featured image */}
            <div className="aspect-video bg-gradient-to-br from-primary/20 to-secondary/20 rounded-2xl mb-8 flex items-center justify-center">
              <FileText className="text-muted opacity-30" size={64} />
            </div>

            {/* Main content */}
            <div className="prose prose-invert max-w-none">
              {/* Excerpt */}
              <p className="text-muted text-lg leading-relaxed mb-8">
                {news.excerpt}
              </p>

              {/* Full content from news data */}
              <div className="space-y-6 text-muted">
                <p>{news.fullContent}</p>
              </div>

              {/* Extended content from MD files */}
              {extendedContent && (
                <div className="mt-12 pt-8 border-t border-border">
                  <div className="bg-card/50 border border-border rounded-2xl p-8">
                    <h2 className="text-2xl font-bold mb-6 flex items-center">
                      <FileText size={24} className="mr-2 text-primary" />
                      {language === "zh" ? "详细文档" : "Detailed Documentation"}
                    </h2>
                    <div className="whitespace-pre-line text-muted">
                      {extendedContent}
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Footer actions */}
            <div className="mt-12 pt-8 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-4">
              <Link
                href="/news"
                className="px-6 py-3 border border-border rounded-full text-sm font-medium hover:border-primary/50 transition-colors flex items-center space-x-2"
              >
                <ArrowLeft size={16} />
                <span>{t("newsDetailMore")}</span>
              </Link>

              <div className="flex items-center space-x-4">
                <button className="flex items-center space-x-2 text-muted hover:text-white transition-colors">
                  <Share2 size={20} />
                  <span>{t("newsDetailShare")}</span>
                </button>

                <div className="flex items-center space-x-2">
                  <span className="text-sm text-muted">{language === "zh" ? "相关文档" : "Related Docs"}:</span>
                  <div className="flex items-center space-x-2">
                    <span className="px-3 py-1 bg-card border border-border rounded-full text-xs text-muted hover:border-primary/50 cursor-pointer transition-colors">
                      PDF
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Related news */}
            <div className="mt-16">
              <h3 className="text-xl font-bold mb-6">
                {language === "zh" ? "相关新闻" : "Related News"}
              </h3>
              <div className="grid md:grid-cols-2 gap-6">
                {currentNews
                  .filter((item) => item.id !== newsId)
                  .slice(0, 2)
                  .map((item) => (
                    <Link key={item.id} href={`/news/${item.id}`} className="group">
                      <div className="bg-card border border-border rounded-xl p-5 hover:border-primary/50 transition-all">
                        <div className="flex items-center space-x-2 mb-2">
                          <span className="px-2 py-0.5 text-xs bg-primary/10 text-primary rounded">
                            {item.category}
                          </span>
                          <span className="text-xs text-muted">{item.date}</span>
                        </div>
                        <h4 className="font-semibold mb-1 group-hover:text-primary transition-colors">
                          {item.title}
                        </h4>
                        <p className="text-sm text-muted line-clamp-2">{item.excerpt}</p>
                      </div>
                    </Link>
                  ))}
              </div>
            </div>
          </article>
        </motion.div>
      </div>
    </div>
  );
}
