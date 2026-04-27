import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative h-screen min-h-[700px] overflow-hidden bg-primary">
      {/* Background Image */}
      <motion.div 
        initial={{ scale: 1.05 }}
        animate={{ scale: 1 }}
        transition={{ duration: 2, ease: "easeOut" }}
        className="absolute inset-0 w-full h-full"
      >
        <img
          src="/images/hero.png"
          alt="Lumière Nail Salon interior"
          className="absolute inset-0 w-full h-full object-cover object-center opacity-80"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-primary/80 via-primary/50 to-primary/10 mix-blend-multiply" />
        <div className="absolute inset-0 bg-black/20" />
      </motion.div>

      {/* Content */}
      <div className="relative z-10 h-full flex flex-col justify-center px-6 md:px-16 lg:px-24">
        <div className="max-w-3xl mt-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <p className="font-sans text-[10px] md:text-xs font-medium tracking-[0.4em] uppercase text-secondary/90 mb-6 flex items-center gap-4">
              <span className="w-12 h-px bg-secondary/60"></span>
              Denver's Premier Luxury Studio
            </p>
          </motion.div>

          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.4 }}
            className="font-serif text-6xl md:text-8xl lg:text-[7rem] font-light text-white leading-[1.05] mb-8 tracking-tight"
          >
            Where Beauty<br />
            <em className="font-light italic text-white/90">Meets Art</em>
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="font-sans text-sm md:text-base font-light text-white/70 leading-relaxed max-w-lg mb-12 tracking-wide"
          >
            Experience unmatched precision and luxury at Lumière. Bespoke manicures, pedicures, and nail artistry in an elegant, serene environment.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="flex flex-wrap gap-5"
          >
            <a
              href="#contact"
              className="inline-flex items-center justify-center bg-secondary text-secondary-foreground font-sans text-xs font-medium tracking-[0.2em] uppercase px-10 py-4 transition-transform duration-300 hover:-translate-y-1"
            >
              Book Appointment
            </a>
            <a
              href="#services"
              className="inline-flex items-center justify-center border border-white/40 text-white font-sans text-xs font-medium tracking-[0.2em] uppercase px-10 py-4 transition-all duration-300 hover:bg-white hover:text-primary"
            >
              View Services
            </a>
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.a
        href="#intro"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.5 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-3 text-white/50 hover:text-white transition-colors"
      >
        <span className="font-sans text-[9px] tracking-[0.3em] uppercase">Scroll</span>
        <ChevronDown size={20} strokeWidth={1} className="animate-bounce" />
      </motion.a>
    </section>
  );
}
