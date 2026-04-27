import { useState } from 'react';
import { motion } from 'framer-motion';
import type { CSSProperties } from 'react';
import { useBooking } from './BookingPanel';

type TeamMember = {
  id: string;
  name: string;
  role: string;
  image: string;
  accent: string;
  years: number;
  specialties: string[];
};

const team: TeamMember[] = [
  {
    id: 'sofia',
    name: 'Sofia',
    role: 'Lead Nail Artist',
    image: '/images/team-sofia.png',
    accent: '#C97B6E',
    years: 12,
    specialties: [
      'Bespoke Nail Art',
      'Hand-Painted Designs',
      'Chrome & Foil Finishes',
      'Gel Manicures',
    ],
  },
  {
    id: 'maya',
    name: 'Maya',
    role: 'Senior Nail Technician',
    image: '/images/team-maya.png',
    accent: '#C9A961',
    years: 8,
    specialties: [
      'Russian Manicure',
      'Builder Gel',
      'Cuticle & Skin Care',
      'Classic & Shellac Manicures',
    ],
  },
  {
    id: 'isabela',
    name: 'Isabela',
    role: 'Pedicure Specialist',
    image: '/images/team-isabela.png',
    accent: '#7A9B8E',
    years: 10,
    specialties: [
      'Spa & Deluxe Pedicures',
      'Reflexology',
      'Paraffin Treatments',
      'Callus & Heel Care',
    ],
  },
  {
    id: 'naomi',
    name: 'Naomi',
    role: 'Nail Enhancement Expert',
    image: '/images/team-naomi.png',
    accent: '#B98861',
    years: 7,
    specialties: [
      'Acrylic Sculpting',
      'Gel Extensions',
      'Ombré & French',
      'Dip Powder & Nail Art',
    ],
  },
];

function FlipCard({ member }: { member: TeamMember }) {
  const [flipped, setFlipped] = useState(false);
  const { openBooking } = useBooking();

  return (
    <div
      className="group [perspective:1400px] cursor-pointer select-none"
      onClick={() => setFlipped((f) => !f)}
      onMouseLeave={() => setFlipped(false)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          setFlipped((f) => !f);
        }
      }}
      aria-label={`${member.name}, ${member.role}. Tap to see experience.`}
    >
      <div
        className={`relative w-full aspect-[3/4] [transform-style:preserve-3d] transition-transform duration-700 ease-[cubic-bezier(0.4,0.0,0.2,1)] group-hover:[transform:rotateY(180deg)] ${
          flipped ? '[transform:rotateY(180deg)]' : ''
        }`}
      >
        {/* FRONT */}
        <div className="absolute inset-0 [backface-visibility:hidden] [-webkit-backface-visibility:hidden] bg-white rounded-md border border-border/60 shadow-sm overflow-hidden flex flex-col">
          <div className="relative flex-1 overflow-hidden bg-muted">
            <img
              src={member.image}
              alt={`${member.name}, ${member.role} at Lumière`}
              className="w-full h-full object-cover object-center"
              loading="lazy"
            />
            <div
              className="absolute inset-0"
              style={{
                background:
                  'linear-gradient(180deg, rgba(0,0,0,0) 55%, rgba(0,0,0,0.55) 100%)',
              }}
            />
            <div className="absolute bottom-5 left-5 right-5">
              <h3
                className="font-sans text-2xl sm:text-[26px] font-extrabold uppercase tracking-[0.06em] leading-none"
                style={{
                  color: member.accent,
                  textShadow: '0 2px 12px rgba(0,0,0,0.5), 0 1px 2px rgba(0,0,0,0.45)',
                }}
              >
                {member.name}
              </h3>
              <p className="font-sans text-[10px] tracking-[0.25em] uppercase text-white/90 mt-2 [text-shadow:0_1px_6px_rgba(0,0,0,0.55)]">
                {member.role}
              </p>
            </div>
          </div>
        </div>

        {/* BACK */}
        <div
          className="absolute inset-0 [backface-visibility:hidden] [-webkit-backface-visibility:hidden] [transform:rotateY(180deg)] rounded-md overflow-hidden flex flex-col items-center justify-center text-center px-6 sm:px-8 py-10"
          style={
            {
              backgroundColor: member.accent,
              color: '#fff',
              '--accent': member.accent,
            } as CSSProperties
          }
        >
          <p className="font-sans text-[10px] font-medium tracking-[0.35em] uppercase text-white/80 mb-4">
            {member.role}
          </p>
          <h3 className="font-serif text-3xl sm:text-4xl font-light text-white mb-6 leading-tight">
            {member.name}
          </h3>

          <div className="w-10 h-px bg-white/40 mb-6" />

          <p className="font-serif text-2xl sm:text-3xl font-light text-white mb-1">
            {member.years}
          </p>
          <p className="font-sans text-[10px] tracking-[0.3em] uppercase text-white/85 mb-7">
            Years of Experience
          </p>

          <ul className="font-sans text-xs sm:text-[13px] font-light text-white/95 space-y-1.5 mb-8 leading-relaxed">
            {member.specialties.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              openBooking();
            }}
            className="inline-flex items-center justify-center bg-white/95 text-foreground font-sans text-[11px] font-medium tracking-[0.2em] uppercase px-7 py-3 transition-transform duration-300 hover:-translate-y-0.5 hover:bg-white cursor-pointer"
          >
            Book an Appointment
          </button>
        </div>
      </div>

      {/* Role label below card on FRONT-only context (mobile-friendly hint) */}
    </div>
  );
}

export default function Team() {
  return (
    <section id="team" className="bg-background py-20 md:py-28 lg:py-32 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-14 md:mb-20"
        >
          <p className="font-sans text-[10px] font-medium tracking-[0.4em] uppercase text-muted-foreground mb-4">
            Meet the Artists
          </p>
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-light text-foreground">
            Our Team
          </h2>
          <div className="mt-8 w-12 h-[1px] bg-secondary mx-auto" />
          <p className="font-sans text-sm font-light text-muted-foreground mt-8 max-w-xl mx-auto leading-relaxed">
            Hand-picked nail artists with decades of combined experience.
            Hover or tap a card to see their specialties and book directly.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {team.map((member, i) => (
            <motion.div
              key={member.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.7, delay: i * 0.12 }}
            >
              <FlipCard member={member} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
