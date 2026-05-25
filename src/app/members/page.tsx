"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Users, Mail, Building2, User, Send, CheckCircle2 } from "lucide-react";
import { partners } from "@/data";
import { useLanguage } from "@/lib/i18n";

export default function Members() {
  const { language, t } = useLanguage();
  const currentPartners = partners[language as keyof typeof partners] || partners.zh;
  const [activeTab, setActiveTab] = useState(0);
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    organization: "",
    contact: "",
    phone: "",
    email: "",
    description: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormSubmitted(true);
    setTimeout(() => setFormSubmitted(false), 3000);
    setFormData({ organization: "", contact: "", phone: "", email: "", description: "" });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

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
              {t("membersTitle")}
            </span>
          </h1>
          <p className="text-xl text-muted max-w-3xl mx-auto">
            {t("membersSubtitle")}
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-20"
        >
          <div className="flex items-center space-x-3 mb-8">
            <div className="h-2 w-8 bg-gradient-to-r from-primary to-secondary rounded-full" />
            <h2 className="text-2xl md:text-3xl font-bold">{t("membersInitiators")}</h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {language === "zh"
              ? ["沈向洋", "李泽湘", "吴恩达", "倪明选"].map((name, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="bg-card border border-border rounded-2xl p-6 text-center hover:border-primary/50 transition-all"
                  >
                    <div className="h-20 w-20 bg-gradient-to-br from-primary to-secondary rounded-full mx-auto mb-4 flex items-center justify-center">
                      <User className="text-white" size={32} />
                    </div>
                    <h3 className="font-bold text-lg mb-1">{name}</h3>
                    <p className="text-muted text-sm">学术泰斗</p>
                  </motion.div>
                ))
              : ["Harry Shum", "Zexiang Li", "Andrew Ng", "Mingxuan Ni"].map((name, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="bg-card border border-border rounded-2xl p-6 text-center hover:border-primary/50 transition-all"
                  >
                    <div className="h-20 w-20 bg-gradient-to-br from-primary to-secondary rounded-full mx-auto mb-4 flex items-center justify-center">
                      <User className="text-white" size={32} />
                    </div>
                    <h3 className="font-bold text-lg mb-1">{name}</h3>
                    <p className="text-muted text-sm">Academic Leader</p>
                  </motion.div>
                ))}
          </div>
        </motion.div>

        <div className="mb-20">
          <div className="flex flex-wrap justify-center gap-3 mb-10">
            {currentPartners.map((category, i) => (
              <button
                key={i}
                onClick={() => setActiveTab(i)}
                className={`px-6 py-2 rounded-full font-medium transition-all ${
                  activeTab === i
                    ? "bg-gradient-cyan-magenta text-white"
                    : "bg-card border border-border text-muted hover:border-primary/50"
                }`}
              >
                {category.name}
              </button>
            ))}
          </div>

          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-card border border-border rounded-3xl p-8"
          >
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-bold">{currentPartners[activeTab].name}</h3>
              <span className="text-sm text-muted">{currentPartners[activeTab].count}+ {language === "zh" ? "成员" : "members"}</span>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {currentPartners[activeTab].members.map((member, i) => (
                <div
                  key={i}
                  className="bg-background border border-border rounded-xl p-4 flex items-center space-x-3 hover:border-primary/50 transition-all"
                >
                  <div className="h-10 w-10 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-lg flex items-center justify-center">
                    <Building2 className="text-primary" size={20} />
                  </div>
                  <div>
                    <div className="font-medium">{member}</div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        <div id="join" className="grid lg:grid-cols-2 gap-12 scroll-mt-24">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-bold mb-6">{t("membersJoinTitle")}</h2>
            <p className="text-muted mb-8 leading-relaxed">
              {t("membersJoinDescription")}
            </p>

            <div className="space-y-6">
              {[
                {
                  icon: Users,
                  title: language === "zh" ? "资源共享" : "Resource Sharing",
                  description: language === "zh" ? "共享联盟丰富的技术资源、产业机遇与全球网络" : "Access alliance's rich technical resources, industrial opportunities & global network",
                },
                {
                  icon: Mail,
                  title: language === "zh" ? "交流合作" : "Collaboration",
                  description: language === "zh" ? "与全球顶尖AI企业、科研机构建立深度合作" : "Establish deep cooperation with top global AI enterprises & research institutions",
                },
                {
                  icon: CheckCircle2,
                  title: language === "zh" ? "标准制定" : "Standard Setting",
                  description: language === "zh" ? "参与制定国际AI互联标准与行业规范" : "Participate in setting international AI interconnection standards & industry norms",
                },
              ].map((item, i) => (
                <div key={i} className="flex items-start space-x-4">
                  <div className="h-12 w-12 bg-primary/10 rounded-xl flex items-center justify-center shrink-0">
                    <item.icon className="text-primary" size={24} />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg mb-1">{item.title}</h3>
                    <p className="text-muted text-sm">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-card border border-border rounded-3xl p-8"
          >
            {formSubmitted ? (
              <div className="text-center py-12">
                <div className="h-20 w-20 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-6">
                  <CheckCircle2 className="text-green-500" size={40} />
                </div>
                <h3 className="text-2xl font-bold mb-2">{t("membersFormSuccess")}</h3>
                <p className="text-muted">{t("membersFormSuccessDesc")}</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block text-sm font-medium mb-2">
                    {t("membersFormOrg")}
                  </label>
                  <input
                    type="text"
                    name="organization"
                    value={formData.organization}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-background border border-border rounded-xl focus:outline-none focus:border-primary/50"
                    placeholder={language === "zh" ? "请输入机构名称" : "Enter organization name"}
                  />
                </div>
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium mb-2">
                      {t("membersFormContact")}
                    </label>
                    <input
                      type="text"
                      name="contact"
                      value={formData.contact}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 bg-background border border-border rounded-xl focus:outline-none focus:border-primary/50"
                      placeholder={language === "zh" ? "联系人姓名" : "Contact name"}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">
                      {t("membersFormPhone")}
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-background border border-border rounded-xl focus:outline-none focus:border-primary/50"
                      placeholder={language === "zh" ? "联系电话" : "Phone number"}
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">
                    {t("membersFormEmail")}
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-background border border-border rounded-xl focus:outline-none focus:border-primary/50"
                    placeholder={language === "zh" ? "电子邮箱" : "Email address"}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">
                    {t("membersFormDesc")}
                  </label>
                  <textarea
                    name="description"
                    value={formData.description}
                    onChange={handleChange}
                    rows={4}
                    className="w-full px-4 py-3 bg-background border border-border rounded-xl focus:outline-none focus:border-primary/50 resize-none"
                    placeholder={language === "zh" ? "请简要介绍您的机构..." : "Briefly describe your organization..."}
                  />
                </div>
                <button
                  type="submit"
                  className="w-full py-4 bg-gradient-cyan-magenta text-white rounded-xl font-medium hover:opacity-90 transition-opacity flex items-center justify-center space-x-2"
                >
                  <Send size={20} />
                  <span>{t("membersFormSubmit")}</span>
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </div>
  );
}
