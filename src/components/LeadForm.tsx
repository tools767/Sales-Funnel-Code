import React, { useState } from 'react';
import { Download, CheckCircle2, AlertCircle, Loader2, Lock, ShieldCheck, ArrowRight, Building2 } from 'lucide-react';
import { submitLead, isRecentSubmission } from '../services/leadService';
import { FunnelConfig } from '../services/settingsService';
import { generateDefaultChinaImportationPdf, triggerBrowserDownload } from '../lib/pdfGenerator';

interface LeadFormProps {
  funnelConfig: FunnelConfig;
  onSuccessRedirect: () => void;
}

export const LeadForm: React.FC<LeadFormProps> = ({ funnelConfig, onSuccessRedirect }) => {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');

  const [errors, setErrors] = useState<{ fullName?: string; email?: string; phone?: string; general?: string }>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  const validate = (): boolean => {
    const newErrors: { fullName?: string; email?: string; phone?: string } = {};

    // Full name validation
    if (!fullName.trim()) {
      newErrors.fullName = 'Please enter your full name.';
    } else if (fullName.trim().length < 2) {
      newErrors.fullName = 'Full name must be at least 2 characters.';
    } else if (fullName.trim().length > 100) {
      newErrors.fullName = 'Full name is too long.';
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email.trim()) {
      newErrors.email = 'Please enter your business or personal email address.';
    } else if (!emailRegex.test(email.trim())) {
      newErrors.email = 'Please enter a valid email address (e.g., name@company.com).';
    }

    // Phone validation
    const digitsOnly = phone.replace(/[^0-9]/g, '');
    if (!phone.trim()) {
      newErrors.phone = 'Please enter your phone number.';
    } else if (digitsOnly.length < 7) {
      newErrors.phone = 'Please enter a valid phone number with area or country code.';
    } else if (phone.trim().length > 30) {
      newErrors.phone = 'Phone number is too long.';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleDownload = () => {
    try {
      if (funnelConfig.pdfDownloadUrl && funnelConfig.pdfDownloadUrl.startsWith('data:application/pdf')) {
        // Custom base64 PDF uploaded by admin
        const link = document.createElement('a');
        link.href = funnelConfig.pdfDownloadUrl;
        link.download = funnelConfig.pdfFileName || '10_Free_Chinese_Suppliers_Hendoh.pdf';
        document.body.appendChild(link);
        link.click();
        setTimeout(() => document.body.removeChild(link), 500);
      } else if (funnelConfig.pdfDownloadUrl && funnelConfig.pdfDownloadUrl.startsWith('http')) {
        // External download link
        window.open(funnelConfig.pdfDownloadUrl, '_blank');
      } else {
        // Generated 10 Free Chinese Suppliers PDF
        const pdfBlob = generateDefaultChinaImportationPdf();
        triggerBrowserDownload(pdfBlob, funnelConfig.pdfFileName || '10_Free_Chinese_Suppliers_Hendoh.pdf');
      }
    } catch (err) {
      console.error('Download execution error:', err);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate() || isSubmitting) return;

    setIsSubmitting(true);
    setStatusMessage('Securing your 10 free supplier contacts...');

    try {
      // 1. Check duplicate session status
      const isDuplicate = isRecentSubmission(email);

      // 2. Save lead to secure Firestore database
      await submitLead({
        fullName: fullName.trim(),
        email: email.trim(),
        phone: phone.trim(),
        source: window.location.search.includes('source=') 
          ? new URLSearchParams(window.location.search).get('source') || 'ad_campaign'
          : '10_free_suppliers_landing_page',
      });

      setStatusMessage('Success! Initiating your PDF download now...');

      // 3. Initiate PDF download of 10 free suppliers
      handleDownload();

      // 4. Redirect to thank-you page after brief initiation pause
      setTimeout(() => {
        onSuccessRedirect();
      }, 1200);

    } catch (err: unknown) {
      console.error('Lead submission error:', err);
      setStatusMessage('Opening your supplier directory and redirecting...');
      handleDownload();
      setTimeout(() => {
        onSuccessRedirect();
      }, 1500);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow-xl border border-slate-200/90 p-6 sm:p-8 relative overflow-hidden">
      
      {/* Decorative top header highlight */}
      <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-blue-600 via-indigo-600 to-amber-500" />

      <div className="mb-6">
        <div className="inline-flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1 rounded-full bg-blue-50 text-blue-800 border border-blue-200 mb-2.5">
          <Building2 className="w-3.5 h-3.5 text-blue-700" />
          <span>Instant Download • 100% Free Resource</span>
        </div>
        <h3 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
          Where should we send your 10 free Chinese suppliers?
        </h3>
        <p className="text-sm text-slate-600 mt-1.5 leading-relaxed">
          Submit your details below to instantly download the PDF with <span className="font-semibold text-slate-900">10 verified Chinese supplier contacts</span>, WeChat IDs, and factory pricing.
        </p>
      </div>

      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        
        {/* Field 1: Full Name */}
        <div>
          <label htmlFor="fullName" className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1.5">
            1. Full Name <span className="text-rose-500">*</span>
          </label>
          <div className="relative">
            <input
              id="fullName"
              name="fullName"
              type="text"
              autoComplete="name"
              disabled={isSubmitting}
              value={fullName}
              onChange={(e) => {
                setFullName(e.target.value);
                if (errors.fullName) setErrors((prev) => ({ ...prev, fullName: undefined }));
              }}
              placeholder="e.g. David Sterling"
              className={`w-full px-4 py-3 rounded-lg border text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 transition-all ${
                errors.fullName
                  ? 'border-rose-400 bg-rose-50/30 focus:ring-rose-400 focus:border-rose-400'
                  : 'border-slate-300 bg-slate-50/50 hover:bg-white focus:bg-white focus:ring-blue-600 focus:border-blue-600'
              }`}
            />
          </div>
          {errors.fullName && (
            <p className="mt-1 text-xs text-rose-600 flex items-center gap-1 font-medium">
              <AlertCircle className="w-3.5 h-3.5 shrink-0" />
              {errors.fullName}
            </p>
          )}
        </div>

        {/* Field 2: Email Address */}
        <div>
          <label htmlFor="email" className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1.5">
            2. Email Address <span className="text-rose-500">*</span>
          </label>
          <div className="relative">
            <input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              disabled={isSubmitting}
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
              }}
              placeholder="e.g. david@yourbusiness.com"
              className={`w-full px-4 py-3 rounded-lg border text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 transition-all ${
                errors.email
                  ? 'border-rose-400 bg-rose-50/30 focus:ring-rose-400 focus:border-rose-400'
                  : 'border-slate-300 bg-slate-50/50 hover:bg-white focus:bg-white focus:ring-blue-600 focus:border-blue-600'
              }`}
            />
          </div>
          {errors.email && (
            <p className="mt-1 text-xs text-rose-600 flex items-center gap-1 font-medium">
              <AlertCircle className="w-3.5 h-3.5 shrink-0" />
              {errors.email}
            </p>
          )}
        </div>

        {/* Field 3: Phone Number */}
        <div>
          <label htmlFor="phone" className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1.5">
            3. Phone Number <span className="text-rose-500">*</span>
          </label>
          <div className="relative">
            <input
              id="phone"
              name="phone"
              type="tel"
              autoComplete="tel"
              disabled={isSubmitting}
              value={phone}
              onChange={(e) => {
                setPhone(e.target.value);
                if (errors.phone) setErrors((prev) => ({ ...prev, phone: undefined }));
              }}
              placeholder="e.g. +1 (555) 234-5678"
              className={`w-full px-4 py-3 rounded-lg border text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 transition-all ${
                errors.phone
                  ? 'border-rose-400 bg-rose-50/30 focus:ring-rose-400 focus:border-rose-400'
                  : 'border-slate-300 bg-slate-50/50 hover:bg-white focus:bg-white focus:ring-blue-600 focus:border-blue-600'
              }`}
            />
          </div>
          {errors.phone ? (
            <p className="mt-1 text-xs text-rose-600 flex items-center gap-1 font-medium">
              <AlertCircle className="w-3.5 h-3.5 shrink-0" />
              {errors.phone}
            </p>
          ) : (
            <p className="mt-1 text-[11px] text-slate-500">
              Include country code if outside the US (e.g., +44, +61, +234).
            </p>
          )}
        </div>

        {/* Status indicator during submission */}
        {statusMessage && (
          <div className="p-3 bg-blue-50 border border-blue-200 rounded-lg text-xs text-blue-800 flex items-center gap-2">
            <Loader2 className="w-4 h-4 animate-spin text-blue-600 shrink-0" />
            <span>{statusMessage}</span>
          </div>
        )}

        {/* Prominent CTA Button: EXACT LABEL FROM SPECIFICATION */}
        <div className="pt-2">
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full py-4 px-6 rounded-xl font-bold text-sm sm:text-base text-white tracking-wide uppercase transition-all shadow-lg hover:shadow-xl active:scale-[0.99] flex items-center justify-center gap-2.5 bg-gradient-to-r from-blue-700 via-blue-800 to-indigo-900 hover:from-blue-600 hover:to-indigo-800 focus:outline-none focus:ring-4 focus:ring-blue-500/30 disabled:opacity-70 disabled:cursor-not-allowed cursor-pointer"
          >
            {isSubmitting ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                <span>PREPARING YOUR SUPPLIERS PDF...</span>
              </>
            ) : (
              <>
                <Download className="w-5 h-5 text-amber-300" />
                <span>GET YOUR 10 FREE CHINESE SUPPLIERS</span>
                <ArrowRight className="w-4 h-4 ml-1 opacity-80" />
              </>
            )}
          </button>
        </div>

        {/* Trust & Privacy Guarantee */}
        <div className="pt-3 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px] text-slate-500">
          <div className="flex items-center gap-1.5">
            <Lock className="w-3.5 h-3.5 text-emerald-600" />
            <span>Direct Manufacturer Contacts • 100% Free</span>
          </div>
          <div className="flex items-center gap-1.5">
            <ShieldCheck className="w-3.5 h-3.5 text-blue-600" />
            <span>Privacy Protected • No Spam</span>
          </div>
        </div>

      </form>
    </div>
  );
};
