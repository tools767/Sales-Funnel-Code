import React, { useState, useEffect } from 'react';
import { 
  Users, 
  Download, 
  FileSpreadsheet, 
  Search, 
  Filter, 
  Upload, 
  Link as LinkIcon, 
  Save, 
  ExternalLink, 
  FileText, 
  Trash2, 
  RefreshCw, 
  CheckCircle, 
  AlertCircle, 
  Lock, 
  ShieldAlert, 
  Calendar, 
  Phone, 
  Mail, 
  User, 
  Clock,
  Sparkles,
  Eye,
  LogOut
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { Lead, subscribeToLeads, deleteLead, exportLeadsToCsv } from '../services/leadService';
import { FunnelConfig, saveFunnelConfig } from '../services/settingsService';
import { generateDefaultChinaImportationPdf, triggerBrowserDownload } from '../lib/pdfGenerator';

interface AdminDashboardProps {
  funnelConfig: FunnelConfig;
  onConfigUpdated: (newConfig: FunnelConfig) => void;
  onPreviewLanding: () => void;
  onPreviewThankYou: () => void;
}

export const AdminDashboard: React.FC<AdminDashboardProps> = ({
  funnelConfig,
  onConfigUpdated,
  onPreviewLanding,
  onPreviewThankYou,
}) => {
  const { currentUser, isAdmin, loginWithGoogle, logout, authorizedEmail } = useAuth();

  // Leads State
  const [leads, setLeads] = useState<Lead[]>([]);
  const [leadsLoading, setLeadsLoading] = useState<boolean>(true);
  const [leadsError, setLeadsError] = useState<string | null>(null);

  // Filter & Search State
  const [searchTerm, setSearchTerm] = useState('');
  const [dateFilter, setDateFilter] = useState<'all' | 'today' | '7days' | '30days'>('all');

  // Active Tab
  const [activeTab, setActiveTab] = useState<'leads' | 'pdf' | 'promo' | 'url'>('leads');

  // Funnel Settings Form State
  const [promoHeadline, setPromoHeadline] = useState(funnelConfig.promoHeadline);
  const [promoSubheading, setPromoSubheading] = useState(funnelConfig.promoSubheading);
  const [promoCopy, setPromoCopy] = useState(funnelConfig.promoCopy || '');
  const [suppliersLandingPageUrl, setSuppliersLandingPageUrl] = useState(funnelConfig.suppliersLandingPageUrl);

  // PDF Manager Form State
  const [pdfTitle, setPdfTitle] = useState(funnelConfig.pdfTitle);
  const [pdfFileName, setPdfFileName] = useState(funnelConfig.pdfFileName);
  const [pdfFileSize, setPdfFileSize] = useState(funnelConfig.pdfFileSize || '');
  const [pdfDownloadUrl, setPdfDownloadUrl] = useState(funnelConfig.pdfDownloadUrl || '');
  const [uploadNotice, setUploadNotice] = useState<string | null>(null);
  const [isSaving, setIsSaving] = useState(false);
  const [saveSuccessMsg, setSaveSuccessMsg] = useState<string | null>(null);

  // Real-time leads sync when authorized
  useEffect(() => {
    if (!isAdmin) return;

    setLeadsLoading(true);
    const unsubscribe = subscribeToLeads(
      (data) => {
        setLeads(data);
        setLeadsLoading(false);
        setLeadsError(null);
      },
      (err) => {
        console.error('Error fetching leads:', err);
        setLeadsError('Could not load leads. Please check admin permissions.');
        setLeadsLoading(false);
      }
    );

    return () => {
      if (unsubscribe) unsubscribe();
    };
  }, [isAdmin]);

  // Keep local form in sync if initial config changes
  useEffect(() => {
    setPromoHeadline(funnelConfig.promoHeadline);
    setPromoSubheading(funnelConfig.promoSubheading);
    setPromoCopy(funnelConfig.promoCopy || '');
    setSuppliersLandingPageUrl(funnelConfig.suppliersLandingPageUrl);
    setPdfTitle(funnelConfig.pdfTitle);
    setPdfFileName(funnelConfig.pdfFileName);
    setPdfFileSize(funnelConfig.pdfFileSize || '');
    setPdfDownloadUrl(funnelConfig.pdfDownloadUrl || '');
  }, [funnelConfig]);

  // Filter Leads
  const filteredLeads = leads.filter((lead) => {
    // Search query match
    const query = searchTerm.toLowerCase().trim();
    const matchesSearch =
      !query ||
      lead.fullName.toLowerCase().includes(query) ||
      lead.email.toLowerCase().includes(query) ||
      lead.phone.toLowerCase().includes(query);

    if (!matchesSearch) return false;

    // Date filter match
    if (dateFilter === 'all') return true;
    const leadDate = new Date(lead.createdAt).getTime();
    const now = Date.now();
    const oneDay = 24 * 60 * 60 * 1000;

    if (dateFilter === 'today') {
      const todayStart = new Date().setHours(0, 0, 0, 0);
      return leadDate >= todayStart;
    }
    if (dateFilter === '7days') {
      return now - leadDate <= 7 * oneDay;
    }
    if (dateFilter === '30days') {
      return now - leadDate <= 30 * oneDay;
    }

    return true;
  });

  // Key Metrics
  const totalLeads = leads.length;
  const todayLeadsCount = leads.filter((l) => {
    const todayStart = new Date().setHours(0, 0, 0, 0);
    return new Date(l.createdAt).getTime() >= todayStart;
  }).length;
  const weekLeadsCount = leads.filter((l) => {
    return Date.now() - new Date(l.createdAt).getTime() <= 7 * 24 * 60 * 60 * 1000;
  }).length;

  // Handle PDF File Upload from Admin Computer
  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.type !== 'application/pdf' && !file.name.toLowerCase().endsWith('.pdf')) {
      alert('Please upload a valid PDF document (.pdf format only).');
      return;
    }

    if (file.size > 800 * 1024) {
      alert('File size is over 800KB. For larger files, please provide an external download link (e.g. Google Drive, S3, or Dropbox direct link) in the URL field below.');
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      const base64Data = reader.result as string;
      setPdfDownloadUrl(base64Data);
      setPdfFileName(file.name);
      const sizeKb = (file.size / 1024).toFixed(1);
      setPdfFileSize(`${sizeKb} KB`);
      setUploadNotice(`Ready to save: ${file.name} (${sizeKb} KB)`);
    };
    reader.readAsDataURL(file);
  };

  // Save Settings
  const handleSaveSettings = async () => {
    setIsSaving(true);
    setSaveSuccessMsg(null);
    try {
      const updated: FunnelConfig = {
        promoHeadline,
        promoSubheading,
        promoCopy,
        suppliersLandingPageUrl,
        pdfTitle,
        pdfFileName,
        pdfFileSize,
        pdfDownloadUrl,
      };
      await saveFunnelConfig(updated);
      onConfigUpdated(updated);
      setSaveSuccessMsg('Settings updated and live across your sales funnel!');
      setTimeout(() => setSaveSuccessMsg(null), 4000);
    } catch (err) {
      console.error('Error saving funnel settings:', err);
      alert('Could not save settings. Please ensure you are logged in with admin privileges.');
    } finally {
      setIsSaving(false);
    }
  };

  // Test Download of current PDF
  const handleTestDownload = () => {
    try {
      if (pdfDownloadUrl && pdfDownloadUrl.startsWith('data:application/pdf')) {
        const link = document.createElement('a');
        link.href = pdfDownloadUrl;
        link.download = pdfFileName || '10_Free_Chinese_Suppliers_SinoDirect.pdf';
        document.body.appendChild(link);
        link.click();
        setTimeout(() => document.body.removeChild(link), 500);
      } else if (pdfDownloadUrl && pdfDownloadUrl.startsWith('http')) {
        window.open(pdfDownloadUrl, '_blank');
      } else {
        const blob = generateDefaultChinaImportationPdf();
        triggerBrowserDownload(blob, pdfFileName || '10_Free_Chinese_Suppliers_SinoDirect.pdf');
      }
    } catch (err) {
      console.error('Error running test download:', err);
    }
  };

  // Reset to default PDF
  const handleResetToDefaultPdf = () => {
    if (confirm('Reset to default pre-packaged 10 Free Chinese Suppliers Directory?')) {
      setPdfTitle('10 Free Chinese Suppliers Directory');
      setPdfFileName('10_Free_Chinese_Suppliers_SinoDirect.pdf');
      setPdfFileSize('Verified PDF Guide');
      setPdfDownloadUrl('');
      setUploadNotice('Reset to 10 Free Chinese Suppliers guide. Click Save Changes to apply.');
    }
  };

  // Delete lead handler
  const handleDeleteLead = async (id?: string) => {
    if (!id) return;
    if (confirm('Are you sure you want to delete this lead record? This action cannot be undone.')) {
      try {
        await deleteLead(id);
      } catch (err) {
        console.error('Failed to delete lead:', err);
      }
    }
  };

  // ==========================================================
  // AUTHENTICATION GUARD
  // If not signed in or not an authorized admin, show login gate
  // ==========================================================
  if (!isAdmin) {
    return (
      <div className="min-h-screen bg-slate-100 flex items-center justify-center p-4">
        <div className="max-w-md w-full bg-white rounded-2xl shadow-xl border border-slate-200 p-8 text-center space-y-6">
          
          <div className="w-16 h-16 rounded-2xl bg-slate-900 text-amber-400 mx-auto flex items-center justify-center shadow-md">
            <Lock className="w-8 h-8" />
          </div>

          <div>
            <h2 className="text-2xl font-bold text-slate-900 tracking-tight">
              Admin Access Required
            </h2>
            <p className="text-xs text-slate-500 mt-2 leading-relaxed">
              Customer leads and funnel settings are protected under zero-trust database security.
            </p>
          </div>

          {currentUser ? (
            <div className="p-4 bg-amber-50 border border-amber-200 rounded-xl text-left space-y-2">
              <div className="flex items-center gap-2 text-amber-800 text-xs font-semibold">
                <ShieldAlert className="w-4 h-4 shrink-0" />
                <span>Signed in as: {currentUser.email}</span>
              </div>
              <p className="text-xs text-slate-600">
                This account is not on the administrator whitelist (<code className="text-amber-900 font-mono">{authorizedEmail}</code>).
              </p>
              <button
                type="button"
                onClick={() => logout()}
                className="mt-2 text-xs font-semibold text-rose-600 hover:text-rose-700 underline cursor-pointer"
              >
                Sign out and switch account
              </button>
            </div>
          ) : (
            <div className="space-y-3">
              <button
                type="button"
                onClick={() => loginWithGoogle()}
                className="w-full py-3.5 px-4 rounded-xl font-bold text-sm text-slate-900 bg-white border border-slate-300 hover:bg-slate-50 transition-all shadow-sm hover:shadow flex items-center justify-center gap-3 cursor-pointer"
              >
                <svg className="w-5 h-5" viewBox="0 0 24 24">
                  <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                  <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                  <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" />
                  <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" />
                </svg>
                <span>Sign In With Google</span>
              </button>

              <p className="text-[11px] text-slate-500">
                Authorized administrator: <span className="font-semibold text-slate-700">{authorizedEmail}</span>
              </p>
            </div>
          )}

          <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
            <button
              type="button"
              onClick={onPreviewLanding}
              className="hover:text-blue-600 transition-colors cursor-pointer"
            >
              ← Back to Landing Page
            </button>
            <span>Hendoh Admin</span>
          </div>

        </div>
      </div>
    );
  }

  // ==========================================================
  // AUTHENTICATED ADMIN DASHBOARD
  // ==========================================================
  return (
    <div className="min-h-screen bg-slate-100 text-slate-900 pb-20">
      
      {/* Admin Top Banner */}
      <div className="bg-[#0B1A30] text-white border-b border-slate-800 py-6 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider bg-amber-500 text-slate-950">
                Admin Control Center
              </span>
              <span className="text-xs text-slate-400">Authenticated: {currentUser?.email}</span>
            </div>
            <h1 className="text-2xl font-bold tracking-tight text-white mt-1">
              Funnel & Lead Management Dashboard
            </h1>
            <p className="text-xs text-slate-400 mt-0.5">
              Manage incoming prospect leads, upload replacement PDFs, and edit thank-you page promotions in real time.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onPreviewLanding}
              className="px-3 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold transition-colors flex items-center gap-1.5 cursor-pointer"
            >
              <Eye className="w-3.5 h-3.5" />
              <span>Preview Landing Page</span>
            </button>
            <button
              type="button"
              onClick={onPreviewThankYou}
              className="px-3 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold transition-colors flex items-center gap-1.5 cursor-pointer"
            >
              <Eye className="w-3.5 h-3.5" />
              <span>Preview Thank You</span>
            </button>
            <button
              type="button"
              onClick={() => logout()}
              className="px-3 py-2 rounded-lg bg-rose-950/60 hover:bg-rose-900 text-rose-200 border border-rose-800 text-xs font-semibold transition-colors flex items-center gap-1.5 cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Sign Out</span>
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 space-y-6">

        {/* Global Save Notification Toast */}
        {saveSuccessMsg && (
          <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-900 flex items-center justify-between text-sm shadow-md animate-fade-in">
            <div className="flex items-center gap-2 font-medium">
              <CheckCircle className="w-5 h-5 text-emerald-600" />
              <span>{saveSuccessMsg}</span>
            </div>
          </div>
        )}

        {/* 1. KEY METRICS OVERVIEW */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          
          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                Total Leads Captured
              </span>
              <div className="p-2 rounded-lg bg-blue-50 text-blue-700">
                <Users className="w-5 h-5" />
              </div>
            </div>
            <div className="text-3xl font-extrabold text-slate-900 mt-2">
              {totalLeads}
            </div>
            <p className="text-xs text-slate-500 mt-1">Verified prospect submissions</p>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                Captured Today
              </span>
              <div className="p-2 rounded-lg bg-emerald-50 text-emerald-700">
                <Clock className="w-5 h-5" />
              </div>
            </div>
            <div className="text-3xl font-extrabold text-emerald-600 mt-2">
              +{todayLeadsCount}
            </div>
            <p className="text-xs text-slate-500 mt-1">Since 00:00 midnight</p>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                Last 7 Days
              </span>
              <div className="p-2 rounded-lg bg-indigo-50 text-indigo-700">
                <Calendar className="w-5 h-5" />
              </div>
            </div>
            <div className="text-3xl font-extrabold text-slate-900 mt-2">
              {weekLeadsCount}
            </div>
            <p className="text-xs text-slate-500 mt-1">Recent acquisition pace</p>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                Active PDF Asset
              </span>
              <div className="p-2 rounded-lg bg-amber-50 text-amber-700">
                <FileText className="w-5 h-5" />
              </div>
            </div>
            <div className="text-sm font-bold text-slate-900 mt-2 truncate" title={funnelConfig.pdfFileName}>
              {funnelConfig.pdfFileName}
            </div>
            <p className="text-xs text-slate-500 mt-1 truncate">{funnelConfig.pdfFileSize || 'Standard PDF'}</p>
          </div>

        </div>

        {/* 2. ADMIN TABS NAVIGATION */}
        <div className="flex border-b border-slate-200 bg-white rounded-t-2xl px-6 pt-3 gap-6 shadow-sm overflow-x-auto">
          <button
            type="button"
            onClick={() => setActiveTab('leads')}
            className={`pb-3 text-sm font-bold border-b-2 transition-all flex items-center gap-2 cursor-pointer whitespace-nowrap ${
              activeTab === 'leads'
                ? 'border-blue-600 text-blue-600'
                : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
          >
            <Users className="w-4 h-4" />
            <span>Captured Leads ({filteredLeads.length})</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('pdf')}
            className={`pb-3 text-sm font-bold border-b-2 transition-all flex items-center gap-2 cursor-pointer whitespace-nowrap ${
              activeTab === 'pdf'
                ? 'border-blue-600 text-blue-600'
                : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
          >
            <Upload className="w-4 h-4" />
            <span>PDF Asset Manager</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('promo')}
            className={`pb-3 text-sm font-bold border-b-2 transition-all flex items-center gap-2 cursor-pointer whitespace-nowrap ${
              activeTab === 'promo'
                ? 'border-blue-600 text-blue-600'
                : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
          >
            <Sparkles className="w-4 h-4" />
            <span>Thank You Page Copy</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('url')}
            className={`pb-3 text-sm font-bold border-b-2 transition-all flex items-center gap-2 cursor-pointer whitespace-nowrap ${
              activeTab === 'url'
                ? 'border-blue-600 text-blue-600'
                : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
          >
            <LinkIcon className="w-4 h-4" />
            <span>Suppliers List URL Setting</span>
          </button>
        </div>

        {/* 3. TAB 1: CAPTURED LEADS TABLE & EXPORT */}
        {activeTab === 'leads' && (
          <div className="bg-white rounded-b-2xl border-x border-b border-slate-200 shadow-sm p-6 space-y-5">
            
            {/* Table Controls: Search, Filters, CSV Export */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
              
              {/* Search Bar */}
              <div className="relative flex-1 max-w-md">
                <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="Search by name, email, or phone number..."
                  className="w-full pl-9 pr-4 py-2.5 rounded-lg border border-slate-300 text-sm placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-600"
                />
              </div>

              {/* Date Filter & Export Button */}
              <div className="flex items-center gap-2.5 flex-wrap">
                <div className="inline-flex rounded-lg border border-slate-300 p-0.5 bg-slate-50 text-xs font-semibold">
                  <button
                    type="button"
                    onClick={() => setDateFilter('all')}
                    className={`px-3 py-1.5 rounded-md transition-all cursor-pointer ${
                      dateFilter === 'all' ? 'bg-white shadow text-slate-900' : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    All Time
                  </button>
                  <button
                    type="button"
                    onClick={() => setDateFilter('today')}
                    className={`px-3 py-1.5 rounded-md transition-all cursor-pointer ${
                      dateFilter === 'today' ? 'bg-white shadow text-slate-900' : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    Today
                  </button>
                  <button
                    type="button"
                    onClick={() => setDateFilter('7days')}
                    className={`px-3 py-1.5 rounded-md transition-all cursor-pointer ${
                      dateFilter === '7days' ? 'bg-white shadow text-slate-900' : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    7 Days
                  </button>
                  <button
                    type="button"
                    onClick={() => setDateFilter('30days')}
                    className={`px-3 py-1.5 rounded-md transition-all cursor-pointer ${
                      dateFilter === '30days' ? 'bg-white shadow text-slate-900' : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    30 Days
                  </button>
                </div>

                {/* CSV / Excel Export Button */}
                <button
                  type="button"
                  onClick={() => exportLeadsToCsv(filteredLeads)}
                  disabled={filteredLeads.length === 0}
                  className="px-4 py-2.5 rounded-lg text-xs font-bold uppercase tracking-wider text-emerald-800 bg-emerald-50 hover:bg-emerald-100 border border-emerald-300 transition-all flex items-center gap-2 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed shadow-sm"
                >
                  <FileSpreadsheet className="w-4 h-4 text-emerald-700" />
                  <span>Export to CSV / Excel</span>
                </button>
              </div>

            </div>

            {/* Leads Table */}
            <div className="overflow-x-auto rounded-xl border border-slate-200">
              <table className="w-full text-left text-sm text-slate-700 divide-y divide-slate-200">
                <thead className="bg-slate-50 text-xs font-bold uppercase tracking-wider text-slate-500">
                  <tr>
                    <th scope="col" className="px-4 py-3.5">Visitor Name</th>
                    <th scope="col" className="px-4 py-3.5">Email Address</th>
                    <th scope="col" className="px-4 py-3.5">Phone Number</th>
                    <th scope="col" className="px-4 py-3.5">Capture Date & Time</th>
                    <th scope="col" className="px-4 py-3.5">Source</th>
                    <th scope="col" className="px-4 py-3.5 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 bg-white">
                  {filteredLeads.length === 0 ? (
                    <tr>
                      <td colSpan={6} className="px-4 py-12 text-center text-slate-500 text-sm">
                        {leadsLoading ? (
                          <div className="flex items-center justify-center gap-2">
                            <RefreshCw className="w-4 h-4 animate-spin text-blue-600" />
                            <span>Loading captured leads...</span>
                          </div>
                        ) : leads.length === 0 ? (
                          <div className="space-y-2">
                            <p className="font-semibold text-slate-700">No leads captured yet.</p>
                            <p className="text-xs text-slate-400">
                              Submit a test lead on the landing page or test form submissions.
                            </p>
                          </div>
                        ) : (
                          <div className="space-y-1">
                            <p className="font-semibold text-slate-700">No matching leads found.</p>
                            <p className="text-xs text-slate-400">Try adjusting your search query or date filter.</p>
                          </div>
                        )}
                      </td>
                    </tr>
                  ) : (
                    filteredLeads.map((lead) => (
                      <tr key={lead.id} className="hover:bg-slate-50/80 transition-colors">
                        <td className="px-4 py-3 font-semibold text-slate-900 flex items-center gap-2">
                          <div className="w-7 h-7 rounded-full bg-blue-100 text-blue-800 flex items-center justify-center text-xs font-bold shrink-0">
                            {lead.fullName.charAt(0).toUpperCase()}
                          </div>
                          <span>{lead.fullName}</span>
                        </td>
                        <td className="px-4 py-3 font-mono text-xs text-slate-700">
                          <a href={`mailto:${lead.email}`} className="hover:text-blue-600 hover:underline flex items-center gap-1.5">
                            <Mail className="w-3.5 h-3.5 text-slate-400" />
                            {lead.email}
                          </a>
                        </td>
                        <td className="px-4 py-3 font-mono text-xs text-slate-700">
                          <a href={`tel:${lead.phone}`} className="hover:text-blue-600 hover:underline flex items-center gap-1.5">
                            <Phone className="w-3.5 h-3.5 text-slate-400" />
                            {lead.phone}
                          </a>
                        </td>
                        <td className="px-4 py-3 text-xs text-slate-500 whitespace-nowrap">
                          {new Date(lead.createdAt).toLocaleDateString()} at{' '}
                          <span className="font-mono text-slate-700">
                            {new Date(lead.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                          </span>
                        </td>
                        <td className="px-4 py-3 text-xs">
                          <span className="px-2 py-0.5 rounded-full bg-slate-100 text-slate-700 border border-slate-200 font-mono text-[11px]">
                            {lead.source || 'Landing Page'}
                          </span>
                        </td>
                        <td className="px-4 py-3 text-right text-xs">
                          <button
                            type="button"
                            onClick={() => handleDeleteLead(lead.id)}
                            title="Delete lead record"
                            className="p-1.5 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded transition-colors cursor-pointer"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>

            <div className="flex items-center justify-between text-xs text-slate-500 pt-2">
              <span>Showing {filteredLeads.length} of {leads.length} leads</span>
              <span>Protected in secure Firestore database</span>
            </div>

          </div>
        )}

        {/* 4. TAB 2: PDF ASSET MANAGER */}
        {activeTab === 'pdf' && (
          <div className="bg-white rounded-b-2xl border-x border-b border-slate-200 shadow-sm p-6 sm:p-8 space-y-6">
            
            <div className="max-w-3xl">
              <h3 className="text-lg font-bold text-slate-900">
                Upload & Replace Downloadable PDF Guide
              </h3>
              <p className="text-xs text-slate-500 mt-1">
                You can upload a new PDF file from your computer or provide an external download URL. Visitors will receive this updated file immediately without editing any code.
              </p>
            </div>

            {/* Current File Status */}
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-blue-100 text-blue-700 flex items-center justify-center shrink-0">
                  <FileText className="w-6 h-6" />
                </div>
                <div>
                  <div className="text-xs font-semibold uppercase tracking-wider text-slate-500">Currently Active PDF</div>
                  <div className="font-bold text-slate-900 text-sm">{pdfFileName}</div>
                  <div className="text-xs text-slate-500">{pdfFileSize || 'Ready for download'}</div>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleTestDownload}
                  className="px-3.5 py-2 rounded-lg text-xs font-bold text-slate-700 bg-white hover:bg-slate-100 border border-slate-300 shadow-sm transition-all flex items-center gap-1.5 cursor-pointer"
                >
                  <Download className="w-4 h-4 text-blue-600" />
                  <span>Test Download File</span>
                </button>
                <button
                  type="button"
                  onClick={handleResetToDefaultPdf}
                  className="px-3.5 py-2 rounded-lg text-xs font-semibold text-rose-700 bg-rose-50 hover:bg-rose-100 border border-rose-200 transition-all cursor-pointer"
                >
                  Reset To Default
                </button>
              </div>
            </div>

            {/* Upload Area */}
            <div className="border-2 border-dashed border-slate-300 rounded-2xl p-8 text-center hover:border-blue-500 hover:bg-blue-50/20 transition-colors">
              <Upload className="w-10 h-10 text-slate-400 mx-auto mb-3" />
              <h4 className="text-sm font-bold text-slate-900">Upload New PDF Guide</h4>
              <p className="text-xs text-slate-500 mt-1 max-w-sm mx-auto">
                Drag and drop your updated PDF here, or click to browse files from your computer (max 800KB for direct database storage).
              </p>
              
              <div className="mt-4">
                <label className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-bold text-white bg-blue-600 hover:bg-blue-700 transition-colors cursor-pointer shadow-md">
                  <Upload className="w-4 h-4" />
                  <span>Choose PDF File</span>
                  <input
                    type="file"
                    accept="application/pdf"
                    onChange={handleFileUpload}
                    className="hidden"
                  />
                </label>
              </div>

              {uploadNotice && (
                <div className="mt-3 p-2 bg-emerald-50 border border-emerald-200 rounded-lg text-xs text-emerald-800 font-semibold inline-block">
                  ✓ {uploadNotice}
                </div>
              )}
            </div>

            {/* PDF Details Form */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1">
                  Guide Title (Shown on landing page)
                </label>
                <input
                  type="text"
                  value={pdfTitle}
                  onChange={(e) => setPdfTitle(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-blue-600"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1">
                  Downloaded File Name
                </label>
                <input
                  type="text"
                  value={pdfFileName}
                  onChange={(e) => setPdfFileName(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-blue-600"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1">
                  External PDF Download URL (Optional alternative to direct upload)
                </label>
                <input
                  type="url"
                  value={pdfDownloadUrl.startsWith('data:') ? '' : pdfDownloadUrl}
                  onChange={(e) => setPdfDownloadUrl(e.target.value)}
                  placeholder="https://yourdomain.com/downloads/my-new-china-import-guide.pdf"
                  className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-blue-600 placeholder-slate-400"
                />
                <p className="text-[11px] text-slate-500 mt-1">
                  If you host your PDF on Google Drive, AWS S3, or Dropbox, paste the direct download URL here.
                </p>
              </div>
            </div>

            {/* Save Button */}
            <div className="pt-4 border-t border-slate-200 flex items-center justify-end">
              <button
                type="button"
                onClick={handleSaveSettings}
                disabled={isSaving}
                className="px-6 py-3 rounded-xl text-xs font-bold uppercase tracking-wider text-white bg-blue-600 hover:bg-blue-700 transition-all flex items-center gap-2 cursor-pointer shadow-md disabled:opacity-50"
              >
                <Save className="w-4 h-4" />
                <span>{isSaving ? 'Saving PDF Changes...' : 'Save & Publish PDF'}</span>
              </button>
            </div>

          </div>
        )}

        {/* 5. TAB 3: THANK YOU PAGE PROMOTIONAL COPY */}
        {activeTab === 'promo' && (
          <div className="bg-white rounded-b-2xl border-x border-b border-slate-200 shadow-sm p-6 sm:p-8 space-y-6">
            
            <div className="max-w-3xl">
              <h3 className="text-lg font-bold text-slate-900">
                Edit Thank-You Page Promotional Section
              </h3>
              <p className="text-xs text-slate-500 mt-1">
                Customize Section B of the Thank You page to promote your Ultimate Chinese Suppliers List or special upsell offers.
              </p>
            </div>

            <div className="space-y-4 max-w-3xl">
              
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1.5">
                  Promotional Headline
                </label>
                <input
                  type="text"
                  value={promoHeadline}
                  onChange={(e) => setPromoHeadline(e.target.value)}
                  placeholder="READY TO FIND MORE SUPPLIERS FOR YOUR BUSINESS?"
                  className="w-full px-4 py-2.5 rounded-lg border border-slate-300 text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-blue-600"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1.5">
                  Promotional Subheading
                </label>
                <textarea
                  rows={3}
                  value={promoSubheading}
                  onChange={(e) => setPromoSubheading(e.target.value)}
                  placeholder="Go beyond the ten free suppliers. Get access to our extensive collection of 5,000+ Chinese manufacturers and wholesalers across multiple product categories."
                  className="w-full px-4 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-blue-600"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1.5">
                  Persuasive Body Copy / Benefits Description
                </label>
                <textarea
                  rows={4}
                  value={promoCopy}
                  onChange={(e) => setPromoCopy(e.target.value)}
                  placeholder="Highlight key benefits of your supplier database..."
                  className="w-full px-4 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-blue-600 leading-relaxed"
                />
              </div>

            </div>

            <div className="pt-4 border-t border-slate-200 flex items-center justify-end">
              <button
                type="button"
                onClick={handleSaveSettings}
                disabled={isSaving}
                className="px-6 py-3 rounded-xl text-xs font-bold uppercase tracking-wider text-white bg-blue-600 hover:bg-blue-700 transition-all flex items-center gap-2 cursor-pointer shadow-md disabled:opacity-50"
              >
                <Save className="w-4 h-4" />
                <span>{isSaving ? 'Saving...' : 'Save Promotional Copy'}</span>
              </button>
            </div>

          </div>
        )}

        {/* 6. TAB 4: ULTIMATE CHINESE SUPPLIERS LIST DESTINATION URL */}
        {activeTab === 'url' && (
          <div className="bg-white rounded-b-2xl border-x border-b border-slate-200 shadow-sm p-6 sm:p-8 space-y-6">
            
            <div className="max-w-3xl">
              <h3 className="text-lg font-bold text-slate-900">
                Change Ultimate Chinese Suppliers List Landing Page URL
              </h3>
              <p className="text-xs text-slate-500 mt-1">
                When visitors click <strong className="text-slate-800">"ACCESS THE ULTIMATE SUPPLIERS LIST"</strong> on the Thank-You page, they will be redirected to this sales landing page URL.
              </p>
            </div>

            <div className="max-w-3xl space-y-4">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1.5">
                  Destination Sales Page URL
                </label>
                <div className="flex gap-2">
                  <div className="relative flex-1">
                    <LinkIcon className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="url"
                      value={suppliersLandingPageUrl}
                      onChange={(e) => setSuppliersLandingPageUrl(e.target.value)}
                      placeholder="https://yourdomain.com/ultimate-chinese-suppliers-list"
                      className="w-full pl-10 pr-4 py-3 rounded-lg border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-blue-600 font-mono"
                    />
                  </div>
                  <button
                    type="button"
                    onClick={() => window.open(suppliersLandingPageUrl, '_blank')}
                    className="px-4 py-3 rounded-lg border border-slate-300 bg-slate-50 hover:bg-slate-100 text-xs font-bold text-slate-700 transition-colors flex items-center gap-1.5 cursor-pointer"
                  >
                    <ExternalLink className="w-4 h-4" />
                    <span>Test Link</span>
                  </button>
                </div>
                <p className="text-xs text-slate-500 mt-1.5">
                  Make sure to include <code className="text-slate-700 font-mono">https://</code>.
                </p>
              </div>

              {/* Preview CTA Box */}
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">Live Button Preview</div>
                <div className="p-4 bg-slate-900 rounded-xl flex items-center justify-between">
                  <span className="text-xs text-slate-400">Visitor clicks:</span>
                  <div className="px-5 py-2.5 rounded-lg text-xs font-extrabold uppercase tracking-wider text-slate-950 bg-gradient-to-r from-amber-400 to-yellow-400 shadow flex items-center gap-2">
                    <span>ACCESS THE ULTIMATE SUPPLIERS LIST</span>
                    <ExternalLink className="w-4 h-4" />
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-slate-200 flex items-center justify-end">
              <button
                type="button"
                onClick={handleSaveSettings}
                disabled={isSaving}
                className="px-6 py-3 rounded-xl text-xs font-bold uppercase tracking-wider text-white bg-blue-600 hover:bg-blue-700 transition-all flex items-center gap-2 cursor-pointer shadow-md disabled:opacity-50"
              >
                <Save className="w-4 h-4" />
                <span>{isSaving ? 'Saving...' : 'Save Destination URL'}</span>
              </button>
            </div>

          </div>
        )}

      </div>
    </div>
  );
};
