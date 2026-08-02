import React, { useState } from 'react';
import { PageId } from '../types';
import {
  Ship, Plane, Truck, Shield, Box, FileText,
  Container, Zap, Anchor, ArrowRight, CheckCircle2, Award, Clock, HelpCircle
} from 'lucide-react';
import servicesHero from '../assets/images/cargo_airplane.jpg';
import { Rating } from './Rating';

import '../styles/services.css';

interface ServicesViewProps {
  onPageChange: (page: PageId) => void;
}

const servicesList = [
  {
    title: "Shared Shipping Containers",
    tagline: "Share a container and pay for your space",
    icon: <Container className="h-5 w-5" />,
    sla: "6–8 Weeks to Lagos",
    minWeight: "No minimum weight",
    image: "https://images.unsplash.com/photo-1578575437130-527eed3abbec?q=80&w=800&auto=format&fit=crop",
    description: "This service lets you share space in a shipping container. It is perfect if you only want to send a few boxes, barrels, or household items without paying for a whole container.",
    checklist: [
      "Weekly departures from our Manchester warehouse.",
      "Only pay for the space your box takes up.",
      "We handle all customs clearing and paperwork.",
      "We combine your packages from different suppliers."
    ]
  },
  {
    title: "Full Container Shipping",
    tagline: "Use a full container for many goods",
    icon: <Ship className="h-5 w-5" />,
    sla: "6–8 Weeks shipping time",
    minWeight: "20ft & 40ft containers available",
    image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?q=80&w=800&auto=format&fit=crop",
    description: "For businesses shipping large amounts of goods, you can rent a whole 20ft or 40ft shipping container just for yourself.",
    checklist: [
      "We deliver the empty container to your door to load.",
      "Choose a 20-foot or a large 40-foot container.",
      "We assign a team member to help you clear customs.",
      "Choose from multiple sailing dates."
    ]
  },
  {
    title: "Weekly Sea Shipping",
    tagline: "Weekly shipments to Lagos by sea",
    icon: <Anchor className="h-5 w-5" />,
    sla: "Loads every Tuesday",
    minWeight: "Leaves every week",
    image: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?q=80&w=800&auto=format&fit=crop",
    description: "We load containers every Tuesday at our Manchester warehouse. This is a regular, reliable service for your business.",
    checklist: [
      "Ships leave every week on time.",
      "Secure storage and regular tracking updates.",
      "Easy offloading at the Lagos port.",
      "We clear customs and hold goods at our warehouse."
    ]
  },
  {
    title: "Vehicle Shipping",
    tagline: "Safe shipping for cars, SUVs, and vans",
    icon: <Truck className="h-5 w-5" />,
    sla: "Weekly container loading",
    minWeight: "Fully insured shipping options",
    image: "https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?q=80&w=800&auto=format&fit=crop",
    description: "We ship cars, SUVs, and vans. We strap them securely inside shipping containers so they do not move or get damaged.",
    checklist: [
      "We help you pay customs duty and clear the car.",
      "Discounts if you ship more than one car.",
      "Strong straps and locks to keep your vehicle safe.",
      "You can pack items inside the car or ship it empty."
    ]
  },
  {
    title: "Weekly Air Shipping",
    tagline: "Fast delivery by plane",
    icon: <Plane className="h-5 w-5" />,
    sla: "Takes 5 to 7 working days",
    minWeight: "10kg minimum weight",
    image: "https://images.unsplash.com/photo-1580674684081-7617fbf3d745?q=80&w=800&auto=format&fit=crop",
    description: "Send urgent goods by plane from the UK to Nigeria. Planes leave every Thursday. We help with customs so you can collect your goods.",
    checklist: [
      "Planes leave every Thursday from Manchester Airport.",
      "Lagos Mainland & Lagos Island pickup options.",
      "Delivery to all states in Nigeria.",
      "Help with customs for food and other items."
    ]
  },
  {
    title: "DHL Fast Delivery",
    tagline: "Fast delivery to the person's door",
    icon: <Zap className="h-5 w-5" />,
    sla: "3–5 Working Days worldwide",
    minWeight: "10kg minimum weight",
    image: "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?q=80&w=800&auto=format&fit=crop",
    description: "We partner with DHL to deliver small packages, documents, and urgent items directly to your door anywhere in the world.",
    checklist: [
      "Live tracking from door to door.",
      "We collect from you and deliver directly to the receiver.",
      "We help with customs forms.",
      "Fast shipping between UK, Nigeria, USA, and Canada."
    ]
  },
  {
    title: "Secure Container Storage",
    tagline: "Safe warehouse storage in locked containers",
    icon: <Shield className="h-5 w-5" />,
    sla: "Store for any duration",
    minWeight: "Pay only for the space you use",
    image: "https://images.unsplash.com/photo-1587293852726-70cdb56c2866?q=80&w=800&auto=format&fit=crop",
    description: "Need to store your goods? We offer safe warehouse storage in locked containers. You can store your items for days, weeks, or months.",
    checklist: [
      "24/7 security cameras and locked gates.",
      "Locked shipping containers that protect against rain and dust.",
      "Low daily, weekly, or monthly rates.",
      "Easily collect your goods or ship them when ready."
    ]
  },
  {
    title: "Customs Papers & Buying Help",
    tagline: "We help with forms and trusted sellers",
    icon: <FileText className="h-5 w-5" />,
    sla: "We prepare your paperwork",
    minWeight: "Help from our customs team",
    image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=800&auto=format&fit=crop",
    description: "Importing and exporting can be hard. We help you clear customs, fill in tax forms, and even help you find and buy goods from suppliers in China.",
    checklist: [
      "Help with special clearing for food, medicines, and creams.",
      "We choose the right codes to avoid extra customs fees.",
      "We help you pay suppliers in China safely.",
      "We file all the UK export tax forms for you."
    ]
  },
  {
    title: "UK Same-Day Pickup",
    tagline: "We pick up your goods and take them to Manchester",
    icon: <Box className="h-5 w-5" />,
    sla: "Collection within hours of booking",
    minWeight: "UK nationwide coverage",
    image: "https://images.unsplash.com/photo-1569025690938-a00729c9e1f9?q=80&w=800&auto=format&fit=crop",
    description: "We pick up goods from your UK home, office, or shop. We take them to our Manchester warehouse to pack and ship.",
    checklist: [
      "We collect on the same day using our own vans.",
      "Choose a pickup time that fits your day.",
      "Get a pickup receipt sent directly to your phone.",
      "Brought straight to our warehouse to prevent shipping delays."
    ]
  }
];

export const ServicesView: React.FC<ServicesViewProps> = ({ onPageChange }) => {
  const [selectedServiceIdx, setSelectedServiceIdx] = useState<number>(0);
  const activeService = servicesList[selectedServiceIdx];

  return (
    <div className="space-y-0 pb-20 fade-in bg-bg-app">

      {/* ━━━ HERO SECTION ━━━ */}
      <section
        className="group media-frame relative w-full h-[300px] sm:h-[380px] lg:h-[440px] flex items-center justify-start overflow-hidden text-white"
        style={{ backgroundColor: '#1A1D20' }}
      >
        <div
          className="media-reveal absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${servicesHero})` }}
          aria-hidden="true"
        />
        <div className="media-shade absolute inset-0 bg-gradient-to-r from-[#121413]/95 via-[#121413]/65 to-[#121413]/30" aria-hidden="true" />
        <div className="absolute inset-0 bg-[radial-gradient(#ffffff04_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none" />
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-white/5 rounded-full blur-[80px] translate-x-1/4 -translate-y-1/4" />
        </div>
        <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-16 w-full relative z-10 text-left">
          <div className="max-w-2xl bg-black/50 backdrop-blur-md p-5 sm:p-8 md:p-10 rounded-2xl sm:rounded-3xl border border-white/10 space-y-3">
            <span className="font-mono text-xs text-white/70 tracking-[0.2em] font-semibold flex items-center space-x-2">
              <Ship className="h-4 w-4 text-white/70" />
              <span>HOW WE CAN HELP</span>
            </span>
            <h1 className="page-title font-display font-semibold text-white">
              Simple Shipping & <br />
              <span className="italic font-normal text-white/80">Delivery Options</span>
            </h1>
            <p className="page-lead text-white/70">
              Choose a service below. We will show you how it works, how long it takes, and when we send your goods.
            </p>
          </div>
        </div>
      </section>

      {/* ━━━ INTERACTIVE TABS & SIDEBAR ━━━ */}
      <section className="max-w-[1500px] mx-auto px-4 sm:px-6 md:px-12 lg:px-16 py-10 sm:py-16 space-y-6 sm:space-y-8">

        {/* Mobile horizontal tabs */}
        <div className="lg:hidden flex overflow-x-auto pb-3 gap-2 scrollbar-none snap-x">
          {servicesList.map((item, index) => (
            <button
              key={index}
              onClick={() => setSelectedServiceIdx(index)}
              className={`snap-center shrink-0 px-4 py-3 rounded-xl text-xs font-semibold whitespace-nowrap transition-all border cursor-pointer active:scale-95 min-h-[44px] flex items-center justify-center ${selectedServiceIdx === index
                ? 'bg-btn-primary text-text-on-primary border-btn-primary shadow-sm'
                : 'bg-bg-surface text-text-secondary border-border-layout'
                }`}
            >
              <span className="flex items-center space-x-2">
                <span className={`transition-transform duration-300 ${selectedServiceIdx === index ? 'scale-110' : 'scale-90 opacity-70'}`}>
                  {item.icon}
                </span>
                <span>{item.title}</span>
              </span>
            </button>
          ))}
        </div>

        {/* Core Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">

          {/* Left: Sidebar (Desktop) */}
          <nav className="hidden lg:flex flex-col lg:col-span-4 space-y-2" aria-label="Services list">
            {servicesList.map((item, index) => {
              const isSelected = selectedServiceIdx === index;
              return (
                <button
                  key={index}
                  onClick={() => setSelectedServiceIdx(index)}
                  className={`w-full text-left px-5 py-4 rounded-xl text-xs font-semibold transition-all duration-200 cursor-pointer flex items-center justify-between border ${isSelected
                    ? 'bg-btn-primary text-text-on-primary border-btn-primary shadow-md translate-x-1.5'
                    : 'bg-bg-surface text-text-secondary border-border-layout hover:bg-bg-surface-muted hover:text-text-primary'
                    }`}
                >
                  <div className="flex items-center space-x-3.5">
                    <div className={`p-2 rounded-lg transition-colors duration-350 ${isSelected ? 'bg-white/10' : 'bg-btn-primary/10 text-btn-primary'
                      }`}>
                      {item.icon}
                    </div>
                    <div>
                      <span className="block truncate font-display">{item.title}</span>
                      <span className={`block text-[10px] font-mono mt-0.5 ${isSelected ? 'opacity-70' : 'text-text-tertiary'}`}>
                        {item.tagline}
                      </span>
                    </div>
                  </div>
                  <ArrowRight className={`h-4 w-4 transition-transform duration-300 ${isSelected ? 'translate-x-1' : 'opacity-0'
                    }`} />
                </button>
              );
            })}
          </nav>

          {/* Right: Dynamic Detail Card */}
          <div className="lg:col-span-8">
            <div key={activeService.title} className="animate-in bg-bg-surface border border-border-layout rounded-2xl sm:rounded-3xl p-5 sm:p-8 lg:p-10 shadow-md relative overflow-hidden flex flex-col justify-between min-h-[400px] sm:min-h-[460px]">

              <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <div className="absolute top-0 right-0 w-[240px] h-[240px] bg-btn-primary/5 rounded-full blur-[60px]" />
              </div>

              <div className="relative z-10 space-y-8">

                {/* Header */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-border-subtle pb-6">
                  <div className="flex items-center space-x-3">
                    <div className="p-3.5 bg-btn-primary/10 text-btn-primary rounded-2xl">
                      {activeService.icon}
                    </div>
                    <div>
                      <h2 className="font-display font-bold text-xl sm:text-2xl text-text-primary leading-tight">
                        {activeService.title}
                      </h2>
                      <p className="text-text-tertiary text-xs font-mono mt-0.5">{activeService.tagline}</p>
                    </div>
                  </div>
                </div>

                {/* SLA Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="bg-bg-surface-muted border border-border-subtle rounded-xl p-4 flex items-center space-x-3">
                    <Clock className="h-5 w-5 text-btn-primary shrink-0" />
                    <div>
                      <span className="block font-mono text-[9px] text-text-secondary uppercase tracking-wider font-bold">HOW LONG IT TAKES</span>
                      <span className="block text-xs font-semibold text-text-primary mt-0.5">{activeService.sla}</span>
                    </div>
                  </div>
                  <div className="bg-bg-surface-muted border border-border-subtle rounded-xl p-4 flex items-center space-x-3">
                    <HelpCircle className="h-5 w-5 text-btn-primary shrink-0" />
                    <div>
                      <span className="block font-mono text-[9px] text-text-secondary uppercase tracking-wider font-bold">SMALLEST AMOUNT</span>
                      <span className="block text-xs font-semibold text-text-primary mt-0.5">{activeService.minWeight}</span>
                    </div>
                  </div>
                </div>

                {/* Description */}
                <div className="space-y-2 text-left">
                  <span className="font-mono text-[9px] text-text-secondary uppercase tracking-wider font-bold block">HOW THIS WORKS</span>
                  <p className="text-text-secondary text-xs sm:text-sm leading-relaxed">{activeService.description}</p>
                </div>

                {/* Features checklist */}
                <div className="space-y-3 text-left">
                  <span className="font-mono text-[9px] text-text-secondary uppercase tracking-wider font-bold block">WHAT WE DO</span>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {activeService.checklist.map((feat, i) => (
                      <li key={i} className="flex items-start space-x-2 text-xs text-text-secondary leading-relaxed">
                        <CheckCircle2 className="h-4 w-4 text-btn-primary shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Action footer */}
              <div className="pt-8 border-t border-border-subtle mt-8 space-y-6 relative z-10">
                <div className="media-frame group w-full h-50 sm:h-64 rounded-2xl overflow-hidden shadow-md border border-border-subtle">
                  <img
                    src={activeService.image}
                    alt={activeService.title}
                    className="media-reveal w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                
                <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
                  <button
                    onClick={() => onPageChange('rates')}
                    className="w-full sm:w-auto bg-btn-primary hover:opacity-90 text-text-on-primary px-6 py-3.5 rounded-xl text-xs font-semibold uppercase tracking-wider transition-all cursor-pointer flex items-center justify-center space-x-2 shadow-sm active:scale-[0.98] min-h-[44px]"
                  >
                    <span>See Prices</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                  <Rating id={activeService.title.replace(/\s+/g, '-').toLowerCase()} />
                </div>
              </div>
            </div>
          </div>

        </div>

      </section>

      {/* ━━━ DISCOUNT BANNER ━━━ */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 md:px-12 lg:px-16 pb-10 sm:pb-12">
        <div className="bg-bg-surface-muted border border-border-layout rounded-2xl sm:rounded-3xl p-6 sm:p-10 lg:p-12 flex flex-col lg:flex-row justify-between items-center gap-6 sm:gap-8 relative overflow-hidden">
          <div className="space-y-4 max-w-3xl text-left">
            <div className="flex items-center space-x-2.5 text-btn-primary">
              <Award className="h-5 w-5" />
              <span className="font-mono text-xs font-bold uppercase tracking-wider">Lower Prices for Regular Customers</span>
            </div>
            <h3 className="font-display font-medium text-2xl text-text-primary leading-tight">
              Do you send many goods often?
            </h3>
            <p className="text-text-secondary text-xs sm:text-sm leading-relaxed">
              Regular customers may get lower prices, easier payments, and one team member to help them. Tell us what you need.
            </p>
          </div>
          <div className="shrink-0 w-full lg:w-auto">
            <button
              onClick={() => onPageChange('rates')}
              className="bg-btn-primary hover:opacity-90 text-text-on-primary w-full sm:w-auto px-6 py-3 sm:px-8 sm:py-4 rounded-xl text-xs font-semibold uppercase tracking-wider transition-all cursor-pointer shadow-sm text-center active:scale-[0.98] min-h-[42px] sm:min-h-[44px] flex items-center justify-center"
            >
              Ask for a Better Price
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
