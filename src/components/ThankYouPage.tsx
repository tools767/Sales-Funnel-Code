import React from 'react';
import { 
  CheckCircle2, 
  Download, 
  ArrowRight, 
  Sparkles, 
  ShieldCheck, 
  Building2, 
  ExternalLink,
  PhoneCall,
  BadgePercent,
  Layers,
  Database,
  Package,
  Globe,
  Tag,
  Star,
  Check,
  Lock
} from 'lucide-react';
import { FunnelConfig } from '../services/settingsService';
import { generateDefaultChinaImportationPdf, triggerBrowserDownload } from '../lib/pdfGenerator';

interface ThankYouPageProps {
  funnelConfig: FunnelConfig;
  onNavigateHome: () => void;
}

export const ThankYouPage: React.FC<ThankYouPageProps> = ({ funnelConfig, onNavigateHome }) => {

  const handleManualRedownload = () => {
    try {
      if (funnelConfig.pdfDownloadUrl && funnelConfig.pdfDownloadUrl.startsWith('data:application/pdf')) {
        const link = document.createElement('a');
        link.href = funnelConfig.pdfDownloadUrl;
        link.download = funnelConfig.pdfFileName || '10_Free_Chinese_Suppliers_Hendoh.pdf';
        document.body.appendChild(link);
        link.click();
        setTimeout(() => document.body.removeChild(link), 500);
      } else if (funnelConfig.pdfDownloadUrl && funnelConfig.pdfDownloadUrl.startsWith('http')) {
        window.open(funnelConfig.pdfDownloadUrl, '_blank');
      } else {
        const blob = generateDefaultChinaImportationPdf();
        triggerBrowserDownload(blob, funnelConfig.pdfFileName || '10_Free_Chinese_Suppliers_Hendoh.pdf');
      }
    } catch (err) {
      console.error('Error re-downloading:', err);
    }
  };

  const handleCtaClick = () => {
    const url = funnelConfig.suppliersLandingPageUrl || 'https://hendoh.com/ultimate-suppliers-vault';
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 antialiased selection:bg-blue-600 selection:text-white pb-24">
      
      {/* ========================================================
          SECTION 1: THANK YOU MESSAGE (TOP SECTION)
          ======================================================== */}
      <section className="bg-white border-b border-slate-200/90 pt-12 pb-14 shadow-sm">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          
          {/* Animated Success Icon */}
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 mb-5 shadow-inner ring-8 ring-emerald-50">
            <CheckCircle2 className="w-9 h-9 stroke-[2.5]" />
          </div>

          {/* Exact Headline from user brief */}
          <h1 className="text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight uppercase">
            THANK YOU! YOUR FREE SUPPLIERS ARE READY.
          </h1>

          {/* Exact Supporting text from user brief */}
          <p className="mt-3.5 text-base sm:text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed">
            Your PDF containing 10 free Chinese suppliers is ready. Check your downloads and start exploring your new supplier connections.
          </p>

          {/* Quick Confirmation Cards */}
          <div className="mt-7 grid grid-cols-1 sm:grid-cols-3 gap-3.5 text-left max-w-2xl mx-auto">
            <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
              <div className="text-[10px] font-bold text-blue-800 uppercase tracking-wider mb-1">Step 1</div>
              <div className="text-xs font-semibold text-slate-900">Check Your Downloads</div>
              <p className="text-[11px] text-slate-500 mt-0.5">
                Saved as <code className="text-slate-800 bg-slate-200/70 px-1 py-0.5 rounded font-mono text-[10px]">{funnelConfig.pdfFileName || '10_Free_Chinese_Suppliers.pdf'}</code>
              </p>
            </div>

            <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
              <div className="text-[10px] font-bold text-blue-800 uppercase tracking-wider mb-1">Step 2</div>
              <div className="text-xs font-semibold text-slate-900">Reach Out via WeChat</div>
              <p className="text-[11px] text-slate-500 mt-0.5">
                Use the verified WeChat IDs and email contacts listed for each factory.
              </p>
            </div>

            <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
              <div className="text-[10px] font-bold text-blue-800 uppercase tracking-wider mb-1">Step 3</div>
              <div className="text-xs font-semibold text-slate-900">Ask for Catalog & MOQ</div>
              <p className="text-[11px] text-slate-500 mt-0.5">
                Request their latest PDF catalog and introductory quotation sheets.
              </p>
            </div>
          </div>

          {/* Re-download button in case automatic download was blocked */}
          <div className="mt-5">
            <button
              type="button"
              onClick={handleManualRedownload}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 border border-slate-300 transition-colors cursor-pointer"
            >
              <Download className="w-3.5 h-3.5 text-slate-600" />
              <span>Didn't start? Click here to re-download the 10 free suppliers PDF</span>
            </button>
          </div>

        </div>
      </section>

      {/* ========================================================
          SECTION 2: ULTIMATE CHINESE SUPPLIERS PROMOTION
          (PROFESSIONAL DIGITAL PRODUCT ADVERTISEMENT SHOWCASE)
          ======================================================== */}
      <section className="pt-12 pb-16">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Main Promotional Card Styled Like a High-End Digital Product Advertisement */}
          <div className="bg-gradient-to-br from-[#0B1A30] via-[#0F2342] to-[#071324] text-white rounded-3xl p-6 sm:p-10 lg:p-12 shadow-2xl border border-slate-700/80 relative overflow-hidden">
            
            {/* Background lighting accents */}
            <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 rounded-full bg-blue-500/10 blur-3xl pointer-events-none" />
            <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-96 h-96 rounded-full bg-amber-500/10 blur-3xl pointer-events-none" />

            <div className="relative z-10 space-y-8">
              
              {/* Product Badge: Premium Master Directory Offer */}
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-400/20 text-amber-300 border border-amber-400/40 text-xs font-bold uppercase tracking-wider">
                  <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                  <span>Paid Master Product Showcase • Commercial License</span>
                </div>
                <div className="text-xs font-semibold text-slate-400 flex items-center gap-1.5">
                  <Database className="w-4 h-4 text-blue-400" />
                  <span>5,000+ Verified Direct Manufacturers & Wholesalers</span>
                </div>
              </div>

              {/* Main Product Title Showcase */}
              <div className="space-y-3">
                <div className="text-xs font-bold tracking-widest uppercase text-amber-400">
                  THE FLAGSHIP SOURCING MASTER VAULT
                </div>
                
                {/* Headline: "READY TO FIND MORE SUPPLIERS FOR YOUR BUSINESS?" */}
                <h2 className="text-2xl sm:text-4xl lg:text-[40px] font-extrabold tracking-tight text-white leading-tight">
                  {funnelConfig.promoHeadline || "READY TO FIND MORE SUPPLIERS FOR YOUR BUSINESS?"}
                </h2>

                {/* Subheading: "Go beyond the ten free suppliers..." */}
                <p className="text-base sm:text-xl text-blue-100 font-medium leading-relaxed max-w-3xl">
                  {funnelConfig.promoSubheading || "Go beyond the ten free suppliers. Get access to our extensive collection of 5,000+ Chinese manufacturers and wholesalers across multiple product categories."}
                </p>

                {/* Supporting description copy */}
                {funnelConfig.promoCopy && (
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed max-w-3xl pt-1">
                    {funnelConfig.promoCopy}
                  </p>
                )}
              </div>

              {/* Visual Digital Product Advertisement Grid */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center pt-2">
                
                {/* Left Side: Product Feature Highlights & Categories */}
                <div className="lg:col-span-7 space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    
                    <div className="p-3.5 rounded-xl bg-white/5 border border-white/10 backdrop-blur-sm space-y-1">
                      <div className="flex items-center gap-2 text-amber-400 text-xs font-bold uppercase">
                        <Building2 className="w-4 h-4" />
                        <span>5,000+ Factories</span>
                      </div>
                      <p className="text-xs text-slate-300">
                        Direct Tier-1 manufacturers without trading agency layers.
                      </p>
                    </div>

                    <div className="p-3.5 rounded-xl bg-white/5 border border-white/10 backdrop-blur-sm space-y-1">
                      <div className="flex items-center gap-2 text-amber-400 text-xs font-bold uppercase">
                        <Layers className="w-4 h-4" />
                        <span>35+ Product Categories</span>
                      </div>
                      <p className="text-xs text-slate-300">
                        Electronics, Apparel, Home & Kitchen, Hardware, Toys, Beauty, and more.
                      </p>
                    </div>

                    <div className="p-3.5 rounded-xl bg-white/5 border border-white/10 backdrop-blur-sm space-y-1">
                      <div className="flex items-center gap-2 text-amber-400 text-xs font-bold uppercase">
                        <PhoneCall className="w-4 h-4" />
                        <span>Direct Contact Details</span>
                      </div>
                      <p className="text-xs text-slate-300">
                        Phone, verified WeChat IDs, WhatsApp, and factory manager emails.
                      </p>
                    </div>

                    <div className="p-3.5 rounded-xl bg-white/5 border border-white/10 backdrop-blur-sm space-y-1">
                      <div className="flex items-center gap-2 text-amber-400 text-xs font-bold uppercase">
                        <BadgePercent className="w-4 h-4" />
                        <span>Factory Direct Pricing</span>
                      </div>
                      <p className="text-xs text-slate-300">
                        Unlock domestic wholesale rates and low MOQ negotiation opportunities.
                      </p>
                    </div>

                  </div>

                  {/* Multi-Category Pills */}
                  <div className="pt-2">
                    <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block mb-2">
                      Major Industries & Categories Covered in the Master List:
                    </span>
                    <div className="flex flex-wrap gap-1.5 text-[11px]">
                      <span className="px-2.5 py-1 rounded bg-blue-900/40 text-blue-200 border border-blue-700/50">Consumer Electronics</span>
                      <span className="px-2.5 py-1 rounded bg-blue-900/40 text-blue-200 border border-blue-700/50">Apparel & Textiles</span>
                      <span className="px-2.5 py-1 rounded bg-blue-900/40 text-blue-200 border border-blue-700/50">Home Goods & Kitchen</span>
                      <span className="px-2.5 py-1 rounded bg-blue-900/40 text-blue-200 border border-blue-700/50">Cosmetics & Beauty</span>
                      <span className="px-2.5 py-1 rounded bg-blue-900/40 text-blue-200 border border-blue-700/50">Industrial & Hardware</span>
                      <span className="px-2.5 py-1 rounded bg-blue-900/40 text-blue-200 border border-blue-700/50">Packaging & Boxes</span>
                      <span className="px-2.5 py-1 rounded bg-blue-900/40 text-blue-200 border border-blue-700/50">+ 29 More Categories</span>
                    </div>
                  </div>
                </div>

                {/* Right Side: Visual Product Box / Vault Showcase */}
                <div className="lg:col-span-5">
                  <div className="bg-gradient-to-b from-slate-800/90 to-slate-900/95 p-6 rounded-2xl border border-slate-700 shadow-xl space-y-4 text-center">
                    
                    <div className="w-14 h-14 mx-auto rounded-2xl bg-gradient-to-br from-amber-400 to-yellow-500 text-slate-950 flex items-center justify-center font-black text-xl shadow-lg">
                      5K+
                    </div>

                    <div>
                      <span className="text-[10px] font-extrabold uppercase tracking-widest text-amber-400">
                        DIGITAL MASTER DATABASE
                      </span>
                      <h3 className="text-lg font-bold text-white mt-1">
                        5,000+ Ultimate Chinese Suppliers List
                      </h3>
                      <p className="text-xs text-slate-300 mt-1 leading-relaxed">
                        The definitive directory for e-commerce brands, Amazon/Shopify sellers, and commercial wholesalers.
                      </p>
                    </div>

                    <div className="p-3 rounded-xl bg-slate-950/60 border border-slate-800 text-left space-y-1.5 text-xs">
                      <div className="flex items-center justify-between text-slate-300">
                        <span className="flex items-center gap-1.5">
                          <Check className="w-3.5 h-3.5 text-emerald-400" />
                          <span>5,000+ Vetted Factories</span>
                        </span>
                        <span className="text-emerald-400 font-bold">Included</span>
                      </div>
                      <div className="flex items-center justify-between text-slate-300">
                        <span className="flex items-center gap-1.5">
                          <Check className="w-3.5 h-3.5 text-emerald-400" />
                          <span>Direct WeChat & Phone</span>
                        </span>
                        <span className="text-emerald-400 font-bold">Included</span>
                      </div>
                      <div className="flex items-center justify-between text-slate-300">
                        <span className="flex items-center gap-1.5">
                          <Check className="w-3.5 h-3.5 text-emerald-400" />
                          <span>Lifetime Sourcing Updates</span>
                        </span>
                        <span className="text-emerald-400 font-bold">Included</span>
                      </div>
                    </div>

                    {/* Notice distinguishing from free lead magnet */}
                    <div className="text-[11px] text-amber-200/90 font-medium bg-amber-500/10 px-3 py-1.5 rounded-lg border border-amber-500/20">
                      ★ Paid product upgrade: Instant digital access to the full 5,000+ suppliers network
                    </div>

                  </div>
                </div>

              </div>

              {/* Prominent CTA Button Section */}
              <div className="pt-4 border-t border-slate-700/80 flex flex-col sm:flex-row items-center justify-between gap-4">
                
                <div className="space-y-1 text-center sm:text-left">
                  <div className="text-xs text-slate-300 flex items-center justify-center sm:justify-start gap-1.5">
                    <ShieldCheck className="w-4 h-4 text-emerald-400" />
                    <span>Instant access to 5,000+ Chinese suppliers across all categories</span>
                  </div>
                  <p className="text-[11px] text-slate-400">
                    Clicking below directs you to the official Ultimate Chinese Suppliers List sales page.
                  </p>
                </div>

                {/* EXACT CTA BUTTON FROM SPECIFICATION */}
                <button
                  type="button"
                  onClick={handleCtaClick}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-4 rounded-xl text-sm sm:text-base font-extrabold uppercase tracking-wider text-slate-950 bg-gradient-to-r from-amber-400 via-amber-300 to-yellow-400 hover:from-amber-300 hover:to-yellow-300 transition-all shadow-xl hover:shadow-2xl active:scale-[0.99] cursor-pointer shrink-0"
                >
                  <span>ACCESS THE ULTIMATE CHINESE SUPPLIERS LIST</span>
                  <ExternalLink className="w-5 h-5 stroke-[2.5]" />
                </button>

              </div>

            </div>

          </div>

          {/* Clean Return Link */}
          <div className="text-center mt-8">
            <button
              type="button"
              onClick={onNavigateHome}
              className="text-xs text-slate-500 hover:text-slate-800 transition-colors inline-flex items-center gap-1 cursor-pointer"
            >
              <span>← Return to 10 Free Chinese Suppliers Landing Page</span>
            </button>
          </div>

        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#0B1A30] text-slate-400 py-10 border-t border-slate-800 text-xs mt-12">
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
