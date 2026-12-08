import React, { useState } from 'react';
import { FXClient, EggOrder, FXPackage, EggBatch, PricingSettings } from '../types';
import { PDFGuide, VideoLesson } from '../data/mockData';
import { 
  X, Shield, Lock, DollarSign, TrendingUp, Egg, Users, 
  Settings, CheckCircle, Clock, Truck, Plus, Search, LogOut, MessageSquare, 
  FileText, Video, Trash2, Menu 
} from 'lucide-react';

interface AdminPortalProps {
  isOpen: boolean;
  onClose: () => void;
  fxClients: FXClient[];
  eggOrders: EggOrder[];
  fxPackages: FXPackage[];
  eggBatches: EggBatch[];
  pricing: PricingSettings;
  pdfGuides: PDFGuide[];
  videoLessons: VideoLesson[];
  onUpdatePricing: (newPricing: PricingSettings) => void;
  onAddFXClient: (client: FXClient) => void;
  onUpdateFXStatus: (id: string, status: 'Paid' | 'Account Created — Pending Payment') => void;
  onUpdateEggStatus: (id: string, status: 'Pending' | 'Out for Delivery' | 'Delivered') => void;
  onAddPDFGuide: (pdf: PDFGuide) => void;
  onDeletePDFGuide: (id: string) => void;
  onAddVideoLesson: (vid: VideoLesson) => void;
  onDeleteVideoLesson: (id: string) => void;
}

export function AdminPortal({
  isOpen,
  onClose,
  fxClients,
  eggOrders,
  fxPackages,
  eggBatches,
  pricing,
  pdfGuides,
  videoLessons,
  onUpdatePricing,
  onAddFXClient,
  onUpdateFXStatus,
  onUpdateEggStatus,
  onAddPDFGuide,
  onDeletePDFGuide,
  onAddVideoLesson,
  onDeleteVideoLesson
}: AdminPortalProps) {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [pinInput, setPinInput] = useState('');
  const [authError, setAuthError] = useState(false);
  
  const [activeTab, setActiveTab] = useState<'overview' | 'fx' | 'eggs' | 'pricing' | 'vault'>('overview');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  
  // Pricing state editors
  const [tempPricing, setTempPricing] = useState<PricingSettings>(pricing);
  const [pricingSavedMessage, setPricingSavedMessage] = useState(false);

  // FX Manual Add Modal/Form state
  const [showAddFX, setShowAddFX] = useState(false);
  const [newFXName, setNewFXName] = useState('');
  const [newFXEmail, setNewFXEmail] = useState('');
  const [newFXPhone, setNewFXPhone] = useState('');
  const [newFXPkgId, setNewFXPkgId] = useState('lessons');
  const [newFXExp, setNewFXExp] = useState<'Beginner' | 'Intermediate' | 'Advanced'>('Beginner');
  const [newFXMentorship, setNewFXMentorship] = useState(true);

  // Vault Management state
  const [newPdfTitle, setNewPdfTitle] = useState('');
  const [newPdfDesc, setNewPdfDesc] = useState('');
  const [newPdfCat, setNewPdfCat] = useState<'Beginner' | 'Strategy' | 'Risk Management'>('Beginner');
  const [newPdfSize, setNewPdfSize] = useState('3.5 MB');

  const [newVidTitle, setNewVidTitle] = useState('');
  const [newVidUrl, setNewVidUrl] = useState('');
  const [newVidDuration, setNewVidDuration] = useState('20 mins');
  const [newVidCat, setNewVidCat] = useState('Technical Analysis');
  const [newVidNotes, setNewVidNotes] = useState('');

  // Search filters
  const [fxSearch, setFxSearch] = useState('');
  const [eggSearch, setEggSearch] = useState('');

  if (!isOpen) return null;

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (pinInput === '1234') {
      setIsAuthenticated(true);
      setAuthError(false);
    } else {
      setAuthError(true);
    }
  };

  const handleSavePricing = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdatePricing(tempPricing);
    setPricingSavedMessage(true);
    setTimeout(() => setPricingSavedMessage(false), 3000);
  };

  const handleManualFXSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const pkg = fxPackages.find(p => p.id === newFXPkgId);
    if (!pkg) return;

    const newClient: FXClient = {
      id: `fx-${Date.now().toString().slice(-4)}`,
      name: newFXName,
      email: newFXEmail || 'client@goldcrown.co.za',
      phone: newFXPhone || '+27 82 000 0000',
      experienceLevel: newFXExp,
      wantsMentorship: newFXMentorship,
      packageId: pkg.id,
      packageName: pkg.name,
      amountPaid: pricing.fxPackages[pkg.id] ?? pkg.price,
      status: 'Paid',
      date: new Date().toISOString().split('T')[0]
    };

    onAddFXClient(newClient);
    setNewFXName('');
    setNewFXEmail('');
    setNewFXPhone('');
    setShowAddFX(false);
  };

  const handleAddPDFSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPdfTitle) return;
    onAddPDFGuide({
      id: `pdf-${Date.now()}`,
      title: newPdfTitle,
      description: newPdfDesc || 'Professional Gold Crown FX trading guide and strategy documentation.',
      category: newPdfCat,
      fileSize: newPdfSize
    });
    setNewPdfTitle('');
    setNewPdfDesc('');
  };

  const handleAddVideoSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newVidTitle) return;
    onAddVideoLesson({
      id: `vid-${Date.now()}`,
      title: newVidTitle,
      youtubeUrl: newVidUrl || 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
      duration: newVidDuration,
      category: newVidCat,
      notes: newVidNotes || 'Curated video masterclass lesson for Gold Crown FX clients.'
    });
    setNewVidTitle('');
    setNewVidUrl('');
    setNewVidNotes('');
  };

  // Calculations
  const totalFXRevenue = fxClients
    .filter(c => c.status === 'Paid')
    .reduce((acc, c) => acc + c.amountPaid, 0);

  const totalEggRevenue = eggOrders
    .reduce((acc, o) => acc + o.totalPrice, 0);

  const grandTotalRevenue = totalFXRevenue + totalEggRevenue;

  const totalPaidFX = fxClients.filter(c => c.status === 'Paid').length;
  const totalPendingFX = fxClients.filter(c => c.status === 'Account Created — Pending Payment').length;
  
  const fxByPackage = fxClients.reduce((acc, c) => {
    acc[c.packageName] = (acc[c.packageName] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  const totalEggCustomers = eggOrders.length;
  const totalEggsCount = eggOrders.reduce((acc, o) => {
    const batch = eggBatches.find(b => b.id === o.batchId);
    const countPerPack = batch ? batch.eggCount : 30;
    return acc + (countPerPack * o.quantity);
  }, 0);

  const eggsByBatch = eggOrders.reduce((acc, o) => {
    acc[o.batchName] = (acc[o.batchName] || 0) + o.quantity;
    return acc;
  }, {} as Record<string, number>);

  const filteredFXClients = fxClients.filter(c => 
    c.name.toLowerCase().includes(fxSearch.toLowerCase()) || 
    c.packageName.toLowerCase().includes(fxSearch.toLowerCase()) ||
    c.phone.includes(fxSearch) ||
    c.email.toLowerCase().includes(fxSearch.toLowerCase())
  );

  const filteredEggOrders = eggOrders.filter(o => 
    o.customerName.toLowerCase().includes(eggSearch.toLowerCase()) ||
    o.batchName.toLowerCase().includes(eggSearch.toLowerCase()) ||
    o.phone.includes(eggSearch) ||
    o.address.toLowerCase().includes(eggSearch.toLowerCase())
  );

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-black/85 backdrop-blur-md animate-fade-in overflow-x-hidden [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
      <div className="relative w-full max-w-6xl bg-[#0A0A0A] border-2 border-[#D4AF37] rounded-3xl text-white shadow-2xl flex flex-col max-h-[95vh] overflow-hidden overflow-x-hidden [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
        
        {/* Header */}
        <div className="flex items-center justify-between px-4 sm:px-6 py-4 bg-[#141414] border-b border-[#D4AF37]/30">
          <div className="flex items-center space-x-2 sm:space-x-3">
            {isAuthenticated && (
              <button
                onClick={() => setIsMobileMenuOpen(true)}
                className="md:hidden p-2 rounded-xl bg-[#0A0A0A] border border-[#D4AF37]/40 text-[#F5D061] flex items-center space-x-1"
                title="Open Menu"
              >
                <Menu className="w-5 h-5" />
                <span className="text-[10px] uppercase font-bold tracking-wider">Menu</span>
              </button>
            )}
            <div className="p-2 rounded-xl bg-[#0A0A0A] border border-[#D4AF37]/40 text-[#F5D061] hidden sm:block">
              <Shield className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-serif text-base sm:text-lg font-bold text-white whitespace-nowrap">CEO Portal</h2>
              <p className="text-[10px] text-[#D4AF37] uppercase tracking-widest hidden sm:block">Gold Crown Business Group Management & Vault Control</p>
            </div>
          </div>

          <div className="flex items-center space-x-2 sm:space-x-3">
            <button
              onClick={onClose}
              className="p-2 rounded-full bg-[#141414] border border-[#D4AF37]/30 text-neutral-400 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Not Authenticated: PIN Login */}
        {!isAuthenticated ? (
          <div className="flex-1 flex items-center justify-center p-8 overflow-x-hidden [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
            <div className="max-w-md w-full bg-[#141414] border border-[#D4AF37]/30 rounded-2xl p-8 text-center shadow-xl">
              <div className="w-16 h-16 bg-[#0A0A0A] border border-[#D4AF37] rounded-full flex items-center justify-center mx-auto mb-6 text-[#F5D061]">
                <Lock className="w-8 h-8" />
              </div>
              <h3 className="font-serif text-2xl font-bold text-white mb-2">Admin Portal Access</h3>
              <p className="text-sm text-neutral-400 mb-6">
                Enter Admin PIN to access executive KPIs, client onboarding records, pricing, and the FX Vault Content manager.
              </p>

              <form onSubmit={handleLogin} className="space-y-4">
                <div>
                  <input
                    type="password"
                    maxLength={6}
                    value={pinInput}
                    onChange={(e) => setPinInput(e.target.value)}
                    placeholder="Enter PIN (Default: 1234)"
                    className="w-full text-center tracking-[0.5em] bg-[#0A0A0A] border border-[#D4AF37]/50 rounded-xl px-4 py-3 text-white text-lg placeholder-neutral-600 focus:outline-none focus:border-[#F5D061]"
                  />
                  {authError && (
                    <p className="text-xs text-red-400 mt-2">Incorrect PIN. Please use 1234.</p>
                  )}
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 rounded-xl bg-gradient-to-r from-[#F5D061] to-[#D4AF37] text-[#0A0A0A] font-bold text-xs uppercase tracking-widest shadow-lg hover:shadow-[0_0_20px_rgba(212,175,55,0.4)] transition-all"
                >
                  Access Dashboard
                </button>

                <div className="pt-2">
                  <button
                    type="button"
                    onClick={() => {
                      setPinInput('1234');
                      setIsAuthenticated(true);
                    }}
                    className="text-xs text-[#D4AF37] hover:underline"
                  >
                    Quick Demo Login (PIN: 1234)
                  </button>
                </div>
              </form>
            </div>
          </div>
        ) : (
          /* Authenticated Dashboard */
          <div className="flex-1 flex flex-col overflow-hidden overflow-x-hidden">
            
            {/* Mobile Slide-out Menu Drawer */}
            {isMobileMenuOpen && (
              <div className="fixed inset-0 z-50 md:hidden flex">
                {/* Backdrop */}
                <div 
                  className="fixed inset-0 bg-black/80 backdrop-blur-sm"
                  onClick={() => setIsMobileMenuOpen(false)}
                />
                
                {/* Drawer Panel */}
                <div className="relative w-80 max-w-[85vw] bg-[#141414] border-r border-[#D4AF37]/40 h-full flex flex-col z-10 p-6 space-y-6 shadow-2xl overflow-y-auto [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
                  <div className="flex items-center justify-between pb-4 border-b border-[#D4AF37]/20">
                    <div className="flex items-center space-x-2">
                      <Shield className="w-5 h-5 text-[#D4AF37]" />
                      <span className="font-serif font-bold text-lg text-white">CEO Menu</span>
                    </div>
                    <button
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="p-2 rounded-full bg-[#0A0A0A] border border-[#D4AF37]/30 text-neutral-400 hover:text-white"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="space-y-2">
                    <button
                      onClick={() => { setActiveTab('overview'); setIsMobileMenuOpen(false); }}
                      className={`w-full text-left px-4 py-3 rounded-xl text-xs uppercase tracking-wider font-bold transition-all ${
                        activeTab === 'overview'
                          ? 'bg-[#D4AF37] text-[#0A0A0A]'
                          : 'bg-[#0A0A0A] text-neutral-300 border border-[#D4AF37]/20 hover:text-[#F5D061]'
                      }`}
                    >
                      Overview & KPIs
                    </button>
                    <button
                      onClick={() => { setActiveTab('fx'); setIsMobileMenuOpen(false); }}
                      className={`w-full text-left px-4 py-3 rounded-xl text-xs uppercase tracking-wider font-bold transition-all ${
                        activeTab === 'fx'
                          ? 'bg-[#D4AF37] text-[#0A0A0A]'
                          : 'bg-[#0A0A0A] text-neutral-300 border border-[#D4AF37]/20 hover:text-[#F5D061]'
                      }`}
                    >
                      Gold Crown FX Clients ({fxClients.length})
                    </button>
                    <button
                      onClick={() => { setActiveTab('eggs'); setIsMobileMenuOpen(false); }}
                      className={`w-full text-left px-4 py-3 rounded-xl text-xs uppercase tracking-wider font-bold transition-all ${
                        activeTab === 'eggs'
                          ? 'bg-[#D4AF37] text-[#0A0A0A]'
                          : 'bg-[#0A0A0A] text-neutral-300 border border-[#D4AF37]/20 hover:text-[#F5D061]'
                      }`}
                    >
                      Gold Crown Egg Orders ({eggOrders.length})
                    </button>
                    <button
                      onClick={() => { setActiveTab('pricing'); setIsMobileMenuOpen(false); }}
                      className={`w-full text-left px-4 py-3 rounded-xl text-xs uppercase tracking-wider font-bold transition-all ${
                        activeTab === 'pricing'
                          ? 'bg-[#D4AF37] text-[#0A0A0A]'
                          : 'bg-[#0A0A0A] text-neutral-300 border border-[#D4AF37]/20 hover:text-[#F5D061]'
                      }`}
                    >
                      Package & Pricing Settings
                    </button>
                    <button
                      onClick={() => { setActiveTab('vault'); setIsMobileMenuOpen(false); }}
                      className={`w-full text-left px-4 py-3 rounded-xl text-xs uppercase tracking-wider font-bold transition-all flex items-center space-x-2 ${
                        activeTab === 'vault'
                          ? 'bg-[#D4AF37] text-[#0A0A0A]'
                          : 'bg-[#0A0A0A] text-neutral-300 border border-[#D4AF37]/20 hover:text-[#F5D061]'
                      }`}
                    >
                      <FileText className="w-4 h-4" />
                      <span>FX Vault Content ({pdfGuides.length + videoLessons.length})</span>
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* Desktop Sub-nav Tabs */}
            <div className="hidden md:flex items-center space-x-2 px-6 bg-[#141414]/60 border-b border-[#D4AF37]/20 overflow-x-auto py-2 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
              <button
                onClick={() => setActiveTab('overview')}
                className={`px-4 py-2 rounded-xl text-xs uppercase tracking-wider font-semibold whitespace-nowrap transition-all ${
                  activeTab === 'overview'
                    ? 'bg-[#D4AF37] text-[#0A0A0A] shadow-md'
                    : 'text-neutral-300 hover:bg-[#141414] hover:text-[#F5D061]'
                }`}
              >
                Overview & KPIs
              </button>
              <button
                onClick={() => setActiveTab('fx')}
                className={`px-4 py-2 rounded-xl text-xs uppercase tracking-wider font-semibold whitespace-nowrap transition-all ${
                  activeTab === 'fx'
                    ? 'bg-[#D4AF37] text-[#0A0A0A] shadow-md'
                    : 'text-neutral-300 hover:bg-[#141414] hover:text-[#F5D061]'
                }`}
              >
                Gold Crown FX Clients ({fxClients.length})
              </button>
              <button
                onClick={() => setActiveTab('eggs')}
                className={`px-4 py-2 rounded-xl text-xs uppercase tracking-wider font-semibold whitespace-nowrap transition-all ${
                  activeTab === 'eggs'
                    ? 'bg-[#D4AF37] text-[#0A0A0A] shadow-md'
                    : 'text-neutral-300 hover:bg-[#141414] hover:text-[#F5D061]'
                }`}
              >
                Gold Crown Egg Orders ({eggOrders.length})
              </button>
              <button
                onClick={() => setActiveTab('pricing')}
                className={`px-4 py-2 rounded-xl text-xs uppercase tracking-wider font-semibold whitespace-nowrap transition-all ${
                  activeTab === 'pricing'
                    ? 'bg-[#D4AF37] text-[#0A0A0A] shadow-md'
                    : 'text-neutral-300 hover:bg-[#141414] hover:text-[#F5D061]'
                }`}
              >
                Package & Pricing Settings
              </button>
              <button
                onClick={() => setActiveTab('vault')}
                className={`flex items-center space-x-1.5 px-4 py-2 rounded-xl text-xs uppercase tracking-wider font-semibold whitespace-nowrap transition-all ${
                  activeTab === 'vault'
                    ? 'bg-[#D4AF37] text-[#0A0A0A] shadow-md'
                    : 'text-neutral-300 hover:bg-[#141414] hover:text-[#F5D061]'
                }`}
              >
                <FileText className="w-3.5 h-3.5" />
                <span>FX Vault Content ({pdfGuides.length + videoLessons.length})</span>
              </button>
            </div>

            {/* Mobile Active Section Title Indicator */}
            <div className="md:hidden px-4 py-2 bg-[#141414] border-b border-[#D4AF37]/15 text-xs text-[#F5D061] font-bold uppercase tracking-wider">
              <span>Active: {
                activeTab === 'overview' ? 'Overview & KPIs' :
                activeTab === 'fx' ? `FX Clients (${fxClients.length})` :
                activeTab === 'eggs' ? `Egg Orders (${eggOrders.length})` :
                activeTab === 'pricing' ? 'Pricing Settings' : 'FX Vault Content'
              }</span>
            </div>

            {/* Tab Contents */}
            <div className="flex-1 overflow-y-auto overflow-x-hidden p-4 sm:p-6 space-y-6 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
              
              {/* TAB 1: OVERVIEW & KPIS */}
              {activeTab === 'overview' && (
                <div className="space-y-6">
                  
                  {/* Top KPI Cards */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    
                    <div className="bg-[#141414] border border-[#D4AF37]/30 rounded-2xl p-6 shadow-xl relative overflow-hidden">
                      <div className="absolute top-0 right-0 w-32 h-32 bg-[#D4AF37]/5 rounded-full blur-2xl" />
                      <div className="flex items-center justify-between mb-4">
                        <span className="text-xs uppercase tracking-widest text-[#D4AF37] font-semibold">Total Revenue (ZAR)</span>
                        <div className="p-2.5 rounded-xl bg-[#0A0A0A] text-[#F5D061]">
                          <DollarSign className="w-5 h-5" />
                        </div>
                      </div>
                      <div className="font-serif text-2xl sm:text-4xl font-bold text-white mb-2">
                        R {grandTotalRevenue.toLocaleString()}
                      </div>
                      <div className="flex items-center justify-between text-xs text-neutral-400 pt-2 border-t border-[#D4AF37]/20">
                        <span>FX: R {totalFXRevenue.toLocaleString()}</span>
                        <span>Eggs: R {totalEggRevenue.toLocaleString()}</span>
                      </div>
                    </div>

                    <div className="bg-[#141414] border border-[#D4AF37]/30 rounded-2xl p-6 shadow-xl relative overflow-hidden">
                      <div className="absolute top-0 right-0 w-32 h-32 bg-[#D4AF37]/5 rounded-full blur-2xl" />
                      <div className="flex items-center justify-between mb-4">
                        <span className="text-xs uppercase tracking-widest text-[#D4AF37] font-semibold">Gold Crown FX Clients</span>
                        <div className="p-2.5 rounded-xl bg-[#0A0A0A] text-[#F5D061]">
                          <TrendingUp className="w-5 h-5" />
                        </div>
                      </div>
                      <div className="font-serif text-2xl sm:text-4xl font-bold text-white mb-2">
                        {totalPaidFX} <span className="text-sm font-sans font-normal text-neutral-400">Paid / {totalPendingFX} Pending</span>
                      </div>
                      <div className="text-xs text-neutral-400 pt-2 border-t border-[#D4AF37]/20 flex justify-between">
                        <span>Lessons: {fxByPackage['One-on-One Trading Lessons'] || 0}</span>
                        <span>Analysis: {fxByPackage['One-on-One Market Analysis'] || 0}</span>
                        <span>Mgmt: {fxByPackage['Account Management'] || 0}</span>
                      </div>
                    </div>

                    <div className="bg-[#141414] border border-[#D4AF37]/30 rounded-2xl p-6 shadow-xl relative overflow-hidden">
                      <div className="absolute top-0 right-0 w-32 h-32 bg-[#D4AF37]/5 rounded-full blur-2xl" />
                      <div className="flex items-center justify-between mb-4">
                        <span className="text-xs uppercase tracking-widest text-[#D4AF37] font-semibold">Gold Crown Eggs Production</span>
                        <div className="p-2.5 rounded-xl bg-[#0A0A0A] text-[#F5D061]">
                          <Egg className="w-5 h-5" />
                        </div>
                      </div>
                      <div className="font-serif text-2xl sm:text-4xl font-bold text-white mb-2">
                        {totalEggsCount.toLocaleString()} <span className="text-sm font-sans font-normal text-neutral-400">Eggs Ordered</span>
                      </div>
                      <div className="text-xs text-neutral-400 pt-2 border-t border-[#D4AF37]/25 flex justify-between">
                        <span>Total Customers: {totalEggCustomers}</span>
                        <span>30 Tray: {eggsByBatch['30 Eggs Tray'] || 0} packs</span>
                      </div>
                    </div>

                  </div>

                </div>
              )}

              {/* TAB 2: GOLD CROWN FX CLIENTS TAB */}
              {activeTab === 'fx' && (
                <div className="space-y-6">
                  <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                    <div className="relative w-full sm:w-80">
                      <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-500" />
                      <input
                        type="text"
                        value={fxSearch}
                        onChange={(e) => setFxSearch(e.target.value)}
                        placeholder="Search FX clients by name/email..."
                        className="w-full bg-[#141414] border border-[#D4AF37]/30 rounded-xl pl-10 pr-4 py-2.5 text-sm text-white placeholder-neutral-500 focus:outline-none focus:border-[#F5D061]"
                      />
                    </div>
                    <button
                      onClick={() => setShowAddFX(true)}
                      className="w-full sm:w-auto px-4 py-2.5 rounded-xl bg-gradient-to-r from-[#F5D061] to-[#D4AF37] text-[#0A0A0A] font-bold text-xs uppercase tracking-wider flex items-center justify-center space-x-2 shadow-md"
                    >
                      <Plus className="w-4 h-4" />
                      <span>Add Manual Client Lead</span>
                    </button>
                  </div>

                  {/* Add FX Client Inline Form */}
                  {showAddFX && (
                    <div className="bg-[#141414] border border-[#D4AF37] rounded-2xl p-6 mb-6 space-y-4">
                      <h4 className="font-serif text-lg font-bold text-white">Add Manual FX Client Lead</h4>
                      <form onSubmit={handleManualFXSubmit} className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                        <input
                          type="text"
                          required
                          value={newFXName}
                          onChange={(e) => setNewFXName(e.target.value)}
                          placeholder="Client Full Name"
                          className="bg-[#0A0A0A] border border-[#D4AF37]/30 rounded-xl px-4 py-2 text-sm text-white"
                        />
                        <input
                          type="email"
                          value={newFXEmail}
                          onChange={(e) => setNewFXEmail(e.target.value)}
                          placeholder="Email Address"
                          className="bg-[#0A0A0A] border border-[#D4AF37]/30 rounded-xl px-4 py-2 text-sm text-white"
                        />
                        <input
                          type="tel"
                          value={newFXPhone}
                          onChange={(e) => setNewFXPhone(e.target.value)}
                          placeholder="Phone / WhatsApp"
                          className="bg-[#0A0A0A] border border-[#D4AF37]/30 rounded-xl px-4 py-2 text-sm text-white"
                        />
                        <select
                          value={newFXPkgId}
                          onChange={(e) => setNewFXPkgId(e.target.value)}
                          className="bg-[#0A0A0A] border border-[#D4AF37]/30 rounded-xl px-4 py-2 text-sm text-white"
                        >
                          {fxPackages.map(p => (
                            <option key={p.id} value={p.id}>{p.name} (R {pricing.fxPackages[p.id] ?? p.price})</option>
                          ))}
                        </select>
                        <select
                          value={newFXExp}
                          onChange={(e) => setNewFXExp(e.target.value as any)}
                          className="bg-[#0A0A0A] border border-[#D4AF37]/30 rounded-xl px-4 py-2 text-sm text-white"
                        >
                          <option value="Beginner">Beginner Experience</option>
                          <option value="Intermediate">Intermediate Experience</option>
                          <option value="Advanced">Advanced Experience</option>
                        </select>
                        <div className="flex items-center space-x-2 bg-[#0A0A0A] border border-[#D4AF37]/30 rounded-xl px-4 py-2">
                          <input
                            type="checkbox"
                            id="mentorshipCheck"
                            checked={newFXMentorship}
                            onChange={(e) => setNewFXMentorship(e.target.checked)}
                            className="rounded bg-[#141414] border-[#D4AF37]"
                          />
                          <label htmlFor="mentorshipCheck" className="text-xs text-white">Wants CEO Mentorship</label>
                        </div>
                        <div className="sm:col-span-3 flex justify-end space-x-3 pt-2">
                          <button
                            type="button"
                            onClick={() => setShowAddFX(false)}
                            className="px-4 py-2 rounded-xl bg-[#0A0A0A] border border-neutral-700 text-neutral-300 text-xs uppercase"
                          >
                            Cancel
                          </button>
                          <button
                            type="submit"
                            className="px-6 py-2 rounded-xl bg-[#D4AF37] text-[#0A0A0A] font-bold text-xs uppercase"
                          >
                            Save Client Lead
                          </button>
                        </div>
                      </form>
                    </div>
                  )}

                  {/* Desktop FX Clients Table */}
                  <div className="hidden md:block bg-[#141414] border border-[#D4AF37]/20 rounded-2xl overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                      <thead>
                        <tr className="border-b border-[#D4AF37]/20 text-xs uppercase text-[#D4AF37] tracking-wider bg-[#0A0A0A]">
                          <th className="p-4">Client Name</th>
                          <th className="p-4">Contact</th>
                          <th className="p-4">Experience & Mentorship</th>
                          <th className="p-4">Selected Package</th>
                          <th className="p-4">Goals / Notes</th>
                          <th className="p-4">Status</th>
                          <th className="p-4 text-right">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#D4AF37]/10 text-sm text-neutral-300">
                        {filteredFXClients.map(client => {
                          const waUrl = `https://wa.me/${client.phone.replace(/[^0-9]/g, '')}?text=Hello%20${encodeURIComponent(client.name)},%20this%20is%20CEO%20Anele%20from%20Gold%20Crown%20FX%20regarding%20your%20package:%20${encodeURIComponent(client.packageName)}`;
                          return (
                            <tr key={client.id} className="hover:bg-[#1C1C1C] transition-colors">
                              <td className="p-4 font-bold text-white">
                                <div>{client.name}</div>
                                <div className="text-xs text-[#D4AF37] font-normal">R {client.amountPaid.toLocaleString()}</div>
                              </td>
                              <td className="p-4 text-xs text-neutral-400">
                                <div>{client.phone}</div>
                                <div className="text-[11px]">{client.email}</div>
                              </td>
                              <td className="p-4 text-xs">
                                <span className="px-2 py-0.5 rounded bg-neutral-800 text-white font-medium mr-1.5">{client.experienceLevel}</span>
                                {client.wantsMentorship && (
                                  <span className="px-2 py-0.5 rounded bg-amber-500/10 text-amber-300 border border-amber-500/30">Mentorship</span>
                                )}
                              </td>
                              <td className="p-4 font-medium text-[#F5D061]">{client.packageName}</td>
                              <td className="p-4 text-xs text-neutral-400 max-w-xs truncate" title={client.goals}>
                                {client.goals || 'None specified'}
                              </td>
                              <td className="p-4">
                                <span className={`inline-flex items-center space-x-1.5 px-3 py-1 rounded-full text-xs font-bold ${
                                  client.status === 'Paid'
                                    ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/30'
                                    : 'bg-amber-500/10 text-amber-400 border border-amber-500/30'
                                }`}>
                                  {client.status === 'Paid' ? <CheckCircle className="w-3.5 h-3.5" /> : <Clock className="w-3.5 h-3.5" />}
                                  <span>{client.status}</span>
                                </span>
                              </td>
                              <td className="p-4 text-right space-y-1">
                                <div className="flex items-center justify-end space-x-2">
                                  <a
                                    href={waUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="p-1.5 rounded-lg bg-emerald-600 text-white hover:bg-emerald-500 transition-colors"
                                    title="WhatsApp Client"
                                  >
                                    <MessageSquare className="w-4 h-4" />
                                  </a>
                                  <button
                                    onClick={() => onUpdateFXStatus(client.id, client.status === 'Paid' ? 'Account Created — Pending Payment' : 'Paid')}
                                    className="px-3 py-1 rounded-lg bg-[#0A0A0A] border border-[#D4AF37]/40 text-xs text-[#F5D061] hover:bg-[#D4AF37] hover:text-[#0A0A0A] transition-all"
                                  >
                                    Toggle Paid
                                  </button>
                                </div>
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>

                  {/* Mobile Stacked FX Clients Cards */}
                  <div className="block md:hidden space-y-3">
                    {filteredFXClients.map(client => {
                      const waUrl = `https://wa.me/${client.phone.replace(/[^0-9]/g, '')}?text=Hello%20${encodeURIComponent(client.name)},%20this%20is%20CEO%20Anele%20from%20Gold%20Crown%20FX%20regarding%20your%20package:%20${encodeURIComponent(client.packageName)}`;
                      return (
                        <div key={client.id} className="bg-[#141414] border border-[#D4AF37]/30 rounded-2xl p-4 space-y-3">
                          <div className="flex items-start justify-between">
                            <div>
                              <h4 className="font-bold text-white text-base">{client.name}</h4>
                              <p className="text-xs text-[#F5D061] font-semibold">{client.packageName}</p>
                            </div>
                            <span className={`inline-flex items-center space-x-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                              client.status === 'Paid'
                                ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/30'
                                : 'bg-amber-500/10 text-amber-400 border border-amber-500/30'
                            }`}>
                              {client.status === 'Paid' ? <CheckCircle className="w-3 h-3" /> : <Clock className="w-3 h-3" />}
                              <span>{client.status}</span>
                            </span>
                          </div>

                          <div className="grid grid-cols-2 gap-2 text-xs text-neutral-400 border-t border-[#D4AF37]/15 pt-2">
                            <div>
                              <span className="block text-[10px] uppercase text-neutral-500">Contact</span>
                              <span className="text-white">{client.phone}</span>
                            </div>
                            <div>
                              <span className="block text-[10px] uppercase text-neutral-500">Amount</span>
                              <span className="text-[#F5D061] font-bold">R {client.amountPaid.toLocaleString()}</span>
                            </div>
                          </div>

                          <div className="flex flex-wrap gap-1 text-[11px]">
                            <span className="px-2 py-0.5 rounded bg-neutral-800 text-white font-medium">{client.experienceLevel}</span>
                            {client.wantsMentorship && (
                              <span className="px-2 py-0.5 rounded bg-amber-500/10 text-amber-300 border border-amber-500/30">Mentorship</span>
                            )}
                          </div>

                          <div className="flex items-center justify-between pt-2 border-t border-[#D4AF37]/15">
                            <a
                              href={waUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="px-3 py-1.5 rounded-lg bg-emerald-600 text-white text-xs font-bold flex items-center space-x-1.5"
                            >
                              <MessageSquare className="w-3.5 h-3.5" />
                              <span>WhatsApp</span>
                            </a>
                            <button
                              onClick={() => onUpdateFXStatus(client.id, client.status === 'Paid' ? 'Account Created — Pending Payment' : 'Paid')}
                              className="px-3 py-1.5 rounded-lg bg-[#0A0A0A] border border-[#D4AF37]/40 text-xs text-[#F5D061] font-semibold"
                            >
                              Toggle Paid
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>

                </div>
              )}

              {/* TAB 3: GOLD CROWN EGGS ORDERS TAB */}
              {activeTab === 'eggs' && (
                <div className="space-y-6">
                  <div className="flex items-center justify-between">
                    <div className="relative w-full sm:w-80">
                      <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-500" />
                      <input
                        type="text"
                        value={eggSearch}
                        onChange={(e) => setEggSearch(e.target.value)}
                        placeholder="Search egg orders..."
                        className="w-full bg-[#141414] border border-[#D4AF37]/30 rounded-xl pl-10 pr-4 py-2.5 text-sm text-white placeholder-neutral-500 focus:outline-none focus:border-[#F5D061]"
                      />
                    </div>
                    <span className="text-xs text-neutral-400 uppercase tracking-wider hidden sm:inline">Total Orders: {eggOrders.length}</span>
                  </div>

                  {/* Desktop Egg Orders Table */}
                  <div className="hidden md:block bg-[#141414] border border-[#D4AF37]/20 rounded-2xl overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                      <thead>
                        <tr className="border-b border-[#D4AF37]/20 text-xs uppercase text-[#D4AF37] tracking-wider bg-[#0A0A0A]">
                          <th className="p-4">Customer</th>
                          <th className="p-4">Contact</th>
                          <th className="p-4">Batch & Qty</th>
                          <th className="p-4">Total Price</th>
                          <th className="p-4">Fulfillment & Address</th>
                          <th className="p-4">Status</th>
                          <th className="p-4 text-right">Update Status</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#D4AF37]/10 text-sm text-neutral-300">
                        {filteredEggOrders.map(order => (
                          <tr key={order.id} className="hover:bg-[#1C1C1C] transition-colors">
                            <td className="p-4 font-bold text-white">{order.customerName}</td>
                            <td className="p-4 text-xs text-neutral-400">
                              <div>{order.phone}</div>
                              <div>{order.email}</div>
                            </td>
                            <td className="p-4">
                              <span className="font-bold text-white block">{order.batchName}</span>
                              <span className="text-xs text-[#F5D061]">Qty: {order.quantity} pack(s)</span>
                            </td>
                            <td className="p-4 font-serif font-bold text-[#F5D061]">R {order.totalPrice.toLocaleString()}</td>
                            <td className="p-4 text-xs">
                              <span className="inline-block px-2 py-0.5 rounded bg-neutral-800 text-neutral-300 font-semibold mb-1">
                                {order.fulfillmentType}
                              </span>
                              <div className="text-neutral-400 max-w-xs">{order.address}</div>
                            </td>
                            <td className="p-4">
                              <span className={`inline-flex items-center space-x-1.5 px-3 py-1 rounded-full text-xs font-bold ${
                                order.status === 'Delivered'
                                  ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/30'
                                  : order.status === 'Out for Delivery'
                                  ? 'bg-blue-500/10 text-blue-400 border border-blue-500/30'
                                  : 'bg-amber-500/10 text-amber-400 border border-amber-500/30'
                              }`}>
                                {order.status === 'Delivered' ? <CheckCircle className="w-3.5 h-3.5" /> : <Truck className="w-3.5 h-3.5" />}
                                <span>{order.status}</span>
                              </span>
                            </td>
                            <td className="p-4 text-right">
                              <select
                                value={order.status}
                                onChange={(e) => onUpdateEggStatus(order.id, e.target.value as any)}
                                className="bg-[#0A0A0A] border border-[#D4AF37]/40 rounded-lg px-3 py-1.5 text-xs text-white focus:outline-none"
                              >
                                <option value="Pending">Pending</option>
                                <option value="Out for Delivery">Out for Delivery</option>
                                <option value="Delivered">Delivered</option>
                              </select>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>

                  {/* Mobile Stacked Egg Orders Cards */}
                  <div className="block md:hidden space-y-3">
                    {filteredEggOrders.map(order => (
                      <div key={order.id} className="bg-[#141414] border border-[#D4AF37]/30 rounded-2xl p-4 space-y-3">
                        <div className="flex items-start justify-between">
                          <div>
                            <h4 className="font-bold text-white text-base">{order.customerName}</h4>
                            <p className="text-xs text-[#F5D061]">{order.batchName} (Qty: {order.quantity})</p>
                          </div>
                          <span className={`inline-flex items-center space-x-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                            order.status === 'Delivered'
                              ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/30'
                              : order.status === 'Out for Delivery'
                              ? 'bg-blue-500/10 text-blue-400 border border-blue-500/30'
                              : 'bg-amber-500/10 text-amber-400 border border-amber-500/30'
                          }`}>
                            {order.status === 'Delivered' ? <CheckCircle className="w-3 h-3" /> : <Truck className="w-3 h-3" />}
                            <span>{order.status}</span>
                          </span>
                        </div>

                        <div className="grid grid-cols-2 gap-2 text-xs text-neutral-400 border-t border-[#D4AF37]/15 pt-2">
                          <div>
                            <span className="block text-[10px] uppercase text-neutral-500">Phone</span>
                            <span className="text-white">{order.phone}</span>
                          </div>
                          <div>
                            <span className="block text-[10px] uppercase text-neutral-500">Total Price</span>
                            <span className="text-[#F5D061] font-bold">R {order.totalPrice.toLocaleString()}</span>
                          </div>
                        </div>

                        <div className="text-xs text-neutral-300">
                          <span className="inline-block px-2 py-0.5 rounded bg-neutral-800 text-neutral-300 text-[10px] font-semibold mb-1">
                            {order.fulfillmentType}
                          </span>
                          <p className="text-neutral-400 text-[11px] truncate">{order.address}</p>
                        </div>

                        <div className="pt-2 border-t border-[#D4AF37]/15 flex items-center justify-between">
                          <span className="text-xs text-neutral-400">Update Status:</span>
                          <select
                            value={order.status}
                            onChange={(e) => onUpdateEggStatus(order.id, e.target.value as any)}
                            className="bg-[#0A0A0A] border border-[#D4AF37]/40 rounded-lg px-2.5 py-1 text-xs text-white focus:outline-none"
                          >
                            <option value="Pending">Pending</option>
                            <option value="Out for Delivery">Out for Delivery</option>
                            <option value="Delivered">Delivered</option>
                          </select>
                        </div>
                      </div>
                    ))}
                  </div>

                </div>
              )}

              {/* TAB 4: PRICING SETTINGS TAB */}
              {activeTab === 'pricing' && (
                <div className="max-w-3xl mx-auto space-y-6">
                  <div className="bg-[#141414] border border-[#D4AF37]/30 rounded-2xl p-6 sm:p-8">
                    <div className="flex items-center space-x-3 mb-6">
                      <div className="p-3 rounded-xl bg-[#0A0A0A] border border-[#D4AF37]/40 text-[#F5D061]">
                        <Settings className="w-6 h-6" />
                      </div>
                      <div>
                        <h4 className="font-serif text-xl font-bold text-white">Dynamic Storefront Pricing (ZAR)</h4>
                        <p className="text-xs text-neutral-400">Update prices separately for FX and Eggs. Changes reflect immediately across storefronts.</p>
                      </div>
                    </div>

                    {pricingSavedMessage && (
                      <div className="mb-6 p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-semibold flex items-center space-x-2">
                        <CheckCircle className="w-4 h-4" />
                        <span>Pricing settings updated and saved successfully! Storefront synchronized.</span>
                      </div>
                    )}

                    <form onSubmit={handleSavePricing} className="space-y-6">
                      
                      <div>
                        <h5 className="font-serif text-sm font-bold text-[#D4AF37] uppercase tracking-wider mb-3 pb-1 border-b border-[#D4AF37]/20">
                          Gold Crown FX Packages
                        </h5>
                        <div className="space-y-4">
                          {fxPackages.map(pkg => (
                            <div key={pkg.id} className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 rounded-xl bg-[#0A0A0A] border border-[#D4AF37]/10">
                              <div>
                                <span className="text-sm font-bold text-white block">{pkg.name}</span>
                                <span className="text-xs text-neutral-400">{pkg.duration}</span>
                              </div>
                              <div className="flex items-center space-x-2">
                                <span className="text-xs text-neutral-400">R</span>
                                <input
                                  type="number"
                                  min="0"
                                  step="50"
                                  required
                                  value={tempPricing.fxPackages[pkg.id] ?? pkg.price}
                                  onChange={(e) => setTempPricing({
                                    ...tempPricing,
                                    fxPackages: {
                                      ...tempPricing.fxPackages,
                                      [pkg.id]: parseFloat(e.target.value) || 0
                                    }
                                  })}
                                  className="w-32 bg-[#141414] border border-[#D4AF37]/40 rounded-xl px-3 py-2 text-white font-serif font-bold text-right focus:outline-none focus:border-[#F5D061]"
                                />
                                <span className="text-xs text-neutral-400">ZAR</span>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="pt-4">
                        <h5 className="font-serif text-sm font-bold text-[#D4AF37] uppercase tracking-wider mb-3 pb-1 border-b border-[#D4AF37]/20">
                          Gold Crown Egg Batches
                        </h5>
                        <div className="space-y-4">
                          {eggBatches.map(batch => (
                            <div key={batch.id} className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 rounded-xl bg-[#0A0A0A] border border-[#D4AF37]/10">
                              <div>
                                <span className="text-sm font-bold text-white block">{batch.name}</span>
                                <span className="text-xs text-neutral-400">{batch.eggCount} Eggs ({batch.trays} trays)</span>
                              </div>
                              <div className="flex items-center space-x-2">
                                <span className="text-xs text-neutral-400">R</span>
                                <input
                                  type="number"
                                  min="0"
                                  step="5"
                                  required
                                  value={tempPricing.eggBatches[batch.id] ?? batch.price}
                                  onChange={(e) => setTempPricing({
                                    ...tempPricing,
                                    eggBatches: {
                                      ...tempPricing.eggBatches,
                                      [batch.id]: parseFloat(e.target.value) || 0
                                    }
                                  })}
                                  className="w-32 bg-[#141414] border border-[#D4AF37]/40 rounded-xl px-3 py-2 text-white font-serif font-bold text-right focus:outline-none focus:border-[#F5D061]"
                                />
                                <span className="text-xs text-neutral-400">ZAR</span>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="pt-4">
                        <button
                          type="submit"
                          className="w-full py-4 rounded-xl bg-gradient-to-r from-[#F5D061] via-[#D4AF37] to-[#B8860B] text-[#0A0A0A] font-bold text-xs uppercase tracking-widest shadow-[0_0_20px_rgba(212,175,55,0.4)] hover:shadow-[0_0_30px_rgba(212,175,55,0.7)] transition-all"
                        >
                          Save & Synchronize Storefront Pricing
                        </button>
                      </div>

                    </form>

                  </div>
                </div>
              )}

              {/* TAB 5: FX VAULT CONTENT MANAGER */}
              {activeTab === 'vault' && (
                <div className="space-y-8">
                  
                  {/* Add PDF Guide Form */}
                  <div className="bg-[#141414] border border-[#D4AF37]/30 rounded-2xl p-6">
                    <h4 className="font-serif text-lg font-bold text-white mb-4 flex items-center space-x-2">
                      <FileText className="w-5 h-5 text-[#D4AF37]" />
                      <span>Upload / Add Trading Secrets PDF Guide</span>
                    </h4>
                    <form onSubmit={handleAddPDFSubmit} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <input
                        type="text"
                        required
                        value={newPdfTitle}
                        onChange={(e) => setNewPdfTitle(e.target.value)}
                        placeholder="PDF Guide Title (e.g. Advanced Liquidity Blueprint)"
                        className="bg-[#0A0A0A] border border-[#D4AF37]/30 rounded-xl px-4 py-2.5 text-sm text-white sm:col-span-2"
                      />
                      <input
                        type="text"
                        value={newPdfDesc}
                        onChange={(e) => setNewPdfDesc(e.target.value)}
                        placeholder="Short description of the guide..."
                        className="bg-[#0A0A0A] border border-[#D4AF37]/30 rounded-xl px-4 py-2.5 text-sm text-white sm:col-span-2"
                      />
                      <select
                        value={newPdfCat}
                        onChange={(e) => setNewPdfCat(e.target.value as any)}
                        className="bg-[#0A0A0A] border border-[#D4AF37]/30 rounded-xl px-4 py-2.5 text-sm text-white"
                      >
                        <option value="Beginner">Category: Beginner</option>
                        <option value="Strategy">Category: Strategy</option>
                        <option value="Risk Management">Category: Risk Management</option>
                      </select>
                      <input
                        type="text"
                        value={newPdfSize}
                        onChange={(e) => setNewPdfSize(e.target.value)}
                        placeholder="File Size (e.g. 4.5 MB)"
                        className="bg-[#0A0A0A] border border-[#D4AF37]/30 rounded-xl px-4 py-2.5 text-sm text-white"
                      />
                      <div className="sm:col-span-2 flex justify-end">
                        <button
                          type="submit"
                          className="px-6 py-2.5 rounded-xl bg-[#D4AF37] text-[#0A0A0A] font-bold text-xs uppercase tracking-wider"
                        >
                          Add PDF to Client Vault
                        </button>
                      </div>
                    </form>

                    {/* PDF List */}
                    <div className="mt-6 pt-6 border-t border-[#D4AF37]/20 space-y-3">
                      <h5 className="text-xs uppercase tracking-wider text-neutral-400 font-bold">Existing PDF Guides ({pdfGuides.length})</h5>
                      {pdfGuides.map(pdf => (
                        <div key={pdf.id} className="flex items-center justify-between p-3 rounded-xl bg-[#0A0A0A] border border-[#D4AF37]/10">
                          <div>
                            <span className="text-sm font-bold text-white block">{pdf.title}</span>
                            <span className="text-xs text-neutral-400">{pdf.category} • {pdf.fileSize}</span>
                          </div>
                          <button
                            onClick={() => onDeletePDFGuide(pdf.id)}
                            className="p-2 rounded-lg bg-red-500/10 text-red-400 hover:bg-red-500/20 transition-colors"
                            title="Delete Guide"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Add Video Lesson Form */}
                  <div className="bg-[#141414] border border-[#D4AF37]/30 rounded-2xl p-6">
                    <h4 className="font-serif text-lg font-bold text-white mb-4 flex items-center space-x-2">
                      <Video className="w-5 h-5 text-[#D4AF37]" />
                      <span>Add Referral YouTube Video Lesson</span>
                    </h4>
                    <form onSubmit={handleAddVideoSubmit} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <input
                        type="text"
                        required
                        value={newVidTitle}
                        onChange={(e) => setNewVidTitle(e.target.value)}
                        placeholder="Video Title (e.g. Masterclass on Order Blocks)"
                        className="bg-[#0A0A0A] border border-[#D4AF37]/30 rounded-xl px-4 py-2.5 text-sm text-white sm:col-span-2"
                      />
                      <input
                        type="url"
                        value={newVidUrl}
                        onChange={(e) => setNewVidUrl(e.target.value)}
                        placeholder="YouTube URL (https://www.youtube.com/...)"
                        className="bg-[#0A0A0A] border border-[#D4AF37]/30 rounded-xl px-4 py-2.5 text-sm text-white sm:col-span-2"
                      />
                      <input
                        type="text"
                        value={newVidDuration}
                        onChange={(e) => setNewVidDuration(e.target.value)}
                        placeholder="Duration (e.g. 25 mins)"
                        className="bg-[#0A0A0A] border border-[#D4AF37]/30 rounded-xl px-4 py-2.5 text-sm text-white"
                      />
                      <input
                        type="text"
                        value={newVidCat}
                        onChange={(e) => setNewVidCat(e.target.value)}
                        placeholder="Category (e.g. Technical Analysis)"
                        className="bg-[#0A0A0A] border border-[#D4AF37]/30 rounded-xl px-4 py-2.5 text-sm text-white"
                      />
                      <textarea
                        rows={2}
                        value={newVidNotes}
                        onChange={(e) => setNewVidNotes(e.target.value)}
                        placeholder="Lesson notes or key takeaways..."
                        className="bg-[#0A0A0A] border border-[#D4AF37]/30 rounded-xl px-4 py-2.5 text-sm text-white sm:col-span-2"
                      />
                      <div className="sm:col-span-2 flex justify-end">
                        <button
                          type="submit"
                          className="px-6 py-2.5 rounded-xl bg-[#D4AF37] text-[#0A0A0A] font-bold text-xs uppercase tracking-wider"
                        >
                          Add Video to Client Vault
                        </button>
                      </div>
                    </form>

                    {/* Video List */}
                    <div className="mt-6 pt-6 border-t border-[#D4AF37]/20 space-y-3">
                      <h5 className="text-xs uppercase tracking-wider text-neutral-400 font-bold">Existing Video Lessons ({videoLessons.length})</h5>
                      {videoLessons.map(vid => (
                        <div key={vid.id} className="flex items-center justify-between p-3 rounded-xl bg-[#0A0A0A] border border-[#D4AF37]/10">
                          <div>
                            <span className="text-sm font-bold text-white block">{vid.title}</span>
                            <span className="text-xs text-neutral-400">{vid.category} • {vid.duration}</span>
                          </div>
                          <button
                            onClick={() => onDeleteVideoLesson(vid.id)}
                            className="p-2 rounded-lg bg-red-500/10 text-red-400 hover:bg-red-500/20 transition-colors"
                            title="Delete Lesson"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>

                </div>
              )}

            </div>

          </div>
        )}

      </div>
    </div>
  );
}
