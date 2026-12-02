"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { ArrowRight, Code2, ShieldCheck, Rocket } from "lucide-react";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden"
    >
      {/* Background decorations */}
      <div className="pointer-events-none absolute -left-32 -top-32 h-80 w-80 rounded-full bg-purple-700/40 blur-[100px]" />
      <div className="pointer-events-none absolute -right-40 top-1/3 h-[500px] w-[500px] rounded-full bg-indigo-700/20 blur-[140px]" />

      <div className="container-custom relative z-10 grid items-center gap-12 pb-24 pt-36 lg:grid-cols-[1.05fr_0.95fr]">
        {/* LEFT CONTENT */}
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="mb-7 inline-flex items-center gap-3 rounded-full border border-emerald-400/30 bg-emerald-400/[0.07] px-5 py-2">
            <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
            <span className="text-sm font-medium text-emerald-300">
              Available for new opportunities
            </span>
          </div>

          <p className="mb-4 text-xl font-semibold text-zinc-200">
            Hello, I&apos;m Sarina Aryal
          </p>

          <h1 className="text-5xl leading-[1.1] font-extrabold tracking-tight text-white sm:text-6xl lg:text-[70px]">
            Crafting Secure <br />
            <span className="bg-gradient-to-r from-purple-400 via-fuchsia-400 to-indigo-400 bg-clip-text text-transparent">
              Digital Experiences.
            </span>
          </h1>

          <p className="mt-8 max-w-xl text-base leading-8 text-zinc-300 sm:text-lg">
            Flutter Developer with 2+ years of experience building enterprise
            FinTech and ERP applications. Specialized in secure data handling,
            AES-GCM encryption, and complex API integrations.
          </p>

          <div className="mt-9 flex flex-wrap gap-4">
            <a
              href="#projects"
              className="group inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-violet-600 to-fuchsia-500 px-8 py-4 font-semibold text-white shadow-xl shadow-purple-600/25 transition-all hover:-translate-y-1 hover:shadow-purple-500/40"
            >
              Explore My Work
              <ArrowRight
                size={19}
                className="transition-transform group-hover:translate-x-1"
              />
            </a>
            <a
              href="#contact"
              className="rounded-full border border-purple-400/70 bg-white/[0.02] px-8 py-4 font-semibold text-white transition-all hover:bg-purple-500/15"
            >
              Contact Me
            </a>
          </div>
        </motion.div>

        {/* RIGHT PROFILE VISUAL */}
        {/* RIGHT PROFILE VISUAL */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="relative mx-auto flex w-full max-w-[510px] items-center justify-center py-12"
        >
          {/* Background Glow - Moved to z-0 so it stays behind */}
          <div className="absolute inset-8 z-0 rounded-full bg-purple-600/40 blur-[80px]" />

          {/* Image Frame */}
          <div className="relative z-10 h-[420px] w-[300px] overflow-hidden rounded-[35px] border-2 border-purple-400/70 bg-gradient-to-br from-violet-700 via-[#28205a] to-[#100e20] shadow-[0_0_50px_rgba(124,58,237,0.4)] sm:h-[510px] sm:w-[370px]">
            <Image
              src="/images/profile.png"
              alt="Sarina Aryal"
              fill
              priority
              sizes="(min-width: 640px) 370px, 300px"
              className="object-cover object-center contrast-[1.05] saturate-[1.1]"
            />
            {/* Optional: A slight dark gradient at the bottom so the floating badges pop */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#090812]/60 via-transparent to-transparent pointer-events-none" />
          </div>

          {/* Floating Badges based on your Resume */}
          <div className="absolute left-[-10px] top-[100px] z-20 flex items-center gap-3 rounded-2xl border border-purple-400/30 bg-[#171429]/90 px-4 py-3 shadow-xl backdrop-blur-xl">
            <ShieldCheck className="text-emerald-400" size={24} />
            <div>
              <p className="text-sm font-semibold text-white">Secure</p>
              <p className="text-xs text-zinc-400">Encryption</p>
            </div>
          </div>

          <div className="absolute right-[-10px] top-[150px] z-20 flex items-center gap-3 rounded-2xl border border-purple-400/30 bg-[#171429]/90 px-4 py-3 shadow-xl backdrop-blur-xl">
            <Code2 className="text-purple-400" size={24} />
            <div>
              <p className="text-sm font-semibold text-white">FinTech</p>
              <p className="text-xs text-zinc-400">Integration</p>
            </div>
          </div>

          <div className="absolute bottom-[80px] right-[-10px] z-20 flex items-center gap-3 rounded-2xl border border-purple-400/30 bg-[#171429]/90 px-4 py-3 shadow-xl backdrop-blur-xl">
            <Rocket className="text-fuchsia-400" size={24} />
            <div>
              <p className="text-sm font-semibold text-white">Enterprise</p>
              <p className="text-xs text-zinc-400">Apps</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
