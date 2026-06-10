import Link from "next/link";
import { Button } from "@/components/ui/button";
import MobileNav from "./MobileNav";
import Nav from "./Nav";
import { FaWhatsapp } from "react-icons/fa";

const Header = () => {
  return (
    <header className="sticky top-0 z-50 bg-[#020617] text-white border-b border-white/10 shadow-[0_12px_40px_rgba(0,0,0,0.18)]">
      <div className="container mx-auto flex justify-between items-center px-4 sm:px-6 ">

        {/* Logo */}
        <Link href="/" aria-label="Go to homepage">
          <h1 className="text-2xl md:text-3xl font-bold tracking-tighter hover:text-accent transition-colors">
            Isaac<span className="text-accent">.</span>
          </h1>
        </Link>

        {/* Desktop Nav & WhatsApp button (visible ≥ md) */}
        <div className="hidden md:flex items-center gap-8">
          <Nav />
          <a 
            href="https://wa.me/2348139958224" 
            target="_blank" 
            rel="noopener noreferrer" 
            aria-label="Contact on WhatsApp"
            className="inline-flex items-center gap-2 px-4 py-2 bg-white text-slate-950 hover:bg-slate-100 rounded-full transition-all duration-300 font-semibold shadow-sm"
          >
            <FaWhatsapp className="text-lg" />
            <span className="hidden lg:inline text-sm">WhatsApp</span>
          </a>
        </div>

        {/* Mobile Nav (visible < md) */}
        <div className="md:hidden">
          <MobileNav />
        </div>
      </div>
    </header>
  );
};

export default Header;
