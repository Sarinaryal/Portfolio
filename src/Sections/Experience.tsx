"use client";

import { motion } from "motion/react";
import { Briefcase, Calendar } from "lucide-react";

export default function Experience() {
  return (
    <section
      id="experience"
      className="relative py-24 px-4 sm:px-8 bg-[#0a0914]/50"
    >
      <div className="mx-auto max-w-4xl">
        <div className="mb-16 text-center">
          <p className="mb-3 text-sm font-bold tracking-widest text-purple-400 uppercase">
            My Journey
          </p>
          <h2 className="text-4xl font-extrabold text-white md:text-5xl">
            Professional{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-fuchsia-400">
              Experience.
            </span>
          </h2>
        </div>

        <div className="relative border-l border-white/10 pl-8">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative mb-12"
          >
            {/* Timeline Dot */}
            <span className="absolute -left-[41px] top-1 flex h-5 w-5 items-center justify-center rounded-full bg-purple-500 shadow-[0_0_15px_rgba(168,85,247,0.5)]">
              <span className="h-2 w-2 rounded-full bg-white" />
            </span>

            <div className="rounded-2xl border border-white/10 bg-[#13111C] p-6 transition-colors hover:border-purple-500/30">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-4">
                <div>
                  <h3 className="text-xl font-bold text-white flex items-center gap-2">
                    <Briefcase size={18} className="text-purple-400" /> Flutter
                    Developer
                  </h3>
                  <p className="text-purple-400 font-medium mt-1">
                    Bizhub Consulting Services
                  </p>
                </div>
                <div className="flex items-center gap-2 text-sm text-zinc-400 mt-2 sm:mt-0 bg-white/5 px-3 py-1 rounded-full w-fit">
                  <Calendar size={14} /> Oct 2024 - Present
                </div>
              </div>

              <ul className="space-y-3 text-sm text-zinc-400 leading-relaxed list-disc list-inside">
                <li>
                  Develop and maintain production mobile applications using
                  Flutter and Dart.
                </li>
                <li>
                  Implement offline-first architecture using Provider,
                  Drift/SQLite, and SharedPreferences.
                </li>
                <li>
                  Integrate REST and OData (SAP B1) APIs using Dio with custom
                  interceptors and authentication.
                </li>
                <li>
                  Implemented AES-GCM encryption/decryption using Pointy Castle,
                  biometric authentication, and passkeys.
                </li>
                <li>
                  Managed deployment and release cycles for Google Play Store
                  and Apple App Store.
                </li>
              </ul>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
