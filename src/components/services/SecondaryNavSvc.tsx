"use client";

import Link from 'next/link';

export default function SecondaryNavSvc() {
  const links = [
    { name: "Projects", href: "#projects" },
    { name: "Floor Plans", href: "#floor-plans" },
    { name: "Plans", href: "#plans" },
    { name: "Services", href: "#services" },
    { name: "Construction Journey", href: "#journey" },
  ];

  return (
    <div className="bg-white border-b border-gray-100 sticky top-20 z-40 overflow-x-auto shadow-sm">
      <div className="max-w-7xl mx-auto px-6 h-14 flex items-center justify-start md:justify-center gap-8 min-w-max">
        {links.map((link) => (
          <Link 
            key={link.name} 
            href={link.href}
            className={`text-sm font-semibold tracking-wide whitespace-nowrap transition-colors ${link.name === 'Plans' ? 'text-yellow-600 hover:text-yellow-700' : 'text-gray-600 hover:text-black'}`}
          >
            {link.name}
          </Link>
        ))}
      </div>
    </div>
  );
}
