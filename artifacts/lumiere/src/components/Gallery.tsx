import { motion } from 'framer-motion';

const photos = [
  { src: '/images/gallery-1.png', alt: 'Close-up elegant nail art' },
  { src: '/images/gallery-2.png', alt: 'Hands receiving manicure treatment' },
  { src: '/images/gallery-3.png', alt: 'Nail polish still-life' },
  { src: '/images/gallery-4.png', alt: 'Luxury pedicure footbath' },
  { src: '/images/gallery-5.png', alt: 'Minimalist elegant gel manicure' },
  { src: '/images/gallery-6.png', alt: 'Luxury spa interior details' },
];

export default function Gallery() {
  return (
    <section id="gallery" className="bg-background py-32 px-6">
      <div className="max-w-7xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6"
        >
          <div>
            <p className="font-sans text-[10px] font-medium tracking-[0.4em] uppercase text-muted-foreground mb-4">
              Our Work
            </p>
            <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-light text-foreground">
              The Lumière Portfolio
            </h2>
          </div>
          <div className="md:pb-2">
            <a href="#" className="font-sans text-xs font-medium tracking-[0.2em] uppercase text-foreground relative after:absolute after:bottom-[-4px] after:left-0 after:w-full after:h-[1px] after:bg-foreground hover:text-secondary hover:after:bg-secondary transition-colors duration-300">
              View Instagram
            </a>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-1">
          {photos.map((photo, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: i * 0.1 }}
              className="relative overflow-hidden group aspect-[4/3]"
            >
              <img
                src={photo.src}
                alt={photo.alt}
                className="w-full h-full object-cover object-center transition-transform duration-1000 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/20 transition-colors duration-500" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
