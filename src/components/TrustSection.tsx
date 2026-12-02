import React, { useState } from 'react';
import {
  ShieldCheck,
  PackageCheck,
  RefreshCw,
  Award,
  Search,
  Star,
  CheckCircle2,
  Truck,
  MapPin,
  Lock,
} from 'lucide-react';
import { OrderDetails } from '../types';

interface TrustSectionProps {
  savedOrders: OrderDetails[];
}

interface TrackedOrderView {
  orderId: string;
  customerName: string;
  city: string;
  itemSummary: string;
  courier: string;
  stageIndex: number; // 0: Confirmed, 1: QC Audited, 2: Dispatched, 3: Out for Delivery
  statusLabel: string;
  updatedAt: string;
}

const SAMPLE_TRACKED_ORDERS: Record<string, TrackedOrderView> = {
  'NK-849201': {
    orderId: 'NK-849201',
    customerName: 'Saad Mahmood',
    city: 'Lahore',
    itemSummary: 'Apex Pro Carbon Runner (EU 42)',
    courier: 'TCS Express · Open-Parcel Verified',
    stageIndex: 3,
    statusLabel: 'Out for Delivery in DHA Phase 5, Lahore',
    updatedAt: 'Today, 11:20 AM',
  },
  'NK-512094': {
    orderId: 'NK-512094',
    customerName: 'Ayesha Siddiqui',
    city: 'Karachi',
    itemSummary: 'Crystal Block Heel Sandals (EU 38)',
    courier: 'Leopard Courier · Insured Dispatch',
    stageIndex: 2,
    statusLabel: 'Dispatched from Lahore Quality Hub to Karachi',
    updatedAt: 'Today, 09:45 AM',
  },
};

const VERIFIED_REVIEWS = [
  {
    name: 'Bilal Tariq',
    city: 'Lahore',
    product: 'Carbon Blade Athletics (EU 43)',
    rating: 5,
    quote:
      'Used the open-parcel COD option before paying the rider. Sole grip and stitching matched the studio photos 100%, zero heel slip after 8 weeks of track running.',
    date: 'Verified Buyer · 2 weeks ago',
  },
  {
    name: 'Hira Fatima',
    city: 'Islamabad',
    product: 'Crystal Wedding Bow Pumps (EU 37)',
    rating: 5,
    quote:
      'Needed a half-size swap before a family wedding. WhatsApp support arranged a doorstep courier exchange in 24 hours with zero extra charges.',
    date: 'Verified Buyer · 1 month ago',
  },
  {
    name: 'Usman Ghani',
    city: 'Karachi',
    product: 'Pro Turf Football Cleats (EU 42)',
    rating: 5,
    quote:
      'Every box comes with the 18-point inspection seal and serial card. Stud traction on wet artificial turf is solid and arch support saved my ankles.',
    date: 'Verified Buyer · 3 weeks ago',
  },
];

const TRACKING_STEPS = [
  'Order Confirmed',
  '18-Point QC Passed',
  'Courier Dispatched',
  'Out for Delivery',
];

export const TrustSection: React.FC<TrustSectionProps> = ({ savedOrders }) => {
  const [trackingInput, setTrackingInput] = useState('');
  const [trackedResult, setTrackedResult] = useState<TrackedOrderView | null>(
    SAMPLE_TRACKED_ORDERS['NK-849201']
  );
  const [trackingError, setTrackingError] = useState('');

  const handleTrackOrder = (orderIdToSearch: string) => {
    const normalized = orderIdToSearch.trim().toUpperCase();
    setTrackingError('');

    if (!normalized) {
      setTrackingError('Please enter your Order Reference ID (e.g. NK-849201).');
      return;
    }

    const userOrder = savedOrders.find(
      (o) => o.orderId.toUpperCase() === normalized
    );
    if (userOrder) {
      const firstItem = userOrder.items[0]?.product.name || 'Footwear Order';
      const extra =
        userOrder.items.length > 1 ? ` + ${userOrder.items.length - 1} more` : '';
      const stage = userOrder.statusStage ?? 1;
      const stageStatusMessages: Record<number, string> = {
        0: 'Order Confirmed · Queued for Quality Audit',
        1:
          userOrder.orderMode === 'pickup'
            ? '18-Point QC Passed · Ready at Flagship Outlet'
            : `18-Point QC Passed — Preparing dispatch to ${userOrder.city}`,
        2: `Dispatched via Express Courier to ${userOrder.city}`,
        3: `Out for Delivery in ${userOrder.city}`,
      };
      setTrackedResult({
        orderId: userOrder.orderId,
        customerName: userOrder.customerName,
        city: userOrder.city,
        itemSummary: `${firstItem}${extra}`,
        courier:
          userOrder.orderMode === 'pickup'
            ? `Store Pickup · ${userOrder.pickupOutlet || 'Flagship Outlet'}`
            : 'Express Courier · Open-Parcel COD Enabled',
        stageIndex: stage,
        statusLabel: stageStatusMessages[stage] || stageStatusMessages[1],
        updatedAt: userOrder.date,
      });
      return;
    }

    const sample = SAMPLE_TRACKED_ORDERS[normalized];
    if (sample) {
      setTrackedResult(sample);
      return;
    }

    setTrackedResult(null);
    setTrackingError(
      `No shipment found for "${normalized}". Try NK-849201, NK-512094, or place an order to track it live.`
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    handleTrackOrder(trackingInput);
  };

  return (
    <section
      id="trust-guarantees"
      className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14"
      aria-label="Buyer Protection, Order Tracking & Verified Reviews"
    >
      {/* Section Header */}
      <div className="text-center max-w-3xl mx-auto mb-10">
        <span className="text-xs font-mono font-black uppercase tracking-widest text-red-600 block mb-2">
          Verified Store Protection
        </span>
        <h2 className="text-3xl sm:text-4xl font-black text-black font-display tracking-tight">
          Why 45,000+ Customers Trust Every Pair
        </h2>
        <p className="text-sm sm:text-base font-bold text-black mt-2">
          Transparent quality audits, open-parcel Cash on Delivery, and direct flagship workshops across Pakistan.
        </p>
      </div>

      {/* 4 Buyer Protection Pillars */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-12">
        <div className="bg-white rounded-3xl p-6 border-2 border-blue-800/30 shadow-lg flex flex-col justify-between">
          <div>
            <div className="w-12 h-12 rounded-2xl bg-blue-700 border border-amber-400 flex items-center justify-center text-white mb-4">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-black text-black font-display">
              18-Point QC Checked
            </h3>
            <p className="text-xs font-bold text-black mt-2 leading-relaxed">
              Every pair undergoes sole-adhesion, stitch-density, and finish verification before sealing.
            </p>
          </div>
          <span className="mt-4 pt-3 border-t border-blue-900/15 text-[11px] font-black text-red-600 block">
            Serial-Stamped Authenticity
          </span>
        </div>

        <div className="bg-white rounded-3xl p-6 border-2 border-blue-800/30 shadow-lg flex flex-col justify-between">
          <div>
            <div className="w-12 h-12 rounded-2xl bg-[#fed828] border border-blue-900 flex items-center justify-center text-black mb-4">
              <PackageCheck className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-black text-black font-display">
              Open-Parcel COD
            </h3>
            <p className="text-xs font-bold text-black mt-2 leading-relaxed">
              Check your exact shoe size, material, and color at your doorstep before paying the courier.
            </p>
          </div>
          <span className="mt-4 pt-3 border-t border-blue-900/15 text-[11px] font-black text-red-600 block">
            Zero-Risk Cash on Delivery
          </span>
        </div>

        <div className="bg-white rounded-3xl p-6 border-2 border-blue-800/30 shadow-lg flex flex-col justify-between">
          <div>
            <div className="w-12 h-12 rounded-2xl bg-blue-700 border border-amber-400 flex items-center justify-center text-white mb-4">
              <RefreshCw className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-black text-black font-display">
              7-Day Size Exchange
            </h3>
            <p className="text-xs font-bold text-black mt-2 leading-relaxed">
              Need a looser or tighter fit? Request a free doorstep size exchange via WhatsApp within 7 days.
            </p>
          </div>
          <span className="mt-4 pt-3 border-t border-blue-900/15 text-[11px] font-black text-red-600 block">
            No Restocking Fees
          </span>
        </div>

        <div className="bg-white rounded-3xl p-6 border-2 border-blue-800/30 shadow-lg flex flex-col justify-between">
          <div>
            <div className="w-12 h-12 rounded-2xl bg-[#fed828] border border-blue-900 flex items-center justify-center text-black mb-4">
              <Award className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-black text-black font-display">
              90-Day Sole Warranty
            </h3>
            <p className="text-xs font-bold text-black mt-2 leading-relaxed">
              Backed by our physical workshops in Lahore, Karachi, and Islamabad for lasting durability.
            </p>
          </div>
          <span className="mt-4 pt-3 border-t border-blue-900/15 text-[11px] font-black text-red-600 block">
            ISO 9001 Quality Standard
          </span>
        </div>
      </div>

      {/* Live Order Tracking & Verified Reviews Split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Left 5 Cols: Interactive Order Tracker */}
        <div className="lg:col-span-5 bg-white rounded-3xl p-6 sm:p-8 border-2 border-blue-800/30 shadow-xl flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between gap-2 mb-3">
              <span className="text-xs font-mono font-black uppercase tracking-wider text-red-600">
                Live Dispatch Verification
              </span>
              <span className="inline-flex items-center gap-1 text-[11px] font-black text-black">
                <Lock className="w-3.5 h-3.5 text-red-600" /> Verified Portal
              </span>
            </div>

            <h3 className="text-2xl font-black text-black font-display">
              Track Your Order
            </h3>
            <p className="text-xs font-bold text-black mt-1 mb-5">
              Enter your order reference ID to check 18-point QC and courier status.
            </p>

            <form onSubmit={handleSubmit} className="flex gap-2 mb-3">
              <div className="relative flex-1">
                <Search className="w-4 h-4 text-black absolute left-3 top-3" />
                <input
                  type="text"
                  value={trackingInput}
                  onChange={(e) => setTrackingInput(e.target.value)}
                  placeholder="Enter ID (e.g. NK-849201)"
                  aria-label="Order Reference ID"
                  className="w-full pl-9 pr-3 py-2.5 rounded-xl bg-amber-50 border-2 border-blue-900/40 text-xs sm:text-sm font-black text-black focus:bg-white focus:border-blue-700 focus:outline-none uppercase placeholder:text-black/55"
                />
              </div>
              <button
                type="submit"
                className="btn-golden-red px-5 py-2.5 rounded-xl text-xs font-black shrink-0 cursor-pointer"
              >
                Track
              </button>
            </form>

            {/* Quick lookup chips */}
            <div className="flex flex-wrap items-center gap-2 text-[11px] font-bold text-black mb-5">
              <span>Quick test:</span>
              {['NK-849201', 'NK-512094', ...savedOrders.slice(0, 2).map((o) => o.orderId)].map(
                (id) => (
                  <button
                    key={id}
                    type="button"
                    onClick={() => {
                      setTrackingInput(id);
                      handleTrackOrder(id);
                    }}
                    className="px-2.5 py-1 rounded-lg bg-[#fed828] hover:bg-blue-700 hover:text-white text-black border border-blue-900 font-mono font-black transition-colors cursor-pointer"
                  >
                    {id}
                  </button>
                )
              )}
            </div>

            {trackingError && (
              <div className="p-3.5 rounded-xl bg-red-50 border border-red-600 text-xs font-bold text-red-600 mb-4">
                {trackingError}
              </div>
            )}

            {trackedResult && (
              <div className="rounded-2xl bg-blue-50/70 border-2 border-blue-800/30 p-4 space-y-3">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <span className="text-[11px] font-mono font-black text-red-600 block">
                      {trackedResult.orderId}
                    </span>
                    <h4 className="text-sm font-black text-black">
                      {trackedResult.itemSummary}
                    </h4>
                    <p className="text-[11px] font-bold text-black mt-0.5 flex items-center gap-1">
                      <MapPin className="w-3 h-3 text-red-600" />
                      <span>
                        {trackedResult.customerName} · {trackedResult.city}
                      </span>
                    </p>
                  </div>
                  <span className="text-[10px] font-mono font-black text-black shrink-0">
                    {trackedResult.updatedAt}
                  </span>
                </div>

                {/* Progress Steps */}
                <div className="grid grid-cols-4 gap-1.5 pt-2">
                  {TRACKING_STEPS.map((step, idx) => {
                    const completed = idx <= trackedResult.stageIndex;
                    return (
                      <div key={step} className="space-y-1">
                        <div
                          className={`h-1.5 rounded-full ${
                            completed ? 'bg-blue-700' : 'bg-blue-200'
                          }`}
                        />
                        <span
                          className={`text-[10px] leading-tight block font-black ${
                            completed ? 'text-black' : 'text-black/45'
                          }`}
                        >
                          {step}
                        </span>
                      </div>
                    );
                  })}
                </div>

                <div className="pt-2 border-t border-blue-900/15 flex items-center justify-between text-[11px] font-black">
                  <span className="text-red-600 flex items-center gap-1">
                    <Truck className="w-3.5 h-3.5 text-red-600" />
                    <span>{trackedResult.statusLabel}</span>
                  </span>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Right 7 Cols: Verified Customer Reviews */}
        <div className="lg:col-span-7 bg-white rounded-3xl p-6 sm:p-8 border-2 border-blue-800/30 shadow-xl flex flex-col justify-between">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
              <div>
                <span className="text-xs font-mono font-black uppercase tracking-wider text-red-600 block">
                  Verified Customer Feedback
                </span>
                <h3 className="text-2xl font-black text-black font-display">
                  Rated 4.9 / 5.0 Across 2,480+ Orders
                </h3>
              </div>

              <div className="flex items-center gap-1.5 bg-[#fed828] border-2 border-blue-900 px-3.5 py-2 rounded-xl">
                <div className="flex items-center gap-0.5">
                  {[1, 2, 3, 4, 5].map((n) => (
                    <Star
                      key={n}
                      className="w-4 h-4 fill-red-600 text-red-600"
                    />
                  ))}
                </div>
                <span className="text-xs font-black text-black tabular-nums ml-1">
                  99.4% Positive
                </span>
              </div>
            </div>

            <div className="space-y-4">
              {VERIFIED_REVIEWS.map((rev) => (
                <article
                  key={rev.name}
                  className="p-4 rounded-2xl bg-amber-50/70 border border-blue-800/20 space-y-2"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-red-600 shrink-0" />
                      <span className="text-sm font-black text-black">
                        {rev.name}
                      </span>
                      <span className="text-xs font-bold text-black/80">
                        · {rev.city}
                      </span>
                    </div>
                    <span className="text-[11px] font-bold text-black/75">
                      {rev.date}
                    </span>
                  </div>

                  <p className="text-xs sm:text-sm font-bold text-black leading-relaxed">
                    &quot;{rev.quote}&quot;
                  </p>

                  <div className="flex items-center justify-between text-[11px] font-black pt-1">
                    <span className="text-red-600">{rev.product}</span>
                    <span className="text-black tabular-nums">5.0 ★ Verified</span>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
