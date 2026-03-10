import Link from 'next/link';
import { Phone, MessageCircle, User, LayoutDashboard } from 'lucide-react';

export default function TopUtilityBar() {
  return (
    <div className="bg-black text-white text-xs md:text-sm py-2 px-6 flex justify-between items-center transition-colors duration-300">
      <div className="flex gap-6 items-center">
        <a href="tel:+919876543210" className="flex items-center gap-2 hover:text-gray-300 transition-colors">
          <Phone size={14} />
          <span className="hidden sm:inline">+91 98765 43210</span>
        </a>
        <a href="https://wa.me/919876543210" className="flex items-center gap-2 hover:text-green-400 transition-colors">
          <MessageCircle size={14} />
          <span className="hidden sm:inline">WhatsApp Us</span>
        </a>
      </div>
      <div className="flex gap-6 items-center">
        <Link href="/login" className="flex items-center gap-2 hover:text-gray-300 transition-colors">
          <User size={14} />
          <span className="hidden sm:inline">Login</span>
        </Link>
        <Link href="/dashboard" className="flex items-center gap-2 hover:text-gray-300 transition-colors text-yellow-500 font-medium">
          <LayoutDashboard size={14} />
          <span className="hidden sm:inline">Client Dashboard</span>
        </Link>
      </div>
    </div>
  );
}
