import React, { useState, useEffect } from 'react';
import { 
  INITIAL_FX_PACKAGES, 
  INITIAL_EGG_BATCHES, 
  INITIAL_FX_CLIENTS, 
  INITIAL_EGG_ORDERS, 
  INITIAL_PRICING,
  INITIAL_PDF_GUIDES,
  INITIAL_VIDEO_LESSONS,
  PDFGuide,
  VideoLesson
} from './data/mockData';
import { FXPackage, EggBatch, FXClient, EggOrder, PricingSettings } from './types';
import { Navbar } from './components/Navbar';
import { Home } from './components/Home';
import { GoldCrownFX } from './components/GoldCrownFX';
import { GoldCrownEggs } from './components/GoldCrownEggs';
import { ContactFooter } from './components/ContactFooter';
import { BookingModal } from './components/BookingModal';
import { FXClientPortalModal } from './components/FXClientPortalModal';
import { EggOrderModal } from './components/EggOrderModal';
import { AdminPortal } from './components/AdminPortal';
import { MessageSquare, Sparkles } from 'lucide-react';

export default function App() {
  const [currentPage, setCurrentPage] = useState('home');

  // Load state from localStorage or defaults
  const [fxPackages] = useState<FXPackage[]>(INITIAL_FX_PACKAGES);
  const [eggBatches] = useState<EggBatch[]>(INITIAL_EGG_BATCHES);

  const [fxClients, setFxClients] = useState<FXClient[]>(() => {
    const saved = localStorage.getItem('gold_crown_fx_clients');
    return saved ? JSON.parse(saved) : INITIAL_FX_CLIENTS;
  });

  const [eggOrders, setEggOrders] = useState<EggOrder[]>(() => {
    const saved = localStorage.getItem('gold_crown_egg_orders');
    return saved ? JSON.parse(saved) : INITIAL_EGG_ORDERS;
  });

  const [pricing, setPricing] = useState<PricingSettings>(() => {
    const saved = localStorage.getItem('gold_crown_pricing');
    return saved ? JSON.parse(saved) : INITIAL_PRICING;
  });

  const [pdfGuides, setPdfGuides] = useState<PDFGuide[]>(() => {
    const saved = localStorage.getItem('gold_crown_pdf_guides');
    return saved ? JSON.parse(saved) : INITIAL_PDF_GUIDES;
  });

  const [videoLessons, setVideoLessons] = useState<VideoLesson[]>(() => {
    const saved = localStorage.getItem('gold_crown_video_lessons');
    return saved ? JSON.parse(saved) : INITIAL_VIDEO_LESSONS;
  });

  // Save to localStorage
  useEffect(() => {
    localStorage.setItem('gold_crown_fx_clients', JSON.stringify(fxClients));
  }, [fxClients]);

  useEffect(() => {
    localStorage.setItem('gold_crown_egg_orders', JSON.stringify(eggOrders));
  }, [eggOrders]);

  useEffect(() => {
    localStorage.setItem('gold_crown_pricing', JSON.stringify(pricing));
  }, [pricing]);

  useEffect(() => {
    localStorage.setItem('gold_crown_pdf_guides', JSON.stringify(pdfGuides));
  }, [pdfGuides]);

  useEffect(() => {
    localStorage.setItem('gold_crown_video_lessons', JSON.stringify(videoLessons));
  }, [videoLessons]);

  // Modals state
  const [selectedFXPkg, setSelectedFXPkg] = useState<FXPackage | null>(null);
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);
  const [isFXPortalOpen, setIsFXPortalOpen] = useState(false);
  const [selectedEggBatch, setSelectedEggBatch] = useState<EggBatch | null>(null);
  const [isAdminOpen, setIsAdminOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 4000);
  };

  // FX Handlers
  const handleSuccessFXBooking = (client: FXClient) => {
    setFxClients(prev => {
      const exists = prev.find(c => c.id === client.id);
      if (exists) {
        return prev.map(c => c.id === client.id ? client : c);
      }
      return [client, ...prev];
    });
    showToast(`FX client account created for ${client.name}! Status: ${client.status}`);
  };

  const handleAddFXClient = (client: FXClient) => {
    setFxClients(prev => [client, ...prev]);
    showToast(`Manual FX client lead added for ${client.name}.`);
  };

  const handleUpdateFXStatus = (id: string, status: 'Paid' | 'Account Created — Pending Payment') => {
    setFxClients(prev => prev.map(c => c.id === id ? { ...c, status } : c));
    showToast(`FX client status updated to ${status}.`);
  };

  const handleCompletePaymentFromPortal = (clientId: string) => {
    setFxClients(prev => prev.map(c => c.id === clientId ? { ...c, status: 'Paid' } : c));
    showToast(`Payment verified! Trading Secrets Vault successfully unlocked.`);
  };

  // Egg Handlers
  const handleSuccessEggOrder = (order: EggOrder) => {
    setEggOrders(prev => [order, ...prev]);
    showToast(`Egg order confirmed for ${order.customerName} (${order.batchName} x ${order.quantity})!`);
  };

  const handleUpdateEggStatus = (id: string, status: 'Pending' | 'Out for Delivery' | 'Delivered') => {
    setEggOrders(prev => prev.map(o => o.id === id ? { ...o, status } : o));
    showToast(`Egg order status updated to ${status}.`);
  };

  const handleUpdatePricing = (newPricing: PricingSettings) => {
    setPricing(newPricing);
    showToast(`Storefront pricing successfully synchronized!`);
  };

  // Vault Handlers
  const handleAddPDFGuide = (pdf: PDFGuide) => {
    setPdfGuides(prev => [pdf, ...prev]);
    showToast(`PDF guide "${pdf.title}" added to client vault.`);
  };

  const handleDeletePDFGuide = (id: string) => {
    setPdfGuides(prev => prev.filter(p => p.id !== id));
    showToast(`PDF guide removed from client vault.`);
  };

  const handleAddVideoLesson = (vid: VideoLesson) => {
    setVideoLessons(prev => [vid, ...prev]);
    showToast(`Video lesson "${vid.title}" added to client vault.`);
  };

  const handleDeleteVideoLesson = (id: string) => {
    setVideoLessons(prev => prev.filter(v => v.id !== id));
    showToast(`Video lesson removed from client vault.`);
  };

  return (
    <div className="min-h-screen bg-[#0A0A0A] text-white font-sans selection:bg-[#D4AF37] selection:text-[#0A0A0A] flex flex-col justify-between">
      
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 bg-[#141414] border-2 border-[#D4AF37] text-white px-6 py-4 rounded-2xl shadow-2xl flex items-center space-x-3 animate-bounce">
          <Sparkles className="w-5 h-5 text-[#F5D061]" />
          <span className="text-sm font-medium">{toastMessage}</span>
        </div>
      )}

      {/* Floating WhatsApp Quick Chat Button */}
      <a
        href="https://wa.me/27659593022?text=Hello%20Gold%20Crown%20Business%20Group,%20I%20would%20like%20to%20inquire%20about..."
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 left-6 z-40 bg-[#22C55E] text-white p-4 rounded-full shadow-[0_0_25px_rgba(34,197,94,0.6)] hover:scale-110 transition-transform flex items-center justify-center group"
        title="Chat on WhatsApp (065 959 3022)"
      >
        <MessageSquare className="w-6 h-6" />
        <span className="max-w-0 overflow-hidden whitespace-nowrap group-hover:max-w-xs transition-all duration-300 ease-in-out text-xs font-bold uppercase tracking-wider pl-0 group-hover:pl-2">
          WhatsApp 065 959 3022
        </span>
      </a>

      {/* Navbar */}
      <div>
        <Navbar
          currentPage={currentPage}
          setCurrentPage={(page) => {
            setCurrentPage(page);
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          openAdminModal={() => setIsAdminOpen(true)}
          openFXPortalModal={() => setIsFXPortalOpen(true)}
        />

        {/* Page Switcher */}
        <main>
          {currentPage === 'home' && (
            <Home 
              onNavigate={(page) => {
                setCurrentPage(page);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }} 
            />
          )}

          {currentPage === 'fx' && (
            <GoldCrownFX
              packages={fxPackages}
              pricing={pricing.fxPackages}
              onSelectPackage={(pkg) => {
                setSelectedFXPkg(pkg);
                setIsBookingModalOpen(true);
              }}
              openFXPortalModal={() => setIsFXPortalOpen(true)}
            />
          )}

          {currentPage === 'eggs' && (
            <GoldCrownEggs
              batches={eggBatches}
              pricing={pricing.eggBatches}
              onOrderBatch={(batch) => setSelectedEggBatch(batch)}
            />
          )}

          {currentPage === 'contact' && (
            <div className="py-16">
              <ContactFooter
                onNavigate={(page) => {
                  setCurrentPage(page);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
              />
            </div>
          )}
        </main>
      </div>

      {/* Global Footer */}
      {currentPage !== 'contact' && (
        <ContactFooter
          onNavigate={(page) => {
            setCurrentPage(page);
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
        />
      )}

      {/* FX Client Account Onboarding & Checkout Modal (Step 1 & Step 2) */}
      {(isBookingModalOpen || selectedFXPkg) && (
        <BookingModal
          selectedPackage={selectedFXPkg}
          packages={fxPackages}
          pricing={pricing.fxPackages}
          onClose={() => {
            setIsBookingModalOpen(false);
            setSelectedFXPkg(null);
          }}
          onSuccess={handleSuccessFXBooking}
        />
      )}

      {/* FX Client Portal Login & Gated Trading Secrets Vault Modal */}
      <FXClientPortalModal
        isOpen={isFXPortalOpen}
        onClose={() => setIsFXPortalOpen(false)}
        fxClients={fxClients}
        pdfGuides={pdfGuides}
        videoLessons={videoLessons}
        onCompletePayment={handleCompletePaymentFromPortal}
        openBookingModal={() => {
          setIsFXPortalOpen(false);
          setIsBookingModalOpen(true);
        }}
      />

      {/* Egg Order Modal */}
      <EggOrderModal
        selectedBatch={selectedEggBatch}
        onClose={() => setSelectedEggBatch(null)}
        onSuccess={handleSuccessEggOrder}
      />

      {/* Admin Portal Modal with Vault Manager */}
      <AdminPortal
        isOpen={isAdminOpen}
        onClose={() => setIsAdminOpen(false)}
        fxClients={fxClients}
        eggOrders={eggOrders}
        fxPackages={fxPackages}
        eggBatches={eggBatches}
        pricing={pricing}
        pdfGuides={pdfGuides}
        videoLessons={videoLessons}
        onUpdatePricing={handleUpdatePricing}
        onAddFXClient={handleAddFXClient}
        onUpdateFXStatus={handleUpdateFXStatus}
        onUpdateEggStatus={handleUpdateEggStatus}
        onAddPDFGuide={handleAddPDFGuide}
        onDeletePDFGuide={handleDeletePDFGuide}
        onAddVideoLesson={handleAddVideoLesson}
        onDeleteVideoLesson={handleDeleteVideoLesson}
      />

    </div>
  );
}
