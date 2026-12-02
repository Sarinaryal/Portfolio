"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { Code2, Smartphone, Zap } from "lucide-react";

export default function About() {
  return (
    <section id="about" className="relative py-24 px-4 sm:px-8">
      <div className="mx-auto max-w-6xl">
        {/* Section Header */}
        <div className="mb-16 text-center">
          <p className="mb-3 text-sm font-bold tracking-widest text-purple-400 uppercase">
            Get to know me
          </p>
          <h2 className="text-4xl font-extrabold text-white md:text-5xl">
            About{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-fuchsia-400">
              Me.
            </span>
          </h2>
        </div>

        <div className="grid items-center gap-16 lg:grid-cols-2">
          {/* Left Side - Image */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative mx-auto w-full max-w-[450px]"
          >
            <div className="absolute -inset-4 rounded-[2rem] bg-gradient-to-tr from-purple-600/30 to-indigo-600/30 blur-2xl" />

            <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-[#13111C]">
              <Image
                src="/images/profile.png"
                alt="About Sarina"
                width={450}
                height={450}
                sizes="(min-width: 1024px) 450px, 90vw"
                className="h-auto w-full object-cover transition-transform duration-500 hover:scale-105"
              />
            </div>

            <div className="absolute -bottom-6 -right-6 flex items-center gap-3 rounded-2xl border border-purple-500/30 bg-[#1b1727] p-4 shadow-xl backdrop-blur-md">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-purple-500/20 text-purple-400">
                <Smartphone size={24} />
              </div>
              <div>
                <p className="text-lg font-bold text-white">2+ Years</p>
                <p className="text-xs text-zinc-400">Experience</p>
              </div>
            </div>
          </motion.div>

          {/* Right Side - Content */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <h3 className="mb-6 text-3xl font-bold leading-tight text-white">
              I enjoy creating technology that makes everyday work simpler.
            </h3>

            <p className="mb-6 text-lg leading-relaxed text-zinc-400">
              I am a passionate Flutter Developer with a strong foundation in
              building scalable, secure, and user-friendly mobile applications.
              I love turning complex problems into elegant, intuitive designs.
            </p>
            <p className="mb-10 text-lg leading-relaxed text-zinc-400">
              When I&apos;m not coding, you can find me exploring new tech trends,
              designing UI concepts, or learning about backend architectures to
              build full-stack solutions.
            </p>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-white/5 bg-white/[0.02] p-5 transition-colors hover:bg-white/[0.04]">
                <Code2 className="mb-3 text-purple-400" size={28} />
                <h4 className="mb-1 font-semibold text-white">Clean Code</h4>
                <p className="text-sm text-zinc-500">
                  Building maintainable and scalable applications.
                </p>
              </div>
              <div className="rounded-2xl border border-white/5 bg-white/[0.02] p-5 transition-colors hover:bg-white/[0.04]">
                <Zap className="mb-3 text-fuchsia-400" size={28} />
                <h4 className="mb-1 font-semibold text-white">
                  Fast Performance
                </h4>
                <p className="text-sm text-zinc-500">
                  Optimizing apps for smooth, 60fps experiences.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
