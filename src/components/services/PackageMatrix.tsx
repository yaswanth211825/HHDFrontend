"use client";

import React, { useState } from 'react';
import { Check, Info, X, SlidersHorizontal } from 'lucide-react';

export default function PackageMatrix() {
  const [highlightDiffs, setHighlightDiffs] = useState(false);

  const tiers = [
    { name: "Basic", price: "₹1,990/sqft", popular: false },
    { name: "Classic", price: "₹2,155/sqft", popular: true },
    { name: "Premium", price: "₹2,555/sqft", popular: false },
    { name: "Royale", price: "₹2,780/sqft", popular: false },
  ];

  const categories = [
    {
      name: "Structure",
      items: [
        { label: "Steel", values: ["Fe 550D — Shree / Dwaraka", "Vizag / JSW One / SAIL", "Vizag / JSW One / SAIL", "Vizag / JSW Neosteel / SAIL"] },
        { label: "Cement", values: ["43 grade surface, 53 grade core — Zuari / Dalmia", "Zuari / Dalmia / Bharathi", "ACC / Ultratech / Ramco Supercrete", "ACC / Ultratech / Ramco Supercrete"] },
        { label: "Aggregates", values: ["20mm & 40mm", "20mm & 40mm", "20mm & 40mm", "20mm & 40mm"] },
        { label: "Block Work", values: ["9\" outer, 4.5\" inner — Standard Red Brick", "9\" outer, 4.5\" inner — Red Brick", "9\" outer, 4.5\" inner — Red Brick", "9\" outer, 4.5\" inner — Red Brick"] },
        { label: "RCC Mix", values: ["M20", "M25", "M25 — ACC / Ultratech", "M25 — ACC / Ultratech"] },
        { label: "Ceiling Height", values: ["Floor-to-floor 10 ft", "Floor-to-floor 10 ft", "Floor-to-floor 10 ft", "Floor-to-floor 10 ft"] },
      ]
    },
    {
      name: "Kitchen",
      items: [
        { label: "Ceramic Wall Dado", values: ["Up to ₹40/sqft", "Up to ₹60/sqft", "Up to ₹80/sqft", "Up to ₹90/sqft"] },
        { label: "Sink", values: ["Up to ₹3,000 — Single bowl SS", "Up to ₹6,000 — Single bowl SS", "Up to ₹8,000 — Futura / Carysil", "Up to ₹8,000 — Futura / Carysil"] },
        { label: "Sink Faucet", values: ["Up to ₹1,300", "Up to ₹2,000", "Up to ₹3,500", "Up to ₹3,500"] },
        { label: "Sink Accessories", values: ["ISI Marked", "Parryware / Hindware / Jaquar", "Parryware / Hindware / Jaquar", "Parryware / Hindware / Jaquar"] },
      ]
    },
    {
      name: "Bathroom",
      items: [
        { label: "Ceramic Wall Dado", values: ["Up to ₹40/sqft", "Up to ₹60/sqft", "Up to ₹80/sqft", "Up to ₹90/sqft"] },
        { label: "Sanitary & CP Fittings", values: ["Up to ₹30,000/1000sqft — Hindware", "Up to ₹50,000/1000sqft — Parryware", "Up to ₹70,000/1000sqft — Jaquar", "Up to ₹80,000/1000sqft — Kohler"] },
        { label: "CPVC Pipe", values: ["Ashirwad / Supreme", "Ashirwad / Supreme", "Ashirwad / Supreme", "Ashirwad / Supreme"] },
        { label: "Bathroom Doors", values: ["Waterproof flush / WPC", "Waterproof flush / WPC", "Waterproof flush / WPC", "Waterproof flush / WPC"] },
        { label: "Solar Heater Provision", values: ["No", "No", "Yes", "Yes"] },
      ]
    },
    {
      name: "Doors & Windows",
      items: [
        { label: "Main Door", values: ["Flush door with veneer & salwood frame — up to ₹20,000", "Teak door & frame — up to ₹30,000", "Teak door & frame — up to ₹40,000", "Teak door & frame — up to ₹50,000"] },
        { label: "Internal Doors", values: ["Membrane/flush door with laminates — up to ₹9,000", "Membrane/flush door with laminates — up to ₹9,000", "Membrane/flush door — up to ₹12,000", "Membrane/flush door — up to ₹13,000"] },
        { label: "Puja Room Door", values: ["Standard flush", "Standard flush", "Teak with carved design", "Teak with carved design"] },
        { label: "Windows", values: ["Aluminium — ₹400/sqft — Jindal", "uPVC — ₹575/sqft — Green Fortune", "uPVC — ₹750/sqft — NCL Veka", "uPVC — ₹1,400/sqft — NCL Veka / Simta"] },
        { label: "Window Grills", values: ["MS Grill — ₹180/sqft basic design", "MS Grill — ₹180/sqft", "MS Grill — ₹200/sqft", "MS Grill — ₹200/sqft"] },
      ]
    },
    {
      name: "Painting",
      items: [
        { label: "Interior Paint", values: ["Tractor Emulsion", "Tractor Shyne Emulsion", "Apcolite Premium Emulsion", "Royale Luxury Emulsion"] },
        { label: "Exterior Paint", values: ["Ace Exterior Emulsion", "Apex Exterior Emulsion", "Apex Emulsion", "Apex Ultima Emulsion"] },
      ]
    },
    {
      name: "Flooring",
      items: [
        { label: "Living & Dining", values: ["Tiles / Granite — up to ₹50/sqft", "Tiles / Granite — up to ₹100/sqft", "Tiles / Granite / Marble — up to ₹140/sqft", "Tiles / Granite / Marble — up to ₹160/sqft"] },
        { label: "Rooms & Kitchen", values: ["Tiles / Granite — up to ₹50/sqft", "Tiles / Granite — up to ₹80/sqft", "Tiles / Granite — up to ₹100/sqft", "Tiles / Granite / Marble — up to ₹140/sqft"] },
        { label: "Balcony", values: ["Anti-skid tiles — up to ₹40/sqft", "Anti-skid tiles — up to ₹50/sqft", "Anti-skid tiles — up to ₹60/sqft", "Anti-skid tiles — up to ₹70/sqft"] },
        { label: "Staircase", values: ["Granite — up to ₹60/sqft", "Granite — up to ₹80/sqft", "Marble — up to ₹100/sqft", "Marble — up to ₹120/sqft"] },
        { label: "Parking", values: ["Anti-skid tiles — up to ₹40/sqft", "Anti-skid tiles — up to ₹50/sqft", "Anti-skid tiles — up to ₹70/sqft", "Anti-skid tiles — up to ₹70/sqft"] },
      ]
    },
    {
      name: "Electrical",
      items: [
        { label: "Fireproof Wiring", values: ["Finolex / Anchor / Havells", "Finolex / Anchor / Havells", "Finolex / Anchor / Havells", "Finolex / Anchor / Havells"] },
        { label: "Switches", values: ["Legrand Allzy / GM", "Roma / Lisha / Havells Fabio", "Legrand Mylinc / Havells Coral", "Schneider Unica / Legrand Myrius"] },
        { label: "Sockets", values: ["Legrand Allzy / GM", "Roma / Lisha / Havells Fabio", "Legrand Mylinc / Havells Coral", "Schneider Unica / Legrand Myrius"] },
        { label: "UPS Provision", values: ["No", "Yes", "Yes", "Yes"] },
        { label: "EV Charging Point", values: ["No", "No", "No", "Yes"] },
      ]
    },
    {
      name: "Others",
      items: [
        { label: "Overhead Tank", values: ["1000 L Sintex", "1500 L Sintex", "2000 L Sintex", "2000 L Sintex — double layer"] },
        { label: "Underground Sump", values: ["4,000 L", "6,000 L", "7,000 L", "8,000 L"] },
        { label: "Staircase Railing", values: ["MS railing with enamel paint", "MS railing with enamel paint", "SS railing", "SS / teak railing"] },
        { label: "Copper Gas Connection", values: ["No", "No", "Yes", "Yes"] },
      ]
    },
  ];

  // Check if a row has all-identical values
  const isRowIdentical = (values: string[]) => values.every(v => v === values[0]);

  return (
    <section id="comparison" className="py-24 bg-[#050505]">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="mb-12">
          <span className="text-yellow-600 font-semibold tracking-wider text-sm uppercase block mb-4">
            Full Transparency
          </span>
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
            <div>
              <h2 className="text-4xl md:text-5xl font-light tracking-tight text-white mb-3">
                Compare Construction Packages
              </h2>
              <p className="text-gray-400 text-lg max-w-xl">
                Every material, every fitting — specified before you sign. No surprises.
              </p>
            </div>
            {/* Highlight Differences Toggle */}
            <button
              onClick={() => setHighlightDiffs(!highlightDiffs)}
              className={`flex items-center gap-2.5 px-5 py-3 rounded-full text-sm font-semibold tracking-wide transition-all border shrink-0 ${
                highlightDiffs
                  ? 'bg-yellow-500 text-black border-yellow-500'
                  : 'bg-transparent text-gray-300 border-neutral-700 hover:border-white hover:text-white'
              }`}
            >
              <SlidersHorizontal size={15} />
              {highlightDiffs ? 'Showing Differences Only' : 'Highlight Differences'}
            </button>
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto rounded-2xl border border-neutral-800 shadow-2xl">
          <table className="w-full text-left border-collapse min-w-[900px]">
            <thead>
              <tr className="bg-neutral-900 border-b border-neutral-800">
                <th className="p-6 border-r border-neutral-800 w-[22%] sticky left-0 z-20 bg-neutral-900">
                  <div className="font-semibold text-white text-base mb-1">Specifications</div>
                  <div className="text-xs text-neutral-500 font-normal flex items-center gap-1">
                    <Info size={11} /> Scroll right on mobile
                  </div>
                </th>
                {tiers.map((tier, idx) => (
                  <th key={idx} className="p-6 border-r border-neutral-800 align-top w-[19.5%] relative">
                    {tier.popular && (
                      <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2">
                        <span className="bg-yellow-500 text-black text-xs font-bold px-3 py-1 rounded-full tracking-wider uppercase">
                          Most Popular
                        </span>
                      </div>
                    )}
                    <h3 className={`text-lg font-bold mb-1 ${tier.popular ? 'text-yellow-400' : 'text-white'}`}>
                      {tier.name}
                    </h3>
                    <div className="text-sm text-neutral-400 mb-4">{tier.price}</div>
                    <a
                      href="/#start"
                      className={`block text-center py-2 text-xs font-semibold rounded-lg transition-colors ${
                        tier.popular
                          ? 'bg-yellow-500 text-black hover:bg-yellow-400'
                          : 'bg-neutral-800 text-white hover:bg-neutral-700'
                      }`}
                    >
                      Select {tier.name}
                    </a>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {categories.map((cat, catIdx) => (
                <React.Fragment key={catIdx}>
                  {/* Category Header */}
                  <tr className="bg-neutral-900/60 border-y border-neutral-800">
                    <td
                      colSpan={5}
                      className="py-3 px-6 font-semibold text-yellow-500 text-xs tracking-widest uppercase sticky left-0 z-10 bg-neutral-900/60"
                    >
                      {cat.name}
                    </td>
                  </tr>

                  {/* Category Rows */}
                  {cat.items.map((item, itemIdx) => {
                    const identical = isRowIdentical(item.values);
                    if (highlightDiffs && identical) return null;
                    return (
                      <tr
                        key={itemIdx}
                        className={`border-b border-neutral-800/60 transition-colors ${
                          !identical && highlightDiffs ? 'bg-yellow-500/5' : 'hover:bg-neutral-900/40'
                        }`}
                      >
                        <td className="py-4 px-6 text-sm font-medium text-neutral-300 bg-[#050505] sticky left-0 z-10 border-r border-neutral-800">
                          {item.label}
                        </td>
                        {item.values.map((val, valIdx) => (
                          <td
                            key={valIdx}
                            className={`py-4 px-6 text-sm border-r border-neutral-800/60 ${
                              val === 'Yes'
                                ? 'text-green-400 font-medium'
                                : val === 'No'
                                ? 'text-neutral-600'
                                : 'text-neutral-400'
                            }`}
                          >
                            {val === 'Yes' ? (
                              <span className="flex items-center gap-1.5">
                                <Check size={13} className="text-green-400" /> Included
                              </span>
                            ) : val === 'No' ? (
                              <span className="flex items-center gap-1.5">
                                <X size={13} className="text-neutral-600" /> Not included
                              </span>
                            ) : (
                              val
                            )}
                          </td>
                        ))}
                      </tr>
                    );
                  })}
                </React.Fragment>
              ))}
            </tbody>
          </table>
        </div>

        <p className="text-center text-sm text-neutral-500 mt-8">
          All prices are indicative. Final cost depends on plot size, location, and customisations.{' '}
          <a href="/#start" className="text-yellow-500 hover:text-yellow-400 transition-colors">
            Get your estimate →
          </a>
        </p>
      </div>
    </section>
  );
}
