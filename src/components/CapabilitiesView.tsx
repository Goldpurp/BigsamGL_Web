import React from 'react';
import airCargoImg from '../assets/images/cargo_airplane.jpg';
import seaCargoImg from '../assets/images/ocean_cargo_ship.jpg';
import evFleetImg from '../assets/images/ev_fleet_car.jpg';
import warehouseImg from '../assets/images/ocean_cargo_ship.jpg';
import { ArrowRight, Plane, Ship, ShieldCheck, Warehouse } from 'lucide-react';
import { PageId } from '../types';

interface CapabilitiesViewProps {
  onPageChange: (page: PageId) => void;
}

export const CapabilitiesView: React.FC<CapabilitiesViewProps> = ({ onPageChange }) => {
  return (
    <section className="min-h-screen bg-bg-app text-text-primary py-16 px-6 md:px-12 lg:px-24 transition-colors duration-300">

      {/* Page Header */}
      <div className="max-w-5xl mx-auto text-center mb-16">
        <span className="font-mono text-xs text-btn-primary uppercase tracking-widest font-bold">
          HOW WE CAN HELP
        </span>
        <h1 className="page-title font-display font-extrabold mt-3 mb-4 text-text-primary">
          Easy Ways to Send Your Goods
        </h1>
        <p className="page-lead text-text-secondary mx-auto">
          We move goods to other countries, keep them safe in storage, and help with customs papers.
        </p>
      </div>

      {/* Cards container - 70% max-width target */}
      <div className="max-w-5xl mx-auto space-y-12">

        {/* Capability 1: Air Cargo */}
        <div className="motion-card group flex flex-col lg:flex-row bg-bg-surface rounded-3xl overflow-hidden border border-border-subtle">
          <div className="media-frame w-full lg:w-1/2 h-64 lg:h-auto overflow-hidden relative">
            <img
              src={airCargoImg}
              alt="Goods being sent by plane"
              className="media-reveal w-full h-full object-cover"
              loading="lazy"
              decoding="async"
            />
            <div className="media-shade absolute inset-0 bg-gradient-to-r lg:bg-gradient-to-t from-black/20 to-transparent"></div>
          </div>
          <div className="w-full lg:w-1/2 p-8 md:p-12 flex flex-col justify-center text-left">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2.5 bg-btn-primary/10 rounded-xl text-text-primary">
                <Plane className="w-6 h-6" />
              </div>
              <span className="font-mono text-xs uppercase tracking-wider text-text-secondary font-bold">Air Shipping</span>
            </div>
            <h3 className="text-2xl font-bold text-text-primary mb-4">Fast Air Shipping</h3>
            <p className="text-sm md:text-base text-text-secondary leading-relaxed mb-6">
              We send your goods safely by plane. Air shipping from the UK to Nigeria usually takes 5 to 7 working days. We also help with customs papers.
            </p>
            <button
              onClick={() => onPageChange('rates')}
              className="self-start text-xs font-mono uppercase tracking-wider font-bold text-btn-primary flex items-center gap-2 hover:translate-x-1 transition-transform cursor-pointer"
            >
              See Air Prices <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Capability 2: Sea Cargo */}
        <div className="motion-card group flex flex-col lg:flex-row-reverse bg-bg-surface rounded-3xl overflow-hidden border border-border-subtle">
          <div className="media-frame w-full lg:w-1/2 h-64 lg:h-auto overflow-hidden relative">
            <img
              src={seaCargoImg}
              alt="Goods being sent by ship"
              className="media-reveal w-full h-full object-cover"
              loading="lazy"
              decoding="async"
            />
            <div className="media-shade absolute inset-0 bg-gradient-to-l lg:bg-gradient-to-t from-black/20 to-transparent"></div>
          </div>
          <div className="w-full lg:w-1/2 p-8 md:p-12 flex flex-col justify-center text-left">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2.5 bg-btn-primary/10 rounded-xl text-text-primary">
                <Ship className="w-6 h-6" />
              </div>
              <span className="font-mono text-xs uppercase tracking-wider text-text-secondary font-bold">Sea Shipping</span>
            </div>
            <h3 className="text-2xl font-bold text-text-primary mb-4">Weekly Container Shipping</h3>
            <p className="text-sm md:text-base text-text-secondary leading-relaxed mb-6">
              We send containers every week. You can share a container and pay only for the space your goods use. We help with customs and keep your goods safe in our Lagos warehouse.
            </p>
            <button
              onClick={() => onPageChange('rates')}
              className="self-start text-xs font-mono uppercase tracking-wider font-bold text-btn-primary flex items-center gap-2 hover:translate-x-1 transition-transform cursor-pointer"
            >
              See Sea Prices <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Capability 3: EV Fleets & Secure Clearing */}
        <div className="motion-card group flex flex-col lg:flex-row bg-bg-surface rounded-3xl overflow-hidden border border-border-subtle">
          <div className="media-frame w-full lg:w-1/2 h-64 lg:h-auto overflow-hidden relative">
            <img
              src={evFleetImg}
              alt="Delivery van"
              className="media-reveal w-full h-full object-cover"
              loading="lazy"
              decoding="async"
            />
            <div className="media-shade absolute inset-0 bg-gradient-to-r lg:bg-gradient-to-t from-black/20 to-transparent"></div>
          </div>
          <div className="w-full lg:w-1/2 p-8 md:p-12 flex flex-col justify-center text-left">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2.5 bg-btn-primary/10 rounded-xl text-text-primary">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <span className="font-mono text-xs uppercase tracking-wider text-text-secondary font-bold">Safe Delivery</span>
            </div>
            <h3 className="text-2xl font-bold text-text-primary mb-4">Safe Delivery to Your Door</h3>
            <p className="text-sm md:text-base text-text-secondary leading-relaxed mb-6">
              We use vans and other vehicles to deliver goods to your door. You can follow your goods and see simple updates from booking to delivery.
            </p>
            <button
              onClick={() => onPageChange('support')}
              className="self-start text-xs font-mono uppercase tracking-wider font-bold text-btn-primary flex items-center gap-2 hover:translate-x-1 transition-transform cursor-pointer"
            >
              Ask for Help <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Capability 4: Warehousing & Secure Storage */}
        <div className="motion-card group flex flex-col lg:flex-row-reverse bg-bg-surface rounded-3xl overflow-hidden border border-border-subtle">
          <div className="media-frame w-full lg:w-1/2 h-56 xs:h-64 lg:h-auto overflow-hidden relative">
            <img
              src={warehouseImg}
              alt="Safe goods storage"
              className="media-reveal w-full h-full object-cover"
              loading="lazy"
              decoding="async"
            />
            <div className="media-shade absolute inset-0 bg-gradient-to-t lg:bg-gradient-to-l from-black/30 via-transparent to-transparent pointer-events-none" />
          </div>
          <div className="w-full lg:w-1/2 p-6 sm:p-8 md:p-12 flex flex-col justify-center text-left">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2.5 bg-btn-primary/10 rounded-xl text-text-primary">
                <Warehouse className="w-5 h-5 sm:w-6 sm:h-6" />
              </div>
              <span className="font-mono text-[10px] sm:text-xs uppercase tracking-wider text-text-secondary font-bold">
                Safe Storage
              </span>
            </div>
            <h3 className="text-xl sm:text-2xl font-bold text-text-primary mb-3 sm:mb-4 tracking-tight">
              Keep Your Goods Safe
            </h3>
            <p className="text-xs sm:text-sm md:text-base text-text-secondary leading-relaxed mb-6">
              We can store your goods before shipping. We can also join packages from different sellers into one shipment. Choose short-term or long-term storage.
            </p>
            <button
              onClick={() => onPageChange('services')}
              className="self-start text-xs font-mono uppercase tracking-wider font-bold text-btn-primary flex items-center gap-2 transition-all duration-200 hover:gap-3 cursor-pointer active:opacity-80 select-none"
            >
              <span>See Storage Options</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

    </section>
  );
};

export default CapabilitiesView;
