"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { FileText, Search } from "lucide-react";
import { useState } from "react";
import { newsItems } from "@/data";
import { useLanguage } from "@/lib/i18n";

export default function News() {
  const { language, t } = useLanguage();
  const [activeCategory, setActiveCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");

  const currentNews = newsItems[language as keyof typeof newsItems];
  const categories = [
    { key: "all", zh: "全部", en: "All" },
    { key: "official", zh: "官方公告", en: "Official" },
    { key: "event", zh: "赛事活动", en: "Events" },
    { key: "media", zh: "媒体报道", en: "Media" },
    { key: "insight", zh: "行业洞察", en: "Insights" },
  ];

  const filteredNews = currentNews.filter((news) => {
    const matchesCategory = activeCategory === "all" ||
      (language === "zh" &&
        ((activeCategory === "official" && news.category === "官方公告") ||
          (activeCategory === "event" && news.category === "赛事活动") ||
          (activeCategory === "media" && news.category === "媒体报道") ||
          (activeCategory === "insight" && news.category === "行业洞察"))) ||
      (language === "en" &&
        ((activeCategory === "official" && news.category === "Official") ||
          (activeCategory === "event" && news.category === "Events") ||
          (activeCategory === "media" && news.category === "Media") ||
          (activeCategory === "insight" && news.category === "Insights")));

    const matchesSearch = searchQuery === "" ||
      news.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      news.excerpt.toLowerCase().includes(searchQuery.toLowerCase());

    return matchesCategory && matchesSearch;
  });

  return (
    <div className="min-h-screen pt-24 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              {t("newsTitle")}
            </span>
          </h1>
          <p className="text-xl text-muted max-w-2xl mx-auto">
            {t("newsSubtitle")}
          </p>
        </motion.div>

        {/* Search & Filter */}
        <div className="mb-12 space-y-6">
          {/* Search */}
          <div className="relative max-w-xl mx-auto">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-muted" size={20} />
            <input
              type="text"
              placeholder={t("newsSearchPlaceholder")}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-3 bg-card border border-border rounded-full focus:outline-none focus:border-primary/50 transition-all"
            />
          </div>

          {/* Categories */}
          <div className="flex flex-wrap justify-center gap-3">
            {categories.map((category) => (
              <button
                key={category.key}
                onClick={() => setActiveCategory(category.key)}
                className={`px-5 py-2 rounded-full text-sm font-medium transition-all ${
                  activeCategory === category.key
                    ? "bg-gradient-to-r from-primary to-secondary text-white"
                    : "bg-card border border-border text-muted hover:border-primary/50 hover:text-white"
                }`}
              >
                {language === "zh" ? category.zh : category.en}
              </button>
            ))}
          </div>
        </div>

        {/* News Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredNews.map((news, index) => (
            <motion.article
              key={news.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="group"
            >
              <div className="bg-card border border-border rounded-2xl overflow-hidden hover:border-primary/50 transition-all group-hover:-translate-y-1 duration-300">
                <div className="aspect-video bg-gradient-to-br from-primary/20 to-secondary/20 relative">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <FileText className="text-muted opacity-30" size={48} />
                  </div>
                </div>
                <div className="p-6">
                  <div className="flex items-center space-x-3 mb-3">
                    <span className="px-3 py-1 text-xs font-medium bg-primary/10 text-primary rounded-full">
                      {news.category}
                    </span>
                    <span className="text-xs text-muted">{news.date}</span>
                  </div>
                  <h3 className="text-lg font-semibold mb-2 group-hover:text-primary transition-colors">
                    {news.title}
                  </h3>
                  <p className="text-muted text-sm line-clamp-2 mb-4">
                    {news.excerpt}
                  </p>
                  <Link
                    href={`/news/${news.id}`}
                    className="inline-flex items-center space-x-2 text-primary hover:space-x-3 transition-all"
                  >
                    <span className="text-sm font-medium">{t("newsReadMore")}</span>
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </Link>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        {filteredNews.length === 0 && (
          <div className="text-center py-20">
            <p className="text-muted text-lg">
              {language === "zh" ? "没有找到相关新闻" : "No news found"}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
