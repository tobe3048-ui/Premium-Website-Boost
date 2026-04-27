import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useBooking } from './BookingPanel';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { openBooking } = useBooking();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const links = ['Services', 'Team', 'Gallery', 'Reviews', 'Contact'];

  return (
    <>
      {/* Announcement Bar */}
      <div className="bg-secondary text-secondary-foreground py-2 px-4 text-center z-50 relative">
        <p className="font-sans text-[10px] md:text-xs font-medium tracking-[0.25em] uppercase">
          Now Accepting Walk-Ins & Online Bookings &mdash; Open 7 Days a Week
        </p>
      </div>

      <nav
        className={`fixed w-full z-40 transition-all duration-700 ${
          scrolled 
            ? 'top-0 bg-background/95 backdrop-blur-md shadow-sm py-4 text-foreground' 
            : 'top-[36px] bg-transparent py-6 text-white'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
          {/* Logo */}
          <a href="#" className="flex flex-col leading-none group">
            <span className="font-serif text-3xl font-light tracking-[0.1em] group-hover:opacity-80 transition-opacity">
              Lumière
            </span>
            <span className={`font-sans text-[9px] font-medium tracking-[0.4em] uppercase mt-1 ${scrolled ? 'text-muted-foreground' : 'text-white/70'}`}>
              Nail Salon & Spa
            </span>
          </a>

          {/* Desktop Links */}
          <ul className="hidden md:flex items-center gap-10">
            {links.map((link) => (
              <li key={link}>
                <a
                  href={`#${link.toLowerCase()}`}
                  className="font-sans text-xs font-medium tracking-[0.2em] uppercase hover:text-secondary transition-colors duration-300 relative after:absolute after:bottom-[-4px] after:left-0 after:w-full after:h-[1px] after:bg-secondary after:scale-x-0 hover:after:scale-x-100 after:transition-transform after:duration-300 after:origin-left"
                >
                  {link}
                </a>
              </li>
            ))}
          </ul>

          {/* CTA */}
          <button
            type="button"
            onClick={openBooking}
            className={`hidden md:inline-flex items-center justify-center font-sans text-xs font-medium tracking-[0.2em] uppercase px-8 py-3.5 transition-all duration-500 border cursor-pointer ${
              scrolled
                ? 'border-primary text-primary hover:bg-primary hover:text-primary-foreground'
                : 'border-white text-white hover:bg-white hover:text-primary'
            }`}
          >
            Book Now
          </button>

          {/* Mobile Toggle */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden p-2 -mr-2"
            aria-label="Toggle menu"
          >
            {menuOpen ? <X size={24} strokeWidth={1.5} /> : <Menu size={24} strokeWidth={1.5} />}
          </button>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {menuOpen && (
            <motion.div 
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              className="md:hidden absolute top-full left-0 w-full bg-background border-t border-border overflow-hidden"
            >
              <ul className="flex flex-col py-6 px-6 gap-6">
                {links.map((link) => (
                  <li key={link}>
                    <a
                      href={`#${link.toLowerCase()}`}
                      onClick={() => setMenuOpen(false)}
                      className="block font-sans text-sm font-medium tracking-[0.2em] uppercase text-foreground hover:text-secondary transition-colors"
                    >
                      {link}
                    </a>
                  </li>
                ))}
                <li className="pt-4 border-t border-border">
                  <button
                    type="button"
                    onClick={() => {
                      setMenuOpen(false);
                      openBooking();
                    }}
                    className="block text-center bg-primary text-primary-foreground font-sans text-xs font-medium tracking-[0.2em] uppercase px-6 py-4 w-full"
                  >
                    Book Now
                  </button>
                </li>
              </ul>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </>
  );
}
