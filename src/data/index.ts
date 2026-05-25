import {
  Home,
  Users,
  Globe,
  Trophy,
  FileText,
  Clock,
  Building2,
  Sparkles,
  Cpu,
  Zap,
  Layers,
  Heart,
  Palette,
  Home as HomeIcon,
  MapPin,
  Leaf,
  Bot,
  Network,
  Watch,
} from "lucide-react";

export const stats = [
  { number: 1800, labelKey: "statsProjects", suffix: "+" },
  { number: 30, labelKey: "statsEnterprises", suffix: "+" },
  { number: 1, labelKey: "statsFund", suffix: "亿" },
  { number: 9, labelKey: "statsCommittees", suffix: "" },
];

export const corePropositions = {
  zh: [
    {
      category: "时间革命",
      items: [
        {
          id: 1,
          title: "提升生活品质",
          description: "AI作为家庭照料者，建立类亲属关系，填补社会原子化真空",
          icon: Heart,
        },
        {
          id: 2,
          title: "协同人类工作",
          description: "终结异化劳动，AI以一人企业形态，让个体从执行转向定义",
          icon: Zap,
        },
        {
          id: 3,
          title: "辅助美学创作",
          description: "AI作为创作伙伴，挖掘深层精神，实现自传体实践艺术",
          icon: Palette,
        },
      ],
    },
    {
      category: "空间重塑",
      items: [
        {
          id: 4,
          title: "居住空间升级",
          description: "让物理环境成为心境延伸，实现诗意栖居",
          icon: HomeIcon,
        },
        {
          id: 5,
          title: "未来城市治理",
          description: "城市成为黑灯运行的精密仪器，实时优化交通与能源",
          icon: MapPin,
        },
        {
          id: 6,
          title: "生态可持续和谐",
          description: "利用AI毫秒级精准控制碳排放，实现技术对自然的反哺",
          icon: Leaf,
        },
      ],
    },
    {
      category: "本体延伸",
      items: [
        {
          id: 7,
          title: "未来具身智能伙伴",
          description: "探索与拥有躯体的AI建立伦理契约，重构社会关系",
          icon: Bot,
        },
        {
          id: 8,
          title: "物理空间智能协同",
          description: "智能体通过协议实现零损耗自组织运行",
          icon: Network,
        },
        {
          id: 9,
          title: "穿戴设备能力延展",
          description: "技术成为精神义肢，通过感官翻译改变主观世界体验",
          icon: Watch,
        },
      ],
    },
  ],
  en: [
    {
      category: "Time Revolution",
      items: [
        {
          id: 1,
          title: "Enhance Quality of Life",
          description: "AI as family caregiver, building quasi-kinship, filling social atomization vacuum",
          icon: Heart,
        },
        {
          id: 2,
          title: "Collaborative Work",
          description: "End alienated labor, AI as one-person enterprise, shifting from execution to definition",
          icon: Zap,
        },
        {
          id: 3,
          title: "Aesthetic Creation",
          description: "AI as creative partner, exploring deep spirit, realizing autobiographical practice art",
          icon: Palette,
        },
      ],
    },
    {
      category: "Space Reshaping",
      items: [
        {
          id: 4,
          title: "Living Space Upgrade",
          description: "Let physical environment become extension of mind, achieving poetic dwelling",
          icon: HomeIcon,
        },
        {
          id: 5,
          title: "Future Urban Governance",
          description: "Cities as precision instruments in lights-out mode, real-time optimization of transport & energy",
          icon: MapPin,
        },
        {
          id: 6,
          title: "Ecological Sustainability",
          description: "Use AI millisecond-level precision to control carbon emissions, realizing tech's feedback to nature",
          icon: Leaf,
        },
      ],
    },
    {
      category: "Body Extension",
      items: [
        {
          id: 7,
          title: "Future Embodied AI Partners",
          description: "Explore ethical contracts with embodied AI, reconstructing social relationships",
          icon: Bot,
        },
        {
          id: 8,
          title: "Physical Space Intelligent Collaboration",
          description: "Intelligent agents achieve zero-loss self-organized operation through protocols",
          icon: Network,
        },
        {
          id: 9,
          title: "Wearable Device Capability Extension",
          description: "Technology as mental prosthesis, changing subjective world experience through sensory translation",
          icon: Watch,
        },
      ],
    },
  ],
};

export const partners = {
  zh: [
    { name: "学术界", count: 20, members: ["沈向洋", "李泽湘", "吴恩达", "倪明选"] },
    { name: "AI基建", count: 15, members: ["华为", "百度", "阿里", "腾讯", "腾讯云"] },
    { name: "硬件终端", count: 10, members: ["宇树科技", "强脑科技", "地平线", "优必选"] },
    { name: "产业龙头", count: 12, members: ["字节跳动", "美团", "京东", "小米"] },
  ],
  en: [
    { name: "Academia", count: 20, members: ["Harry Shum", "Zexiang Li", "Andrew Ng", "Mingxuan Ni"] },
    { name: "AI Infrastructure", count: 15, members: ["Huawei", "Baidu", "Alibaba", "Tencent", "Tencent Cloud"] },
    { name: "Hardware", count: 10, members: ["Unitree", "BrainCo", "Horizon Robotics", "UBTECH"] },
    { name: "Industry Leaders", count: 12, members: ["ByteDance", "Meituan", "JD.com", "Xiaomi"] },
  ],
};

export const timelineEvents = {
  zh: [
    { date: "2026.06", title: "全球启动仪式", description: "香港数码港盛大开幕", status: "即将开始" },
    { date: "2026.08", title: "全球智能体生态峰会", description: "深圳 APEC 先导会议", status: "即将开始" },
    { date: "2026.09", title: "积分赛收官", description: "公布晋级名单", status: "即将开始" },
    { date: "2026.10", title: "总决赛巅峰盛典", description: "第二轮巡回赛", status: "即将开始" },
  ],
  en: [
    { date: "2026.06", title: "Global Launch", description: "Grand opening at Cyberport Hong Kong", status: "Coming Soon" },
    { date: "2026.08", title: "Global AI Agent Ecosystem Summit", description: "Shenzhen APEC Pre-Conference", status: "Coming Soon" },
    { date: "2026.09", title: "Points Competition End", description: "Announcing finalists", status: "Coming Soon" },
    { date: "2026.10", title: "Grand Finals", description: "2nd Round Tournament", status: "Coming Soon" },
  ],
};

export const newsItems = {
  zh: [
    {
      id: 1,
      title: "泛亚太人工智能合作与发展联盟正式成立",
      excerpt: "汇聚全球顶尖AI力量，构建去中心化、安全合规、普惠发展的全球AI生态第三极",
      date: "2026-05-20",
      category: "官方公告",
      fullContent: "泛亚太人工智能合作与发展联盟（P.A.N.D.A.）于今日正式成立，汇聚全球顶尖AI力量，共同构建去中心化、安全合规、普惠发展的全球AI生态第三极。联盟总部位于香港，在河套深港科技创新合作区设有深港联合办公室。",
    },
    {
      id: 2,
      title: "AI Agent 2025 第二轮巡回赛正式启动",
      excerpt: "以人类社会九大命题重构赛程，邀请企业成为命题官与共建者",
      date: "2026-05-15",
      category: "赛事活动",
      fullContent: "AI Agent 2025第二轮巡回赛正式启动！本次赛事以人类社会九大命题重构赛程，邀请企业成为命题官与共建者。首轮已吸引全球1150支团队报名，462个项目入围选拔，119强进入线下巅峰赛。",
    },
    {
      id: 3,
      title: "全球智能体生态峰会定于2026年8月深圳举办",
      excerpt: "作为 APEC 先导会议，600+定邀嘉宾与5000+入场人员",
      date: "2026-05-10",
      category: "媒体报道",
      fullContent: "全球智能体生态峰会定于2026年8月10-11日在深圳举办，作为APEC先导会议，峰会将汇聚600+定邀嘉宾、5000+入场人员、5000㎡嘉年华展区、超新星路演会、产业闭门会等精彩内容。",
    },
    {
      id: 4,
      title: "首届产业生态合作论坛圆满举办",
      excerpt: "30+龙头企业参与，达成多项合作意向",
      date: "2026-05-05",
      category: "行业洞察",
      fullContent: "首届产业生态合作论坛于日前圆满举办，30+龙头企业参与，达成多项合作意向，共同探讨智能体生态发展之路。",
    },
    {
      id: 5,
      title: "中国智能体产业发展白皮书发布",
      excerpt: "全面解析行业现状与未来趋势",
      date: "2026-04-28",
      category: "官方公告",
      fullContent: "联盟联合发布《中国智能体产业发展白皮书》，全面解析行业现状与未来趋势，为产业发展提供重要参考。",
    },
    {
      id: 6,
      title: "联盟与多家国际机构达成战略合作",
      excerpt: "拓展全球合作网络，推动AI技术交流",
      date: "2026-04-20",
      category: "媒体报道",
      fullContent: "泛亚太人工智能合作与发展联盟与多家国际知名AI机构签署战略合作协议，共同推动全球AI生态发展。",
    },
  ],
  en: [
    {
      id: 1,
      title: "Pan-Asia Pacific AI Cooperation & Development Alliance Officially Established",
      excerpt: "Gathering global top AI talents, building a decentralized, secure & compliant, inclusive global AI ecosystem third pole",
      date: "2026-05-20",
      category: "Official",
      fullContent: "Pan-Asia Pacific AI Cooperation & Development Alliance (P.A.N.D.A.) is officially established today, gathering global top AI talents to build a decentralized, secure & compliant, inclusive global AI ecosystem third pole. Headquarters in Hong Kong, with Shenzhen-Hong Kong Joint Office in Shenzhen-Hong Kong Innovation & Technology Cooperation Zone.",
    },
    {
      id: 2,
      title: "AI Agent 2025 2nd Round Tournament Officially Launched",
      excerpt: "Restructuring competition with 9 human society propositions, inviting enterprises as proposition owners & co-builders",
      date: "2026-05-15",
      category: "Events",
      fullContent: "AI Agent 2025 2nd Round Tournament officially launched! This competition restructures the competition with 9 human society propositions, inviting enterprises as proposition owners & co-builders. First round attracted 1150+ global teams, 462 projects selected, 119 finalists in offline peak competition.",
    },
    {
      id: 3,
      title: "Global AI Agent Ecosystem Summit to be held in Shenzhen August 2026",
      excerpt: "As APEC pre-conference, 600+ invited guests & 5000+ attendees",
      date: "2026-05-10",
      category: "Media",
      fullContent: "Global AI Agent Ecosystem Summit to be held in Shenzhen on August 10-11, 2026. As APEC pre-conference, summit will gather 600+ invited guests, 5000+ attendees, 5000㎡ carnival exhibition area, supernova roadshow, industry closed-door meetings and more.",
    },
    {
      id: 4,
      title: "First Industry Ecosystem Cooperation Forum Successfully Held",
      excerpt: "30+ leading enterprises participated, multiple cooperation intentions reached",
      date: "2026-05-05",
      category: "Insights",
      fullContent: "First Industry Ecosystem Cooperation Forum successfully held recently, 30+ leading enterprises participated, multiple cooperation intentions reached, jointly exploring intelligent agent ecosystem development.",
    },
    {
      id: 5,
      title: "China Intelligent Agent Industry Development White Paper Released",
      excerpt: "Comprehensive analysis of industry status and future trends",
      date: "2026-04-28",
      category: "Official",
      fullContent: "Alliance jointly released 'China Intelligent Agent Industry Development White Paper', comprehensive analysis of industry status and future trends, providing important reference for industry development.",
    },
    {
      id: 6,
      title: "Alliance Reaches Strategic Cooperation with Multiple International Institutions",
      excerpt: "Expanding global cooperation network, promoting AI technology exchange",
      date: "2026-04-20",
      category: "Media",
      fullContent: "Pan-Asia Pacific AI Cooperation & Development Alliance signed strategic cooperation agreements with multiple international renowned AI institutions, jointly promoting global AI ecosystem development.",
    },
  ],
};

export const cooperationModels = {
  zh: [
    { level: "全球独家总冠名", price: "400万", features: ["5个月全域覆盖", "独家掌握4000+项目BP", "加入评审主席团", "成为联盟副理事长单位"] },
    { level: "命题总决赛独家承办", price: "100万/命题", features: ["企业独家冠名命题", "定制赛题方向", "生态对接会", "创始人加入联盟理事会"] },
    { level: "技术基建独家合作", price: "100万", features: ["官方推荐技术底座", "所有参赛项目标注", "技术生态主旨演讲", "成为联席理事单位"] },
    { level: "产业赛题悬赏", price: "30万起", features: ["定制赛题悬赏", "获取全部参赛BP", "人才库共建", "独立VIP洽谈室"] },
  ],
  en: [
    { level: "Global Exclusive Title Sponsor", price: "4M", features: ["5-month full coverage", "Exclusive access to 4000+ project BPs", "Join review committee", "Become alliance vice-chairman unit"] },
    { level: "Exclusive Proposition Sponsor", price: "1M/proposition", features: ["Enterprise exclusive proposition title", "Custom proposition direction", "Ecosystem matching", "Founder joins alliance council"] },
    { level: "Exclusive Tech Infrastructure Partner", price: "1M", features: ["Official recommended tech stack", "All competition projects marked", "Tech ecosystem keynote", "Become co-council member"] },
    { level: "Industry Proposition Award", price: "300K+", features: ["Custom proposition award", "Get all competition BPs", "Talent pool co-construction", "Exclusive VIP room"] },
  ],
};
