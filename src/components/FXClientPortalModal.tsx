import React, { useState, useEffect, useRef } from 'react';
import { FXClient } from '../types';
import { PDFGuide, VideoLesson } from '../data/mockData';
import { 
  X, User, Lock, CheckCircle, Clock, MessageSquare, 
  ArrowRight, Shield, FileText, Video, Download, ExternalLink, Play 
} from 'lucide-react';

interface FXClientPortalModalProps {
  isOpen: boolean;
  onClose: () => void;
  fxClients: FXClient[];
  openBookingModal: () => void;
  pdfGuides: PDFGuide[];
  videoLessons: VideoLesson[];
  onCompletePayment: (clientId: string) => void;
}

export function FXClientPortalModal({ 
  isOpen, 
  onClose, 
  fxClients, 
  openBookingModal, 
  pdfGuides, 
  videoLessons,
  onCompletePayment 
}: FXClientPortalModalProps) {
  const [emailInput, setEmailInput] = useState('');
  const [passwordInput, setPasswordInput] = useState('');
  const [loggedInClient, setLoggedInClient] = useState<FXClient | null>(null);
  const [loginError, setLoginError] = useState(false);

  // PDF Preview modal state
  const [selectedPDF, setSelectedPDF] = useState<PDFGuide | null>(null);
  // Video player modal state
  const [selectedVideo, setSelectedVideo] = useState<VideoLesson | null>(null);

  const portalContainerRef = useRef<HTMLDivElement>(null);

  // Lock body scroll when modal is open and reset scroll position to top
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      if (portalContainerRef.current) {
        portalContainerRef.current.scrollTo(0, 0);
      }
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen, loggedInClient]);

  if (!isOpen) return null;

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    const found = fxClients.find(c => c.email.toLowerCase() === emailInput.trim().toLowerCase());
    if (found) {
      setLoggedInClient(found);
      setLoginError(false);
    } else {
      setLoginError(true);
    }
  };

  const isPaid = loggedInClient?.status === 'Paid';

  const whatsappUrl = loggedInClient 
    ? `https://wa.me/27659593022?text=Hello%20CEO%20Anele,%20my%20name%20is%20${encodeURIComponent(loggedInClient.name)}.%20I%20am%20logged%20into%20my%20FX%20Client%20Portal%20regarding%20my%20package:%20${encodeURIComponent(loggedInClient.packageName)}.`
    : `https://wa.me/27659593022`;

  return (
    <div 
      ref={portalContainerRef}
      className="fixed inset-0 z-50 flex items-start justify-center p-4 sm:p-8 bg-black/85 backdrop-blur-md animate-fade-in overflow-y-auto [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
    >
      <div className="relative w-full max-w-4xl bg-[#141414] text-white shadow-2xl flex flex-col p-6 sm:p-10 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
        
        {/* Close button positioned cleanly */}
        <button
          onClick={onClose}
          className="absolute top-6 right-6 p-2 rounded-full bg-[#0A0A0A] border border-[#D4AF37]/30 text-neutral-400 hover:text-white z-30"
          title="Close Portal"
        >
          <X className="w-5 h-5" />
        </button>

        {!loggedInClient ? (
          <div className="max-w-md mx-auto w-full py-6">
            <div className="flex items-center space-x-3 mb-6">
              <div className="p-3 rounded-xl bg-[#0A0A0A] border border-[#D4AF37]/40 text-[#F5D061]">
                <User className="w-6 h-6" />
              </div>
              <div>
                <span className="text-xs uppercase tracking-widest text-[#D4AF37] font-semibold">Gold Crown FX Division</span>
                <h3 className="font-serif text-xl font-bold text-white">FX Client Portal & Vault</h3>
              </div>
            </div>

            <p className="text-xs text-neutral-400 mb-6">
              Log in with your registered email to access your mentorship status, service package details, and the gated <strong>Trading Secrets & Resource Vault</strong>.
            </p>

            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <label className="block text-xs uppercase tracking-wider text-neutral-400 mb-1">Email Address</label>
                <input
                  type="email"
                  required
                  value={emailInput}
                  onChange={(e) => setEmailInput(e.target.value)}
                  placeholder="e.g. sipho.d@gmail.com"
                  className="w-full bg-[#0A0A0A] border border-[#D4AF37]/40 rounded-xl px-4 py-3 text-sm text-white placeholder-neutral-600 focus:outline-none focus:border-[#F5D061]"
                />
              </div>

              <div>
                <label className="block text-xs uppercase tracking-wider text-neutral-400 mb-1">Password</label>
                <input
                  type="password"
                  value={passwordInput}
                  onChange={(e) => setPasswordInput(e.target.value)}
                  placeholder="Enter your portal password"
                  className="w-full bg-[#0A0A0A] border border-[#D4AF37]/40 rounded-xl px-4 py-3 text-sm text-white placeholder-neutral-600 focus:outline-none focus:border-[#F5D061]"
                />
                {loginError && (
                  <p className="text-xs text-red-400 mt-2">Email not found in registered FX client records. Please check or register a new package.</p>
                )}
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  className="w-full py-4 rounded-xl bg-gradient-to-r from-[#F5D061] via-[#D4AF37] to-[#B8860B] text-[#0A0A0A] font-bold text-xs uppercase tracking-widest shadow-lg hover:shadow-[0_0_20px_rgba(212,175,55,0.4)] transition-all"
                >
                  Log Into FX Client Portal
                </button>
              </div>

              <div className="pt-4 border-t border-[#D4AF37]/20 text-center">
                <span className="text-xs text-neutral-400">New to Gold Crown FX? </span>
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    openBookingModal();
                  }}
                  className="text-xs text-[#F5D061] font-bold hover:underline ml-1"
                >
                  Browse Packages & Register →
                </button>
              </div>
            </form>
          </div>
        ) : (
          <div className="space-y-10 flex-1 flex flex-col pr-8 sm:pr-12">
            
            {/* Header info with Log Out and non-overlapping spacing */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between border-b border-[#D4AF37]/20 pb-5 gap-4">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 rounded-full bg-[#D4AF37]/20 border border-[#D4AF37] flex items-center justify-center text-[#F5D061] font-serif font-bold text-lg shrink-0">
                  {loggedInClient.name.charAt(0)}
                </div>
                <div>
                  <h3 className="font-serif text-lg font-bold text-white">{loggedInClient.name}</h3>
                  <span className="text-xs text-[#D4AF37]">{loggedInClient.email} • <span className="text-white">{loggedInClient.packageName}</span></span>
                </div>
              </div>
              
              <div className="flex items-center space-x-4">
                <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                  isPaid ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/30' : 'bg-amber-500/10 text-amber-400 border border-amber-500/30'
                }`}>
                  {loggedInClient.status}
                </span>
                <button
                  onClick={() => setLoggedInClient(null)}
                  className="text-xs text-neutral-400 hover:text-white underline font-semibold uppercase tracking-wider"
                >
                  Log Out
                </button>
              </div>
            </div>

            {/* SECTION 1: ACCOUNT OVERVIEW & MENTORSHIP STATUS */}
            <div className="space-y-6">
              <div className="flex items-center space-x-2">
                <Shield className="w-5 h-5 text-[#D4AF37]" />
                <h4 className="font-serif text-xl font-bold text-white">Account Overview & Mentorship Status</h4>
              </div>

              {!isPaid && (
                <div className="bg-gradient-to-r from-amber-500/20 via-[#141414] to-[#141414] border-2 border-amber-500/50 rounded-2xl p-6 flex flex-col sm:flex-row items-center justify-between gap-4">
                  <div className="flex items-center space-x-4">
                    <div className="p-3 rounded-xl bg-amber-500/20 text-amber-400">
                      <Lock className="w-6 h-6" />
                    </div>
                    <div>
                      <h4 className="font-serif text-lg font-bold text-white">Trading Secrets Vault Locked</h4>
                      <p className="text-xs text-neutral-300 mt-0.5">Complete your one-time package payment to unlock the Gold Crown FX Trading Secrets Vault (PDF Guides & Video Library).</p>
                    </div>
                  </div>
                  <button
                    onClick={() => {
                      onCompletePayment(loggedInClient.id);
                      setLoggedInClient({ ...loggedInClient, status: 'Paid' });
                    }}
                    className="px-6 py-3 rounded-xl bg-gradient-to-r from-[#F5D061] to-[#D4AF37] text-[#0A0A0A] font-bold text-xs uppercase tracking-wider whitespace-nowrap shadow-lg hover:scale-105 transition-all"
                  >
                    Complete Payment Now (R {loggedInClient.amountPaid.toLocaleString()} ZAR)
                  </button>
                </div>
              )}

              <div className="bg-[#0A0A0A] border border-[#D4AF37]/30 rounded-2xl p-6 space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="text-xs text-neutral-400 block">Experience Level</span>
                    <span className="font-bold text-white">{loggedInClient.experienceLevel || 'Beginner'}</span>
                  </div>
                  <div>
                    <span className="text-xs text-neutral-400 block">CEO Mentorship Option</span>
                    <span className="font-bold text-emerald-400">{loggedInClient.wantsMentorship ? 'Active (Included)' : 'Not Selected'}</span>
                  </div>
                  <div>
                    <span className="text-xs text-neutral-400 block">Phone / WhatsApp</span>
                    <span className="font-bold text-white">{loggedInClient.phone || '+27 82 000 0000'}</span>
                  </div>
                  <div>
                    <span className="text-xs text-neutral-400 block">Registration Date</span>
                    <span className="font-bold text-white">{loggedInClient.date || new Date().toISOString().split('T')[0]}</span>
                  </div>
                </div>

                <div className="pt-3 border-t border-[#D4AF37]/20">
                  <span className="text-xs text-neutral-400 block mb-1">Trading Goals / Notes</span>
                  <p className="text-xs text-neutral-300 italic bg-[#141414] p-3 rounded-xl border border-[#D4AF37]/10">
                    "{loggedInClient.goals || 'Master price action structures, disciplined risk management, and consistent pair setups.'}"
                  </p>
                </div>
              </div>

              <div className="bg-[#0A0A0A] border border-[#D4AF37]/20 rounded-2xl p-6 flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="flex items-center space-x-3">
                  <div className="p-3 rounded-xl bg-emerald-500/10 text-emerald-400">
                    <MessageSquare className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-bold text-white text-sm">Direct CEO WhatsApp Support</h4>
                    <p className="text-xs text-neutral-400">Have questions about pair setups or vault guides? Message Anele Mthembu directly.</p>
                  </div>
                </div>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-6 py-3 rounded-xl bg-gradient-to-r from-[#22C55E] to-[#16A34A] text-white font-bold text-xs uppercase tracking-wider whitespace-nowrap shadow-md hover:scale-105 transition-all"
                >
                  Open WhatsApp Chat
                </a>
              </div>
            </div>

            {/* SECTION 2: DOWNLOADABLE PDF MANUALS & BLUEPRINTS */}
            <div className="space-y-6 pt-6 border-t border-[#D4AF37]/20">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <FileText className="w-5 h-5 text-[#D4AF37]" />
                  <h4 className="font-serif text-xl font-bold text-white">Trading Secrets & Guides (PDF Manuals)</h4>
                </div>
                <span className="text-xs text-[#D4AF37] font-semibold">{pdfGuides.length} Guides Available</span>
              </div>

              {!isPaid ? (
                <div className="text-center py-10 bg-[#0A0A0A] border border-[#D4AF37]/30 rounded-2xl p-6">
                  <Lock className="w-10 h-10 text-[#D4AF37] mx-auto mb-3" />
                  <h5 className="font-serif text-lg font-bold text-white mb-1">PDF Guides Gated</h5>
                  <p className="text-xs text-neutral-400">Complete your payment above in Account Overview to unlock all PDF manuals.</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {pdfGuides.map(pdf => (
                    <div key={pdf.id} className="bg-[#0A0A0A] border border-[#D4AF37]/30 hover:border-[#D4AF37] rounded-2xl p-5 flex flex-col justify-between transition-all">
                      <div>
                        <div className="flex items-center justify-between mb-3">
                          <span className="px-2.5 py-0.5 rounded bg-[#D4AF37]/10 border border-[#D4AF37]/30 text-[#F5D061] text-[10px] font-bold uppercase tracking-wider">
                            {pdf.category}
                          </span>
                          <span className="text-xs text-neutral-500 font-mono">{pdf.fileSize}</span>
                        </div>
                        <h5 className="font-serif text-base font-bold text-white mb-2">{pdf.title}</h5>
                        <p className="text-xs text-neutral-400 leading-relaxed mb-4">{pdf.description}</p>
                      </div>

                      <button
                        onClick={() => setSelectedPDF(pdf)}
                        className="w-full py-2.5 rounded-xl bg-[#141414] border border-[#D4AF37]/40 text-[#F5D061] font-bold text-xs uppercase tracking-wider hover:bg-[#D4AF37] hover:text-[#0A0A0A] transition-all flex items-center justify-center space-x-2"
                      >
                        <Download className="w-3.5 h-3.5" />
                        <span>View / Download PDF Guide</span>
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* SECTION 3: VIDEO LESSON VAULT */}
            <div className="space-y-6 pt-6 border-t border-[#D4AF37]/20">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <Video className="w-5 h-5 text-[#D4AF37]" />
                  <h4 className="font-serif text-xl font-bold text-white">Curated Video Lesson Library</h4>
                </div>
                <span className="text-xs text-[#D4AF37] font-semibold">{videoLessons.length} Lessons Available</span>
              </div>

              {!isPaid ? (
                <div className="text-center py-10 bg-[#0A0A0A] border border-[#D4AF37]/30 rounded-2xl p-6">
                  <Lock className="w-10 h-10 text-[#D4AF37] mx-auto mb-3" />
                  <h5 className="font-serif text-lg font-bold text-white mb-1">Video Vault Gated</h5>
                  <p className="text-xs text-neutral-400">Complete your payment above in Account Overview to unlock all masterclasses.</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {videoLessons.map(vid => (
                    <div key={vid.id} className="bg-[#0A0A0A] border border-[#D4AF37]/30 hover:border-[#D4AF37] rounded-2xl overflow-hidden flex flex-col justify-between transition-all group">
                      
                      {/* Thumbnail Header */}
                      <div 
                        onClick={() => setSelectedVideo(vid)}
                        className="relative aspect-video bg-[#1F1F1F] flex items-center justify-center cursor-pointer overflow-hidden"
                      >
                        <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] to-transparent opacity-80" />
                        <div className="absolute inset-0 bg-[#D4AF37]/10 group-hover:bg-[#D4AF37]/20 transition-all flex items-center justify-center">
                          <div className="w-12 h-12 rounded-full bg-gradient-to-r from-[#F5D061] to-[#D4AF37] text-[#0A0A0A] flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                            <Play className="w-5 h-5 fill-current ml-0.5" />
                          </div>
                        </div>
                        <span className="absolute bottom-2 right-2 px-2 py-0.5 rounded bg-black/80 text-[10px] font-mono text-neutral-300">
                          {vid.duration}
                        </span>
                      </div>

                      <div className="p-5 flex-1 flex flex-col justify-between">
                        <div>
                          <span className="text-[10px] uppercase tracking-widest text-[#D4AF37] font-bold">{vid.category}</span>
                          <h5 className="font-serif text-base font-bold text-white mt-1 mb-2">{vid.title}</h5>
                          <p className="text-xs text-neutral-400 line-clamp-2">{vid.notes}</p>
                        </div>

                        <button
                          onClick={() => setSelectedVideo(vid)}
                          className="w-full mt-4 py-2.5 rounded-xl bg-[#141414] border border-[#D4AF37]/40 text-[#F5D061] font-bold text-xs uppercase tracking-wider hover:bg-[#D4AF37] hover:text-[#0A0A0A] transition-all flex items-center justify-center space-x-2"
                        >
                          <Play className="w-3.5 h-3.5 fill-current" />
                          <span>Watch Lesson</span>
                        </button>
                      </div>

                    </div>
                  ))}
                </div>
              )}
            </div>

          </div>
        )}

      </div>

      {/* PDF PREVIEW / DOWNLOAD MODAL */}
      {selectedPDF && (
        <div className="fixed inset-0 z-60 flex items-center justify-center p-4 bg-black/90 backdrop-blur-md animate-fade-in">
          <div className="relative w-full max-w-2xl bg-[#141414] border-2 border-[#D4AF37] rounded-3xl p-6 sm:p-8 text-white shadow-2xl space-y-6">
            <button
              onClick={() => setSelectedPDF(null)}
              className="absolute top-6 right-6 p-2 rounded-full bg-[#0A0A0A] border border-[#D4AF37]/30 text-neutral-400 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center space-x-3">
              <div className="p-3 rounded-xl bg-[#0A0A0A] border border-[#D4AF37]/40 text-[#F5D061]">
                <FileText className="w-6 h-6" />
              </div>
              <div>
                <span className="text-xs uppercase tracking-widest text-[#D4AF37] font-semibold">{selectedPDF.category} • {selectedPDF.fileSize}</span>
                <h3 className="font-serif text-xl font-bold text-white">{selectedPDF.title}</h3>
              </div>
            </div>

            <div className="bg-[#0A0A0A] border border-[#D4AF37]/20 rounded-2xl p-6 space-y-4 font-light text-sm text-neutral-300">
              <p className="font-bold text-[#F5D061]">Official Gold Crown FX Trading Manual</p>
              <p>{selectedPDF.description}</p>
              <div className="p-4 rounded-xl bg-[#141414] border border-[#D4AF37]/30 text-xs font-mono text-neutral-400">
                [Secure PDF Document Preview Viewer Active • Verified for Paid Client Account]
              </div>
              <p className="text-xs text-neutral-400">
                You can download this PDF guide to your device or study it directly within your secure client portal.
              </p>
            </div>

            <div className="flex items-center justify-end space-x-3">
              <button
                onClick={() => setSelectedPDF(null)}
                className="px-6 py-3 rounded-xl bg-[#0A0A0A] border border-neutral-700 text-neutral-300 text-xs uppercase"
              >
                Close Preview
              </button>
              <button
                onClick={() => {
                  alert(`Downloading "${selectedPDF.title}" successfully initiated!`);
                  setSelectedPDF(null);
                }}
                className="px-8 py-3 rounded-xl bg-gradient-to-r from-[#F5D061] to-[#D4AF37] text-[#0A0A0A] font-bold text-xs uppercase tracking-wider shadow-md"
              >
                Download PDF File
              </button>
            </div>
          </div>
        </div>
      )}

      {/* VIDEO PLAYER MODAL */}
      {selectedVideo && (
        <div className="fixed inset-0 z-60 flex items-center justify-center p-4 bg-black/90 backdrop-blur-md animate-fade-in">
          <div className="relative w-full max-w-3xl bg-[#141414] border-2 border-[#D4AF37] rounded-3xl p-6 sm:p-8 text-white shadow-2xl space-y-6">
            <button
              onClick={() => setSelectedVideo(null)}
              className="absolute top-6 right-6 p-2 rounded-full bg-[#0A0A0A] border border-[#D4AF37]/30 text-neutral-400 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center space-x-3">
              <div className="p-3 rounded-xl bg-[#0A0A0A] border border-[#D4AF37]/40 text-[#F5D061]">
                <Video className="w-6 h-6" />
              </div>
              <div>
                <span className="text-xs uppercase tracking-widest text-[#D4AF37] font-semibold">{selectedVideo.category} • {selectedVideo.duration}</span>
                <h3 className="font-serif text-xl font-bold text-white">{selectedVideo.title}</h3>
              </div>
            </div>

            {/* Video Player Simulator */}
            <div className="relative aspect-video bg-black rounded-2xl border border-[#D4AF37]/40 flex flex-col items-center justify-center overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A]/80 to-transparent" />
              <div className="relative z-10 text-center space-y-3 p-6">
                <div className="w-16 h-16 rounded-full bg-gradient-to-r from-[#F5D061] to-[#D4AF37] text-[#0A0A0A] flex items-center justify-center mx-auto shadow-2xl animate-pulse">
                  <Play className="w-8 h-8 fill-current ml-1" />
                </div>
                <h4 className="font-serif text-lg font-bold text-white">Playing Masterclass Lesson</h4>
                <p className="text-xs text-neutral-400 max-w-sm mx-auto">{selectedVideo.notes}</p>
              </div>
            </div>

            <div className="flex items-center justify-between">
              <a
                href="https://www.youtube.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs text-[#F5D061] flex items-center space-x-1 hover:underline"
              >
                <span>Open in YouTube External Player</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
              <button
                onClick={() => setSelectedVideo(null)}
                className="px-6 py-3 rounded-xl bg-[#0A0A0A] border border-[#D4AF37] text-[#F5D061] font-bold text-xs uppercase tracking-wider hover:bg-[#D4AF37] hover:text-[#0A0A0A] transition-all"
              >
                Close Lesson
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
