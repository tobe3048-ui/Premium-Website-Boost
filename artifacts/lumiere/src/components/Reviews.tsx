import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Star } from 'lucide-react';

const reviews = [
  {
    name: 'Madison Clarke',
    initials: 'MC',
    timeAgo: '1 week ago',
    text: 'I have been coming to Lumière for over two years and I will never go anywhere else. The attention to detail is unmatched — every single technician takes their time and truly cares about the result. My gel manicures last 3+ weeks without chipping.',
  },
  {
    name: 'Sofia Reyes',
    initials: 'SR',
    timeAgo: '2 weeks ago',
    text: 'Walked in without an appointment on a Saturday and was seated within 15 minutes. The spa pedicure was the most relaxing experience — warm towels, exfoliation, the works. Absolutely stunning results and incredibly clean facility.',
  },
  {
    name: 'Priya Anand',
    initials: 'PA',
    timeAgo: '3 weeks ago',
    text: 'I asked for a custom ombré design with chrome powder and the technician absolutely nailed it (pun intended). The entire salon feels like a luxury spa — calming music, beautiful decor, and a team that truly loves what they do.',
  },
  {
    name: 'Taylor Bennett',
    initials: 'TB',
    timeAgo: '1 month ago',
    text: 'Best nail salon in Denver, full stop. I have tried at least a dozen places and nothing compares to the quality and consistency here. The dip powder manicure I got lasts almost a month without lifting. Highly recommend the deluxe pedicure!',
  },
  {
    name: 'Camille Nguyen',
    initials: 'CN',
    timeAgo: '1 month ago',
    text: 'Lumière truly lives up to its name. Every visit feels like a mini escape from the world. The staff remembered my preferences from my last visit without me even mentioning them. That level of service is rare and incredibly appreciated.',
  },
];

function StarRow() {
  return (
    <div className="flex gap-1.5">
      {[...Array(5)].map((_, i) => (
        <Star key={i} size={14} fill="currentColor" className="text-secondary" stroke="none" />
      ))}
    </div>
  );
}

export default function Reviews() {
  const [index, setIndex] = useState(0);

  const next = () => setIndex((i) => (i + 1) % reviews.length);
  const prev = () => setIndex((i) => (i - 1 + reviews.length) % reviews.length);

  return (
    <section id="reviews" className="bg-primary py-32 px-6 text-primary-foreground overflow-hidden">
      <div className="max-w-5xl mx-auto">
        
        <div className="text-center mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <p className="font-sans text-[10px] font-medium tracking-[0.4em] uppercase text-secondary/90 mb-4">
              Client Experiences
            </p>
            <h2 className="font-serif text-4xl md:text-5xl font-light text-white mb-6">
              Words of Affirmation
            </h2>
            <div className="flex items-center justify-center gap-3">
              <StarRow />
              <span className="font-sans text-xs font-light text-white/70 tracking-wider">4.9 from 2,000+ Reviews</span>
            </div>
          </motion.div>
        </div>

        <div className="relative">
          <div className="min-h-[300px] flex items-center justify-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={index}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.5, ease: "easeInOut" }}
                className="text-center max-w-3xl mx-auto"
              >
                <div className="mb-8 text-secondary flex justify-center">
                  <svg width="40" height="40" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M10 11L8 15H5L7 11H5V6H10V11ZM19 11L17 15H14L16 11H14V6H19V11Z" fill="currentColor" fillOpacity="0.5"/>
                  </svg>
                </div>
                
                <p className="font-serif text-2xl md:text-3xl font-light text-white leading-relaxed mb-10">
                  "{reviews[index].text}"
                </p>
                
                <div className="flex items-center justify-center gap-4">
                  <div className="w-10 h-10 rounded-full border border-secondary/30 flex items-center justify-center bg-secondary/5">
                    <span className="font-sans text-[10px] font-medium text-secondary tracking-widest">{reviews[index].initials}</span>
                  </div>
                  <div className="text-left">
                    <p className="font-sans text-sm font-medium text-white tracking-wide">{reviews[index].name}</p>
                    <p className="font-sans text-[10px] text-white/50 tracking-wider uppercase mt-1">{reviews[index].timeAgo}</p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Navigation */}
          <div className="flex justify-center items-center mt-16 gap-6">
            <button
              onClick={prev}
              className="w-12 h-12 flex items-center justify-center border border-white/20 text-white/60 hover:text-white hover:border-white transition-all duration-300"
              aria-label="Previous review"
            >
              <ChevronLeft size={18} strokeWidth={1.5} />
            </button>
            <div className="flex gap-3">
              {reviews.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setIndex(i)}
                  className={`w-2 h-2 rounded-full transition-all duration-500 ${
                    i === index ? 'bg-secondary w-6' : 'bg-white/20 hover:bg-white/40'
                  }`}
                  aria-label={`Go to review ${i + 1}`}
                />
              ))}
            </div>
            <button
              onClick={next}
              className="w-12 h-12 flex items-center justify-center border border-white/20 text-white/60 hover:text-white hover:border-white transition-all duration-300"
              aria-label="Next review"
            >
              <ChevronRight size={18} strokeWidth={1.5} />
            </button>
          </div>
        </div>

      </div>
    </section>
  );
}
