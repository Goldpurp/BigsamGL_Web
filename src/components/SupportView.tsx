import React, { useState } from 'react';
import servicesHero from '../assets/images/cargo_airplane.jpg';
import { 
  Mail, 
  Phone, 
  MapPin, 
  Clock, 
  HelpCircle, 
  ChevronDown, 
  ArrowRight,
  ShieldAlert,
  Calendar
} from 'lucide-react';
import { PageId } from '../types';
import { usePointerParallax } from '../lib/usePointerParallax';

/* ── WhatsApp Brand Icon ─────────────────────────── */
const WhatsAppIcon = () => (
  <svg viewBox="0 0 24 24" width="32" height="32" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path
      d="M12 2C6.477 2 2 6.477 2 12c0 1.89.525 3.659 1.438 5.168L2 22l4.979-1.418A9.956 9.956 0 0012 22c5.523 0 10-4.477 10-10S17.523 2 12 2z"
      fill="#25D366"
    />
    <path
      d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.198.296-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.521.149-.174.199-.298.298-.497.1-.198.05-.372-.025-.521-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.372-.01-.57-.01-.199 0-.52.074-.792.372-.273.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"
      fill="white"
    />
  </svg>
);

interface SupportViewProps {
  onPageChange: (page: PageId) => void;
}

interface AccordionItemProps {
  question: string;
  answer: string;
}

const FAQAccordionItem: React.FC<AccordionItemProps> = ({ question, answer }) => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className="bg-bg-surface border border-border-subtle rounded-2xl overflow-hidden transition-all duration-300">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="w-full p-6 text-left flex justify-between items-center hover:bg-bg-surface-muted transition-colors focus:outline-none"
      >
        <span className="font-semibold text-sm md:text-base text-text-primary">{question}</span>
        <ChevronDown className={`w-5 h-5 text-text-secondary transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} />
      </button>
      <div className={`transition-all duration-300 overflow-hidden ${isOpen ? 'max-h-60 border-t border-border-subtle' : 'max-h-0'}`}>
        <p className="p-6 text-sm text-text-secondary leading-relaxed bg-bg-surface-muted/50">
          {answer}
        </p>
      </div>
    </div>
  );
};

export const SupportView: React.FC<SupportViewProps> = ({ onPageChange }) => {
  const heroImgRef = usePointerParallax<HTMLImageElement>();

  return (
    <section className="min-h-screen bg-bg-app text-text-primary font-sans overflow-x-hidden transition-colors duration-300">
      
      {/* 1. Cinematic Hero Section */}
      <header className="group media-frame relative h-[50vh] min-h-[400px] flex items-end pb-12 px-6 md:px-16 overflow-hidden" style={{ backgroundColor: '#212529' }}>
        <div className="absolute inset-0 z-0">
          <img 
            ref={heroImgRef}
            src={servicesHero} 
            alt="BiGSAM customer help"
            className="media-reveal-hero w-full h-full object-cover transition-transform duration-300 ease-out"
            style={{ transform: 'scale(1.1)' }}
            fetchPriority="high"
            decoding="async"
          />
          <div className="media-shade absolute inset-0 bg-gradient-to-t from-[#212529] via-transparent to-transparent"></div>
        </div>
        <div className="relative z-10 w-full max-w-7xl mx-auto">
          <div className="flex items-center gap-2 mb-3">
            <span className="inline-block w-2.5 h-2.5 rounded-full bg-white animate-pulse"></span>
            <span className="font-mono text-xs text-[#d8e7d6] uppercase tracking-widest font-semibold">WE ARE HERE TO HELP</span>
          </div>
          <h1 className="page-title font-display font-extrabold text-white">How Can We Help?</h1>
          <p className="page-lead font-sans text-gray-300 mt-4">
            Ask us about prices, tracking, delivery, or a problem with your goods.
          </p>
        </div>
      </header>

      {/* 2. Interactive Main Content */}
      <div className="relative z-20 -mt-10 w-full max-w-7xl mx-auto px-6 md:px-16 pb-24">
        
        {/* Bento Contact Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          
          {/* Card 1: WhatsApp Support */}
          <div className="motion-card bg-bg-surface border border-border-subtle p-8 rounded-3xl flex flex-col justify-between">
            <div>
              <div className="p-3 bg-green-500/10 rounded-2xl text-green-500 w-fit mb-6">
                <WhatsAppIcon />
              </div>
              <h3 className="text-xl font-bold text-text-primary mb-2">Chat on WhatsApp</h3>
              <p className="text-sm text-text-secondary leading-relaxed mb-6">
                Get quick answers about booking, tracking, prices, and delivery.
              </p>
            </div>
            <a 
              href="https://wa.me/2349060004771" 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#25D366] px-4 text-sm font-bold text-white shadow-md transition-colors hover:bg-[#20ba56]"
            >
              Start a Chat <ArrowRight className="w-4 h-4" />
            </a>
          </div>

          {/* Card 2: Email Operations */}
          <div className="motion-card bg-bg-surface border border-border-subtle p-8 rounded-3xl flex flex-col justify-between">
            <div>
              <div className="mb-6 w-fit rounded-2xl border border-border-layout bg-bg-surface-muted p-3 text-text-primary">
                <Mail className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold text-text-primary mb-2">Send Us an Email</h3>
              <p className="text-sm text-text-secondary leading-relaxed mb-6">
                Send us your receipts, booking details, or customs papers.
              </p>
            </div>
            <a 
              href="mailto:support@bigsamglobal.com" 
              className="button-primary w-full"
            >
              Send Email <ArrowRight className="w-4 h-4" />
            </a>
          </div>

          {/* Card 3: Hotlines */}
          <div className="motion-card bg-bg-surface border border-border-subtle p-8 rounded-3xl flex flex-col justify-between">
            <div>
              <div className="p-3 bg-btn-primary/10 rounded-2xl text-text-primary w-fit mb-6">
                <Phone className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold text-text-primary mb-2">Call Our Nigeria Team</h3>
              <p className="text-sm text-text-secondary leading-relaxed mb-6">
                Call us if you want to send goods from Nigeria to another country.
              </p>
            </div>
            <a 
              href="tel:+2349060004771" 
              className="button-primary w-full"
            >
              Call Us <ArrowRight className="w-4 h-4" />
            </a>
          </div>

        </div>

        {/* Informational Grid Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-16">
          
          {/* Left Column: FAQ Accordion */}
          <div className="lg:col-span-8 space-y-6">
            <div className="flex items-center gap-2 mb-2">
              <HelpCircle className="w-6 h-6 text-btn-primary" />
              <h2 className="font-display text-2xl font-bold text-text-primary">Common Questions</h2>
            </div>
            
            <div className="space-y-4">
              <FAQAccordionItem
                question="Why can the size of my box change the price?"
                answer="Planes have limited space. We compare the real weight of your box with its size weight. Size weight means how much space the box takes. We charge the higher number. Use our price calculator to check it."
              />
              <FAQAccordionItem
                question="Which goods cost an extra £50?"
                answer="Food, alcohol, perfume, beauty products, medicines, spray cans, and items with batteries cost an extra £50. They need more customs papers."
              />
              <FAQAccordionItem
                question="When do ships leave for Nigeria?"
                answer="We load sea containers every Tuesday. They usually reach our Lagos warehouse in 6 to 8 weeks. You can collect your goods or pay for delivery."
              />
              <FAQAccordionItem
                question="What is the smallest air-shipping charge?"
                answer="We charge for at least 10kg on air shipping from the UK to Nigeria. If your goods weigh less than 10kg, you still pay the 10kg price."
              />
              <FAQAccordionItem
                question="How do I track my goods?"
                answer="Open the Track Your Goods page. Enter your tracking number, such as BSG-8820-LOS. You will see the latest update and delivery progress."
              />
            </div>
          </div>

          {/* Right Column: Office info cards */}
          <div className="lg:col-span-4 space-y-6">
            
            {/* Operational hours */}
            <div className="bg-bg-surface border border-border-subtle p-6 rounded-2xl shadow-sm">
              <div className="flex items-center gap-2 mb-4 text-btn-primary">
                <Clock className="w-5 h-5" />
                <h4 className="text-sm font-bold">Opening hours</h4>
              </div>
              <div className="space-y-2.5 text-sm">
                <div className="flex justify-between border-b border-border-subtle pb-2">
                  <span className="text-text-secondary">Weekdays</span>
                  <span className="font-semibold text-text-primary">08:00 – 18:00</span>
                </div>
                <div className="flex justify-between border-b border-border-subtle pb-2">
                  <span className="text-text-secondary">Saturdays</span>
                  <span className="font-semibold text-text-primary">09:00 – 14:00</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-text-secondary">Sundays</span>
                  <span className="text-red-500 font-medium">Closed</span>
                </div>
              </div>
            </div>

            {/* Compliance notice */}
            <div className="status-warning border p-6 rounded-2xl shadow-sm">
              <div className="flex items-center gap-2 mb-3">
                <ShieldAlert className="w-5 h-5" />
                <h4 className="text-sm font-bold">Goods we cannot send</h4>
              </div>
              <p className="text-xs text-text-secondary leading-relaxed text-left">
                We do not send illegal, fake, or dangerous goods. We check packages to keep everyone safe.
              </p>
            </div>

          </div>

        </div>

      </div>

    </section>
  );
};

export default SupportView;
