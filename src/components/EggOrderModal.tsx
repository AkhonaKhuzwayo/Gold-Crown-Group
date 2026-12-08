import React, { useState } from 'react';
import { EggBatch, EggOrder } from '../types';
import { X, CheckCircle, Truck } from 'lucide-react';
import { EggHenLogo } from './Logos';

interface EggOrderModalProps {
  selectedBatch: EggBatch | null;
  onClose: () => void;
  onSuccess: (order: EggOrder) => void;
}

export function EggOrderModal({ selectedBatch, onClose, onSuccess }: EggOrderModalProps) {
  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [fulfillmentType, setFulfillmentType] = useState<'Delivery' | 'Collection'>('Delivery');
  const [address, setAddress] = useState('');
  const [submitted, setSubmitted] = useState(false);

  if (!selectedBatch) return null;

  const totalPrice = selectedBatch.price * quantity;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName || !phone || !address) return;

    const newOrder: EggOrder = {
      id: `egg-${Date.now().toString().slice(-4)}`,
      customerName,
      phone,
      email: email || 'customer@goldcrown.co.za',
      batchId: selectedBatch.id,
      batchName: selectedBatch.name,
      quantity,
      totalPrice,
      fulfillmentType,
      address,
      status: 'Pending',
      date: new Date().toISOString().split('T')[0]
    };

    onSuccess(newOrder);
    setSubmitted(true);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fade-in">
      <div className="relative w-full max-w-lg bg-[#0A0A0A] border-2 border-[#D4AF37] rounded-3xl p-6 sm:p-8 text-white shadow-2xl max-h-[90vh] overflow-y-auto">
        
        <button
          onClick={onClose}
          className="absolute top-6 right-6 p-2 rounded-full bg-[#141414] border border-[#D4AF37]/30 text-neutral-400 hover:text-white"
        >
          <X className="w-5 h-5" />
        </button>

        {!submitted ? (
          <div>
            <div className="flex items-center space-x-4 mb-6">
              <EggHenLogo className="w-12 h-12 shrink-0 shadow-md" />
              <div>
                <span className="text-xs uppercase tracking-widest text-[#D4AF37] font-semibold">Gold Crown Eggs Order</span>
                <h3 className="font-serif text-xl font-bold text-white">{selectedBatch.name}</h3>
              </div>
            </div>

            <div className="bg-[#141414] border border-[#D4AF37]/20 rounded-2xl p-4 mb-6 space-y-2">
              <div className="flex justify-between items-center text-sm">
                <span className="text-neutral-400">Batch Type:</span>
                <span className="font-medium text-white">{selectedBatch.eggCount} Eggs ({selectedBatch.trays} Trays)</span>
              </div>
              <div className="flex justify-between items-center text-sm">
                <span className="text-neutral-400">Price per Pack:</span>
                <span className="font-medium text-[#F5D061]">R {selectedBatch.price} ZAR</span>
              </div>
              <div className="flex justify-between items-center text-sm pt-2 border-t border-[#D4AF37]/20 font-bold">
                <span className="text-white">Total Amount ({quantity} {quantity === 1 ? 'Pack' : 'Packs'}):</span>
                <span className="font-serif text-xl text-[#F5D061]">R {totalPrice} ZAR</span>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs uppercase tracking-wider text-neutral-400 mb-1">Full Name</label>
                  <input
                    type="text"
                    required
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="e.g. Nandi Sithole"
                    className="w-full bg-[#141414] border border-[#D4AF37]/40 rounded-xl px-4 py-3 text-white placeholder-neutral-600 focus:outline-none focus:border-[#F5D061]"
                  />
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-wider text-neutral-400 mb-1">Phone / WhatsApp</label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="e.g. +27 76 555 4321"
                    className="w-full bg-[#141414] border border-[#D4AF37]/40 rounded-xl px-4 py-3 text-white placeholder-neutral-600 focus:outline-none focus:border-[#F5D061]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs uppercase tracking-wider text-neutral-400 mb-1">Email Address</label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="e.g. nandi@gmail.com"
                    className="w-full bg-[#141414] border border-[#D4AF37]/40 rounded-xl px-4 py-3 text-white placeholder-neutral-600 focus:outline-none focus:border-[#F5D061]"
                  />
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-wider text-neutral-400 mb-1">Quantity (Packs)</label>
                  <input
                    type="number"
                    min="1"
                    max="100"
                    required
                    value={quantity}
                    onChange={(e) => setQuantity(parseInt(e.target.value) || 1)}
                    className="w-full bg-[#141414] border border-[#D4AF37]/40 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[#F5D061]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs uppercase tracking-wider text-neutral-400 mb-1">Fulfillment Preference</label>
                <div className="grid grid-cols-2 gap-4">
                  <button
                    type="button"
                    onClick={() => setFulfillmentType('Delivery')}
                    className={`py-3 rounded-xl border text-xs uppercase tracking-wider font-bold transition-all ${
                      fulfillmentType === 'Delivery'
                        ? 'bg-[#D4AF37] text-[#0A0A0A] border-[#D4AF37]'
                        : 'bg-[#141414] text-neutral-300 border-[#D4AF37]/30'
                    }`}
                  >
                    Doorstep Delivery
                  </button>
                  <button
                    type="button"
                    onClick={() => setFulfillmentType('Collection')}
                    className={`py-3 rounded-xl border text-xs uppercase tracking-wider font-bold transition-all ${
                      fulfillmentType === 'Collection'
                        ? 'bg-[#D4AF37] text-[#0A0A0A] border-[#D4AF37]'
                        : 'bg-[#141414] text-neutral-300 border-[#D4AF37]/30'
                    }`}
                  >
                    Farm Depot Collection
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-xs uppercase tracking-wider text-neutral-400 mb-1">
                  {fulfillmentType === 'Delivery' ? 'Delivery Address' : 'Collection Depot / Notes'}
                </label>
                <textarea
                  required
                  rows={2}
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder={fulfillmentType === 'Delivery' ? 'Street address, Suburb, City' : 'Preferred collection date & time'}
                  className="w-full bg-[#141414] border border-[#D4AF37]/40 rounded-xl px-4 py-3 text-white placeholder-neutral-600 focus:outline-none focus:border-[#F5D061]"
                />
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  className="w-full py-4 rounded-xl bg-gradient-to-r from-[#F5D061] via-[#D4AF37] to-[#B8860B] text-[#0A0A0A] font-bold text-xs uppercase tracking-widest shadow-[0_0_20px_rgba(212,175,55,0.4)] hover:shadow-[0_0_30px_rgba(212,175,55,0.7)] transition-all"
                >
                  Submit Order (R {totalPrice} ZAR)
                </button>
              </div>

              <p className="text-[11px] text-center text-neutral-400 flex items-center justify-center space-x-1 pt-1">
                <Truck className="w-4 h-4 text-[#D4AF37]" />
                <span>Instant order confirmation & dispatch logging</span>
              </p>
            </form>
          </div>
        ) : (
          <div className="text-center py-8 space-y-4">
            <div className="w-16 h-16 bg-[#D4AF37]/20 border border-[#D4AF37] rounded-full flex items-center justify-center mx-auto text-[#F5D061]">
              <CheckCircle className="w-10 h-10" />
            </div>
            <h3 className="font-serif text-2xl font-bold text-white">Order Placed Successfully!</h3>
            <p className="text-sm text-neutral-300 max-w-sm mx-auto">
              Thank you, <strong className="text-[#F5D061]">{customerName}</strong>. Your order for <strong className="text-white">{quantity}x {selectedBatch.name}</strong> (Total: R {totalPrice} ZAR) has been logged into the management system.
            </p>
            <div className="pt-4">
              <button
                onClick={onClose}
                className="px-8 py-3 rounded-xl bg-[#141414] border border-[#D4AF37] text-[#F5D061] font-bold text-xs uppercase tracking-wider hover:bg-[#D4AF37] hover:text-[#0A0A0A] transition-all"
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
