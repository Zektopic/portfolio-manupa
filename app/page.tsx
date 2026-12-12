"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ThemeProvider, createTheme } from "@mui/material/styles";
import { IconButton, Popover, Box } from "@mui/material";
import { Palette, Cloud, Cpu, Briefcase, Linkedin, Github, FileText, Link as LinkIcon, LayoutGrid, ArrowRight } from "lucide-react";
import Link from "next/link";
import { projectsData } from "./data/projects";

// Predefined color presets for the liquid glass UI
const colorPresets = [
  { name: "Ocean", primary: "#0ea5e9", bg: "from-sky-50 via-sky-100 to-indigo-100", blob1: "bg-sky-300/40", blob2: "bg-indigo-300/40" },
  { name: "Sunset", primary: "#f97316", bg: "from-orange-50 via-orange-100 to-rose-100", blob1: "bg-orange-300/40", blob2: "bg-rose-300/40" },
  { name: "Forest", primary: "#10b981", bg: "from-emerald-50 via-emerald-100 to-teal-100", blob1: "bg-emerald-300/40", blob2: "bg-teal-300/40" },
  { name: "Amethyst", primary: "#8b5cf6", bg: "from-purple-50 via-purple-100 to-fuchsia-100", blob1: "bg-purple-300/40", blob2: "bg-fuchsia-300/40" },
];

export default function LiquidGlassHero() {
  const [activeColor, setActiveColor] = useState(colorPresets[0]);
  const [anchorEl, setAnchorEl] = useState<HTMLButtonElement | null>(null);
  const reduced = useReducedMotion() ?? false;

  const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const open = Boolean(anchorEl);
  const id = open ? "color-popover" : undefined;

  // Dynamic MUI theme based on selected color
  const theme = createTheme({
    palette: {
      primary: {
        main: activeColor.primary,
      },
    },
  });

  return (
    <ThemeProvider theme={theme}>
      <main
        className={`relative min-h-screen w-full overflow-hidden flex flex-col items-center justify-center p-6 bg-gradient-to-br ${activeColor.bg} transition-colors duration-1000 ease-in-out`}
      >
        {/* Floating Background Blobs for "Liquid" effect */}
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            x: [0, 80, 0],
            y: [0, -50, 0],
          }}
          transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
          className={`absolute top-1/4 left-1/4 w-[30rem] h-[30rem] rounded-full blur-[100px] pointer-events-none transition-colors duration-1000 ${activeColor.blob1}`}
        />
        <motion.div
          animate={{
            scale: [1, 1.5, 1],
            x: [0, -100, 0],
            y: [0, 80, 0],
          }}
          transition={{ duration: 20, repeat: Infinity, ease: "easeInOut", delay: 2 }}
          className={`absolute bottom-1/4 right-1/4 w-[40rem] h-[40rem] rounded-full blur-[120px] pointer-events-none transition-colors duration-1000 ${activeColor.blob2}`}
        />

        {/* Theme Picker (Material UI) */}
        <Box className="fixed top-6 right-6 md:top-8 md:right-8 z-50">
          <IconButton
            aria-label="Choose accent color"
            aria-describedby={id}
            onClick={handleClick}
            className="bg-white/40 backdrop-blur-xl border border-white/50 shadow-[0_8px_32px_0_rgba(31,38,135,0.1)] hover:bg-white/60 transition-all duration-300"
            color="primary"
          >
            <Palette className="w-6 h-6" />
          </IconButton>
          <Popover
            id={id}
            open={open}
            anchorEl={anchorEl}
            onClose={handleClose}
            anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
            transformOrigin={{ vertical: "top", horizontal: "right" }}
            sx={{
              mt: 2,
              "& .MuiPaper-root": {
                background: "rgba(255, 255, 255, 0.4)",
                backdropFilter: "blur(24px)",
                border: "1px solid rgba(255, 255, 255, 0.5)",
                borderRadius: "20px",
                boxShadow: "0 8px 32px 0 rgba(31, 38, 135, 0.15)",
                padding: "4px",
              },
            }}
          >
            <Box className="p-3 flex gap-4">
              {colorPresets.map((preset) => (
                <button
                  key={preset.name}
                  type="button"
                  onClick={() => { setActiveColor(preset); handleClose(); }}
                  className="w-10 h-10 rounded-full border-2 border-white shadow-md hover:scale-110 transition-transform focus:outline-none focus:ring-2 focus:ring-offset-2 cursor-pointer"
                  style={{ backgroundColor: preset.primary, outlineColor: preset.primary }}
                  aria-label={`Select ${preset.name} theme`}
                  title={preset.name}
                />
              ))}
            </Box>
          </Popover>
        </Box>

        {/* Main Content (Liquid Glass Panel) */}
        <motion.div
          initial={reduced ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="relative z-10 w-full max-w-5xl p-6 sm:p-10 md:p-20 mt-16 md:mt-0 rounded-[2rem] md:rounded-[3rem] border border-white/60 overflow-hidden"
          style={{
            background: "linear-gradient(135deg, rgba(255, 255, 255, 0.6) 0%, rgba(255, 255, 255, 0.2) 100%)",
            backdropFilter: "blur(30px)",
            WebkitBackdropFilter: "blur(30px)",
            boxShadow: "0 24px 64px 0 rgba(0, 0, 0, 0.08), inset 0 0 0 1px rgba(255, 255, 255, 0.3)",
          }}
        >
          {/* Inner highlight logic for that glass edge look */}
          <div className="absolute inset-0 rounded-[3rem] border border-white/80 pointer-events-none" style={{ maskImage: "linear-gradient(to bottom, black, transparent)" }} />
          
          <div className="text-center space-y-6 relative z-10 flex flex-col items-center">
            {/* Profile Avatar Placeholder */}
            <motion.div
              initial={reduced ? false : { scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.05, duration: 0.4 }}
              className="relative w-32 h-32 md:w-40 md:h-40 rounded-full border-4 border-white/60 shadow-xl overflow-hidden mb-2 bg-slate-200/50 backdrop-blur-sm flex items-center justify-center group"
            >
              <img src="/profile-pic.jpg" alt="Manupa Wickramasinghe" className="w-full h-full object-cover" />
              
              {/* Subtle inner glowing ring based on active theme */}
              <div 
                className="absolute inset-0 rounded-full border-2 opacity-50 pointer-events-none" 
                style={{ borderColor: activeColor.primary }} 
              />
            </motion.div>

            <motion.div
              initial={reduced ? false : { scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.1, duration: 0.4 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/50 bg-white/40 backdrop-blur-md text-sm font-medium text-slate-600 shadow-sm"
            >
              <span className="w-2 h-2 rounded-full animate-pulse" style={{ backgroundColor: activeColor.primary }}></span>
              Available for new opportunities
            </motion.div>

            <motion.h1
              className="text-4xl sm:text-5xl md:text-7xl font-light tracking-tight text-slate-800 break-words max-w-full text-center"
              initial={reduced ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1, duration: 0.5 }}
            >
              <Link href="/about-me" className="cursor-default no-underline text-inherit">
                Manupa <span className="font-semibold transition-colors duration-1000 block sm:inline" style={{ color: activeColor.primary }}>Wickramasinghe</span>
              </Link>
            </motion.h1>
            <motion.p
              className="text-xl md:text-2xl font-semibold tracking-tight text-slate-800"
              initial={reduced ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15, duration: 0.5 }}
            >
              Cloud Infrastructure Engineer · Kubernetes, Azure &amp; infrastructure security
            </motion.p>
            <motion.p
              className="text-base md:text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed"
              initial={reduced ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.5 }}
            >
              At Sitecore I help operate 65+ production AKS clusters with Terraform, Flux and GitOps, and lead the cloud
              team&rsquo;s infrastructure security work. I build the tooling around it in Rust, Go and Python, and
              design firmware and circuit boards on the side.
            </motion.p>

            {/* Primary calls to action */}
            <motion.div
              initial={reduced ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25, duration: 0.5 }}
              className="flex flex-wrap items-center justify-center gap-3 pt-2"
            >
              <Link
                href="/cloud"
                className="inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold text-white shadow-lg transition-transform motion-safe:hover:-translate-y-0.5"
                style={{ backgroundColor: activeColor.primary }}
              >
                See my cloud work
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="https://www.linkedin.com/in/manupa-wickramasinghe/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/70 bg-white/70 px-6 py-3 text-sm font-semibold text-slate-700 shadow-sm backdrop-blur-md transition-colors hover:bg-white"
              >
                <Linkedin className="w-4 h-4" />
                Contact me on LinkedIn
              </Link>
            </motion.div>

            {/* Social Links Row */}
            <motion.div 
               initial={reduced ? false : { opacity: 0, y: 12 }}
               animate={{ opacity: 1, y: 0 }}
               transition={{ delay: 0.3, duration: 0.5 }}
               className="flex items-center justify-center gap-4 mt-2"
            >
              <SocialButton href="https://www.linkedin.com/in/manupa-wickramasinghe/" icon={<Linkedin className="w-5 h-5" />} color={activeColor.primary} ariaLabel="LinkedIn" />
              <SocialButton href="https://github.com/manupawickramasinghe" icon={<Github className="w-5 h-5" />} color={activeColor.primary} ariaLabel="GitHub" />
              <SocialButton href="https://zektopic.blogspot.com" icon={<FileText className="w-5 h-5" />} color={activeColor.primary} ariaLabel="Blog" />
              <SocialButton href="https://github.com/Zektopic" icon={<LinkIcon className="w-5 h-5" />} color={activeColor.primary} ariaLabel="GitHub Org" />
            </motion.div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-16 relative z-10">
            <NavButton
              href="/cloud"
              icon={<Cloud className="w-8 h-8" />}
              title="Cloud"
              description="Kubernetes fleets, IaC, GitOps & infra security"
              color={activeColor.primary}
              delay={0.3}
            />
            <NavButton
              href="/embedded"
              icon={<Cpu className="w-8 h-8" />}
              title="Embedded"
              description="Firmware, IoT & PCB design"
              color={activeColor.primary}
              delay={0.35}
            />
            <NavButton
              href="/business"
              icon={<Briefcase className="w-8 h-8" />}
              title="Business"
              description="Leadership & strategy"
              color={activeColor.primary}
              delay={0.4}
            />
          </div>

          {/* Projects Showcase Button */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.45 }}
            className="mt-8 relative z-10"
          >
            <Link href="/projects" className="block outline-none group">
              <motion.div
                whileHover={{ y: -4, scale: 1.01 }}
                whileTap={{ scale: 0.98 }}
                className="flex items-center justify-center gap-3 p-5 rounded-2xl border border-white/50 bg-white/40 backdrop-blur-xl shadow-lg hover:shadow-2xl hover:bg-white/60 transition-all duration-300 relative overflow-hidden"
              >
                <div className="absolute inset-0 -translate-x-full group-hover:animate-[shimmer_2s_infinite] bg-gradient-to-r from-transparent via-white/70 to-transparent skew-x-12" />
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center bg-white/80 border border-white/60 transition-colors duration-1000"
                  style={{ color: activeColor.primary }}
                >
                  <LayoutGrid className="w-5 h-5" />
                </div>
                <div className="text-left">
                  <h2 className="text-lg font-semibold text-slate-800">Project Showcase</h2>
                  <p className="text-sm text-slate-600 font-medium">Browse all {projectsData.length} projects</p>
                </div>
              </motion.div>
            </Link>
          </motion.div>
        </motion.div>
      </main>
    </ThemeProvider>
  );
}

function NavButton({ href, icon, title, description, color, delay }: { href: string; icon: React.ReactNode; title: string; description: string; color: string; delay: number }) {
  return (
    <Link href={href} className="block h-full outline-none group">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay, ease: "easeOut" }}
        whileHover={{ y: -8, scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        className="h-full flex flex-col items-center text-center p-8 rounded-3xl border border-white/50 bg-white/40 backdrop-blur-xl shadow-lg hover:shadow-2xl hover:bg-white/60 transition-all duration-300 relative overflow-hidden"
      >
        {/* Hover glint effect */}
        <div className="absolute inset-0 -translate-x-full group-hover:animate-[shimmer_2s_infinite] bg-gradient-to-r from-transparent via-white/70 to-transparent skew-x-12" />

        <div
          className="w-20 h-20 rounded-2xl flex items-center justify-center mb-6 shadow-inner bg-white/80 transition-colors duration-1000 border border-white/60"
          style={{ color: color }}
        >
          {icon}
        </div>
        <h2 className="text-2xl font-semibold text-slate-800 mb-3">{title}</h2>
        <p className="text-slate-600 font-medium">{description}</p>
      </motion.div>
    </Link>
  );
}

function SocialButton({ href, icon, color, ariaLabel }: { href: string; icon: React.ReactNode; color: string; ariaLabel: string }) {
  return (
    <Link 
      href={href} 
      target="_blank" 
      rel="noopener noreferrer" 
      aria-label={ariaLabel}
      className="group outline-none"
    >
      <motion.div
        whileHover={{ y: -4, scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        className="w-10 h-10 rounded-full bg-white/50 backdrop-blur-md border border-white/60 shadow-sm flex items-center justify-center text-slate-600 transition-colors duration-300 hover:bg-white/80"
        style={{ '--hover-color': color } as React.CSSProperties}
      >
        <div className="transition-colors duration-300 group-hover:text-[var(--hover-color)]">
          {icon}
        </div>
      </motion.div>
    </Link>
  );
}
