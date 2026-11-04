import React from 'react';
import { 
  CheckCircle2, 
  Download, 
  ShieldCheck, 
  Star, 
  Building2, 
  FileCheck, 
  Check, 
  Globe2,
  PhoneCall,
  Sparkles,
  Package,
  Layers,
  Lock
} from 'lucide-react';
import { LeadForm } from './LeadForm';
import { FunnelConfig } from '../services/settingsService';

interface LandingPageProps {
  funnelConfig: FunnelConfig;
  onSuccessRedirect: () => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({ funnelConfig, onSuccessRedirect }) => {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 antialiased selection:bg-blue-600 selection:text-white">
      
      {/* Top Announcement Bar */}
      <div className="bg-[#0B1A30] border-b border-slate-800 text-slate-300 py-2 px-4 text-xs font-medium text-center">
        <span className="inline-flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping inline-block" />
          <strong className="text-white uppercase tracking-wider font-semibold">Verified Supplier Release:</strong> 
          Get instant access to 10 verified Chinese supplier contacts inside our free downloadable PDF directory.
        </span>
      </div>

      {/* Hero Section */}
      <section className="relative overflow-hidden pt-10 pb-16 lg:pt-14 lg:pb-20 bg-gradient-to-b from-white via-slate-50 to-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Main Two-Column Funnel Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            
            {/* Left Column: Headlines, Value Proposition & Mockup */}
            <div className="lg:col-span-7 space-y-6">
              
              {/* Category Pill */}
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-50 border border-blue-200 text-blue-900 text-xs font-bold uppercase tracking-wider">
                <Building2 className="w-3.5 h-3.5 text-blue-700" />
                <span>Free Downloadable PDF Directory</span>
              </div>

              {/* Compelling Main Headline */}
              <h1 className="text-3xl sm:text-4xl lg:text-[44px] font-extrabold text-slate-900 tracking-tight leading-[1.18]">
                Get Direct Access to <span className="text-blue-700 underline decoration-amber-400 decoration-4 underline-offset-4">10 Free Chinese Suppliers</span> for Your Business
              </h1>

              {/* Clear Description of the Free Offer */}
              <p className="text-base sm:text-lg text-slate-600 leading-relaxed font-normal">
                Stop wasting time on trading company markups. Download our free PDF guide and unlock direct contact information for <strong className="text-slate-800 font-semibold">10 verified Chinese manufacturers and wholesalers</strong> across top product categories.
              </p>

              {/* Key Highlights of the 10 Free Suppliers */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-1">
                <div className="flex items-start gap-2.5">
                  <div className="w-5 h-5 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-3.5 h-3.5 stroke-[3]" />
                  </div>
                  <span className="text-xs sm:text-sm text-slate-700 font-medium">
                    <strong>10 Direct Factory Contacts:</strong> Verified Chinese manufacturers with active production lines.
                  </span>
                </div>

                <div className="flex items-start gap-2.5">
                  <div className="w-5 h-5 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-3.5 h-3.5 stroke-[3]" />
                  </div>
                  <span className="text-xs sm:text-sm text-slate-700 font-medium">
                    <strong>Direct WeChat & WhatsApp IDs:</strong> Chat directly with English-speaking export managers.
                  </span>
                </div>

                <div className="flex items-start gap-2.5">
                  <div className="w-5 h-5 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-3.5 h-3.5 stroke-[3]" />
                  </div>
                  <span className="text-xs sm:text-sm text-slate-700 font-medium">
                    <strong>Multiple Product Categories:</strong> Electronics, Apparel, Kitchenware, Packaging, Pet & Hardware.
                  </span>
                </div>

                <div className="flex items-start gap-2.5">
                  <div className="w-5 h-5 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-3.5 h-3.5 stroke-[3]" />
                  </div>
                  <span className="text-xs sm:text-sm text-slate-700 font-medium">
                    <strong>Low-MOQ Friendly:</strong> Hand-picked suppliers open to small test batches and sample runs.
                  </span>
                </div>
              </div>

              {/* Professional PDF Mockup Visual Card */}
              <div className="pt-3">
                <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm flex flex-col sm:flex-row items-center gap-6">
                  
                  {/* 3D Ebook Mockup */}
                  <div className="relative shrink-0 group perspective-1000">
                    <div className="w-44 h-56 bg-gradient-to-br from-[#0B1A30] via-[#10274c] to-[#081324] rounded-r-lg rounded-l-sm shadow-2xl p-4 text-white flex flex-col justify-between border-l-4 border-l-slate-400 border-r border-t border-b border-slate-700 relative overflow-hidden transform group-hover:rotate-1 group-hover:-translate-y-1 transition-all">
                      
                      {/* Ebook Top Badge */}
                      <div>
                        <div className="text-[9px] font-bold tracking-widest uppercase text-amber-400 mb-1">
                          FREE PDF DIRECTORY
                        </div>
                        <div className="h-0.5 w-8 bg-amber-400 mb-2" />
                        <h4 className="text-xs font-bold leading-tight tracking-tight text-white uppercase">
                          10 Free Chinese Suppliers
                        </h4>
                        <p className="text-[8px] text-blue-200 mt-0.5">Direct Factory Contacts</p>
                      </div>

                      {/* Ebook Center Graphics */}
                      <div className="my-auto py-2">
                        <div className="w-12 h-12 mx-auto rounded-lg bg-blue-600/30 border border-blue-400/40 flex items-center justify-center text-blue-200">
                          <Building2 className="w-6 h-6 text-amber-300" />
                        </div>
                        <p className="text-[9px] text-center text-slate-300 mt-2 font-mono">
                          10 VERIFIED CONTACTS
                        </p>
                      </div>

                      {/* Ebook Footer */}
                      <div className="pt-2 border-t border-slate-700/80 flex items-center justify-between text-[8px] text-slate-400">
                        <span>Hendoh</span>
                        <span className="bg-amber-500/20 text-amber-300 px-1 py-0.5 rounded font-bold">
                          FREE PDF
                        </span>
                      </div>

                      {/* Ebook Realistic Spine Highlight */}
                      <div className="absolute top-0 bottom-0 left-0 w-2.5 bg-gradient-to-r from-black/40 to-transparent" />
                    </div>

                    {/* Badge on top */}
                    <div className="absolute -top-3 -right-2 bg-gradient-to-r from-amber-500 to-amber-600 text-slate-950 font-extrabold text-[10px] uppercase px-2.5 py-1 rounded-full shadow-md tracking-wider">
                      10 Free Suppliers
                    </div>
                  </div>

                  {/* Mockup details */}
                  <div className="space-y-2 text-center sm:text-left">
                    <div className="flex items-center justify-center sm:justify-start gap-1 text-amber-500">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                      ))}
                      <span className="text-xs font-bold text-slate-700 ml-1">4.9 / 5.0 Rated</span>
                    </div>
                    <h3 className="font-bold text-slate-900 text-base">
                      {funnelConfig.pdfTitle || "10 Free Chinese Suppliers Directory"}
                    </h3>
                    <p className="text-xs text-slate-500 leading-relaxed">
                      Instant PDF download. Includes verified company names, direct English-fluent sales managers, phone numbers, WeChat IDs, and low-MOQ policies.
                    </p>
                    <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2 pt-1 text-[11px] text-slate-600 font-medium">
                      <span className="bg-slate-100 px-2.5 py-1 rounded-md border border-slate-200">
                        📄 Format: PDF
                      </span>
                      <span className="bg-slate-100 px-2.5 py-1 rounded-md border border-slate-200">
                        🏢 10 Verified Factories
                      </span>
                      <span className="bg-emerald-50 text-emerald-800 px-2.5 py-1 rounded-md border border-emerald-200 font-semibold">
                        ⚡ 100% Free
                      </span>
                    </div>
                  </div>

                </div>
              </div>

              {/* Free Supplier Categories Included */}
              <div className="pt-2">
                <span className="text-xs font-bold text-slate-500 uppercase tracking-wider block mb-2">
                  Sample Product Categories Inside The 10 Free Suppliers PDF:
                </span>
                <div className="flex flex-wrap gap-1.5 text-xs">
                  <span className="px-2.5 py-1 rounded-lg bg-slate-100 border border-slate-200 text-slate-700 font-medium">Consumer Electronics</span>
                  <span className="px-2.5 py-1 rounded-lg bg-slate-100 border border-slate-200 text-slate-700 font-medium">Streetwear & Activewear</span>
                  <span className="px-2.5 py-1 rounded-lg bg-slate-100 border border-slate-200 text-slate-700 font-medium">Kitchenware & Tumblers</span>
                  <span className="px-2.5 py-1 rounded-lg bg-slate-100 border border-slate-200 text-slate-700 font-medium">Beauty Packaging</span>
                  <span className="px-2.5 py-1 rounded-lg bg-slate-100 border border-slate-200 text-slate-700 font-medium">Smart Home Appliances</span>
                  <span className="px-2.5 py-1 rounded-lg bg-slate-100 border border-slate-200 text-slate-700 font-medium">Leather Goods & Bags</span>
                </div>
              </div>

            </div>

            {/* Right Column: High Converting Form */}
            <div className="lg:col-span-5">
              <div className="lg:sticky lg:top-24">
                <LeadForm 
                  funnelConfig={funnelConfig} 
                  onSuccessRedirect={onSuccessRedirect} 
                />
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* Verification & Trust Section */}
      <section className="py-12 bg-white border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-8">
            <h2 className="text-xs font-bold uppercase tracking-wider text-slate-500">
              Verified Chinese Sourcing Network
            </h2>
            <p className="text-xl font-bold text-slate-900 mt-1">
              Why business owners trust our verified factory connections
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 text-center space-y-2">
              <div className="w-10 h-10 rounded-xl bg-blue-100 text-blue-700 mx-auto flex items-center justify-center">
                <Building2 className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-slate-900 text-sm">Real Manufacturers Only</h3>
              <p className="text-xs text-slate-500 leading-relaxed">
                We pre-audit business licenses to ensure each contact owns real production machinery, not trading desks.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 text-center space-y-2">
              <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-700 mx-auto flex items-center justify-center">
                <PhoneCall className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-slate-900 text-sm">Direct WeChat & WhatsApp</h3>
              <p className="text-xs text-slate-500 leading-relaxed">
                Skip long email wait times and connect immediately with responsive English-fluent export coordinators.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 text-center space-y-2">
              <div className="w-10 h-10 rounded-xl bg-amber-100 text-amber-700 mx-auto flex items-center justify-center">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-slate-900 text-sm">Tested Low MOQs</h3>
              <p className="text-xs text-slate-500 leading-relaxed">
                Supplier contacts willing to work with introductory sample orders from 50 to 150 units.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#0B1A30] text-slate-400 py-10 border-t border-slate-800 text-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <div>
            <span className="font-bold text-white text-sm">Hendoh Sourcing</span>
            <p className="mt-1 text-slate-400">Connecting global businesses directly with verified Chinese factories.</p>
          </div>
          <div className="text-slate-500">
            © {new Date().getFullYear()} Hendoh Sourcing. All rights reserved.
          </div>
        </div>
      </footer>

    </div>
  );
};
