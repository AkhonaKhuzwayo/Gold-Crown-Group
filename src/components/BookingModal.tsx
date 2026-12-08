import React, { useState } from 'react';
import { FXPackage, FXClient } from '../types';
import { X, CheckCircle, ShieldCheck, CreditCard, MessageSquare, ArrowRight } from 'lucide-react';
import { FXBullLogo } from './Logos';

interface BookingModalProps {
  selectedPackage: FXPackage | null;
  packages: FXPackage[];
  pricing: Record<string, number>;
  onClose: () => void;
  onSuccess: (client: FXClient) => void;
}

export function BookingModal({ selectedPackage, packages, pricing, onClose, onSuccess }: BookingModalProps) {
  const [step, setStep] = useState<1 | 2 | 3>(1); // 1: Account creation & profile, 2: One-time checkout, 3: Success dashboard

  // Form fields
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [experienceLevel, setExperienceLevel] = useState<'Beginner' | 'Intermediate' | 'Advanced'>('Beginner');
  const [wantsMentorship, setWantsMentorship] = useState(true);
  const [packageId, setPackageId] = useState(selectedPackage ? selectedPackage.id : 'lessons');
  const [goals, setGoals] = useState('');

  const [createdClient, setCreatedClient] = useState<FXClient | null>(null);

  const currentPkg = packages.find(p => p.id === packageId) || packages[0];
  const currentPrice = pricing[currentPkg.id] !== undefined ? pricing[currentPkg.id] : currentPkg.price;

  const handleStep1Submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !phone || !password) return;

    const newClient: FXClient = {
      id: `fx-${Date.now().toString().slice(-4)}`,
      name,
      email,
      phone,
      password,
      experienceLevel,
      wantsMentorship,
      packageId: currentPkg.id,
      packageName: currentPkg.name,
      goals,
      amountPaid: currentPrice,
      status: 'Account Created — Pending Payment',
      date: new Date().toISOString().split('T')[0]
    };

    setCreatedClient(newClient);
    onSuccess(newClient); // Saves lead to admin dashboard immediately
    setStep(2);
  };

  const handlePaymentComplete = () => {
    if (!createdClient) return;
    const paidClient: FXClient = {
      ...createdClient,
      status: 'Paid'
    };
    onSuccess(paidClient);
    setStep(3);
  };

  const whatsappUrl = `https://wa.me/27659593022?text=Hello%20CEO%20Anele,%20my%20name%20is%20${encodeURIComponent(name)}.%20I%20have%20completed%20my%20FX%20registration%20for%20${encodeURIComponent(currentPkg.name)}.`;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-fade-in">
      <div className="relative w-full max-w-xl bg-[#141414] border-2 border-[#D4AF37] rounded-3xl p-6 sm:p-8 text-white shadow-2xl max-h-[92vh] overflow-y-auto">
        
        <button
          onClick={onClose}
          className="absolute top-6 right-6 p-2 rounded-full bg-[#0A0A0A] border border-[#D4AF37]/30 text-neutral-400 hover:text-white"
        >
          <X className="w-5 h-5" />
        </button>

        {/* STEP 1: CREATE FX CLIENT ACCOUNT & TRADER PROFILE */}
        {step === 1 && (
          <div>
            <div className="flex items-center space-x-4 mb-6">
              <FXBullLogo className="w-12 h-12 shrink-0 shadow-md" />
              <div>
                <span className="text-xs uppercase tracking-widest text-[#D4AF37] font-semibold">Gold Crown FX Onboarding (Step 1 of 2)</span>
                <h3 className="font-serif text-xl font-bold text-white">Create Your FX Client Account</h3>
              </div>
            </div>

            <form onSubmit={handleStep1Submit} className="space-y-4">
              <div>
                <label className="block text-xs uppercase tracking-wider text-neutral-400 mb-1">Full Name</label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Thabo Mokoena"
                  className="w-full bg-[#0A0A0A] border border-[#D4AF37]/40 rounded-xl px-4 py-2.5 text-sm text-white placeholder-neutral-600 focus:outline-none focus:border-[#F5D061]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs uppercase tracking-wider text-neutral-400 mb-1">Email Address</label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="thabo@gmail.com"
                    className="w-full bg-[#0A0A0A] border border-[#D4AF37]/40 rounded-xl px-4 py-2.5 text-sm text-white placeholder-neutral-600 focus:outline-none focus:border-[#F5D061]"
                  />
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-wider text-neutral-400 mb-1">Phone / WhatsApp</label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+27 82 123 4567"
                    className="w-full bg-[#0A0A0A] border border-[#D4AF37]/40 rounded-xl px-4 py-2.5 text-sm text-white placeholder-neutral-600 focus:outline-none focus:border-[#F5D061]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs uppercase tracking-wider text-neutral-400 mb-1">Portal Password</label>
                  <input
                    type="password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Create portal password"
                    className="w-full bg-[#0A0A0A] border border-[#D4AF37]/40 rounded-xl px-4 py-2.5 text-sm text-white placeholder-neutral-600 focus:outline-none focus:border-[#F5D061]"
                  />
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-wider text-neutral-400 mb-1">Trading Experience Level</label>
                  <select
                    value={experienceLevel}
                    onChange={(e) => setExperienceLevel(e.target.value as any)}
                    className="w-full bg-[#0A0A0A] border border-[#D4AF37]/40 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-[#F5D061]"
                  >
                    <option value="Beginner">Beginner (New to FX)</option>
                    <option value="Intermediate">Intermediate (1-2 years)</option>
                    <option value="Advanced">Advanced (Experienced)</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs uppercase tracking-wider text-neutral-400 mb-1">Select Service Package</label>
                <select
                  value={packageId}
                  onChange={(e) => setPackageId(e.target.value)}
                  className="w-full bg-[#0A0A0A] border border-[#D4AF37]/40 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-[#F5D061]"
                >
                  {packages.map(p => (
                    <option key={p.id} value={p.id}>{p.name} — R {(pricing[p.id] ?? p.price).toLocaleString()} ZAR</option>
                  ))}
                </select>
              </div>

              {/* Mentorship Option Toggle */}
              <div className="bg-[#0A0A0A] border border-[#D4AF37]/30 rounded-xl p-4 flex items-center justify-between">
                <div>
                  <span className="text-sm font-bold text-white block">Ongoing 1-on-1 CEO Mentorship</span>
                  <span className="text-xs text-neutral-400">Direct mentorship & trade setup reviews with Anele Mthembu</span>
                </div>
                <button
                  type="button"
                  onClick={() => setWantsMentorship(!wantsMentorship)}
                  className={`px-4 py-2 rounded-lg text-xs font-bold uppercase transition-all ${
                    wantsMentorship
                      ? 'bg-[#D4AF37] text-[#0A0A0A]'
                      : 'bg-neutral-800 text-neutral-400'
                  }`}
                >
                  {wantsMentorship ? 'Yes (Included)' : 'No'}
                </button>
              </div>

              <div>
                <label className="block text-xs uppercase tracking-wider text-neutral-400 mb-1">Trading Goals / Notes (Optional)</label>
                <textarea
                  rows={2}
                  value={goals}
                  onChange={(e) => setGoals(e.target.value)}
                  placeholder="What pairs or strategies would you like to master?"
                  className="w-full bg-[#0A0A0A] border border-[#D4AF37]/40 rounded-xl px-4 py-2.5 text-sm text-white placeholder-neutral-600 focus:outline-none focus:border-[#F5D061]"
                />
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  className="w-full py-3.5 rounded-xl bg-gradient-to-r from-[#F5D061] via-[#D4AF37] to-[#B8860B] text-[#0A0A0A] font-bold text-xs uppercase tracking-widest shadow-lg hover:shadow-[0_0_20px_rgba(212,175,55,0.4)] transition-all flex items-center justify-center space-x-2"
                >
                  <span>Create Account & Proceed to Payment</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>

              <p className="text-[11px] text-center text-neutral-400">
                Lead is instantly captured in CEO Management Dashboard.
              </p>
            </form>
          </div>
        )}

        {/* STEP 2: ONE-TIME SESSION / SERVICE PAYMENT CHECKOUT */}
        {step === 2 && createdClient && (
          <div>
            <div className="flex items-center space-x-3 mb-6">
              <div className="p-3 rounded-xl bg-[#0A0A0A] border border-[#D4AF37]/40 text-[#F5D061]">
                <CreditCard className="w-6 h-6" />
              </div>
              <div>
                <span className="text-xs uppercase tracking-widest text-[#D4AF37] font-semibold">Secure Checkout (Step 2 of 2)</span>
                <h3 className="font-serif text-xl font-bold text-white">One-Time Service Payment</h3>
              </div>
            </div>

            <div className="bg-[#0A0A0A] border border-[#D4AF37]/30 rounded-2xl p-6 mb-6 space-y-3">
              <div className="flex justify-between items-center text-sm pb-3 border-b border-[#D4AF37]/20">
                <span className="text-neutral-400">Client Name:</span>
                <span className="font-bold text-white">{createdClient.name}</span>
              </div>
              <div className="flex justify-between items-center text-sm pb-3 border-b border-[#D4AF37]/20">
                <span className="text-neutral-400">Selected Package:</span>
                <span className="font-medium text-[#F5D061]">{currentPkg.name}</span>
              </div>
              <div className="flex justify-between items-center text-sm pb-3 border-b border-[#D4AF37]/20">
                <span className="text-neutral-400">Experience Level:</span>
                <span className="font-medium text-white">{createdClient.experienceLevel}</span>
              </div>
              <div className="flex justify-between items-center text-sm pb-3 border-b border-[#D4AF37]/20">
                <span className="text-neutral-400">CEO Mentorship Option:</span>
                <span className="font-medium text-emerald-400">{createdClient.wantsMentorship ? 'Selected (Included)' : 'Not Selected'}</span>
              </div>
              <div className="flex justify-between items-center text-base font-bold pt-2">
                <span className="text-white">Total One-Time Amount:</span>
                <span className="font-serif text-2xl text-[#F5D061]">R {currentPrice.toLocaleString()} ZAR</span>
              </div>
            </div>

            <div className="space-y-4 mb-6">
              <div className="p-4 rounded-xl bg-[#0A0A0A] border border-[#D4AF37]/30 text-xs text-neutral-300">
                <p className="font-bold text-[#F5D061] mb-1">Simulated Secure Payment Gateway</p>
                <p>Choose your preferred South African payment method below to finalize your booking.</p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <button
                  type="button"
                  className="p-4 rounded-xl bg-[#0A0A0A] border-2 border-[#D4AF37] text-white text-xs uppercase font-bold tracking-wider text-center"
                >
                  Credit / Debit Card
                </button>
                <button
                  type="button"
                  className="p-4 rounded-xl bg-[#0A0A0A] border border-[#D4AF37]/40 text-neutral-300 text-xs uppercase font-bold tracking-wider text-center hover:border-[#D4AF37]"
                >
                  Instant EFT (Ozow / PayFast)
                </button>
              </div>
            </div>

            <div className="flex items-center space-x-3">
              <button
                type="button"
                onClick={() => setStep(1)}
                className="px-4 py-3 rounded-xl bg-[#0A0A0A] border border-neutral-700 text-neutral-400 text-xs uppercase tracking-wider"
              >
                Back
              </button>
              <button
                type="button"
                onClick={handlePaymentComplete}
                className="flex-1 py-3.5 rounded-xl bg-gradient-to-r from-[#F5D061] via-[#D4AF37] to-[#B8860B] text-[#0A0A0A] font-bold text-xs uppercase tracking-widest shadow-lg hover:shadow-[0_0_20px_rgba(212,175,55,0.4)] transition-all"
              >
                Complete One-Time Payment (R {currentPrice.toLocaleString()} ZAR)
              </button>
            </div>
          </div>
        )}

        {/* STEP 3: SUCCESS CLIENT DASHBOARD CONFIRMATION */}
        {step === 3 && createdClient && (
          <div className="text-center py-6 space-y-5">
            <div className="w-16 h-16 bg-[#D4AF37]/20 border border-[#D4AF37] rounded-full flex items-center justify-center mx-auto text-[#F5D061]">
              <CheckCircle className="w-10 h-10" />
            </div>
            <h3 className="font-serif text-2xl font-bold text-white">Payment Confirmed & Account Active!</h3>
            <p className="text-sm text-neutral-300 max-w-sm mx-auto">
              Congratulations, <strong className="text-[#F5D061]">{createdClient.name}</strong>. Your payment of <strong className="text-[#F5D061]">R {createdClient.amountPaid.toLocaleString()} ZAR</strong> for <strong className="text-white">{createdClient.packageName}</strong> has been successfully verified.
            </p>

            <div className="bg-[#0A0A0A] border border-[#D4AF37]/30 rounded-2xl p-4 text-left text-xs space-y-2 max-w-md mx-auto">
              <div className="flex justify-between text-neutral-400">
                <span>Account Status:</span>
                <span className="text-emerald-400 font-bold">Active / Paid</span>
              </div>
              <div className="flex justify-between text-neutral-400">
                <span>Experience Level:</span>
                <span className="text-white">{createdClient.experienceLevel}</span>
              </div>
              <div className="flex justify-between text-neutral-400">
                <span>CEO Mentorship:</span>
                <span className="text-white">{createdClient.wantsMentorship ? 'Active' : 'N/A'}</span>
              </div>
            </div>

            <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto px-6 py-3 rounded-xl bg-gradient-to-r from-[#22C55E] to-[#16A34A] text-white font-bold text-xs uppercase tracking-wider flex items-center justify-center space-x-2 shadow-md"
              >
                <MessageSquare className="w-4 h-4" />
                <span>Message CEO Anele on WhatsApp</span>
              </a>

              <button
                onClick={onClose}
                className="w-full sm:w-auto px-6 py-3 rounded-xl bg-[#0A0A0A] border border-[#D4AF37] text-[#F5D061] font-bold text-xs uppercase tracking-wider hover:bg-[#D4AF37] hover:text-[#0A0A0A] transition-all"
              >
                Close & Return
              </button>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
