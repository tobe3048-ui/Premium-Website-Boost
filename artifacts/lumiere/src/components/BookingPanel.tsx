import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import type { ReactNode } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X, ExternalLink } from 'lucide-react';

const BOOKING_URL = 'https://lulu.mysalon.me';

type BookingContextValue = {
  isOpen: boolean;
  openBooking: () => void;
  closeBooking: () => void;
};

const BookingContext = createContext<BookingContextValue | null>(null);

export function BookingProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);

  const openBooking = useCallback(() => setIsOpen(true), []);
  const closeBooking = useCallback(() => setIsOpen(false), []);

  // Lock body scroll while panel is open
  useEffect(() => {
    if (!isOpen) return;
    const original = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = original;
    };
  }, [isOpen]);

  // Close on Escape
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeBooking();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, closeBooking]);

  return (
    <BookingContext.Provider value={{ isOpen, openBooking, closeBooking }}>
      {children}
      <BookingPanel />
    </BookingContext.Provider>
  );
}

export function useBooking() {
  const ctx = useContext(BookingContext);
  if (!ctx) throw new Error('useBooking must be used inside BookingProvider');
  return ctx;
}

function BookingPanel() {
  const { isOpen, closeBooking } = useBooking();

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={closeBooking}
            className="fixed inset-0 bg-black/55 backdrop-blur-sm z-[90]"
            aria-hidden="true"
          />

          {/* Panel */}
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'tween', ease: [0.32, 0.72, 0, 1], duration: 0.5 }}
            className="fixed top-0 right-0 h-[100dvh] w-full sm:w-[480px] md:w-[560px] lg:w-[620px] bg-background z-[100] shadow-2xl flex flex-col"
            role="dialog"
            aria-modal="true"
            aria-label="Book your appointment"
          >
            {/* Header */}
            <header className="flex items-center justify-between px-5 sm:px-7 py-4 border-b border-border bg-primary text-primary-foreground flex-shrink-0">
              <div className="min-w-0">
                <p className="font-sans text-[9px] font-medium tracking-[0.35em] uppercase text-secondary mb-1">
                  Reserve Your Visit
                </p>
                <h2 className="font-serif text-xl sm:text-2xl font-light leading-none truncate">
                  Book at Lumière
                </h2>
              </div>
              <div className="flex items-center gap-2 flex-shrink-0">
                <a
                  href={BOOKING_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hidden sm:inline-flex items-center gap-2 text-white/70 hover:text-white transition-colors text-[10px] font-medium tracking-[0.2em] uppercase px-3 py-2"
                  title="Open booking in a new tab"
                >
                  <ExternalLink size={14} strokeWidth={1.5} />
                  Open in new tab
                </a>
                <button
                  onClick={closeBooking}
                  aria-label="Close booking panel"
                  className="w-10 h-10 flex items-center justify-center rounded-full text-white/80 hover:text-white hover:bg-white/10 transition-colors"
                >
                  <X size={20} strokeWidth={1.5} />
                </button>
              </div>
            </header>

            {/* Iframe */}
            <div className="flex-1 relative bg-muted/40 overflow-hidden">
              <iframe
                key={isOpen ? 'open' : 'closed'}
                src={BOOKING_URL}
                title="Lumière online booking"
                className="absolute inset-0 w-full h-full border-0"
                allow="payment; clipboard-write; geolocation"
              />
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}

/**
 * Reusable button that opens the booking panel.
 * Pass a className for styling and children for the label.
 */
export function BookButton({
  children,
  className,
  ...rest
}: React.ButtonHTMLAttributes<HTMLButtonElement>) {
  const { openBooking } = useBooking();
  return (
    <button
      type="button"
      onClick={(e) => {
        rest.onClick?.(e);
        openBooking();
      }}
      className={className}
      {...rest}
    >
      {children}
    </button>
  );
}
