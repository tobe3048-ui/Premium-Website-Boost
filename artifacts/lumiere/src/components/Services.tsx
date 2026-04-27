import { motion } from 'framer-motion';

const categories = [
  {
    id: 'manicures',
    label: 'Manicures',
    image: '/images/services-manicure.png',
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
    <section id="services" className="bg-white py-32 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-24"
        >
          <p className="font-sans text-[10px] font-medium tracking-[0.4em] uppercase text-muted-foreground mb-4">
            What We Offer
          </p>
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-light text-foreground">
            Our Services & Pricing
          </h2>
          <div className="mt-8 w-12 h-[1px] bg-secondary mx-auto" />
        </motion.div>

        {/* Service Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-16 lg:gap-12">
          {categories.map((cat, index) => (
            <motion.div
              key={cat.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              className="flex flex-col group"
            >
              {/* Photo Area */}
              <div className="relative overflow-hidden mb-10 aspect-[3/4]">
                <img
                  src={cat.image}
                  alt={cat.label}
                  className="w-full h-full object-cover object-center transition-transform duration-1000 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/10 group-hover:bg-black/0 transition-colors duration-700" />
                <div className="absolute bottom-0 left-0 w-full p-6 bg-gradient-to-t from-black/60 to-transparent">
                  <h3 className="font-serif text-3xl font-light text-white tracking-wide">
                    {cat.label}
                  </h3>
                </div>
              </div>

              {/* Price List */}
              <div className="px-2">
                {cat.services.map((svc, i) => (
                  <div
                    key={svc.name}
                    className="flex items-center justify-between py-4 border-b border-border/50 group/item hover:border-secondary transition-colors duration-300"
                  >
                    <span className="font-sans text-sm font-light text-foreground tracking-wide">{svc.name}</span>
                    <span className="font-sans text-sm font-medium text-foreground/80 group-hover/item:text-secondary transition-colors duration-300">
                      {svc.price}
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mt-24"
        >
          <a
            href="#contact"
            className="inline-flex items-center justify-center border border-foreground text-foreground font-sans text-xs font-medium tracking-[0.2em] uppercase px-12 py-5 transition-all duration-500 hover:bg-foreground hover:text-background"
          >
            Book Your Service
          </a>
        </motion.div>
      </div>
    </section>
  );
}
