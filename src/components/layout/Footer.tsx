import Link from 'next/link';
import { Facebook, Twitter, Instagram, Linkedin, MapPin, Mail, Phone } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-neutral-950 text-white pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-6 mb-16">
        
        {/* Brand Column */}
        <div className="lg:col-span-2">
          <div className="flex items-center gap-2 mb-6">
            <div className="w-10 h-10 bg-white text-black flex items-center justify-center font-bold text-xl rounded-md">
              HHD
            </div>
            <span className="font-bold text-2xl tracking-tight">Happy Home Developers</span>
          </div>
          <p className="text-gray-400 mb-8 max-w-sm leading-relaxed">
            Build your dream home in India from anywhere in the world. Experience transparent, high-quality, end-to-end construction.
          </p>
          <div className="flex gap-4">
            <button className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors"><Facebook size={18} /></button>
            <button className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors"><Twitter size={18} /></button>
            <button className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors"><Instagram size={18} /></button>
            <button className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors"><Linkedin size={18} /></button>
          </div>
        </div>

        {/* Links Columns */}
        <div>
          <h4 className="font-bold text-lg mb-6">Services</h4>
          <ul className="space-y-4 text-gray-400">
            <li><Link href="/services#floor-plans" className="hover:text-white transition-colors">Floor Plans</Link></li>
            <li><Link href="/services#construction" className="hover:text-white transition-colors">Construction Flow</Link></li>
            <li><Link href="/services#interior" className="hover:text-white transition-colors">Interior Design</Link></li>
            <li><Link href="/services#packages" className="hover:text-white transition-colors">Building Packages</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-bold text-lg mb-6">Marketplace</h4>
          <ul className="space-y-4 text-gray-400">
            <li><Link href="/marketplace?category=lighting" className="hover:text-white transition-colors">Lighting</Link></li>
            <li><Link href="/marketplace?category=tiles" className="hover:text-white transition-colors">Premium Tiles</Link></li>
            <li><Link href="/marketplace?category=furniture" className="hover:text-white transition-colors">Furniture</Link></li>
            <li><Link href="/marketplace?category=materials" className="hover:text-white transition-colors">Construction Materials</Link></li>
          </ul>
        </div>

        {/* Contact Column */}
        <div>
          <h4 className="font-bold text-lg mb-6">Contact Us</h4>
          <ul className="space-y-4 text-gray-400">
            <li className="flex gap-3">
              <MapPin size={20} className="shrink-0 text-gray-300" />
              <span>123 Architecture Blvd, Tech Park, Hyderabad, India</span>
            </li>
            <li className="flex gap-3">
              <Phone size={20} className="shrink-0 text-gray-300" />
              <span>+91 98765 43210</span>
            </li>
            <li className="flex gap-3">
              <Mail size={20} className="shrink-0 text-gray-300" />
              <span>hello@happyhome.com</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 pt-8 border-t border-white/10 text-center md:text-left text-gray-500 text-sm flex flex-col md:flex-row justify-between items-center gap-4">
        <p>© {new Date().getFullYear()} Happy Home Developers. All rights reserved.</p>
        <div className="flex gap-6">
          <Link href="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link>
          <Link href="/terms" className="hover:text-white transition-colors">Terms of Service</Link>
        </div>
      </div>
    </footer>
  );
}
