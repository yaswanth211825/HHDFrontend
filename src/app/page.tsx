"use client";

import Link from "next/link";
import { ArrowRight, Building2, ShoppingBag, Cpu } from "lucide-react";
import { motion } from "framer-motion";

// ─── Shared fade-up reveal ────────────────────────────────────────────────────

function FadeUp({
  children,
  delay = 0,
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

// ─── 1. HERO — Left text | Right image  (replicates marketplace hero layout) ─

function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center border-b border-[#DADAD7]">
      {/* Split background */}
      <div className="absolute inset-0 flex">
        <div className="w-full md:w-1/2 bg-[#f8f6f0]" />
        <div
          className="hidden md:block w-1/2 bg-cover bg-center"
          style={{
            backgroundImage:
              'url("https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=1400&auto=format&fit=crop&q=85")',
          }}
        />
      </div>

      {/* Subtle gradient fade between split halves */}
      <div className="absolute inset-0 hidden md:block pointer-events-none">
        <div
          className="absolute top-0 bottom-0"
          style={{
            left: "calc(50% - 80px)",
            width: 160,
            background:
              "linear-gradient(to right, #f8f6f0 0%, transparent 100%)",
            zIndex: 1,
          }}
        />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 w-full flex min-h-screen items-center">
        <div className="w-full md:w-1/2 md:pr-16 py-24">
          <FadeUp delay={0.05}>
            <div className="inline-flex items-center gap-2 bg-[#17181B] text-white px-4 py-1.5 rounded-full text-[13px] font-semibold tracking-wider mb-8">
              <Building2 size={14} />
              <span>HAPPY HOME DEVELOPERS</span>
            </div>
          </FadeUp>

          <FadeUp delay={0.15}>
            <h1 className="text-5xl md:text-6xl lg:text-[72px] font-bold tracking-tight leading-[1.0] text-[#17181B] mb-6">
              Build Your
              <br />
              Dream Home —
              <br />
              <span className="text-[#8B6E52]">Engineered to</span>
              <br />
              Perfection
            </h1>
          </FadeUp>

          <FadeUp delay={0.25}>
            <p className="text-lg text-[#3A3A39] mb-10 leading-relaxed max-w-md">
              From land acquisition to final handover — construction management,
              architect-certified premium materials, and AI design tools in one
              intelligent platform.
            </p>
          </FadeUp>

          <FadeUp delay={0.32}>
            <div className="flex flex-wrap gap-4">
              <Link
                href="/services"
                className="inline-flex items-center gap-2 bg-[#17181B] text-white px-8 py-4 rounded-full font-bold text-base hover:bg-[#2a2a2b] transition-colors"
              >
                Start Your Project <ArrowRight size={18} />
              </Link>
              <Link
                href="/marketplace"
                className="inline-flex items-center gap-2 bg-white text-[#17181B] border border-[#DADAD7] px-8 py-4 rounded-full font-bold text-base hover:bg-[#EFEFED] transition-colors"
              >
                Explore Platform
              </Link>
            </div>
          </FadeUp>

          {/* Trust row */}
          <FadeUp delay={0.42}>
            <div className="flex flex-wrap items-center gap-6 mt-12 pt-8 border-t border-[#DADAD7]">
              {[
                { v: "500+", l: "Homes Delivered" },
                { v: "12+", l: "Years Experience" },
                { v: "98%", l: "Client Satisfaction" },
              ].map((s) => (
                <div key={s.l}>
                  <p className="text-2xl font-bold text-[#17181B]">{s.v}</p>
                  <p className="text-sm text-[#3A3A39]">{s.l}</p>
                </div>
              ))}
            </div>
          </FadeUp>
        </div>
      </div>
    </section>
  );
}

// ─── 2. SERVICES — Left image | Right text ────────────────────────────────────

function ServicesSection() {
  const features = [
    "Land acquisition & site evaluation",
    "Architectural drawings & approvals",
    "Transparent fixed-price construction",
    "Interior design & finishing",
    "12-month post-handover warranty",
  ];

  return (
    <section className="relative min-h-screen flex items-center border-b border-[#DADAD7]">
      {/* Split background — image left, warm white right */}
      <div className="absolute inset-0 flex">
        <div
          className="hidden md:block w-1/2 bg-cover bg-center"
          style={{
            backgroundImage:
              'url("/Gemini_Generated_Image_dwk2cpdwk2cpdwk2.png")',
          }}
        />
        <div className="w-full md:w-1/2 bg-[#f8f6f0]" />
      </div>

      {/* Gradient fade between halves */}
      <div className="absolute inset-0 hidden md:block pointer-events-none">
        <div
          className="absolute top-0 bottom-0"
          style={{
            left: "calc(50% - 80px)",
            width: 160,
            background:
              "linear-gradient(to left, #f8f6f0 0%, transparent 100%)",
            zIndex: 1,
          }}
        />
      </div>

      {/* Content — right side */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 w-full flex min-h-screen items-center justify-end">
        <div className="w-full md:w-1/2 md:pl-16 py-24">
          <FadeUp delay={0.05}>
            <div className="inline-flex items-center gap-2 bg-[#17181B] text-white px-4 py-1.5 rounded-full text-[13px] font-semibold tracking-wider mb-8">
              <Building2 size={14} />
              <span>CONSTRUCTION SERVICES</span>
            </div>
          </FadeUp>

          <FadeUp delay={0.15}>
            <h2 className="text-5xl md:text-6xl font-bold tracking-tight leading-[1.0] text-[#17181B] mb-6">
              End-to-End
              <br />
              Home Construction,
              <br />
              <span className="text-[#8B6E52]">Done Right.</span>
            </h2>
          </FadeUp>

          <FadeUp delay={0.22}>
            <p className="text-lg text-[#3A3A39] mb-8 leading-relaxed max-w-md">
              We handle every stage of your home-building journey with complete
              transparency, fixed pricing, and on-time delivery.
            </p>
          </FadeUp>

          <FadeUp delay={0.28}>
            <ul className="space-y-3 mb-10">
              {features.map((f) => (
                <li key={f} className="flex items-center gap-3 text-[#3A3A39]">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#8B6E52] shrink-0" />
                  <span className="text-[15px]">{f}</span>
                </li>
              ))}
            </ul>
          </FadeUp>

          <FadeUp delay={0.35}>
            <Link
              href="/services"
              className="inline-flex items-center gap-2 bg-[#17181B] text-white px-8 py-4 rounded-full font-bold text-base hover:bg-[#2a2a2b] transition-colors"
            >
              Explore Services <ArrowRight size={18} />
            </Link>
          </FadeUp>
        </div>
      </div>
    </section>
  );
}

// ─── 3. MARKETPLACE — Left text | Right image ────────────────────────────────

function MarketplaceSection() {
  const categories = [
    "Flooring & Stone",
    "Lighting",
    "Sanitaryware",
    "Hardware & Fittings",
    "Furniture & Décor",
  ];

  return (
    <section className="relative min-h-screen flex items-center border-b border-[#DADAD7]">
      {/* Split: warm white left, image right */}
      <div className="absolute inset-0 flex">
        <div className="w-full md:w-1/2 bg-white" />
        <div
          className="hidden md:block w-1/2 bg-cover bg-center"
          style={{
            backgroundImage:
              'url("https://images.unsplash.com/photo-1600607688969-a5bfcd646154?w=1400&auto=format&fit=crop&q=85")',
          }}
        />
      </div>

      {/* Gradient seam */}
      <div className="absolute inset-0 hidden md:block pointer-events-none">
        <div
          className="absolute top-0 bottom-0"
          style={{
            left: "calc(50% - 80px)",
            width: 160,
            background: "linear-gradient(to right, #ffffff 0%, transparent 100%)",
            zIndex: 1,
          }}
        />
      </div>

      {/* Content — left */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 w-full flex min-h-screen items-center">
        <div className="w-full md:w-1/2 md:pr-16 py-24">
          <FadeUp delay={0.05}>
            <div className="inline-flex items-center gap-2 bg-[#17181B] text-white px-4 py-1.5 rounded-full text-[13px] font-semibold tracking-wider mb-8">
              <ShoppingBag size={14} />
              <span>THE MARKETPLACE</span>
            </div>
          </FadeUp>

          <FadeUp delay={0.15}>
            <h2 className="text-5xl md:text-6xl font-bold tracking-tight leading-[1.0] text-[#17181B] mb-6">
              Architect-Certified
              <br />
              Premium Materials,
              <br />
              <span className="text-[#8B6E52]">Direct to You.</span>
            </h2>
          </FadeUp>

          <FadeUp delay={0.22}>
            <p className="text-lg text-[#3A3A39] mb-8 leading-relaxed max-w-md">
              The exact imported and premium materials we use in our turnkey
              projects — now available directly to architects, builders, and
              homeowners.
            </p>
          </FadeUp>

          <FadeUp delay={0.28}>
            <div className="flex flex-wrap gap-2 mb-10">
              {categories.map((c) => (
                <span
                  key={c}
                  className="text-[13px] font-medium px-3 py-1.5 rounded-full bg-[#EFEFED] text-[#3A3A39] border border-[#DADAD7]"
                >
                  {c}
                </span>
              ))}
            </div>
          </FadeUp>

          <FadeUp delay={0.35}>
            <Link
              href="/marketplace"
              className="inline-flex items-center gap-2 bg-[#17181B] text-white px-8 py-4 rounded-full font-bold text-base hover:bg-[#2a2a2b] transition-colors"
            >
              Browse Marketplace <ArrowRight size={18} />
            </Link>
          </FadeUp>
        </div>
      </div>
    </section>
  );
}

// ─── 4. PLAYGROUND — Left image | Right text ─────────────────────────────────

function PlaygroundSection() {
  const tools = [
    { icon: "✦", label: "AI Room Designer", desc: "Generate full room layouts instantly" },
    { icon: "◐", label: "Wall Paint Simulator", desc: "Preview any colour on your actual walls" },
    { icon: "⬡", label: "2D to 3D Converter", desc: "Turn floor plans into walkable 3D models" },
  ];

  return (
    <section className="relative min-h-screen flex items-center">
      {/* Split background — image left, off-white right */}
      <div className="absolute inset-0 flex">
        <div
          className="hidden md:block w-1/2 bg-cover bg-center"
          style={{
            backgroundImage:
              'url("/Gemini_Generated_Image_403aqo403aqo403a.png")',
          }}
        />
        <div className="w-full md:w-1/2 bg-[#f8f6f0]" />
      </div>

      {/* Gradient fade */}
      <div className="absolute inset-0 hidden md:block pointer-events-none">
        <div
          className="absolute top-0 bottom-0"
          style={{
            left: "calc(50% - 80px)",
            width: 160,
            background:
              "linear-gradient(to left, #f8f6f0 0%, transparent 100%)",
            zIndex: 1,
          }}
        />
      </div>

      {/* Content — right side */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 w-full flex min-h-screen items-center justify-end">
        <div className="w-full md:w-1/2 md:pl-16 py-24">
          <FadeUp delay={0.05}>
            <div className="inline-flex items-center gap-2 bg-[#17181B] text-white px-4 py-1.5 rounded-full text-[13px] font-semibold tracking-wider mb-8">
              <Cpu size={14} />
              <span>AI PLAYGROUND</span>
            </div>
          </FadeUp>

          <FadeUp delay={0.15}>
            <h2 className="text-5xl md:text-6xl font-bold tracking-tight leading-[1.0] text-[#17181B] mb-6">
              Design Your Home
              <br />
              Before a Single
              <br />
              <span className="text-[#8B6E52]">Brick is Laid.</span>
            </h2>
          </FadeUp>

          <FadeUp delay={0.22}>
            <p className="text-lg text-[#3A3A39] mb-10 leading-relaxed max-w-md">
              Experiment freely with AI-powered design tools. Visualise rooms,
              test paint colours, and convert your floor plan into a 3D model —
              all before construction begins.
            </p>
          </FadeUp>

          <FadeUp delay={0.28}>
            <div className="space-y-4 mb-10">
              {tools.map((t) => (
                <div
                  key={t.label}
                  className="flex items-start gap-4 p-4 bg-white rounded-2xl border border-[#DADAD7]"
                >
                  <span className="text-[#8B6E52] text-xl mt-0.5 w-6 shrink-0">
                    {t.icon}
                  </span>
                  <div>
                    <p className="text-[15px] font-semibold text-[#17181B]">{t.label}</p>
                    <p className="text-[13px] text-[#3A3A39] mt-0.5">{t.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </FadeUp>

          <FadeUp delay={0.35}>
            <Link
              href="/playground"
              className="inline-flex items-center gap-2 bg-[#17181B] text-white px-8 py-4 rounded-full font-bold text-base hover:bg-[#2a2a2b] transition-colors"
            >
              Try the Playground <ArrowRight size={18} />
            </Link>
          </FadeUp>
        </div>
      </div>
    </section>
  );
}

// ─── Page export ──────────────────────────────────────────────────────────────

export default function LandingPage() {
  return (
    <>
      <HeroSection />
      <ServicesSection />
      <MarketplaceSection />
      <PlaygroundSection />
    </>
  );
}
