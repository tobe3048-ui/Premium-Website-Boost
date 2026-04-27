import { motion } from 'framer-motion';
import { Sparkles, Clock, Award } from 'lucide-react';
import { useBooking } from './BookingPanel';

const highlights = [
  {
    icon: Sparkles,
    title: 'Premium Products',
    desc: 'We use only the finest OPI, CND, and Aprés professional-grade products.',
  },
  {
    icon: Clock,
    title: 'Open 7 Days',
    desc: 'Mon – Fri: 9am – 8pm  |  Sat: 8am – 8pm  |  Sun: 10am – 6pm',
  },
  {
    icon: Award,
    title: '4.9-Star Rated',
    desc: 'Consistently rated Denver\'s top nail salon with over 2,000 Google reviews.',
  },
];

export default function Intro() {
  const { openBooking } = useBooking();
  return (
    <section id="intro" className="bg-background py-32 px-6 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          {/* Text Area */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
          >
            <div className="flex items-center gap-4 mb-6">
              <div className="h-px w-8 bg-secondary"></div>
              <p className="font-sans text-[10px] font-semibold tracking-[0.4em] uppercase text-muted-foreground">
                Our Story
              </p>
            </div>
            
            <h2 className="font-serif text-5xl md:text-6xl font-light text-foreground leading-[1.1] mb-8 tracking-tight">
              A Sanctuary of<br />
              <em className="italic text-foreground/80">Elegance & Craft</em>
            </h2>
            
            <div className="space-y-6">
              <p className="font-sans text-[15px] font-light text-muted-foreground leading-relaxed">
                Lumière was founded on a simple belief: every client deserves a transformative
                experience, not just a service. Nestled in the heart of Denver, our studio
                blends a tranquil, spa-like atmosphere with the precision of world-class nail
                artistry.
              </p>
              <p className="font-sans text-[15px] font-light text-muted-foreground leading-relaxed">
                Our master nail technicians bring years of experience and an unwavering
                commitment to hygiene, detail, and artistry — ensuring every visit leaves
                you feeling polished, refreshed, and radiant.
              </p>
            </div>
            
            <div className="mt-12">
              <button
                type="button"
                onClick={openBooking}
                className="inline-flex items-center font-sans text-xs font-medium tracking-[0.2em] uppercase text-foreground relative after:absolute after:bottom-[-6px] after:left-0 after:w-full after:h-[1px] after:bg-foreground hover:text-secondary hover:after:bg-secondary transition-colors duration-300 cursor-pointer"
              >
                Schedule a Visit
              </button>
            </div>
          </motion.div>

          {/* Highlights */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex flex-col gap-8"
          >
            {highlights.map(({ icon: Icon, title, desc }, index) => (
              <motion.div
                key={title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.3 + index * 0.1 }}
                className="flex items-start gap-6 group"
              >
                <div className="flex-shrink-0 w-14 h-14 border border-border flex items-center justify-center group-hover:border-secondary group-hover:bg-secondary/5 transition-colors duration-500">
                  <Icon size={20} strokeWidth={1} className="text-secondary" />
                </div>
                <div className="pt-1">
                  <h3 className="font-sans text-xs font-semibold tracking-[0.15em] uppercase text-foreground mb-2">
                    {title}
                  </h3>
                  <p className="font-sans text-sm font-light text-muted-foreground leading-relaxed">
                    {desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
