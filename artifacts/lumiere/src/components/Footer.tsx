import { MapPin, Phone, Clock, Instagram, Facebook } from 'lucide-react';
import { useBooking } from './BookingPanel';

const hours = [
  { day: 'Monday – Friday', time: '9:00am – 8:00pm' },
  { day: 'Saturday', time: '8:00am – 8:00pm' },
  { day: 'Sunday', time: '10:00am – 6:00pm' },
];

export default function Footer() {
  return (
    <footer id="contact" className="bg-primary text-primary-foreground border-t border-white/10">
      <div className="max-w-7xl mx-auto px-6 py-24">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 lg:gap-12">
          
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="mb-8">
              <span className="font-serif text-3xl font-light tracking-[0.15em] text-white">Lumière</span>
              <br />
              <span className="font-sans text-[9px] font-medium tracking-[0.4em] uppercase text-secondary/80 mt-2 block">
                Nail Salon & Spa
              </span>
            </div>
            <p className="font-sans text-sm font-light text-white/60 leading-relaxed mb-8 pr-4">
              Denver's premier destination for luxury nail care. Where precision meets artistry.
            </p>
            <div className="flex gap-4">
              <a href="#" className="text-white/60 hover:text-secondary transition-colors duration-300" aria-label="Instagram">
                <Instagram size={18} strokeWidth={1.5} />
              </a>
              <a href="#" className="text-white/60 hover:text-secondary transition-colors duration-300" aria-label="Facebook">
                <Facebook size={18} strokeWidth={1.5} />
              </a>
            </div>
          </div>

          {/* Hours */}
          <div>
            <h4 className="font-sans text-[10px] font-medium tracking-[0.3em] uppercase text-white mb-8 border-b border-white/10 pb-4">
              Hours
            </h4>
            <ul className="flex flex-col gap-5">
              {hours.map(({ day, time }) => (
                <li key={day} className="flex flex-col gap-1">
                  <p className="font-sans text-xs font-medium text-white/90 tracking-wide">{day}</p>
                  <p className="font-sans text-xs font-light text-white/50">{time}</p>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-sans text-[10px] font-medium tracking-[0.3em] uppercase text-white mb-8 border-b border-white/10 pb-4">
              Contact
            </h4>
            <ul className="flex flex-col gap-6">
              <li className="flex items-start gap-4">
                <MapPin size={16} strokeWidth={1.5} className="text-secondary/70 mt-0.5 flex-shrink-0" />
                <p className="font-sans text-sm font-light text-white/70 leading-relaxed">
                  507 Broadway Ave #102<br />Denver, CO 80203
                </p>
              </li>
              <li className="flex items-center gap-4">
                <Phone size={16} strokeWidth={1.5} className="text-secondary/70 flex-shrink-0" />
                <a href="tel:+13035550198" className="font-sans text-sm font-light text-white/70 hover:text-secondary transition-colors">
                  (303) 555-0198
                </a>
              </li>
            </ul>
          </div>

          {/* Booking CTA */}
          <div className="flex flex-col">
            <h4 className="font-sans text-[10px] font-medium tracking-[0.3em] uppercase text-white mb-8 border-b border-white/10 pb-4">
              Reservations
            </h4>
            <p className="font-sans text-sm font-light text-white/60 leading-relaxed mb-8">
              Book online or give us a call. Walk-ins welcome based on availability.
            </p>
            <FooterBookButton />
          </div>
          
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/5">
        <div className="max-w-7xl mx-auto px-6 py-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="font-sans text-[10px] text-white/40 tracking-widest uppercase">
            &copy; {new Date().getFullYear()} Lumière Nail Salon & Spa.
          </p>
          <div className="flex gap-8">
            <a href="#" className="font-sans text-[10px] text-white/40 hover:text-white transition-colors tracking-widest uppercase">
              Privacy
            </a>
            <a href="#" className="font-sans text-[10px] text-white/40 hover:text-white transition-colors tracking-widest uppercase">
              Terms
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterBookButton() {
  const { openBooking } = useBooking();
  return (
    <button
      type="button"
      onClick={openBooking}
      className="inline-flex items-center justify-center border border-secondary text-secondary font-sans text-xs font-medium tracking-[0.2em] uppercase px-8 py-4 transition-all duration-300 hover:bg-secondary hover:text-primary-foreground w-full text-center cursor-pointer"
    >
      Book Online
    </button>
  );
}
