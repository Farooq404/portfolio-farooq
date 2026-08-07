"use client";

import { motion } from "framer-motion";
import { ArrowDown } from "lucide-react";
import Link from "next/link";

const GithubIcon = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.03c3.15-.38 6.5-1.4 6.5-7.1a5.8 5.8 0 0 0-1.6-4.03 5.9 5.9 0 0 0-.16-4.03s-1.3-.4-4.2 1.5a14.5 14.5 0 0 0-7.8 0c-2.9-1.9-4.2-1.5-4.2-1.5a5.9 5.9 0 0 0-.16 4.03A5.8 5.8 0 0 0 2 10.87c0 5.7 3.34 6.7 6.49 7.07a4.8 4.8 0 0 0-1 3.03V22"></path>
    <path d="M9 20c-5 1.5-5-2.5-7-3"></path>
  </svg>
);

const LinkedinIcon = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
    <rect width="4" height="12" x="2" y="9"></rect>
    <circle cx="4" cy="4" r="2"></circle>
  </svg>
);

const PhoneIcon = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
  </svg>
);

const ExternalLinkIcon = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path>
    <polyline points="15 3 21 3 21 9"></polyline>
    <line x1="10" y1="14" x2="21" y2="3"></line>
  </svg>
);

const SearchIcon = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
);

const CodeIcon = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><polyline points="16 18 22 12 16 6"></polyline><polyline points="8 6 2 12 8 18"></polyline></svg>
);

const RocketIcon = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z"></path><path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z"></path><path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0"></path><path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5"></path></svg>
);

const NextjsLogo = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 180 180" width="24" height="24" className={className} fill="currentColor">
    <path fillRule="evenodd" clipRule="evenodd" d="M90 180C40.294 180 0 139.706 0 90C0 40.294 40.294 0 90 0C139.706 0 180 40.294 180 90C180 139.706 139.706 180 90 180ZM36.143 147.288C49.99 161.42 68.966 170.286 89.972 170.286C134.331 170.286 170.286 134.331 170.286 89.972C170.286 45.613 134.331 9.657 89.972 9.657C45.613 9.657 9.657 45.613 9.657 89.972C9.657 106.327 14.543 121.547 22.951 134.195L120.73 24.321H147.904L46.85 137.936L36.143 147.288ZM132.868 152.091L99.761 106.35L99.718 106.307L68.618 63.385H52.548L114.774 149.336C121.433 145.455 127.464 140.597 132.868 135.032V152.091Z"/>
  </svg>
);

const ReactLogo = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="-11.5 -10.23174 23 20.46348" width="24" height="24" className={className} fill="none" stroke="currentColor" strokeWidth="1">
    <circle cx="0" cy="0" r="2.05" fill="currentColor" stroke="none"/>
    <g>
      <ellipse rx="11" ry="4.2"/>
      <ellipse rx="11" ry="4.2" transform="rotate(60)"/>
      <ellipse rx="11" ry="4.2" transform="rotate(120)"/>
    </g>
  </svg>
);

const TailwindLogo = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="24" height="24" className={className} fill="currentColor">
    <path d="M12.001,4.8c-3.2,0-5.2,1.6-6,4.8c1.2-1.6,2.6-2.2,4.2-1.8c0.913,0.228,1.565,0.89,2.288,1.624 C13.666,10.618,15.027,12,18.001,12c3.2,0,5.2-1.6,6-4.8c-1.2,1.6-2.6,2.2-4.2,1.8c-0.913-0.228-1.565-0.89-2.288-1.624 C16.337,6.182,14.976,4.8,12.001,4.8z M6.001,12c-3.2,0-5.2,1.6-6,4.8c1.2-1.6,2.6-2.2,4.2-1.8c0.913,0.228,1.565,0.89,2.288,1.624 c1.177,1.194,2.538,2.576,5.512,2.576c3.2,0,5.2-1.6,6-4.8c-1.2,1.6-2.6,2.2-4.2,1.8c-0.913-0.228-1.565-0.89-2.288-1.624 C10.337,13.382,8.976,12,6.001,12z"/>
  </svg>
);

const VercelLogo = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="24" height="24" className={className} fill="currentColor">
    <path d="M12 2 2 20h20L12 2Z"/>
  </svg>
);

const GitLogo = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="24" height="24" className={className} fill="currentColor">
    <path d="M23.546 10.93 13.067.452a1.424 1.424 0 0 0-2.014 0l-1.92 1.92 2.183 2.184c.665-.19 1.424.032 1.868.475.466.466.69 1.155.54 1.79l1.96 1.96c.636-.15 1.324.075 1.79.54.829.829.829 2.176 0 3.004-.828.829-2.175.829-3.004 0-.465-.466-.69-1.155-.54-1.791L11.53 8.163v5.613c.19.083.376.195.541.36.828.828.828 2.175 0 3.004-.829.829-2.176.829-3.005 0-.828-.829-.828-2.175 0-3.004.165-.165.352-.277.541-.36V8.163c-.19-.083-.376-.195-.541-.36-.443-.444-1.203-.666-1.868-.476L4.78 4.908.45 9.24a1.424 1.424 0 0 0 0 2.015l10.479 10.478a1.424 1.424 0 0 0 2.014 0l10.589-10.589a1.426 1.426 0 0 0 .014-2.014z"/>
  </svg>
);

const TsLogo = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="24" height="24" className={className} fill="none">
    <rect width="24" height="24" rx="4" fill="#3178C6"/>
    <path d="M12.784 18.064c-.16 1.056-.992 1.968-2.656 1.968-1.824 0-2.896-1.024-2.912-2.8h1.824c.048.88.544 1.408 1.152 1.408.672 0 1.04-.336 1.04-.832 0-1.28-3.04-.848-3.04-3.072 0-1.12.864-1.92 2.384-1.92 1.488 0 2.432.848 2.512 1.984h-1.744c-.048-.56-.448-.848-.896-.848-.512 0-.848.24-.848.688 0 1.088 3.024.704 3.024 3.04l.16.384zM16.92 20H15.08V14.544h-2.336v-1.424h6.544v1.424H16.92V20z" fill="#FFF"/>
  </svg>
);

const JsLogo = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="24" height="24" className={className} fill="none">
    <rect width="24" height="24" rx="4" fill="#F7DF1E"/>
    <path d="M11.664 17.584c-.144.944-.896 1.76-2.384 1.76-1.632 0-2.592-.912-2.608-2.512H8.32c.048.784.48 1.264 1.024 1.264.608 0 .928-.304.928-.752 0-1.152-2.72-.768-2.72-2.752 0-1.008.784-1.728 2.144-1.728 1.328 0 2.176.768 2.256 1.776h-1.568c-.048-.512-.4-.768-.8-.768-.464 0-.768.224-.768.624 0 .976 2.704.64 2.704 2.72l.144.368zM15.464 19.344V13.888h-1.648v-1.424h4.848v1.424H17.16V19.344h-1.696z" fill="#000"/>
  </svg>
);

const skillsData = [
  { name: "Next.js", icon: NextjsLogo, color: "hover:border-white/40 hover:shadow-[0_0_30px_rgba(255,255,255,0.2)]", iconColor: "text-white" },
  { name: "React", icon: ReactLogo, color: "hover:border-blue-500/50 hover:shadow-[0_0_30px_rgba(59,130,246,0.2)]", iconColor: "text-blue-400" },
  { name: "Tailwind CSS", icon: TailwindLogo, color: "hover:border-teal-500/50 hover:shadow-[0_0_30px_rgba(20,184,166,0.2)]", iconColor: "text-teal-400" },
  { name: "TypeScript", icon: TsLogo, color: "hover:border-blue-600/50 hover:shadow-[0_0_30px_rgba(37,99,235,0.2)]", iconColor: "" },
  { name: "JavaScript", icon: JsLogo, color: "hover:border-yellow-400/50 hover:shadow-[0_0_30px_rgba(250,204,21,0.2)]", iconColor: "" },
  { name: "Vercel", icon: VercelLogo, color: "hover:border-gray-400/50 hover:shadow-[0_0_30px_rgba(156,163,175,0.2)]", iconColor: "text-white" },
  { name: "Git", icon: GitLogo, color: "hover:border-orange-500/50 hover:shadow-[0_0_30px_rgba(249,115,22,0.2)]", iconColor: "text-orange-500" },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-background text-foreground selection:bg-primary-500/30">
      {/* Hero Section */}
      <section className="relative min-h-screen flex flex-col justify-center items-center px-4 sm:px-6 lg:px-8 animated-gradient-bg overflow-hidden">
        
        {/* Subtle overlay to blend the gradient */}
        <div className="absolute inset-0 bg-background/40 backdrop-blur-[2px]"></div>

        <div className="relative z-10 w-full max-w-6xl mx-auto grid lg:grid-cols-2 gap-12 lg:gap-16 items-center pt-24 pb-12 lg:py-0">
          
          {/* Left Column - Text and Links */}
          <div className="flex flex-col items-start text-left">
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1, ease: "easeOut" }}
              className="text-5xl sm:text-7xl lg:text-8xl font-extrabold tracking-tight mb-4 text-left w-full"
            >
              Hi, I'm <span className="gradient-text">Farooq</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2, ease: "easeOut" }}
              className="text-lg sm:text-xl lg:text-2xl text-gray-400 max-w-2xl mb-10 font-light text-left"
            >
              A Freelance Web Developer based in Kurnool, India. <br />
              I build bold, modern websites, and help small businesses save time, do more, and scale smarter — with modern websites and AI-powered automation.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.3, ease: "easeOut" }}
              className="flex flex-wrap justify-start gap-4"
            >
              <Link
                href="https://wa.me/916303256665"
                target="_blank"
                rel="noopener noreferrer"
                className="px-8 py-4 rounded-full bg-white text-black font-bold hover:bg-gray-200 transition-colors duration-300 flex items-center gap-2"
              >
                Let's Talk
              </Link>
              
              <Link
                href="https://github.com/Farooq404"
                target="_blank"
                rel="noopener noreferrer"
                className="p-4 rounded-full bg-white/5 border border-white/10 hover:bg-white/10 hover:border-white/20 transition-all duration-300 group"
              >
                <GithubIcon className="w-6 h-6 text-gray-300 group-hover:text-white" />
              </Link>

              <Link
                href="https://linkedin.com/in/farooq-shaik-50a511354"
                target="_blank"
                rel="noopener noreferrer"
                className="p-4 rounded-full bg-white/5 border border-white/10 hover:bg-white/10 hover:border-white/20 transition-all duration-300 group"
              >
                <LinkedinIcon className="w-6 h-6 text-gray-300 group-hover:text-white" />
              </Link>
            </motion.div>
          </div>

          {/* Right Column - Portrait Image */}
          <div className="flex justify-center items-center w-full">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
              className="relative w-full max-w-sm aspect-[4/5]"
            >
              {/* Outer soft glow matching theme */}
              <div className="absolute inset-0 bg-gradient-to-br from-violet-600/30 to-pink-600/30 rounded-3xl blur-2xl transform scale-95 pointer-events-none"></div>
              
              {/* Gradient border around container */}
              <div className="absolute inset-0 bg-gradient-to-br from-violet-500 to-pink-500 rounded-3xl p-[1px] shadow-2xl">
                {/* Inner image container */}
                <div className="relative w-full h-full bg-[#0a0a0a] rounded-[23px] overflow-hidden flex items-center justify-center">
                  <img
                    src="/images/farooq.png"
                    alt="Farooq Portrait"
                    className="w-full h-full object-cover object-center"
                  />
                  {/* Soft bottom vignette overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-60 pointer-events-none"></div>
                </div>
              </div>
            </motion.div>
          </div>

        </div>

        {/* Scroll Down Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 1 }}
          className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-gray-500 z-10"
        >
          <span className="text-xs uppercase tracking-widest font-semibold">Scroll</span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
          >
            <ArrowDown className="w-4 h-4" />
          </motion.div>
        </motion.div>
      </section>

      {/* About Section */}
      <section id="about" className="min-h-screen relative flex items-center justify-center px-4 sm:px-6 lg:px-8 py-24 bg-[#050505]">
        <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
          
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="space-y-6"
          >
            <h2 className="text-3xl sm:text-5xl font-bold tracking-tight">
              Beyond templates. <br />
              <span className="gradient-text">Built for performance.</span>
            </h2>
            
            <p className="text-gray-400 text-lg leading-relaxed">
              I'm Farooq, a freelance web developer based in Kurnool, Andhra Pradesh, India. I specialize in building modern, fast, and scalable digital experiences for local businesses.
            </p>
            
            <p className="text-gray-400 text-lg leading-relaxed">
              My approach is simple but effective: I analyze what's already working for similar businesses in your industry, strip away the bloated legacy code, and rebuild it cleaner, faster, and tailored to your specific needs using Next.js.
            </p>

            <div className="pt-4 flex items-center gap-4">
               <div className="w-12 h-1 bg-gradient-to-r from-violet-500 to-pink-500 rounded-full"></div>
               <span className="text-sm font-semibold text-gray-300 uppercase tracking-widest">Local Focus, Global Standards</span>
            </div>
          </motion.div>

          {/* Visual Element */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7, delay: 0.2, ease: "easeOut" }}
            className="relative h-[400px] w-full rounded-2xl border border-white/5 bg-white/[0.02] overflow-hidden flex items-center justify-center"
          >
            {/* Decorative Gradients */}
            <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-violet-500/20 rounded-full blur-[80px]"></div>
            <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-pink-500/20 rounded-full blur-[80px]"></div>
            
            {/* Abstract Code Block Visual */}
            <div className="relative z-10 w-3/4 max-w-sm bg-black/40 backdrop-blur-md rounded-xl border border-white/10 p-6 shadow-2xl">
              <div className="flex gap-2 mb-6">
                <div className="w-3 h-3 rounded-full bg-red-500/80"></div>
                <div className="w-3 h-3 rounded-full bg-yellow-500/80"></div>
                <div className="w-3 h-3 rounded-full bg-green-500/80"></div>
              </div>
              <div className="space-y-4 font-mono text-sm">
                <div className="flex gap-4"><span className="text-pink-500">const</span> <span className="text-white">developer</span> <span className="text-pink-500">=</span> <span className="text-yellow-300">"Farooq"</span><span className="text-gray-500">;</span></div>
                <div className="flex gap-4"><span className="text-pink-500">const</span> <span className="text-white">location</span> <span className="text-pink-500">=</span> <span className="text-yellow-300">"Kurnool, IN"</span><span className="text-gray-500">;</span></div>
                <div className="flex gap-4 pt-4"><span className="text-violet-400">function</span> <span className="text-blue-400">buildWebsite</span><span className="text-white">()</span> <span className="text-white">{'{'}</span></div>
                <div className="pl-6 text-gray-400">analyzeCompetitors();</div>
                <div className="pl-6 text-gray-400">removeLegacyBloat();</div>
                <div className="pl-6 text-green-400">return nextJsApp.deploy();</div>
                <div className="text-white">{'}'}</div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
      {/* Projects Section */}
      <section id="projects" className="min-h-screen relative flex items-center justify-center px-4 sm:px-6 lg:px-8 py-24 bg-background">
        <div className="max-w-6xl mx-auto w-full">
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="mb-16"
          >
            <h2 className="text-3xl sm:text-5xl font-bold tracking-tight mb-4">
              Featured <span className="gradient-text">Projects</span>
            </h2>
            <p className="text-gray-400 text-lg max-w-2xl">
              A selection of websites built for local businesses. Fast, responsive, and crafted to convert.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            
            {/* Project 1 */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.7, delay: 0.1, ease: "easeOut" }}
              className="group relative rounded-2xl bg-white/[0.02] border border-white/10 p-6 overflow-hidden hover:bg-white/[0.04] transition-colors duration-500"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-violet-500/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              
              <div className="relative z-10 flex flex-col h-full">
                <div className="flex justify-between items-start mb-6">
                  <div className="w-12 h-12 rounded-xl bg-violet-500/20 flex items-center justify-center border border-violet-500/30">
                    <span className="font-bold text-violet-400">BH</span>
                  </div>
                  <Link
                    href="https://bingeheaven.in"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 rounded-full bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white transition-all duration-300 transform group-hover:scale-110"
                  >
                    <ExternalLinkIcon className="w-5 h-5" />
                  </Link>
                </div>
                
                <h3 className="text-2xl font-bold mb-3 text-white group-hover:text-violet-400 transition-colors duration-300">Binge Heaven</h3>
                <p className="text-gray-400 flex-grow mb-8">
                  Book Binge Heaven private theatre for birthdays, parties, and special occasions. A dedicated space for celebration.
                </p>
                
                <div className="flex flex-wrap gap-2 mt-auto">
                  <span className="px-3 py-1 rounded-full bg-white/5 text-xs text-gray-300 border border-white/5">Next.js</span>
                  <span className="px-3 py-1 rounded-full bg-white/5 text-xs text-gray-300 border border-white/5">Tailwind CSS</span>
                </div>
              </div>
              
              {/* Hover Glow Effect */}
              <div className="absolute -bottom-2 -right-2 w-32 h-32 bg-violet-500/20 blur-[50px] group-hover:bg-violet-500/40 transition-colors duration-500"></div>
            </motion.div>

            {/* Project 2 */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.7, delay: 0.2, ease: "easeOut" }}
              className="group relative rounded-2xl bg-white/[0.02] border border-white/10 p-6 overflow-hidden hover:bg-white/[0.04] transition-colors duration-500"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-pink-500/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              
              <div className="relative z-10 flex flex-col h-full">
                <div className="flex justify-between items-start mb-6">
                  <div className="w-12 h-12 rounded-xl bg-pink-500/20 flex items-center justify-center border border-pink-500/30">
                    <span className="font-bold text-pink-400">AC</span>
                  </div>
                  <Link
                    href="https://almadhinacomputers.vercel.app/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 rounded-full bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white transition-all duration-300 transform group-hover:scale-110"
                  >
                    <ExternalLinkIcon className="w-5 h-5" />
                  </Link>
                </div>
                
                <h3 className="text-2xl font-bold mb-3 text-white group-hover:text-pink-400 transition-colors duration-300">Al-Madina Computers</h3>
                <p className="text-gray-400 flex-grow mb-8">
                  Windows laptop & desktop specialists in Ashoknagar, Kurnool. Trusted family-run computer shop providing hardware repairs and custom builds.
                </p>
                
                <div className="flex flex-wrap gap-2 mt-auto">
                  <span className="px-3 py-1 rounded-full bg-white/5 text-xs text-gray-300 border border-white/5">Next.js</span>
                  <span className="px-3 py-1 rounded-full bg-white/5 text-xs text-gray-300 border border-white/5">Tailwind CSS</span>
                </div>
              </div>
              
              {/* Hover Glow Effect */}
              <div className="absolute -bottom-2 -right-2 w-32 h-32 bg-pink-500/20 blur-[50px] group-hover:bg-pink-500/40 transition-colors duration-500"></div>
            </motion.div>

            {/* Project 3 */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.7, delay: 0.3, ease: "easeOut" }}
              className="group relative rounded-2xl bg-white/[0.02] border border-white/10 p-6 overflow-hidden hover:bg-white/[0.04] transition-colors duration-500"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              
              <div className="relative z-10 flex flex-col h-full">
                <div className="flex justify-between items-start mb-6">
                  <div className="w-12 h-12 rounded-xl bg-blue-500/20 flex items-center justify-center border border-blue-500/30">
                    <span className="font-bold text-blue-400">IM</span>
                  </div>
                  <Link
                    href="https://sharinganinnomind.vercel.app/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 rounded-full bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white transition-all duration-300 transform group-hover:scale-110"
                  >
                    <ExternalLinkIcon className="w-5 h-5" />
                  </Link>
                </div>
                
                <h3 className="text-2xl font-bold mb-3 text-white group-hover:text-blue-400 transition-colors duration-300">Inno Minds Spin Round</h3>
                <p className="text-gray-400 flex-grow mb-8">
                  Anime-inspired live quiz event system. Features a host control panel for team registration & rounds setup, and a stage dashboard with difficulty wheels and audio-visual cues.
                </p>
                
                <div className="flex flex-wrap gap-2 mt-auto">
                  <span className="px-3 py-1 rounded-full bg-white/5 text-xs text-gray-300 border border-white/5">HTML5</span>
                  <span className="px-3 py-1 rounded-full bg-white/5 text-xs text-gray-300 border border-white/5">Vanilla CSS</span>
                  <span className="px-3 py-1 rounded-full bg-white/5 text-xs text-gray-300 border border-white/5">JavaScript</span>
                </div>
              </div>
              
              {/* Hover Glow Effect */}
              <div className="absolute -bottom-2 -right-2 w-32 h-32 bg-blue-500/20 blur-[50px] group-hover:bg-blue-500/40 transition-colors duration-500"></div>
            </motion.div>

          </div>
        </div>
      </section>
      {/* Process Section */}
      <section id="process" className="min-h-screen relative flex items-center justify-center px-4 sm:px-6 lg:px-8 py-24 bg-[#050505]">
        <div className="max-w-6xl mx-auto w-full">
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="mb-20 text-center"
          >
            <h2 className="text-3xl sm:text-5xl font-bold tracking-tight mb-4">
              How It <span className="gradient-text">Works</span>
            </h2>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              A streamlined workflow designed to deliver high-performance websites quickly and efficiently.
            </p>
          </motion.div>

          <div className="relative">
            {/* Connecting Line (Desktop) */}
            <div className="hidden md:block absolute top-[28px] left-0 w-full h-[2px] bg-white/5 z-0"></div>
            {/* Connecting Line (Mobile) */}
            <div className="block md:hidden absolute top-0 left-[27px] w-[2px] h-full bg-white/5 z-0"></div>

            <div className="grid md:grid-cols-3 gap-12 md:gap-8 relative z-10">
              
              {/* Step 1 */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.7, delay: 0.1, ease: "easeOut" }}
                className="relative flex flex-row md:flex-col items-start md:items-center gap-6 md:gap-6 text-left md:text-center group"
              >
                <div className="w-14 h-14 rounded-full bg-[#050505] border-2 border-white/10 flex items-center justify-center shadow-[0_0_30px_rgba(139,92,246,0.1)] group-hover:border-violet-500/50 group-hover:shadow-[0_0_30px_rgba(139,92,246,0.3)] transition-all duration-500 z-10 shrink-0">
                  <SearchIcon className="w-6 h-6 text-violet-400 group-hover:scale-110 transition-transform duration-500" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white mb-2 group-hover:text-violet-400 transition-colors duration-300">1. Analyze</h3>
                  <p className="text-gray-400">
                    I study a reference site or what's already working for similar local businesses to understand the structure and design patterns.
                  </p>
                </div>
              </motion.div>

              {/* Step 2 */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.7, delay: 0.3, ease: "easeOut" }}
                className="relative flex flex-row md:flex-col items-start md:items-center gap-6 md:gap-6 text-left md:text-center group"
              >
                <div className="w-14 h-14 rounded-full bg-[#050505] border-2 border-white/10 flex items-center justify-center shadow-[0_0_30px_rgba(236,72,153,0.1)] group-hover:border-pink-500/50 group-hover:shadow-[0_0_30px_rgba(236,72,153,0.3)] transition-all duration-500 z-10 shrink-0">
                  <CodeIcon className="w-6 h-6 text-pink-400 group-hover:scale-110 transition-transform duration-500" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white mb-2 group-hover:text-pink-400 transition-colors duration-300">2. Rebuild</h3>
                  <p className="text-gray-400">
                    I rebuild the core concept from the ground up, making it cleaner, highly responsive, and significantly faster using Next.js & Tailwind.
                  </p>
                </div>
              </motion.div>

              {/* Step 3 */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.7, delay: 0.5, ease: "easeOut" }}
                className="relative flex flex-row md:flex-col items-start md:items-center gap-6 md:gap-6 text-left md:text-center group"
              >
                <div className="w-14 h-14 rounded-full bg-[#050505] border-2 border-white/10 flex items-center justify-center shadow-[0_0_30px_rgba(59,130,246,0.1)] group-hover:border-blue-500/50 group-hover:shadow-[0_0_30px_rgba(59,130,246,0.3)] transition-all duration-500 z-10 shrink-0">
                  <RocketIcon className="w-6 h-6 text-blue-400 group-hover:scale-110 transition-transform duration-500" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white mb-2 group-hover:text-blue-400 transition-colors duration-300">3. Polish & Launch</h3>
                  <p className="text-gray-400">
                    I refine the details, add smooth micro-interactions, optimize for SEO, and deploy directly to Vercel for instant global edge access.
                  </p>
                </div>
              </motion.div>

            </div>
          </div>
        </div>
      </section>
      {/* Skills & Stack Section */}
      <section id="skills" className="min-h-screen relative flex flex-col justify-center px-4 sm:px-6 lg:px-8 py-24 bg-background">
        <div className="max-w-5xl mx-auto w-full text-center">
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="mb-16"
          >
            <h2 className="text-3xl sm:text-5xl font-bold tracking-tight mb-4">
              Core <span className="gradient-text">Technologies</span>
            </h2>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              My go-to tech stack for building fast, scalable, and beautifully designed web applications.
            </p>
          </motion.div>

          <div className="flex flex-wrap justify-center gap-6">
            {skillsData.map((skill, index) => (
              <motion.div
                key={skill.name}
                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                whileInView={{ opacity: 1, scale: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: index * 0.1, ease: "easeOut" }}
                className={`flex items-center gap-4 px-6 py-4 rounded-xl bg-white/[0.03] border border-white/5 cursor-default transition-all duration-300 transform hover:-translate-y-2 ${skill.color}`}
              >
                <skill.icon className={`w-8 h-8 ${skill.iconColor}`} />
                <span className="text-lg font-semibold text-gray-200">{skill.name}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      {/* Contact Section */}
      <section id="contact" className="relative flex flex-col items-center justify-center px-4 sm:px-6 lg:px-8 py-32 min-h-screen bg-[#050505] overflow-hidden">
        
        {/* Decorative Background Glows */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 max-w-3xl h-px bg-gradient-to-r from-transparent via-white/10 to-transparent"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-violet-500/10 rounded-full blur-[100px] pointer-events-none"></div>

        <div className="max-w-3xl mx-auto w-full text-center relative z-10 flex flex-col items-center justify-center flex-grow">
          
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 30 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7, ease: "easeOut" }}
          >
            <h2 className="text-4xl sm:text-6xl font-bold tracking-tight mb-6">
              Let's build something <br />
              <span className="gradient-text">extraordinary.</span>
            </h2>
            
            <p className="text-gray-400 text-lg sm:text-xl max-w-xl mx-auto mb-12">
              Whether you need a complete website overhaul or a high-performance web app from scratch, I'm ready to help you win local and scale global.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
              <Link
                href="https://wa.me/916303256665"
                target="_blank"
                rel="noopener noreferrer"
                className="group relative inline-flex items-center justify-center px-8 py-4 font-bold text-white transition-all duration-500 bg-white/5 border border-white/10 rounded-full overflow-hidden hover:scale-105 hover:border-violet-500/50 hover:shadow-[0_0_40px_rgba(139,92,246,0.3)]"
              >
                <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-violet-600 via-pink-600 to-blue-600 opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10"></div>
                <PhoneIcon className="w-5 h-5 mr-3" />
                Chat on WhatsApp
              </Link>
              <Link
                href="https://linkedin.com/in/farooq-shaik-50a511354"
                target="_blank"
                rel="noopener noreferrer"
                className="group relative inline-flex items-center justify-center px-8 py-4 font-bold text-white transition-all duration-500 bg-white/5 border border-white/10 rounded-full overflow-hidden hover:scale-105 hover:border-violet-500/50 hover:shadow-[0_0_40px_rgba(139,92,246,0.3)]"
              >
                <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-violet-600 via-pink-600 to-blue-600 opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10"></div>
                <LinkedinIcon className="w-5 h-5 mr-3" />
                Connect on LinkedIn
              </Link>
            </div>
          </motion.div>
        </div>

        {/* Footer */}
        <div className="absolute bottom-6 text-gray-500 text-sm">
          © {new Date().getFullYear()} Farooq. Built with Next.js & Tailwind.
        </div>
      </section>
    </main>
  );
}
