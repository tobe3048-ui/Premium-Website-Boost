import { motion } from 'framer-motion';
import { ChevronDown, MapPin, Clock, Award, Star } from 'lucide-react';
import { useBooking } from './BookingPanel';

export default function Hero() {
  const { openBooking } = useBooking();
  return (
    <section className="relative h-[100svh] min-h-[700px] max-h-[1000px] overflow-hidden bg-primary flex flex-col">
      {/* Background Image */}
      <motion.div
        initial={{ scale: 1.05 }}
        animate={{ scale: 1 }}
        transition={{ duration: 2, ease: 'easeOut' }}
        className="absolute inset-0 w-full h-full"
      >
        <img
          src="/images/hero.png"
          alt="Lumière Nail Salon interior in Denver — luxury pedicure chairs and marble side tables"
          className="absolute inset-0 w-full h-full object-cover object-center opacity-80"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-primary/90 via-primary/65 to-primary/20 mix-blend-multiply" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/15 to-black/30" />
      </motion.div>

      {/* Content */}
      <div className="relative z-10 flex-1 flex flex-col justify-center px-6 sm:px-10 md:px-16 lg:px-24 pt-28 pb-40 sm:pb-48">
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <p className="font-sans text-[10px] md:text-xs font-medium tracking-[0.35em] uppercase text-secondary/95 mb-6 flex flex-wrap items-center gap-x-4 gap-y-2">
              <span className="hidden sm:inline-block w-12 h-px bg-secondary/60" />
              Capitol Hill &middot; Wash Park &middot; City Park &middot; Downtown Denver
            </p>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.4 }}
            className="font-serif text-[2.5rem] sm:text-5xl md:text-6xl lg:text-[5.25rem] font-light text-white leading-[1.05] mb-8 tracking-tight"
          >
            Denver&rsquo;s Most-Loved<br />
            <em className="font-light italic text-white/90">Luxury Nail Salon</em>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.55 }}
            className="font-sans text-[15px] md:text-lg font-light text-white/95 leading-relaxed max-w-xl mb-6 tracking-wide [text-shadow:0_1px_10px_rgba(0,0,0,0.55)]"
          >
            Bespoke manicures, pedicures, and nail artistry on Broadway &amp; 6th &mdash; named{' '}
            <span className="text-white">Westword&rsquo;s Best Nail Salon five years running</span>{' '}
            and trusted by 500+ five-star Google reviewers since 2011.
          </motion.p>

          {/* Trust strip */}
          <motion.ul
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.7 }}
            className="flex flex-wrap items-center gap-x-6 gap-y-3 mb-10 text-white [text-shadow:0_1px_8px_rgba(0,0,0,0.5)]"
          >
            <li className="flex items-center gap-2">
              <Star size={14} fill="currentColor" className="text-secondary" stroke="none" />
              <span className="font-sans text-xs tracking-[0.15em] uppercase">500+ Google Reviews</span>
            </li>
            <li className="hidden sm:block w-px h-3 bg-white/25" />
            <li className="flex items-center gap-2">
              <Award size={14} strokeWidth={1.5} className="text-secondary" />
              <span className="font-sans text-xs tracking-[0.15em] uppercase">Westword Best 2020&ndash;2024</span>
            </li>
            <li className="hidden sm:block w-px h-3 bg-white/25" />
            <li className="flex items-center gap-2">
              <span className="font-sans text-xs tracking-[0.15em] uppercase">Walk-Ins Welcome</span>
            </li>
            <li className="hidden sm:block w-px h-3 bg-white/25" />
            <li className="flex items-center gap-2">
              <span className="font-sans text-xs tracking-[0.15em] uppercase">Free Parking</span>
            </li>
          </motion.ul>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.85 }}
            className="flex flex-wrap gap-4"
          >
            <button
              type="button"
              onClick={openBooking}
              className="inline-flex items-center justify-center bg-secondary text-secondary-foreground font-sans text-xs font-medium tracking-[0.2em] uppercase px-10 py-4 transition-transform duration-300 hover:-translate-y-1 cursor-pointer"
            >
              Book Appointment
            </button>
            <a
              href="#services"
              className="inline-flex items-center justify-center border border-white/40 text-white font-sans text-xs font-medium tracking-[0.2em] uppercase px-10 py-4 transition-all duration-300 hover:bg-white hover:text-primary"
            >
              View Services
            </a>
          </motion.div>
        </div>
      </div>

      {/* Bottom Info Bar (address + hours) */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 1 }}
        className="relative z-10 border-t border-white/15 bg-black/35 backdrop-blur-md text-white/90"
      >
        <div className="max-w-7xl mx-auto px-6 sm:px-10 md:px-16 lg:px-24 py-5 grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-8">
          <div className="flex items-start md:items-center gap-3">
            <MapPin size={16} strokeWidth={1.5} className="text-secondary mt-0.5 md:mt-0 flex-shrink-0" />
            <p className="font-sans text-xs md:text-sm tracking-wide">
              <span className="text-white/60 mr-2 uppercase tracking-[0.2em] text-[10px]">Visit</span>
              507 Broadway Ave #102, Denver, CO 80203 &middot; across from Denver Health
            </p>
          </div>
          <div className="flex items-start md:items-center gap-3 md:justify-end">
            <Clock size={16} strokeWidth={1.5} className="text-secondary mt-0.5 md:mt-0 flex-shrink-0" />
            <p className="font-sans text-xs md:text-sm tracking-wide">
              <span className="text-white/60 mr-2 uppercase tracking-[0.2em] text-[10px]">Hours</span>
              Mon&ndash;Fri 9a&ndash;8p &middot; Sat 8a&ndash;8p &middot; Sun 10a&ndash;6p
            </p>
          </div>
        </div>
      </motion.div>

      {/* Scroll Indicator */}
      <motion.a
        href="#intro"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.5 }}
        className="hidden md:flex absolute bottom-24 left-1/2 -translate-x-1/2 z-10 flex-col items-center gap-3 text-white/50 hover:text-white transition-colors"
      >
        <span className="font-sans text-[9px] tracking-[0.3em] uppercase">Scroll</span>
        <ChevronDown size={20} strokeWidth={1} className="animate-bounce" />
      </motion.a>
    </section>
  );
}
