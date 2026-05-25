"use client";

import { createContext, useContext, useState, ReactNode } from "react";

type Language = "zh" | "en";

interface Translations {
  [key: string]: {
    [key: string]: string;
  };
}

const translations: Translations = {
  zh: {
    navHome: "首页",
    navAbout: "联盟介绍",
    navEcosystem: "生态业务",
    navEvents: "赛事活动",
    navMembers: "成员单位",
    navNews: "新闻中心",
    navJoin: "加入联盟",
    navContact: "联系我们",
    heroTitle: "泛亚太人工智能",
    heroSubtitle: "合作与发展联盟",
    heroDescription: "去中心化、安全合规、普惠发展，连接中国AI产业积淀与全球市场，打造世界级智能体生态平台",
    heroLearnMore: "了解联盟",
    heroViewEvents: "查看赛事",
    statsProjects: "智能体项目",
    statsEnterprises: "龙头企业",
    statsFund: "专项基金",
    statsCommittees: "专业委员会",
    eventSpotlight: "赛事聚焦",
    eventDescription: "汇聚全球顶尖AI力量，打造世界级智能体竞赛与合作平台",
    newsSection: "新闻动态",
    newsSubtitle: "最新联盟资讯、赛事进展、行业洞察",
    newsViewAll: "查看全部",
    newsReadMore: "阅读全文",
    ctaTitle: "加入全球AI生态第三极",
    ctaDescription: "成为联盟成员，共享技术资源、产业机遇与全球网络",
    ctaJoin: "加入联盟",
    ctaLearnEcosystem: "了解生态",
    aboutTitle: "关于联盟",
    aboutSubtitle: "构建去中心化、安全合规、普惠发展的全球AI生态第三极",
    aboutMissionTitle: "使命",
    aboutVisionTitle: "愿景",
    aboutStructureTitle: "治理架构",
    aboutCoreTitle: "核心资产",
    aboutDataTitle: "数据底座",
    aboutPolicyTitle: "制度保障",
    aboutNetworkTitle: "领袖网络",
    ecosystemTitle: "生态业务",
    ecosystemSubtitle: "赛事+平台+联盟三位一体，九大命题引领AI未来",
    ecosystemTimeRevolution: "时间革命",
    ecosystemSpaceReshaping: "空间重塑",
    ecosystemBodyExtension: "本体延伸",
    ecosystemCooperationTitle: "合作模式",
    ecosystemValueTitle: "价值主张",
    ecosystemValueEmpower: "产业赋能",
    ecosystemValueBuild: "生态构建",
    ecosystemValueBrand: "品牌升维",
    eventsTitle: "赛事活动",
    eventsSubtitle: "AI Agent 2025全球智能体大赛 & 全球智能体生态峰会",
    eventsTournament: "AI Agent 2025",
    eventsTournamentSubtitle: "第二轮巡回赛",
    eventsSummit: "全球智能体生态峰会",
    eventsSummitSubtitle: "2026深圳APEC先导会议",
    eventsTimelineTitle: "赛事时间线",
    eventsRegister: "立即报名",
    eventsLearnMore: "了解更多",
    membersTitle: "成员单位",
    membersSubtitle: "汇聚全球顶尖AI力量，共建智能体生态",
    membersInitiators: "核心发起人",
    membersJoinTitle: "加入联盟",
    membersJoinDescription: "成为泛亚太人工智能合作与发展联盟成员，共享技术资源、产业机遇与全球网络。共同参与制定国际AI互联标准，探索AI跨境数据治理，推动智能体生态发展。",
    membersFormOrg: "机构名称",
    membersFormContact: "联系人",
    membersFormPhone: "联系电话",
    membersFormEmail: "电子邮箱",
    membersFormDesc: "机构简介",
    membersFormSubmit: "提交申请",
    membersFormSuccess: "申请已提交！",
    membersFormSuccessDesc: "我们会尽快与您取得联系",
    newsTitle: "新闻中心",
    newsSubtitle: "最新联盟资讯、赛事进展、行业洞察",
    newsAll: "全部",
    newsOfficial: "官方公告",
    newsEvent: "赛事活动",
    newsMedia: "媒体报道",
    newsInsight: "行业洞察",
    newsSearchPlaceholder: "搜索新闻...",
    newsDetailBack: "返回新闻列表",
    newsDetailMore: "查看更多新闻",
    newsDetailShare: "分享",
    footerQuickLinks: "快速链接",
    footerResources: "资源中心",
    footerContact: "联系我们",
    footerAddress: "中国·深圳 河套深港科技创新合作区",
    footerCopyright: "© 2026 泛亚太人工智能合作与发展联盟。保留所有权利。",
    footerPrivacy: "隐私政策",
    footerTerms: "使用条款",
    countdownToLaunch: "距离全球启动",
    countdownDays: "天",
    countdownHours: "时",
    countdownMinutes: "分",
    countdownSeconds: "秒",
    upcoming: "即将开始",
  },
  en: {
    navHome: "Home",
    navAbout: "About",
    navEcosystem: "Ecosystem",
    navEvents: "Events",
    navMembers: "Members",
    navNews: "News",
    navJoin: "Join Us",
    navContact: "Contact",
    heroTitle: "Pan-Asia Pacific AI",
    heroSubtitle: "Cooperation & Development Alliance",
    heroDescription: "Decentralized, secure & compliant, inclusive development, connecting China's AI industry with global markets, building a world-class intelligent agent ecosystem",
    heroLearnMore: "Learn More",
    heroViewEvents: "View Events",
    statsProjects: "Agent Projects",
    statsEnterprises: "Leading Enterprises",
    statsFund: "Special Fund",
    statsCommittees: "Committees",
    eventSpotlight: "Event Spotlight",
    eventDescription: "Gathering global top AI talents, building world-class intelligent agent competition & collaboration platform",
    newsSection: "News & Updates",
    newsSubtitle: "Latest alliance news, event progress, industry insights",
    newsViewAll: "View All",
    newsReadMore: "Read More",
    ctaTitle: "Join the Global AI Ecosystem",
    ctaDescription: "Become an alliance member, share technical resources, industrial opportunities & global network",
    ctaJoin: "Join Alliance",
    ctaLearnEcosystem: "Learn Ecosystem",
    aboutTitle: "About Alliance",
    aboutSubtitle: "Building a decentralized, secure & compliant, inclusive global AI ecosystem third pole",
    aboutMissionTitle: "Mission",
    aboutVisionTitle: "Vision",
    aboutStructureTitle: "Governance",
    aboutCoreTitle: "Core Assets",
    aboutDataTitle: "Data Foundation",
    aboutPolicyTitle: "Policy Assurance",
    aboutNetworkTitle: "Leader Network",
    ecosystemTitle: "Ecosystem",
    ecosystemSubtitle: "Competition + Platform + Alliance, 9 propositions leading AI future",
    ecosystemTimeRevolution: "Time Revolution",
    ecosystemSpaceReshaping: "Space Reshaping",
    ecosystemBodyExtension: "Body Extension",
    ecosystemCooperationTitle: "Cooperation Models",
    ecosystemValueTitle: "Value Proposition",
    ecosystemValueEmpower: "Industry Empowerment",
    ecosystemValueBuild: "Ecosystem Building",
    ecosystemValueBrand: "Brand Elevation",
    eventsTitle: "Events",
    eventsSubtitle: "AI Agent 2025 Global Competition & Global AI Agent Ecosystem Summit",
    eventsTournament: "AI Agent 2025",
    eventsTournamentSubtitle: "2nd Round Tournament",
    eventsSummit: "Global AI Agent Ecosystem Summit",
    eventsSummitSubtitle: "2026 Shenzhen APEC Pre-Conference",
    eventsTimelineTitle: "Event Timeline",
    eventsRegister: "Register Now",
    eventsLearnMore: "Learn More",
    membersTitle: "Members",
    membersSubtitle: "Gathering global top AI talents, co-building intelligent agent ecosystem",
    membersInitiators: "Core Initiators",
    membersJoinTitle: "Join Alliance",
    membersJoinDescription: "Become a member of Pan-Asia Pacific AI Cooperation & Development Alliance, share technical resources, industrial opportunities & global network. Join in setting international AI interconnection standards, exploring cross-border AI data governance, and promoting intelligent agent ecosystem development.",
    membersFormOrg: "Organization Name",
    membersFormContact: "Contact Person",
    membersFormPhone: "Phone Number",
    membersFormEmail: "Email Address",
    membersFormDesc: "Organization Description",
    membersFormSubmit: "Submit Application",
    membersFormSuccess: "Application Submitted!",
    membersFormSuccessDesc: "We will contact you soon",
    newsTitle: "News Center",
    newsSubtitle: "Latest alliance news, event progress, industry insights",
    newsAll: "All",
    newsOfficial: "Official",
    newsEvent: "Events",
    newsMedia: "Media",
    newsInsight: "Insights",
    newsSearchPlaceholder: "Search news...",
    newsDetailBack: "Back to News",
    newsDetailMore: "More News",
    newsDetailShare: "Share",
    footerQuickLinks: "Quick Links",
    footerResources: "Resources",
    footerContact: "Contact Us",
    footerAddress: "Shenzhen-Hong Kong Innovation & Technology Cooperation Zone, Shenzhen, China",
    footerCopyright: "© 2026 Pan-Asia Pacific AI Cooperation & Development Alliance. All rights reserved.",
    footerPrivacy: "Privacy Policy",
    footerTerms: "Terms of Service",
    countdownToLaunch: "To Global Launch",
    countdownDays: "Days",
    countdownHours: "Hours",
    countdownMinutes: "Minutes",
    countdownSeconds: "Seconds",
    upcoming: "Coming Soon",
  },
};

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>("zh");

  const t = (key: string): string => {
    return translations[language][key] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
}
