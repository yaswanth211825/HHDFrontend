"use client";

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Search, Home } from 'lucide-react';
import { motion } from 'framer-motion';

export default function MainHeader() {
  const pathname = usePathname();

  const navLinks = [
    { name: "Services Platform", href: "/" },
    { name: "Materials Marketplace", href: "/marketplace" },
    { name: "Design Playground", href: "/playground" },
  ];

  return (
    <header className="fixed top-0 w-full z-50 bg-[#050505]/80 backdrop-blur-md border-b border-white/5 shadow-sm transition-all duration-300">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-3 group px-2">
          <div className="flex flex-col">
            <span className="font-light text-xl tracking-widest text-white leading-none">HAPPY HOME</span>
            <span className="font-medium text-[9px] tracking-[0.3em] text-neutral-500 leading-none mt-1.5 uppercase">Developers</span>
          </div>
        </Link>

        {/* Navigation */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => {
            const isActive = link.href === '/' ? pathname === '/' : pathname.startsWith(link.href);
            return (
              <Link
                key={link.name}
                href={link.href}
                className="relative font-light text-xs tracking-widest uppercase text-neutral-400 hover:text-white transition-colors py-2"
              >
                {link.name}
                {isActive && (
                  <motion.div
                    layoutId="activeTab"
                    className="absolute -bottom-[29px] left-0 right-0 h-[1px] bg-white"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-6">
          <button className="text-neutral-400 hover:text-white transition-colors hidden sm:block">
            <Search size={18} strokeWidth={1.5} />
          </button>
          <Link
            href="/#start"
            className="bg-white text-black px-6 py-2.5 rounded-full text-xs tracking-widest uppercase font-semibold hover:bg-neutral-200 transition-all flex items-center gap-2"
          >
            Start Project
          </Link>
        </div>
      </div>
    </header>
  );
}
