"use client";

import Link from 'next/link';
import { Check, Star, ChevronDown } from 'lucide-react';

const plans = [
  {
    id: "basic",
    name: "Basic",
    price: "₹1,990",
    unit: "/sqft",
    tagline: "Trusted materials, solid construction",
    popular: false,
    features: [
      "ISI-grade cement & steel",
      "Standard flooring up to ₹50/sqft",
      "Aluminium windows",
    ],
  },
  {
    id: "classic",
    name: "Classic",
    price: "₹2,155",
    unit: "/sqft",
    tagline: "Enhanced finishes, modern features",
    popular: true,
    features: [
      "Higher-grade steel & cement",
      "Flooring up to ₹80/sqft",
      "uPVC windows with MS grills",
    ],
  },
  {
    id: "premium",
    name: "Premium",
    price: "₹2,555",
    unit: "/sqft",
    tagline: "Premium quality, architect-designed",
    popular: false,
    features: [
      "Premium steel & cement brands",
      "Flooring up to ₹100/sqft",
      "Teak doors & premium fittings",
    ],
  },
  {
    id: "royale",
    name: "Royale",
    price: "₹2,780",
    unit: "/sqft",
    tagline: "Luxury specification, premium living",
    popular: false,
    features: [
      "Luxury grade materials throughout",
      "Marble flooring up to ₹140/sqft",
      "PU finish kitchen, teak wood doors",
    ],
  },
];

export default function PlansOverview() {
  return (
    <section id="plans" className="py-24 bg-white text-black">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="mb-16">
          <span className="text-yellow-600 font-semibold tracking-wider text-sm uppercase block mb-4">
            Our Packages
          </span>
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
            <h2 className="text-4xl md:text-6xl font-light tracking-tight text-black">
              Choose Your<br />Construction Plan
            </h2>
            <p className="text-gray-500 text-lg max-w-sm leading-relaxed">
              Four tiers designed to match every budget and vision. All plans include full project management.
            </p>
          </div>
        </div>

        {/* Plan Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {plans.map((plan) => (
            <div
              key={plan.id}
              className={`relative border-2 rounded-2xl p-8 flex flex-col transition-all duration-300 hover:shadow-xl hover:-translate-y-1 ${
                plan.popular
                  ? 'border-black bg-black text-white'
                  : 'border-gray-100 bg-white hover:border-black'
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
                  <span className="bg-yellow-500 text-black text-xs font-bold px-4 py-1.5 rounded-full tracking-wider uppercase flex items-center gap-1">
                    <Star size={10} fill="black" /> Most Popular
                  </span>
                </div>
              )}

              <div className="mb-6">
                <h3 className={`text-sm font-semibold tracking-widest uppercase mb-3 ${plan.popular ? 'text-yellow-400' : 'text-gray-400'}`}>
                  {plan.name}
                </h3>
                <div className="flex items-baseline gap-1 mb-2">
                  <span className="text-4xl font-bold">{plan.price}</span>
                  <span className={`text-sm ${plan.popular ? 'text-gray-400' : 'text-gray-400'}`}>{plan.unit}</span>
                </div>
                <p className={`text-sm leading-relaxed ${plan.popular ? 'text-gray-300' : 'text-gray-500'}`}>
                  {plan.tagline}
                </p>
              </div>

              <ul className="space-y-3 mb-8 flex-1">
                {plan.features.map((feature, i) => (
                  <li key={i} className="flex items-start gap-2.5 text-sm">
                    <Check size={15} className={`mt-0.5 shrink-0 ${plan.popular ? 'text-yellow-400' : 'text-black'}`} />
                    <span className={plan.popular ? 'text-gray-300' : 'text-gray-600'}>{feature}</span>
                  </li>
                ))}
              </ul>

              <div className="space-y-3">
                <Link
                  href="/#start"
                  className={`w-full flex items-center justify-center gap-2 py-3 rounded-full text-sm font-semibold tracking-wide transition-all ${
                    plan.popular
                      ? 'bg-yellow-500 text-black hover:bg-yellow-400'
                      : 'bg-black text-white hover:bg-neutral-800'
                  }`}
                >
                  Choose {plan.name}
                </Link>
                <a
                  href="#comparison"
                  className={`w-full flex items-center justify-center gap-1 py-2.5 rounded-full text-xs font-medium tracking-wide transition-all border ${
                    plan.popular
                      ? 'border-white/20 text-gray-300 hover:border-white/40'
                      : 'border-gray-200 text-gray-500 hover:border-gray-400 hover:text-black'
                  }`}
                >
                  Compare Plans <ChevronDown size={13} />
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom note */}
        <p className="text-center text-sm text-gray-400 mt-10">
          Prices vary by location, plot size, and specification. <a href="/#start" className="text-black underline hover:text-yellow-600 transition-colors">Get a custom quote →</a>
        </p>
      </div>
    </section>
  );
}
