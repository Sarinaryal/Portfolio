"use client";

import { useState } from "react";
import { Menu, X, Download } from "lucide-react";

const links = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" }, // Added Experience
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed top-0 z-50 w-full px-4 pt-4">
      <nav className="mx-auto flex max-w-[1450px] items-center justify-between gap-4 rounded-full border border-white/10 bg-[#11101c]/80 px-6 py-3 shadow-xl backdrop-blur-xl">
        {/* Logo */}
        <a href="#home" className="flex items-center gap-3">
          <span className="bg-gradient-to-br from-purple-400 to-indigo-500 bg-clip-text text-3xl font-black italic text-transparent">
            SA
          </span>
          <span className="hidden text-lg font-bold text-white sm:block">
            Sarina Aryal
          </span>
        </a>

        {/* Desktop navigation */}
        <div className="hidden items-center gap-1 md:flex">
          {links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="rounded-full px-4 py-2 text-sm font-medium text-zinc-300 transition-all hover:bg-white/10 hover:text-white"
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* CV */}
        <a
          href="/Sarina_Aryal_Resume.pdf" // Make sure to put your PDF in the public folder
          download
          className="hidden items-center gap-2 rounded-full bg-gradient-to-r from-indigo-600 to-purple-600 px-5 py-2.5 text-sm font-semibold text-white transition-all hover:shadow-lg hover:shadow-purple-500/30 sm:flex"
        >
          <Download size={16} />
          Resume
        </a>

        {/* Mobile menu button */}
        <button
          onClick={() => setOpen(!open)}
          className="rounded-xl border border-white/10 bg-white/5 p-2 text-white md:hidden"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      {/* Mobile menu */}
      {open && (
        <div className="mx-auto mt-3 max-w-[1450px] rounded-2xl border border-white/10 bg-[#11101c]/95 p-5 shadow-xl backdrop-blur-xl md:hidden">
          <div className="flex flex-col gap-2">
            {links.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setOpen(false)}
                className="rounded-xl px-4 py-3 text-sm text-zinc-300 hover:bg-purple-500/10 hover:text-white"
              >
                {link.label}
              </a>
            ))}
            <a
              href="/Sarina_Aryal_Resume.pdf"
              download
              className="mt-2 flex items-center justify-center gap-2 rounded-xl bg-purple-600 px-4 py-3 text-sm font-semibold text-white"
            >
              <Download size={16} />
              Download Resume
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
