"use client";

import dynamic from "next/dynamic";
import { motion, useScroll, useTransform } from "framer-motion";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  BadgeCheck,
  BriefcaseBusiness,
  Code2,
  Cpu,
  FileDown,
  GitBranch,
  GraduationCap,
  Mail,
  MonitorSmartphone,
  Network,
  Phone,
  Rocket,
  ScrollText,
  Sparkles,
  Stars,
  TerminalSquare,
  Trophy,
  Zap,
} from "lucide-react";
import { FaAws, FaDocker, FaFacebook, FaGithub, FaLinkedin, FaPython, FaReact, FaUbuntu } from "react-icons/fa6";
import { SiAnsible, SiCisco, SiFastapi, SiFlutter, SiGrafana, SiGooglecloud, SiMikrotik, SiMysql, SiNextdotjs, SiPostgresql, SiPrometheus } from "react-icons/si";

const FuturisticBackground = dynamic(() => import("@/components/FuturisticBackground"), { ssr: false });

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const skills = [
  { icon: FaPython, title: "Python", level: "95%", color: "from-cyan-400 to-sky-500" },
  { icon: SiFastapi, title: "FastAPI", level: "92%", color: "from-violet-500 to-fuchsia-500" },
  { icon: SiFlutter, title: "Flutter", level: "90%", color: "from-cyan-400 to-violet-500" },
  { icon: FaReact, title: "React", level: "88%", color: "from-sky-400 to-cyan-300" },
  { icon: SiNextdotjs, title: "Next.js", level: "87%", color: "from-neutral-300 to-slate-400" },
  { icon: FaDocker, title: "Docker", level: "91%", color: "from-cyan-400 to-blue-500" },
  { icon: FaUbuntu, title: "Linux", level: "94%", color: "from-violet-500 to-indigo-500" },
  { icon: SiCisco, title: "Cisco", level: "94%", color: "from-sky-500 to-cyan-400" },
  { icon: SiMikrotik, title: "MikroTik", level: "92%", color: "from-fuchsia-500 to-violet-600" },
  { icon: Network, title: "Network Management", level: "93%", color: "from-cyan-500 to-teal-400" },
  { icon: TerminalSquare, title: "SSH & Remote Access", level: "91%", color: "from-slate-400 to-cyan-500" },
  { icon: SiMysql, title: "MySQL", level: "87%", color: "from-cyan-400 to-blue-600" },
  { icon: SiPostgresql, title: "PostgreSQL", level: "85%", color: "from-violet-400 to-purple-600" },
  { icon: SiPrometheus, title: "Prometheus", level: "82%", color: "from-cyan-400 to-slate-400" },
  { icon: SiGrafana, title: "Grafana", level: "83%", color: "from-fuchsia-400 to-violet-500" },
  { icon: SiAnsible, title: "Ansible", level: "84%", color: "from-sky-500 to-cyan-400" },
];

const projects = [
  {
    title: "NetLens - Phần mềm giám sát mạng thông minh",
    description: "Platform tích hợp hoàn chỉnh cho giám sát, quản lý và vận hành mạng. Nhận diện thiết bị qua camera, AR visualization, SSH remote access, port scanning, service health check, alert system, và AI chatbot.",
    stack: ["Python", "FastAPI", "React", "Docker", "AR", "SSH"],
    role: "Developer & System Architect",
    time: "8/2025 - 4/2026",
    demoLink: "https://ftest.top/",
  },
  {
    title: "Hệ thống WiFi Unifi - Đại Học Lạc Hồng",
    description: "Triển khai và vận hành hệ thống WiFi cho 500+ người dùng, quản lý 90 thiết bị truy cập. Unifi Controller, VLAN configuration, bandwidth management.",
    stack: ["Unifi", "MikroTik", "Cisco", "Linux"],
    role: "Network Administrator",
    time: "2023 - 2026",
    demoLink: "#",
  },
  {
    title: "Quản lý hệ thống mạng nội bộ",
    description: "Cấu hình và quản lý mạng LAN cho 200+ người dùng. Switch, Router, DHCP, ACL, STP configuration. Xử lý sự cố mạng và bảo dưỡng hệ thống.",
    stack: ["Cisco", "MikroTik", "Linux", "Windows"],
    role: "IT Helpdesk & Network Support",
    time: "2022 - 2026",
    demoLink: "#",
  },
  {
    title: "Infrastructure & Device Management",
    description: "Lắp rắp, cấu hình, và bảo trì thiết bị IT. Cài đặt hệ điều hành, phần mềm Microsoft Office, quản lý máy in, hỗ trợ trình chiếu.",
    stack: ["Windows", "Linux", "Hardware", "Office"],
    role: "IT Support Technician",
    time: "2022 - 2026",
    demoLink: "#",
  },
];

const timeline = [
  { year: "2022", title: "IT Helpdesk - Trường Song Ngữ Lạc Hồng", text: "Bắt đầu hỗ trợ IT, cấu hình máy tính, quản lý tài khoản người dùng." },
  { year: "2023", title: "Network System Maintenance - Đại Học Lạc Hồng", text: "Cấu hình Cisco, MikroTik, Unifi. Quản lý WiFi cho 500+ người dùng, 90 thiết bị." },
  { year: "2024", title: "Network Infrastructure Development", text: "Triển khai Unifi Controller, xử lý sự cố LAN, cấu hình switch, router, access point." },
  { year: "2025", title: "NetLens Project Developer", text: "Xây dựng phần mềm giám sát mạng với AR, SSH, port scanning, AI chatbot." },
  { year: "2026", title: "Full Stack Network Solutions", text: "Hoàn thiện NetLens, triển khai tại ftest.top, mở rộng hệ thống." },
];

const certificates = [
  { title: "Bằng kỹ sư Công Nghệ Thông Tin (2022-2026)", icon: GraduationCap },
  { title: "Cisco Networking & Configuration", icon: SiCisco },
  { title: "MikroTik RouterOS Management", icon: SiMikrotik },
  { title: "Unifi Network Controller", icon: Network },
  { title: "Linux System Administration", icon: FaUbuntu },
  { title: "Network Security & Troubleshooting", icon: BadgeCheck },
];

const posts = [
  { title: "Cấu hình mạng Cisco cho doanh nghiệp", tag: "Network", date: "Jun 20, 2026" },
  { title: "Giải pháp WiFi Unifi cho trường học", tag: "Infrastructure", date: "May 12, 2026" },
  { title: "Xây dựng NetLens - Monitor mạng thông minh", tag: "Development", date: "Apr 03, 2026" },
];

const portfolioItems = [
  { title: "Network Control Center", type: "Network", image: "NCC" },
  { title: "Mobile Inventory App", type: "Mobile", image: "MOB" },
  { title: "AI Ops Dashboard", type: "AI", image: "AI" },
  { title: "Backend API Platform", type: "Backend", image: "API" },
  { title: "Landing for Brand", type: "Web", image: "WEB" },
  { title: "Secure SSH Console", type: "Network", image: "SSH" },
];

export default function Home() {
  const { scrollYProgress } = useScroll();
  const progress = useTransform(scrollYProgress, [0, 1], [0, 100]);
  const [mounted, setMounted] = useState(false);
  const [darkMode, setDarkMode] = useState(true);
  const [loading, setLoading] = useState(true);
  const [cursor, setCursor] = useState({ x: 0, y: 0 });
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [filter, setFilter] = useState("All");
  const heroRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    setMounted(true);
    const timer = window.setTimeout(() => setLoading(false), 1200);
    const handleMove = (event: MouseEvent) => setCursor({ x: event.clientX, y: event.clientY });
    const handleScroll = () => setShowBackToTop(window.scrollY > 600);
    window.addEventListener("pointermove", handleMove);
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    document.documentElement.classList.toggle("dark", darkMode);
    document.documentElement.style.colorScheme = darkMode ? "dark" : "light";
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("pointermove", handleMove);
      window.removeEventListener("scroll", handleScroll);
    };
  }, [darkMode]);

  useEffect(() => {
    if (!mounted) return;
    const cards = document.querySelectorAll<HTMLElement>(".reveal-card");
    cards.forEach((card, index) => {
      gsap.fromTo(
        card,
        { opacity: 0, y: 40, scale: 0.98 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.75,
          delay: index * 0.05,
          ease: "power3.out",
          scrollTrigger: {
            trigger: card,
            start: "top 86%",
            toggleActions: "play none none reverse",
          },
        }
      );
    });
    return () => ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
  }, [mounted, filter]);

  const filteredItems = portfolioItems.filter((item) => filter === "All" || item.type === filter);

  return (
    <main className="relative overflow-x-hidden bg-transparent text-slate-100">
      <motion.div style={{ scaleX: progress }} className="fixed inset-x-0 top-0 z-[70] h-1 origin-left bg-gradient-to-r from-cyan-400 via-violet-500 to-fuchsia-400" />

      {loading && (
        <div className="fixed inset-0 z-[80] flex items-center justify-center bg-slate-950/95 backdrop-blur-2xl">
          <div className="flex flex-col items-center gap-4">
            <div className="relative h-16 w-16 rounded-full border border-cyan-400/30">
              <div className="absolute inset-2 rounded-full border border-cyan-400/70 border-t-transparent animate-[spin_1.2s_linear_infinite]" />
            </div>
            <div className="text-center">
              <p className="text-lg font-semibold text-slate-100">Loading portfolio experience</p>
              <p className="mt-1 text-sm text-slate-400">Crafting the next-gen interface</p>
            </div>
          </div>
        </div>
      )}



      <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(34,211,238,0.12),_transparent_35%),radial-gradient(circle_at_85%_10%,_rgba(139,92,246,0.16),_transparent_25%)]" />
        <div className="aurora absolute left-[-8%] top-[-12%] h-72 w-72 rounded-full bg-cyan-500/25 blur-3xl" />
        <div className="aurora absolute right-[-10%] top-[20%] h-80 w-80 rounded-full bg-violet-500/20 blur-3xl" />
        <div className="absolute inset-0 opacity-20 [background-image:linear-gradient(rgba(255,255,255,0.06)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.06)_1px,transparent_1px)] [background-size:56px_56px]" />
        <FuturisticBackground />
      </div>

      <header className="sticky top-0 z-50 border-b border-white/10 bg-slate-950/50 backdrop-blur-2xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <a href="#home" className="flex items-center gap-3 text-sm font-semibold tracking-[0.35em] text-slate-100">
            <div className="rounded-full border border-cyan-400/40 bg-cyan-400/10 p-2 shadow-[0_0_30px_rgba(34,211,238,0.25)]">
              <Code2 size={18} />
            </div>
            GIAHUY
          </a>
          <nav className="hidden items-center gap-6 text-sm text-slate-300 md:flex">
            {[
              { label: "Home", href: "#home" },
              { label: "About", href: "#about" },
              { label: "Skills", href: "#skills" },
              { label: "Projects", href: "#projects" },
              { label: "Portfolio", href: "#portfolio" },
              { label: "Experience", href: "#experience" },
              { label: "Certificates", href: "#certificates" },
              { label: "Blog", href: "#blog" },
              { label: "Contact", href: "#contact" },
            ].map((item) => (
              <a key={item.label} href={item.href} className="transition hover:text-cyan-300">
                {item.label}
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-3">
            <a href="/cv.pdf" className="group hidden rounded-full border-2 border-cyan-400/40 bg-cyan-400/10 px-4 py-2 text-sm font-medium text-cyan-200 transition-all duration-300 hover:scale-105 hover:border-cyan-300 hover:bg-cyan-400/20 hover:shadow-[0_0_15px_rgba(34,211,238,0.3)] sm:inline-flex overflow-hidden relative">
              <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent opacity-0 group-hover:opacity-100 group-hover:animate-pulse" />
              <span className="relative">Download CV</span>
            </a>
            <button
              onClick={() => setDarkMode((prev) => !prev)}
              className="group rounded-full border-2 border-white/20 bg-white/10 p-2 text-slate-100 backdrop-blur-xl transition-all duration-300 hover:scale-110 hover:border-cyan-400/40 hover:text-cyan-300 hover:shadow-[0_0_15px_rgba(34,211,238,0.2)]"
            >
              {darkMode ? <Stars size={16} /> : <Sparkles size={16} />}
            </button>
          </div>
        </div>
      </header>

      <section id="home" ref={heroRef} className="relative mx-auto flex min-h-screen max-w-7xl flex-col justify-center px-4 py-24 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} className="max-w-3xl">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-400/10 px-3 py-1 text-sm text-cyan-200 backdrop-blur-xl">
              <Sparkles size={14} /> Available for freelance & full-time roles
            </div>
            <h1 className="text-5xl font-semibold leading-[0.95] sm:text-6xl lg:text-8xl">
              Hello <span className="inline-block">👋</span>
              <br />
              I&apos;m <span className="bg-gradient-to-r from-cyan-300 via-sky-400 to-violet-500 bg-clip-text text-transparent">Trần Gia Huy</span>
            </h1>
            <div className="mt-6 text-2xl font-medium text-slate-200 sm:text-3xl">
              <span className="text-cyan-300">IT Helpdesk</span>
              <span className="mx-3 text-slate-500">•</span>
              <span className="text-violet-300">Network Engineer</span>
              <span className="mx-3 text-slate-500">•</span>
              <span className="text-cyan-200">Software Developer</span>
            </div>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">
              Kinh nghiệm 4 năm quản lý hệ thống mạng, cấu hình thiết bị Cisco & MikroTik, xử lý sự cố LAN/WiFi cho 500+ người dùng. Phát triển giải pháp NetLens cho giám sát mạng thời gian thực.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <a href="#projects" className="group relative inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-cyan-400 to-violet-500 px-6 py-3 font-semibold text-white shadow-[0_0_30px_rgba(34,211,238,0.25)] transition-all duration-300 hover:scale-110 hover:shadow-[0_0_50px_rgba(34,211,238,0.5)] overflow-hidden">
                <span className="absolute inset-0 bg-white/20 blur-xl opacity-0 group-hover:opacity-100 transition-opacity" />
                <span className="relative flex items-center gap-2">Explore Portfolio <ArrowRight className="transition group-hover:translate-x-2" size={18} /></span>
              </a>
              <a href="#contact" className="group relative inline-flex items-center gap-2 rounded-full border-2 border-cyan-400/40 bg-cyan-400/10 px-6 py-3 font-semibold text-slate-100 backdrop-blur-xl transition-all duration-300 hover:scale-105 hover:border-cyan-300 hover:bg-cyan-400/20 hover:shadow-[0_0_20px_rgba(34,211,238,0.3)] overflow-hidden">
                <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent opacity-0 group-hover:opacity-100 group-hover:animate-pulse" />
                <span className="relative flex items-center gap-2">Download CV <FileDown size={18} /></span>
              </a>
              <a href="https://github.com" className="group relative inline-flex items-center gap-2 rounded-full border-2 border-violet-400/40 bg-violet-400/10 px-6 py-3 font-semibold text-slate-100 backdrop-blur-xl transition-all duration-300 hover:scale-105 hover:border-violet-300 hover:bg-violet-400/20 hover:shadow-[0_0_20px_rgba(139,92,246,0.3)] overflow-hidden">
                <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent opacity-0 group-hover:opacity-100 group-hover:animate-pulse" />
                <span className="relative flex items-center gap-2">GitHub <GitBranch size={18} /></span>
              </a>
            </div>
            <div className="mt-10 flex flex-wrap gap-3 text-sm text-slate-300">
              {"Python Flutter FastAPI Docker Cisco Linux MikroTik React".split(" ").map((badge, index) => (
                <motion.span 
                  key={badge} 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                  whileHover={{ scale: 1.1, backgroundColor: "rgba(34, 211, 238, 0.15)" }}
                  className="rounded-full border-2 border-cyan-400/30 bg-cyan-400/10 px-3 py-2 backdrop-blur-xl transition-all duration-300 cursor-pointer hover:border-cyan-400/60 hover:shadow-[0_0_15px_rgba(34,211,238,0.2)]"
                >
                  {badge}
                </motion.span>
              ))}
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, x: 50 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.9 }} className="relative mx-auto flex w-full max-w-xl items-center justify-center">
            <div className="absolute inset-0 rounded-[2rem] bg-gradient-to-br from-cyan-400/20 via-violet-500/10 to-transparent blur-3xl" />
            <div className="relative h-[460px] w-full overflow-hidden rounded-[2rem] border border-white/10 bg-slate-900/70 p-3 shadow-[0_0_80px_rgba(34,211,238,0.15)] backdrop-blur-2xl">
              <div className="absolute inset-0 rounded-[2rem] border border-cyan-400/20" />
              <div className="absolute left-4 top-4 h-2.5 w-2.5 rounded-full bg-cyan-400" />
              <div className="absolute left-8 top-4 h-2.5 w-2.5 rounded-full bg-violet-400" />
              <div className="absolute left-12 top-4 h-2.5 w-2.5 rounded-full bg-fuchsia-400" />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="relative h-72 w-72 rounded-full border border-cyan-400/20 bg-gradient-to-br from-cyan-400/20 via-transparent to-violet-500/20 p-6">
                  <div className="absolute inset-0 animate-[spin_16s_linear_infinite] rounded-full border border-dashed border-cyan-400/30" />
                  <div className="absolute inset-6 rounded-full border border-white/10" />
                  <div className="absolute -right-4 top-12 rounded-full border border-cyan-300/40 bg-slate-950/80 px-3 py-2 text-sm font-medium text-cyan-100">Python</div>
                  <div className="absolute -left-4 bottom-16 rounded-full border border-violet-300/40 bg-slate-950/80 px-3 py-2 text-sm font-medium text-violet-100">Flutter</div>
                  <div className="absolute bottom-0 right-6 rounded-full border border-cyan-300/40 bg-slate-950/80 px-3 py-2 text-sm font-medium text-cyan-100">FastAPI</div>
                  <div className="flex h-full items-center justify-center rounded-full bg-gradient-to-br from-slate-950 via-slate-900 to-slate-800 text-6xl shadow-[0_0_50px_rgba(56,189,248,0.2)]">
                    <Cpu size={72} className="text-cyan-300" />
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <section id="about" className="relative mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
        <div className="mb-12 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="mb-3 text-sm uppercase tracking-[0.35em] text-cyan-300">Về tôi</p>
            <h2 className="text-3xl font-semibold sm:text-4xl">IT Helpdesk & Network Engineer với kinh nghiệm quản lý hạ tầng CNTT.</h2>
          </div>
          <p className="max-w-2xl text-slate-300">Chuyên về cấu hình mạng, quản lý thiết bị, xử lý sự cố hệ thống và tối ưu hóa trải nghiệm người dùng. Xây dựng các giải pháp giám sát mạng hiện đại và phát triển phần mềm quản lý hệ thống.</p>
        </div>
        <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
          <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="reveal-card rounded-[2rem] border border-white/10 bg-white/10 p-8 shadow-[0_0_60px_rgba(2,132,199,0.15)] backdrop-blur-2xl">
            <div className="mb-6 flex items-center gap-3 text-cyan-300"><Sparkles size={20} /> Profile</div>
            <div className="space-y-4 text-sm text-slate-300">
              <div className="flex justify-between border-b border-white/10 pb-3"><span>Tên</span><span className="font-medium text-slate-100">Trần Gia Huy</span></div>
              <div className="flex justify-between border-b border-white/10 pb-3"><span>Số điện thoại</span><span className="font-medium text-slate-100">0933064408</span></div>
              <div className="flex justify-between border-b border-white/10 pb-3"><span>Email</span><span className="font-medium text-slate-100">giahuy064408@gmail.com</span></div>
              <div className="flex justify-between border-b border-white/10 pb-3"><span>Địa chỉ</span><span className="font-medium text-slate-100">Tây Ninh, Việt Nam</span></div>
              <div className="flex justify-between border-b border-white/10 pb-3"><span>Trường</span><span className="font-medium text-slate-100">Đại Học Lạc Hồng</span></div>
              <div className="flex justify-between border-b border-white/10 pb-3"><span>Chuyên ngành</span><span className="font-medium text-slate-100">Công Nghệ Thông Tin</span></div>
              <div className="flex justify-between"><span>Mục tiêu</span><span className="max-w-[14rem] text-right font-medium text-slate-100">Hỗ trợ doanh nghiệp duy trì hệ thống CNTT ổn định, xử lý sự cố hiệu quả.</span></div>
            </div>
          </motion.div>
          <div className="grid gap-6 sm:grid-cols-2">
            {[
              { value: "4+", label: "Năm kinh nghiệm" },
              { value: "500+", label: "Người dùng quản lý" },
              { value: "90+", label: "Thiết bị mạng cấu hình" },
              { value: "3", label: "Giải thưởng năm thực" },
            ].map((stat, index) => (
              <motion.div key={stat.label} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.08 }} className="reveal-card rounded-[1.6rem] border border-white/10 bg-slate-950/60 p-6 backdrop-blur-xl">
                <div className="text-4xl font-semibold text-cyan-300">{stat.value}</div>
                <div className="mt-2 text-sm text-slate-400">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section id="skills" className="relative mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
        <div className="mb-10 max-w-3xl">
          <p className="mb-3 text-sm uppercase tracking-[0.35em] text-cyan-300">Skills</p>
          <h2 className="text-3xl font-semibold sm:text-4xl\">Kỹ năng chuyên sâu trong mạng máy tính, hệ thống IT và phát triển phần mềm.</h2>
        </div>
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {skills.map((skill, index) => {
            const Icon = skill.icon;
            return (
              <motion.div key={skill.title} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.06 }} whileHover={{ y: -8, scale: 1.02 }} className="reveal-card group rounded-[1.6rem] border border-white/10 bg-slate-950/60 p-6 backdrop-blur-xl">
                <div className={`inline-flex rounded-2xl bg-gradient-to-br ${skill.color} p-3 text-white`}>
                  <Icon size={20} />
                </div>
                <div className="mt-5 flex items-center justify-between">
                  <h3 className="text-lg font-semibold text-slate-100">{skill.title}</h3>
                  <span className="text-sm text-cyan-300">{skill.level}</span>
                </div>
                <div className="mt-4 h-2 overflow-hidden rounded-full bg-white/10">
                  <motion.div initial={{ width: 0 }} whileInView={{ width: skill.level }} viewport={{ once: true }} transition={{ duration: 0.8, delay: 0.1 + index * 0.03 }} className={`h-full rounded-full bg-gradient-to-r ${skill.color}`} />
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>

      <section id="projects" className="relative mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
        <div className="mb-10 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="mb-3 text-sm uppercase tracking-[0.35em] text-cyan-300">Projects</p>
            <h2 className="text-3xl font-semibold sm:text-4xl\">Những dự án thực tiễn từ kinh nghiệm IT Helpdesk và Network Engineering.</h2>
          </div>
        </div>
        <div className="grid gap-6 lg:grid-cols-2">
          {projects.map((project, index) => (
            <motion.article key={project.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.08 }} whileHover={{ scale: 1.01, y: -8 }} className="reveal-card overflow-hidden rounded-[2rem] border border-white/10 bg-slate-950/60 shadow-[0_0_60px_rgba(34,211,238,0.12)] backdrop-blur-xl">
              <div className="h-48 bg-gradient-to-br from-cyan-500/20 via-violet-500/10 to-slate-900/80 p-6">
                <div className="flex h-full flex-col justify-between rounded-[1.3rem] border border-white/10 bg-slate-900/70 p-5">
                  <div className="flex items-center justify-between text-sm text-slate-300"><span>{project.time}</span><span className="rounded-full border border-cyan-400/20 bg-cyan-400/10 px-2 py-1 text-cyan-200">{project.role}</span></div>
                  <div className="text-2xl font-semibold text-slate-100">{project.title}</div>
                </div>
              </div>
              <div className="p-6">
                <p className="text-slate-300">{project.description}</p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {project.stack.map((tech) => <span key={tech} className="rounded-full border border-white/10 bg-white/10 px-3 py-1 text-sm text-slate-200">{tech}</span>)}
                </div>
                <div className="mt-6 flex gap-3">
                  <a href={project.demoLink} target={project.demoLink !== '#' ? '_blank' : '_self'} rel="noopener noreferrer" className="group relative inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-cyan-400 to-violet-500 px-4 py-2 text-sm font-semibold text-white overflow-hidden transition-all duration-300 hover:scale-105 hover:shadow-[0_0_20px_rgba(34,211,238,0.5)]">
                    <span className="absolute inset-0 bg-white/20 blur-xl opacity-0 group-hover:opacity-100 transition-opacity" />
                    <span className="relative">Live Demo</span>
                  </a>
                  <a href="#" className="group relative rounded-full border-2 border-cyan-400/50 bg-white/5 px-4 py-2 text-sm font-semibold text-slate-100 overflow-hidden transition-all duration-300 hover:border-cyan-400 hover:bg-cyan-400/10 hover:scale-105 hover:shadow-[0_0_15px_rgba(34,211,238,0.3)]"><span className="absolute inset-0 bg-gradient-to-r from-cyan-400/0 via-cyan-400/50 to-cyan-400/0 opacity-0 group-hover:opacity-100 animate-pulse" /><span className="relative">GitHub</span></a>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      <section id="portfolio" className="relative mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
        <div className="mb-10 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="mb-3 text-sm uppercase tracking-[0.35em] text-cyan-300">Portfolio</p>
            <h2 className="text-3xl font-semibold sm:text-4xl\">Những dự án thực tế phản ánh chuyên môn trong network engineering và IT support.</h2>
          </div>
          <div className="flex flex-wrap gap-3">
            {(["All", "Web", "Mobile", "Backend", "Network", "AI"] as const).map((item) => (
              <button key={item} onClick={() => setFilter(item)} className={`group relative rounded-full border-2 px-4 py-2 text-sm font-medium transition-all duration-300 overflow-hidden ${filter === item ? "border-cyan-300 bg-cyan-400/20 text-cyan-200 scale-105 shadow-[0_0_20px_rgba(34,211,238,0.4)]" : "border-white/20 bg-white/10 text-slate-300 hover:border-cyan-400/50 hover:scale-105 hover:bg-cyan-400/10"}`}>
                <span className={`absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent opacity-0 ${filter === item && "opacity-100"} group-hover:opacity-100 group-hover:animate-pulse transition-opacity`} />
                <span className="relative">{item}</span>
              </button>
            ))}
          </div>
        </div>
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {filteredItems.map((item, index) => (
            <motion.div key={item.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.05 }} whileHover={{ scale: 1.02, y: -8 }} className="reveal-card overflow-hidden rounded-[1.8rem] border border-white/10 bg-slate-950/60 backdrop-blur-xl">
              <div className="flex h-40 items-center justify-center bg-gradient-to-br from-cyan-500/20 via-violet-500/10 to-slate-900/80 text-3xl font-semibold text-slate-100">
                {item.image}
              </div>
              <div className="p-6">
                <div className="text-sm uppercase tracking-[0.25em] text-cyan-300">{item.type}</div>
                <h3 className="mt-2 text-xl font-semibold text-slate-100">{item.title}</h3>
                <p className="mt-3 text-sm text-slate-400">Thiết kế và triển khai hệ thống kỹ thuật chuẩn sản phẩm hiện đại.</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      <section id="experience" className="relative mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
        <div className="mb-10">
          <p className="mb-3 text-sm uppercase tracking-[0.35em] text-cyan-300\">Experience</p>
          <h2 className="text-3xl font-semibold sm:text-4xl\">Hành trình phát triển chuyên môn từ IT Helpdesk đến Network Engineering.</h2>
        </div>
        <div className="space-y-6">
          {timeline.map((item, index) => (
            <motion.div key={item.year} initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="reveal-card rounded-[1.6rem] border border-white/10 bg-slate-950/60 p-6 backdrop-blur-xl">
              <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full border border-cyan-400/30 bg-cyan-400/10 text-cyan-300">{item.year}</div>
                  <div>
                    <h3 className="text-xl font-semibold text-slate-100">{item.title}</h3>
                    <p className="mt-2 text-slate-300">{item.text}</p>
                  </div>
                </div>
                <div className="text-sm uppercase tracking-[0.3em] text-violet-300">Step {index + 1}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      <section id="awards" className="relative mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
        <div className="mb-10">
          <p className="mb-3 text-sm uppercase tracking-[0.35em] text-cyan-300">Awards & Achievements</p>
          <h2 className="text-3xl font-semibold sm:text-4xl">Giải thưởng và thành tích trong học tập và sự nghiệp.</h2>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {[
            {
              year: "2025",
              title: "Giải Nhất",
              description: "Cuộc thi Đấu Trường Thông Tin - CLB Cisco Lạc Hồng",
              icon: Trophy,
            },
            {
              year: "2025",
              title: "Giải Đặc Biệt",
              description: "Moonshot Buildathon - LunaBase Hackathon",
              icon: Rocket,
            },
            {
              year: "2026",
              title: "Giải Ba",
              description: "Cuộc thi Nghiên cứu Khoa học cấp Trường",
              icon: BadgeCheck,
            },
          ].map((award, index) => {
            const Icon = award.icon;
            return (
              <motion.div
                key={award.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                className="reveal-card rounded-[1.6rem] border border-white/10 bg-white/10 p-6 backdrop-blur-xl hover:scale-105 transition-transform"
              >
                <div className="flex items-center gap-3 text-cyan-300 mb-3">
                  <Icon size={24} />
                  <span className="text-lg font-semibold text-slate-100">{award.title}</span>
                </div>
                <p className="text-sm text-slate-300 mb-4">{award.description}</p>
                <p className="text-xs text-slate-400 font-medium">{award.year}</p>
              </motion.div>
            );
          })}
        </div>
      </section>

      <section id="certificates" className="relative mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
        <div className="mb-10">
          <p className="mb-3 text-sm uppercase tracking-[0.35em] text-cyan-300">Certificates</p>
          <h2 className="text-3xl font-semibold sm:text-4xl">Chứng chỉ phản ánh nền tảng kiến thức và sự cam kết học hỏi.</h2>
        </div>
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {certificates.map((cert, index) => {
            const Icon = cert.icon;
            return (
              <motion.div key={cert.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.05 }} whileHover={{ y: -8, scale: 1.01 }} className="reveal-card rounded-[1.6rem] border border-white/10 bg-white/10 p-6 backdrop-blur-xl">
                <div className="flex items-center gap-3 text-cyan-300"><Icon size={20} /><span className="text-lg font-semibold text-slate-100">{cert.title}</span></div>
                <p className="mt-4 text-sm text-slate-300">Chứng chỉ mang lại nền tảng chuyên môn vững chắc trong lĩnh vực công nghệ.</p>
              </motion.div>
            );
          })}
        </div>
      </section>

      <section id="blog" className="relative mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
        <div className="mb-10">
          <p className="mb-3 text-sm uppercase tracking-[0.35em] text-cyan-300">Blog</p>
          <h2 className="text-3xl font-semibold sm:text-4xl\">Bài viết chia sẻ kiến thức về quản lý mạng và IT infrastructure.</h2>
        </div>
        <div className="grid gap-6 lg:grid-cols-3">
          {posts.map((post, index) => (
            <motion.article key={post.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.07 }} className="reveal-card rounded-[1.8rem] border border-white/10 bg-slate-950/60 p-6 backdrop-blur-xl">
              <div className="mb-4 flex items-center justify-between text-sm text-slate-400"><span>{post.date}</span><span className="rounded-full border border-cyan-400/20 bg-cyan-400/10 px-2 py-1 text-cyan-200">{post.tag}</span></div>
              <h3 className="text-xl font-semibold text-slate-100">{post.title}</h3>
              <p className="mt-4 text-slate-300">Phân tích thực tiễn, chiến lược triển khai và các mẹo tối ưu cho hệ thống hiện đại.</p>
              <a href="#" className="mt-6 inline-flex items-center gap-2 text-cyan-300">Read more <ArrowRight size={16} /></a>
            </motion.article>
          ))}
        </div>
      </section>

      <section id="contact" className="relative mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="rounded-[2rem] border border-white/10 bg-slate-950/60 p-8 backdrop-blur-xl">
            <p className="mb-3 text-sm uppercase tracking-[0.35em] text-cyan-300">Contact</p>
            <h2 className="text-3xl font-semibold sm:text-4xl">Hãy kết nối nếu bạn cần một IT Professional thực sự hiệu quả và đáng tin cậy.</h2>
            <div className="mt-8 space-y-4 text-slate-300">
              <div className="flex items-center gap-3"><Mail size={18} className="text-cyan-300" /> giahuy064408@gmail.com</div>
              <div className="flex items-center gap-3"><Phone size={18} className="text-cyan-300" /> 0933064408</div>
            </div>
            <div className="mt-8 flex gap-4 text-slate-200">
              <motion.a 
                href="https://facebook.com" 
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.2, rotateZ: 10 }}
                whileTap={{ scale: 0.95 }}
                className="group relative rounded-full border-2 border-blue-400/40 bg-blue-400/10 p-3 transition-all duration-300 hover:scale-110 hover:border-blue-400/80 hover:shadow-[0_0_20px_rgba(59,130,246,0.4)]"
              >
                <FaFacebook size={20} className="text-blue-400 group-hover:text-blue-300" />
              </motion.a>

              <motion.a 
                href="https://zalo.me/0933064408" 
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.2, rotateZ: -10 }}
                whileTap={{ scale: 0.95 }}
                className="group relative rounded-full border-2 border-cyan-400/40 bg-cyan-400/10 p-3 transition-all duration-300 hover:scale-110 hover:border-cyan-400/80 hover:shadow-[0_0_20px_rgba(34,211,238,0.4)]"
              >
                <span className="text-lg font-bold text-cyan-400 group-hover:text-cyan-300">Z</span>
              </motion.a>

              <motion.a 
                href="https://linkedin.com" 
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.2, rotateZ: 10 }}
                whileTap={{ scale: 0.95 }}
                className="group relative rounded-full border-2 border-sky-400/40 bg-sky-400/10 p-3 transition-all duration-300 hover:scale-110 hover:border-sky-400/80 hover:shadow-[0_0_20px_rgba(14,165,233,0.4)]"
              >
                <FaLinkedin size={20} className="text-sky-400 group-hover:text-sky-300" />
              </motion.a>

              <motion.a 
                href="https://github.com" 
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.2, rotateZ: -10 }}
                whileTap={{ scale: 0.95 }}
                className="group relative rounded-full border-2 border-slate-400/40 bg-slate-400/10 p-3 transition-all duration-300 hover:scale-110 hover:border-slate-400/80 hover:shadow-[0_0_20px_rgba(100,116,139,0.4)]"
              >
                <FaGithub size={20} className="text-slate-400 group-hover:text-slate-300" />
              </motion.a>
            </div>
          </div>
          <form className="rounded-[2rem] border border-white/10 bg-white/10 p-8 backdrop-blur-xl">
            <div className="grid gap-4 md:grid-cols-2">
              <input className="group rounded-2xl border-2 border-white/10 bg-slate-950/70 px-4 py-3 text-slate-100 outline-none transition-all duration-300 focus:border-cyan-400/50 focus:bg-slate-950/90 focus:ring-2 focus:ring-cyan-400/30 focus:shadow-[0_0_15px_rgba(34,211,238,0.2)] hover:border-white/20" placeholder="Your name" />
              <input className="group rounded-2xl border-2 border-white/10 bg-slate-950/70 px-4 py-3 text-slate-100 outline-none transition-all duration-300 focus:border-cyan-400/50 focus:bg-slate-950/90 focus:ring-2 focus:ring-cyan-400/30 focus:shadow-[0_0_15px_rgba(34,211,238,0.2)] hover:border-white/20" placeholder="Your email" />
              <input className="group rounded-2xl border-2 border-white/10 bg-slate-950/70 px-4 py-3 text-slate-100 outline-none transition-all duration-300 focus:border-cyan-400/50 focus:bg-slate-950/90 focus:ring-2 focus:ring-cyan-400/30 focus:shadow-[0_0_15px_rgba(34,211,238,0.2)] hover:border-white/20" placeholder="Phone number" />
              <input className="group rounded-2xl border-2 border-white/10 bg-slate-950/70 px-4 py-3 text-slate-100 outline-none transition-all duration-300 focus:border-cyan-400/50 focus:bg-slate-950/90 focus:ring-2 focus:ring-cyan-400/30 focus:shadow-[0_0_15px_rgba(34,211,238,0.2)] hover:border-white/20" placeholder="Company" />
            </div>
            <textarea className="mt-4 min-h-36 w-full rounded-2xl border border-white/10 bg-slate-950/70 px-4 py-3 text-slate-100 outline-none focus:border-cyan-400/50 focus:bg-slate-950/90 focus:ring-2 focus:ring-cyan-400/30 transition-all" placeholder="Tell me about your project" />
            <button className="group relative mt-6 rounded-full bg-gradient-to-r from-cyan-400 to-violet-500 px-6 py-3 font-semibold text-white shadow-[0_0_20px_rgba(34,211,238,0.3)] transition-all duration-300 hover:scale-105 hover:shadow-[0_0_40px_rgba(34,211,238,0.6)] overflow-hidden">
              <span className="absolute inset-0 bg-white/20 blur-lg opacity-0 group-hover:opacity-100 transition-opacity" />
              <span className="relative">Send message</span>
            </button>
          </form>
        </div>
      </section>

      <footer className="border-t border-white/10 px-4 py-8 text-sm text-slate-400 sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>© 2026 Gia Huy. Crafted with modern engineering and design.</div>
          <div className="flex gap-4">
            <a href="#home" className="transition hover:text-cyan-300">Home</a>
            <a href="#projects" className="transition hover:text-cyan-300">Projects</a>
            <a href="#contact" className="transition hover:text-cyan-300">Contact</a>
          </div>
        </div>
      </footer>

      {showBackToTop && (
        <motion.button 
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} 
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.5 }}
          whileHover={{ scale: 1.15, boxShadow: "0_0_60px_rgba(34,211,238,0.5)" }}
          className="group fixed bottom-6 right-6 z-50 rounded-full border-2 border-cyan-400/50 bg-gradient-to-r from-cyan-400/20 to-violet-400/20 p-3 text-cyan-300 shadow-[0_0_40px_rgba(34,211,238,0.25)] backdrop-blur-xl transition-all duration-300 hover:border-cyan-300 hover:text-cyan-200 overflow-hidden"
        >
          <span className="absolute inset-0 bg-gradient-to-r from-cyan-400/0 via-cyan-400/30 to-cyan-400/0 opacity-0 group-hover:opacity-100 group-hover:animate-pulse" />
          <ArrowRight className="rotate-[-90deg] relative" size={20} />
        </motion.button>
      )}
    </main>
  );
}
