import { motion } from 'framer-motion';
import type { CSSProperties } from 'react';
import { useBooking } from './BookingPanel';

type Category = {
  id: string;
  label: string;
  image: string;
  accent: string;
  services: { name: string; price: string }[];
};

const categories: Category[] = [
  {
    id: 'manicures',
    label: 'Manicures',
    image: '/images/services-manicure.png',
    accent: '#C97B6E',
    services: [
      { name: 'Classic Manicure', price: '$25' },
      { name: 'Gel Manicure', price: '$38' },
      { name: 'Shellac Manicure', price: '$40' },
      { name: 'French Manicure', price: '$32' },
      { name: 'Spa Manicure', price: '$48' },
      { name: 'Dip Powder', price: '$50' },
      { name: 'Nail Repair (per nail)', price: '$5' },
    ],
  },
  {
    id: 'pedicures',
    label: 'Pedicures',
    image: '/images/services-pedicure.png',
    accent: '#C9A961',
    services: [
      { name: 'Classic Pedicure', price: '$38' },
      { name: 'Gel Pedicure', price: '$52' },
      { name: 'Spa Pedicure', price: '$58' },
      { name: 'Deluxe Pedicure', price: '$68' },
      { name: 'Paraffin Treatment', price: '$18' },
      { name: 'Callus Treatment', price: '$14' },
      { name: 'French Pedicure', price: '$48' },
    ],
  },
  {
    id: 'enhancements',
    label: 'Nail Enhancements',
    image: '/images/services-enhancements.png',
    accent: '#7A9B8E',
    services: [
      { name: 'Acrylic Full Set', price: '$58+' },
      { name: 'Acrylic Fill', price: '$38+' },
      { name: 'Gel Extensions', price: '$68+' },
      { name: 'Nail Art (per nail)', price: '$5+' },
      { name: 'Chrome Powder', price: '$18+' },
      { name: 'Ombré / Marble', price: '$22+' },
      { name: 'Nail Gems', price: '$3+' },
    ],
  },
];

export default function Services() {
  return (
    <section id="services" className="bg-muted/40 py-20 md:py-28 lg:py-32 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-14 md:mb-20"
        >
          <p className="font-sans text-[10px] font-medium tracking-[0.4em] uppercase text-muted-foreground mb-4">
            What We Offer
          </p>
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-light text-foreground">
            Our Services &amp; Pricing
          </h2>
          <div className="mt-8 w-12 h-[1px] bg-secondary mx-auto" />
        </motion.div>

        {/* Service Cards — hovering one card lifts it forward and recedes the others */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 [&:hover>div]:opacity-50 [&:hover>div]:scale-[0.98]">
          {categories.map((cat, index) => (
            <motion.div
              key={cat.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.7, delay: index * 0.15 }}
              style={{ '--accent': cat.accent } as CSSProperties}
              className="group relative bg-white rounded-md border border-border/60 shadow-sm overflow-hidden flex flex-col transition-all duration-500 ease-out will-change-transform hover:!opacity-100 hover:!scale-100 hover:-translate-y-3 hover:shadow-2xl hover:border-[color:var(--accent)]/40 hover:z-10 md:last:[&:nth-child(odd)]:col-span-2 lg:last:[&:nth-child(odd)]:col-span-1"
            >
              {/* Photo with category label overlay */}
              <div className="relative aspect-[4/3] sm:aspect-[5/4] overflow-hidden bg-muted">
                <img
                  src={cat.image}
                  alt={cat.label}
                  className="w-full h-full object-cover object-center transition-transform duration-[1200ms] ease-out group-hover:scale-[1.04]"
                />
                <div
                  className="absolute inset-0 transition-opacity duration-500"
                  style={{
                    background:
                      'linear-gradient(180deg, rgba(0,0,0,0.35) 0%, rgba(0,0,0,0.0) 35%, rgba(0,0,0,0.0) 65%, rgba(255,255,255,0.4) 100%)',
                  }}
                />
                <h3
                  className="absolute top-5 left-5 sm:top-6 sm:left-6 font-sans text-xl sm:text-2xl md:text-[26px] font-extrabold uppercase tracking-[0.04em] leading-none"
                  style={{
                    color: cat.accent,
                    textShadow: '0 2px 12px rgba(0,0,0,0.55), 0 1px 2px rgba(0,0,0,0.45)',
                  }}
                >
                  {cat.label}
                </h3>
              </div>

              {/* Price List */}
              <ul className="flex flex-col px-5 sm:px-7 py-6 sm:py-8 flex-1">
                {cat.services.map((svc, i) => (
                  <li
                    key={svc.name}
                    className={`flex items-baseline justify-between gap-4 py-3 sm:py-3.5 ${
                      i < cat.services.length - 1 ? 'border-b border-border/50' : ''
                    }`}
                  >
                    <span className="font-sans text-[14px] sm:text-[15px] font-light text-foreground/90 tracking-wide">
                      {svc.name}
                    </span>
                    <span
                      className="font-serif text-xl sm:text-2xl font-medium tabular-nums whitespace-nowrap"
                      style={{ color: cat.accent }}
                    >
                      {svc.price}
                    </span>
                  </li>
                ))}
              </ul>

              {/* Bottom accent bar that reveals on hover */}
              <div
                className="h-1 w-full origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500 ease-out"
                style={{ backgroundColor: cat.accent }}
              />
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mt-16 md:mt-20"
        >
          <ServicesBookButton />
        </motion.div>
      </div>
    </section>
  );
}

function ServicesBookButton() {
  const { openBooking } = useBooking();
  return (
    <button
      type="button"
      onClick={openBooking}
      className="inline-flex items-center justify-center border border-foreground text-foreground font-sans text-xs font-medium tracking-[0.2em] uppercase px-10 sm:px-12 py-4 sm:py-5 transition-all duration-500 hover:bg-foreground hover:text-background cursor-pointer"
    >
      Book Your Service
    </button>
  );
}

