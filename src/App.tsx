import { motion, AnimatePresence, useScroll, useTransform } from "motion/react";
import { 
  ArrowRight, 
  CheckCircle2, 
  ShieldCheck, 
  BarChart3, 
  Users, 
  ClipboardList, 
  AlertTriangle, 
  Download, 
  Mail, 
  Phone,
  Target,
  Zap,
  Layers,
  FileText,
  ChevronRight,
  Sparkles,
  Heart,
  Compass
} from "lucide-react";
import { useState, useEffect, useRef } from "react";

// --- Components ---

const Toast = ({ message, isVisible, onClose }: { message: string, isVisible: boolean, onClose: () => void }) => (
  <AnimatePresence>
    {isVisible && (
      <motion.div
        initial={{ opacity: 0, y: 50, x: "-50%" }}
        animate={{ opacity: 1, y: 0, x: "-50%" }}
        exit={{ opacity: 0, y: 20, x: "-50%" }}
        className="fixed bottom-12 left-1/2 z-[100] px-8 py-4 bg-ink text-white rounded-full text-xs font-medium uppercase tracking-widest shadow-2xl"
      >
        {message}
      </motion.div>
    )}
  </AnimatePresence>
);

const LineArt = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
    <motion.path
      initial={{ pathLength: 0 }}
      whileInView={{ pathLength: 1 }}
      transition={{ duration: 2, ease: "easeInOut" }}
      d="M10 50C10 50 30 10 50 50C70 90 90 50 90 50"
      stroke="currentColor"
      strokeWidth="0.5"
      strokeLinecap="round"
    />
  </svg>
);

const Nav = ({ lang }: { lang: "en" | "cn" }) => {
  const [scrolled, setScrolled] = useState(false);
  
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 px-8 py-6 flex justify-between items-center transition-all duration-500 ${scrolled ? "bg-oatmeal/80 backdrop-blur-md py-4" : ""}`}>
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="text-sm font-medium tracking-[0.2em] uppercase"
      >
        {lang === "en" ? "Zhang Xinyi" : "张心怡"}
      </motion.div>
      <div className="flex gap-8">
        <a href="mailto:EllieZhang11aaaa@163.com" className="text-[10px] font-medium uppercase tracking-widest hover:text-sage transition-colors">
          {lang === "en" ? "Contact" : "联系我"}
        </a>
      </div>
    </nav>
  );
};

const Hero = ({ lang, setLang }: { lang: "en" | "cn", setLang: (l: "en" | "cn") => void }) => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"]
  });
  
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  const scrollToPractice = () => {
    const section = document.getElementById("practice-start");
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section ref={ref} className="relative h-screen flex flex-col justify-center items-center text-center overflow-hidden lifestyle-bg">
      <motion.div style={{ y }} className="absolute inset-0 z-0">
        <img 
          src="https://picsum.photos/seed/pm-portfolio/1920/1080" 
          alt="Lifestyle" 
          referrerPolicy="no-referrer"
          className="scale-110"
        />
        <div className="absolute inset-0 bg-ink/30" />
      </motion.div>
      
      <div className="absolute top-8 right-8 z-50 flex gap-4">
        <button 
          onClick={() => setLang("cn")}
          className={`text-[10px] font-medium uppercase tracking-widest px-3 py-1 rounded-full border transition-all ${lang === "cn" ? "bg-white text-ink border-white" : "text-white/60 border-white/20 hover:border-white/40"}`}
        >
          中文
        </button>
        <button 
          onClick={() => setLang("en")}
          className={`text-[10px] font-medium uppercase tracking-widest px-3 py-1 rounded-full border transition-all ${lang === "en" ? "bg-white text-ink border-white" : "text-white/60 border-white/20 hover:border-white/40"}`}
        >
          EN
        </button>
      </div>

      <motion.div 
        style={{ opacity }}
        className="relative z-10 max-w-5xl px-8"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
      >
        <span className="inline-block text-[10px] font-medium tracking-[0.4em] uppercase text-white/70 mb-8">
          {lang === "en" ? "Product Management Portfolio" : "产品管理作品集"}
        </span>
        <h1 className="text-6xl md:text-9xl font-light mb-10 leading-[1] text-white">
          {lang === "en" ? "End-to-End" : "端到端"} <br />
          <span className="italic font-serif">{lang === "en" ? "Delivery" : "交付实践"}</span>
        </h1>
        
        <div className="flex flex-col md:flex-row items-center justify-center gap-8 mt-12">
          <motion.button
            onClick={scrollToPractice}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-12 py-5 bg-white text-ink rounded-full text-[10px] font-medium uppercase tracking-[0.2em] shadow-2xl flex items-center gap-3 group pointer-events-auto"
          >
            {lang === "en" ? "View Practice" : "查看实践详情"}
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </motion.button>
        </div>
      </motion.div>
      
      <LineArt className="absolute bottom-24 right-12 w-32 h-32 text-white/20 hidden md:block" />
      <LineArt className="absolute top-24 left-12 w-24 h-24 text-white/10 hidden md:block rotate-45" />
      
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-12 left-1/2 -translate-x-1/2"
      >
        <div className="w-[1px] h-16 bg-gradient-to-b from-white/30 to-transparent" />
      </motion.div>
    </section>
  );
};

const EmotionalInterstitial = ({ text, icon: Icon }: { text: string, icon: any }) => (
  <section className="py-40 flex flex-col items-center text-center px-8">
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      className="mb-12 text-sage opacity-40"
    >
      <Icon className="w-12 h-12 stroke-[1px]" />
    </motion.div>
    <h2 className="text-3xl md:text-5xl font-serif italic max-w-3xl leading-relaxed text-ink/80">
      {text}
    </h2>
  </section>
);

const ProductDefinition = ({ lang }: { lang: "en" | "cn" }) => {
  const constraints = [
    { label: lang === "en" ? "Timeline" : "时间轴", value: "≤ 4 Minutes", icon: Zap },
    { label: lang === "en" ? "Budget" : "预算", value: "¥ 12,000", icon: Layers },
    { label: lang === "en" ? "Talent" : "演员", value: lang === "en" ? "Non-Professional" : "非专业", icon: Users },
    { label: lang === "en" ? "Preparation" : "筹备期", value: lang === "en" ? "3 Months" : "3个月", icon: ClipboardList },
  ];

  return (
    <section id="practice-start" className="section-container">
      <div className="magazine-grid mb-32">
        <div className="md:col-span-5">
          <div className="flex items-center gap-4 mb-8">
            <span className="text-[10px] font-medium tracking-widest text-sage uppercase">01</span>
            <div className="h-[1px] w-12 bg-line" />
          </div>
          <h2 className="text-5xl md:text-7xl mb-8 leading-tight">
            {lang === "en" ? <>Optimal <br />Solutions</> : <>最优 <br />解决方案</>}
          </h2>
        </div>
        <div className="md:col-span-7 flex flex-col justify-end">
          <p className="text-xl text-muted font-light leading-relaxed max-w-xl">
            {lang === "en" 
              ? "Reconstructing event delivery as a cultural product lifecycle, ensuring zero-failure delivery with health-tech precision."
              : "将活动交付重构为文化产品生命周期，以健康科技的严谨性确保零失误交付。"}
          </p>
        </div>
      </div>
      
      <div className="magazine-grid">
        <div className="md:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-16">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <h4 className="text-2xl flex items-center gap-4">
              <Target className="w-6 h-6 text-sage stroke-[1.5px]" />
              {lang === "en" ? "Product Goal" : "产品目标"}
            </h4>
            <p className="text-muted font-light leading-relaxed">
              {lang === "en" 
                ? "Build a flagship brand program achieving \"Secure Delivery + Audience Resonance + Viral Reach.\""
                : "打造学院品牌节目，实现“安全交付 + 观众共鸣 + 传播破圈”。"}
            </p>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="space-y-6"
          >
            <h4 className="text-2xl flex items-center gap-4">
              <BarChart3 className="w-6 h-6 text-sage stroke-[1.5px]" />
              {lang === "en" ? "Success Metrics" : "成功指标"}
            </h4>
            <ul className="text-muted font-light space-y-3">
              <li className="flex items-center gap-3"><Sparkles className="w-3 h-3 text-sage" /> {lang === "en" ? "Zero Failure Delivery" : "现场零失误交付"}</li>
              <li className="flex items-center gap-3"><Sparkles className="w-3 h-3 text-sage" /> {lang === "en" ? "Satisfaction ≥ 95%" : "观众满意度 ≥ 95%"}</li>
              <li className="flex items-center gap-3"><Sparkles className="w-3 h-3 text-sage" /> {lang === "en" ? "Online Reach ≥ 100k" : "线上观看量 ≥ 10万"}</li>
              <li className="flex items-center gap-3"><Sparkles className="w-3 h-3 text-sage" /> {lang === "en" ? "Budget Variance ≤ 10%" : "预算偏差率 ≤ 10%"}</li>
            </ul>
          </motion.div>
        </div>
        
        <div className="md:col-span-4">
          <div className="bg-sage/10 p-12 rounded-[2.5rem] space-y-10">
            <h4 className="text-[10px] font-medium text-sage uppercase tracking-[0.3em]">{lang === "en" ? "Core Constraints" : "核心约束条件"}</h4>
            <div className="space-y-8">
              {constraints.map((c) => (
                <div key={c.label} className="flex justify-between items-end border-b border-sage/20 pb-4">
                  <span className="text-[10px] font-medium text-muted uppercase tracking-widest">{c.label}</span>
                  <span className="text-xl font-light">{c.value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Roadmap = ({ lang }: { lang: "en" | "cn" }) => {
  const milestones = [
    { 
      week: lang === "en" ? "Week 1-4" : "第 1-4 周", 
      title: lang === "en" ? "Concept Validation" : "概念验证", 
      desc: lang === "en" ? "Alignment → Script → Budget" : "需求对齐 → 剧本打磨 → 预算规划", 
      items: lang === "en" ? ["PRD", "Budget Plan"] : ["产品需求文档", "预算方案"] 
    },
    { 
      week: lang === "en" ? "Week 5-8" : "第 5-8 周", 
      title: lang === "en" ? "MVP Development" : "MVP 开发", 
      desc: lang === "en" ? "Rehearsal → Refinement → Review" : "初步排演 → 细节迭代 → 内部评审", 
      items: lang === "en" ? ["V1 Video", "Feedback"] : ["V1 样片", "反馈收集"] 
    },
    { 
      week: lang === "en" ? "Week 9-11" : "第 9-11 周", 
      title: lang === "en" ? "Integration Testing" : "集成测试", 
      desc: lang === "en" ? "4x Full Rehearsals → Risk Mitigation" : "4次全流程联排 → 风险预案演练", 
      items: lang === "en" ? ["Risk SOP", "Final Polish"] : ["风险 SOP", "最终打磨"], 
      warning: true 
    },
    { 
      week: lang === "en" ? "Week 12" : "第 12 周", 
      title: lang === "en" ? "Product Launch" : "产品发布", 
      desc: lang === "en" ? "Live Performance → Data Collection" : "正式演出 → 数据实时监测", 
      items: lang === "en" ? ["Post-Mortem", "Survey"] : ["复盘报告", "满意度调查"] 
    },
  ];

  return (
    <section className="py-40 bg-white">
      <div className="max-w-7xl mx-auto px-8">
        <div className="magazine-grid mb-24">
          <div className="md:col-span-6">
            <h2 className="text-5xl md:text-7xl mb-8">{lang === "en" ? "Roadmap" : "项目路线图"}</h2>
          </div>
          <div className="md:col-span-6 flex items-end">
            <p className="text-muted font-light max-w-md">
              {lang === "en" 
                ? "A 12-week strategic journey from concept to high-stakes delivery."
                : "从创意构思到高标准交付的 12 周战略执行路径。"}
            </p>
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {milestones.map((m, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="p-10 bg-oatmeal/50 rounded-[2rem] border border-line hover:border-sage transition-colors group"
            >
              <span className="text-[10px] font-medium text-sage uppercase tracking-widest mb-6 block">{m.week}</span>
              <h4 className="text-2xl mb-4 flex items-center justify-between">
                {m.title}
                {m.warning && <AlertTriangle className="w-4 h-4 text-wood" />}
              </h4>
              <p className="text-sm text-muted font-light mb-8 leading-relaxed">{m.desc}</p>
              <div className="flex flex-wrap gap-2">
                {m.items.map(item => (
                  <span key={item} className="text-[9px] font-medium uppercase tracking-widest px-3 py-1 bg-white rounded-full border border-line">{item}</span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const StakeholderMap = ({ lang }: { lang: "en" | "cn" }) => {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <section className="section-container">
      <div className="magazine-grid gap-20 items-center">
        <div className="md:col-span-6 grid grid-cols-2 gap-4">
          <motion.div 
            whileHover={{ y: -10, scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="aspect-square p-10 bg-white rounded-[2.5rem] flex flex-col justify-between border border-line cursor-default group"
          >
            <span className="text-[9px] font-medium text-muted uppercase tracking-widest">
              {lang === "en" ? "High Power / Low Interest" : "高权力 / 低兴趣"}
            </span>
            <div className="font-serif text-2xl italic group-hover:text-sage transition-colors">{lang === "en" ? "Director" : "学院领导"}</div>
          </motion.div>
          <motion.div 
            whileHover={{ y: -10, scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="aspect-square p-10 bg-sage rounded-[2.5rem] flex flex-col justify-between text-white shadow-xl shadow-sage/20 cursor-default"
          >
            <span className="text-[9px] font-medium text-white/60 uppercase tracking-widest">
              {lang === "en" ? "High Power / High Interest" : "高权力 / 高兴趣"}
            </span>
            <div className="font-serif text-2xl italic">{lang === "en" ? "Leadership" : "核心组"}</div>
          </motion.div>
          <motion.div 
            whileHover={{ y: -10, scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="aspect-square p-10 bg-white rounded-[2.5rem] flex flex-col justify-between border border-line cursor-default group"
          >
            <span className="text-[9px] font-medium text-muted uppercase tracking-widest">
              {lang === "en" ? "Low Power / Low Interest" : "低权力 / 低兴趣"}
            </span>
            <div className="font-serif text-2xl italic group-hover:text-sage transition-colors">{lang === "en" ? "Volunteers" : "志愿者团队"}</div>
          </motion.div>
          <motion.div 
            whileHover={{ y: -10, scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="aspect-square p-10 bg-white rounded-[2.5rem] flex flex-col justify-between border border-line cursor-default group"
          >
            <span className="text-[9px] font-medium text-muted uppercase tracking-widest">
              {lang === "en" ? "Low Power / High Interest" : "低权力 / 高兴趣"}
            </span>
            <div className="font-serif text-2xl italic group-hover:text-sage transition-colors">{lang === "en" ? "Performers" : "演职人员"}</div>
          </motion.div>
        </div>
        
        <div className="md:col-span-6 space-y-12">
          <div className="flex items-center gap-4">
            <span className="text-[10px] font-medium tracking-widest text-sage uppercase">03</span>
            <div className="h-[1px] w-12 bg-line" />
          </div>
          <h2 className="text-5xl md:text-7xl">{lang === "en" ? "Collaboration" : "跨职能协作"}</h2>
          <p className="text-muted font-light leading-relaxed max-w-xl">
            {lang === "en"
              ? "Effective product management requires navigating complex stakeholder landscapes. By mapping power and interest, we ensure that every critical voice is heard while maintaining delivery speed and safety standards."
              : "有效的产品管理需要应对复杂的利益相关者格局。通过权力与兴趣矩阵，我们确保在保持交付速度和安全标准的同时，听取每一个关键的声音。"}
          </p>
          
          <div className="pt-8 border-t border-line">
            <h4 className="text-2xl mb-6 flex items-center gap-4 text-ink">
              <Zap className="w-6 h-6 text-sage" />
              {lang === "en" ? "Escalation Case" : "冲突解决案例"}
            </h4>
            <p className="text-muted font-light leading-relaxed mb-8 italic">
              {lang === "en" 
                ? "\"Conflict: Performers' desire for complexity vs. Leadership's safety requirements vs. Director's strict 4-minute limit.\""
                : "“冲突点：演员追求舞台效果的复杂度 vs 核心组的安全要求 vs 导演对4分钟时长的严格限制。”"}
            </p>
            
            <button 
              onClick={() => setIsExpanded(!isExpanded)}
              className="text-[10px] font-medium uppercase tracking-[0.2em] flex items-center gap-3 text-sage hover:text-wood transition-colors group"
            >
              {lang === "en" 
                ? (isExpanded ? "Hide Solution" : "View Resolution")
                : (isExpanded ? "隐藏方案" : "查看解决方案")}
              <ChevronRight className={`w-4 h-4 transition-transform group-hover:translate-x-1 ${isExpanded ? "rotate-90" : ""}`} />
            </button>
            
            <AnimatePresence>
              {isExpanded && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="overflow-hidden"
                >
                  <div className="pt-10 grid grid-cols-1 sm:grid-cols-3 gap-8 text-sm font-light">
                    <div>
                      <span className="text-sage font-medium uppercase tracking-widest text-[10px] block mb-2">
                        {lang === "en" ? "Data-Driven" : "数据驱动"}
                      </span> 
                      <p className="text-muted">{lang === "en" ? "Quantified risk vs. perceived impact to align stakeholders." : "通过量化风险与预期影响，拉齐各方利益点。"}</p>
                    </div>
                    <div>
                      <span className="text-sage font-medium uppercase tracking-widest text-[10px] block mb-2">
                        {lang === "en" ? "Compromise" : "动态平衡"}
                      </span> 
                      <p className="text-muted">{lang === "en" ? "Retained core highlights while mitigating high-risk maneuvers." : "保留核心视觉亮点，同时剔除高风险动作。"}</p>
                    </div>
                    <div>
                      <span className="text-sage font-medium uppercase tracking-widest text-[10px] block mb-2">
                        {lang === "en" ? "Validation" : "实测验证"}
                      </span> 
                      <p className="text-muted">{lang === "en" ? "Used video pre-runs to prove feasibility and secure sign-off." : "通过样片预演证明可行性，最终获得各方签字确认。"}</p>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
};

const Counter = ({ value, duration = 2 }: { value: string, duration?: number }) => {
  const [count, setCount] = useState(0);
  const target = parseInt(value.replace(/[^0-9]/g, ""));
  const suffix = value.replace(/[0-9]/g, "");
  
  useEffect(() => {
    let start = 0;
    const end = target;
    if (start === end) return;
    let totalMiliseconds = duration * 1000;
    let incrementTime = (totalMiliseconds / 100);
    let timer = setInterval(() => {
      start += Math.ceil(end / 100);
      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(start);
      }
    }, incrementTime);
    return () => clearInterval(timer);
  }, [target, duration]);

  return <span>{count.toLocaleString()}{suffix}</span>;
};

const DataValidation = ({ lang }: { lang: "en" | "cn" }) => {
  const metrics = [
    { label: lang === "en" ? "Reach" : "触达", value: "120000+", sub: lang === "en" ? "Online Viewership" : "线上观看", icon: Users },
    { label: lang === "en" ? "Satisfaction" : "满意度", value: "98%", sub: lang === "en" ? "Live Audience Rating" : "现场好评率", icon: CheckCircle2 },
    { label: lang === "en" ? "Efficiency" : "效率", value: "23%", sub: lang === "en" ? "Budget Savings" : "预算节省", icon: BarChart3 },
  ];

  return (
    <section className="lifestyle-bg h-[80vh] flex items-center justify-center">
      <img 
        src="https://picsum.photos/seed/pm-data/1920/1080" 
        alt="Data Background" 
        referrerPolicy="no-referrer"
      />
      <div className="absolute inset-0 bg-ink/60" />
      
      <div className="relative z-10 max-w-7xl mx-auto px-8 w-full">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 lg:gap-20">
          {metrics.map((m, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.2 }}
              className="text-center text-white"
            >
              <div className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-9xl font-light mb-4 tracking-tighter">
                <Counter value={m.value} />
              </div>
              <div className="text-[10px] font-medium uppercase tracking-[0.4em] text-white/50 mb-2">{m.label}</div>
              <div className="text-sm font-serif italic text-sage">{m.sub}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const ProductAssets = ({ lang, onDownload }: { lang: "en" | "cn", onDownload: () => void }) => {
  const sops = [
    { 
      name: lang === "en" ? "Progress Tracking Gantt" : "进度追踪甘特图", 
      icon: ClipboardList,
      url: "https://raw.githubusercontent.com/EllieZhang-11/my-images/main/01_%E9%A1%B9%E7%9B%AE%E7%94%98%E7%89%B9%E5%9B%BE_%E6%96%B0%E5%B9%B4%E6%99%9A%E4%BC%9A%E9%A1%B9%E7%9B%AE.pdf"
    },
    { 
      name: lang === "en" ? "Resource Checklist" : "资源清单核对表", 
      icon: Layers,
      url: "https://raw.githubusercontent.com/EllieZhang-11/my-images/main/02_%E8%B5%84%E6%BA%90%E7%AE%A1%E7%90%86%E8%A1%A8_%E6%96%B0%E5%B9%B4%E6%99%9A%E4%BC%9A%E9%A1%B9%E7%9B%AE.pdf"
    },
    { 
      name: lang === "en" ? "Communication SOP" : "跨部门沟通 SOP", 
      icon: Users,
      url: "https://raw.githubusercontent.com/EllieZhang-11/my-images/main/03_%E6%A0%87%E5%87%86%E4%BD%9C%E4%B8%9A%E7%A8%8B%E5%BA%8FSOP_%E6%96%B0%E5%B9%B4%E6%99%9A%E4%BC%9A%E9%A1%B9%E7%9B%AE.pdf"
    },
    { 
      name: lang === "en" ? "Risk Mitigation Manual" : "风险应对预案手册", 
      icon: ShieldCheck,
      url: "https://raw.githubusercontent.com/EllieZhang-11/my-images/main/04%E5%BA%94%E6%80%A5%E9%A2%84%E6%A1%88.pdf"
    },
  ];

  const [isDownloading, setIsDownloading] = useState(false);

  const handleDownload = () => {
    setIsDownloading(true);
    setTimeout(() => {
      setIsDownloading(false);
      onDownload();
    }, 1500);
  };

  return (
    <section className="section-container relative">
      <LineArt className="absolute top-0 right-0 w-64 h-64 text-sage/20 -translate-y-1/2 translate-x-1/2" />
      <div className="magazine-grid">
        <div className="md:col-span-6">
          <div className="flex items-center gap-4 mb-8">
            <span className="text-[10px] font-medium tracking-widest text-sage uppercase">05</span>
            <div className="h-[1px] w-12 bg-line" />
          </div>
          <h2 className="text-5xl md:text-7xl mb-12">{lang === "en" ? "Methodology" : "方法论资产"}</h2>
          <div className="space-y-4">
            {sops.map((sop, i) => (
              <motion.div 
                key={i} 
                whileHover={{ x: 10 }}
                onClick={() => {
                  if (sop.url) {
                    const link = document.createElement('a');
                    link.href = sop.url;
                    link.download = sop.name + ".pdf";
                    link.target = "_blank";
                    document.body.appendChild(link);
                    link.click();
                    document.body.removeChild(link);
                  } else {
                    onDownload();
                  }
                }}
                className="flex items-center justify-between p-8 bg-white rounded-3xl border border-line group cursor-pointer"
              >
                <div className="flex items-center gap-6">
                  <sop.icon className="w-6 h-6 text-sage stroke-[1.5px]" />
                  <span className="text-lg font-light">{sop.name}</span>
                </div>
                <Download className="w-5 h-5 opacity-0 group-hover:opacity-100 transition-opacity text-sage" />
              </motion.div>
            ))}
          </div>
        </div>
        
        <div className="md:col-span-6 flex flex-col justify-center">
          <div className="p-16 bg-sage text-white rounded-[3.5rem] shadow-2xl shadow-sage/30 relative overflow-hidden">
            <div className="relative z-10">
              <h4 className="text-3xl mb-8 italic font-serif">{lang === "en" ? "Reflection" : "实践心得"}</h4>
              <p className="text-2xl font-light leading-relaxed text-white/90 mb-12">
                {lang === "en" 
                  ? "“This practice solidified my understanding of health-tech product logic: finding the optimal balance between strict compliance and user experience, using data monitoring to ensure repeatable success.”"
                  : "“这次实践巩固了我对健康科技产品逻辑的理解：在严格的合规性与用户体验之间寻找最优平衡点，并利用数据监测确保成功的可复制性。”"}
              </p>
              <motion.button
                onClick={handleDownload}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full py-6 bg-white text-ink rounded-full text-[10px] font-medium uppercase tracking-[0.3em] flex items-center justify-center gap-4"
              >
                {isDownloading ? (
                  <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 1, ease: "linear" }}>
                    <Zap className="w-4 h-4" />
                  </motion.div>
                ) : (
                  <>
                    <FileText className="w-4 h-4" />
                    {lang === "en" ? "Download PDF Portfolio" : "下载 PDF 作品集"}
                  </>
                )}
              </motion.button>
            </div>
            <div className="absolute -bottom-20 -right-20 opacity-10">
              <Sparkles className="w-96 h-96" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Footer = ({ lang }: { lang: "en" | "cn" }) => {
  return (
    <footer className="bg-ink text-white py-40 px-8">
      <div className="max-w-7xl mx-auto">
        <div className="magazine-grid mb-32">
          <div className="md:col-span-6">
            <h2 className="text-6xl md:text-8xl mb-8 font-serif italic">{lang === "en" ? "Zhang Xinyi" : "张心怡"}</h2>
            <p className="text-lg text-white/50 font-light max-w-sm">
              {lang === "en" 
                ? "End-to-End Product Management Practitioner. Bridging the gap between vision and rigorous execution."
                : "端到端产品管理实践者。致力于架起愿景与严谨执行之间的桥梁。"}
            </p>
          </div>
          
          <div className="md:col-span-6 flex flex-col justify-end items-start md:items-end gap-12">
            <div className="space-y-6 text-left md:text-right">
              <div className="text-[10px] font-medium uppercase tracking-[0.4em] text-white/30">{lang === "en" ? "Contact Details" : "联系方式"}</div>
              <div className="space-y-4">
                <a href="mailto:EllieZhang11aaaa@163.com" className="flex items-center gap-4 text-xl font-light hover:text-sage transition-colors justify-start md:justify-end">
                  <Mail className="w-5 h-5 text-sage" />
                  EllieZhang11aaaa@163.com
                </a>
                <div className="flex items-center gap-4 text-xl font-light justify-start md:justify-end">
                  <Phone className="w-5 h-5 text-sage" />
                  +86 13003736917
                </div>
              </div>
            </div>
          </div>
        </div>
        
        <div className="pt-12 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-8">
          <span className="text-[10px] text-white/30 uppercase tracking-[0.4em]">© 2026 {lang === "en" ? "Zhang Xinyi" : "张心怡"}</span>
          <div className="flex gap-12">
            {["LinkedIn", "WeChat", "GitHub"].map(link => (
              <a key={link} href="#" className="text-[10px] text-white/30 uppercase tracking-[0.4em] hover:text-white transition-colors">{link}</a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default function App() {
  const [toast, setToast] = useState({ isVisible: false, message: "" });
  const [lang, setLang] = useState<"en" | "cn">("en");

  const showToast = (message: string) => {
    setToast({ isVisible: true, message });
    setTimeout(() => setToast({ isVisible: false, message: "" }), 3000);
  };

  return (
    <div className="bg-oatmeal selection:bg-sage/20">
      <Nav lang={lang} />
      <Hero lang={lang} setLang={setLang} />
      <EmotionalInterstitial 
        text={lang === "en" 
          ? "“In the intersection of constraints and creativity, we find the most elegant solutions.”" 
          : "“在约束与创意的交汇点，我们寻找最优雅的解决方案。”"}
        icon={Compass}
      />
      <ProductDefinition lang={lang} />
      <Roadmap lang={lang} />
      <EmotionalInterstitial 
        text={lang === "en" 
          ? "“Rigorous execution is the bridge between a vision and its reality.”" 
          : "“严谨的执行是愿景与现实之间的桥梁。”"}
        icon={Heart}
      />
      <StakeholderMap lang={lang} />
      <DataValidation lang={lang} />
      <ProductAssets lang={lang} onDownload={() => showToast(lang === "en" ? "PDF Portfolio generation in progress. Contact Ellie for the full document." : "PDF作品集生成中。请联系张心怡获取完整文档。")} />
      <Footer lang={lang} />
      
      <Toast 
        isVisible={toast.isVisible} 
        message={toast.message} 
        onClose={() => setToast({ ...toast, isVisible: false })} 
      />
      
      {/* Minimal Floating Contact */}
      <motion.a
        href="mailto:EllieZhang11aaaa@163.com"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        className="fixed bottom-12 right-12 w-14 h-14 bg-sage text-white rounded-full flex items-center justify-center shadow-2xl z-50"
      >
        <Mail className="w-5 h-5" />
      </motion.a>
    </div>
  );
}
