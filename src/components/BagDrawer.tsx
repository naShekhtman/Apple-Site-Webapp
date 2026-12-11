import React, { useState } from 'react';
import { X, Minus, Plus, Trash2, CheckCircle2, Truck, Store, ArrowLeft } from 'lucide-react';
import type { ConfiguredOrderItem } from './PreOrderConfigurator';
import { DeviceIllustration } from './DeviceIllustration';

interface BagDrawerProps {
  isOpen: boolean;
  items: ConfiguredOrderItem[];
  onClose: () => void;
  onUpdateQuantity: (cartId: string, delta: number) => void;
  onRemoveItem: (cartId: string) => void;
  onClearBag: () => void;
}

interface OrderReceipt {
  orderNumber: string;
  placedAt: string;
  fulfillment: 'delivery' | 'pickup';
  customerName: string;
  customerEmail: string;
  destination: string;
  deliveryWindow: string;
  items: ConfiguredOrderItem[];
  totalDue: number;
}

const STORE_LOCATIONS = [
  'Apple Fifth Avenue — New York, NY',
  'Apple Union Square — San Francisco, CA',
  'Apple Tower Theatre — Los Angeles, CA',
  'Apple Michigan Avenue — Chicago, IL',
];

export const BagDrawer: React.FC<BagDrawerProps> = ({
  isOpen,
  items,
  onClose,
  onUpdateQuantity,
  onRemoveItem,
  onClearBag,
}) => {
  const [step, setStep] = useState<'bag' | 'checkout' | 'receipt'>('bag');
  const [fulfillment, setFulfillment] = useState<'delivery' | 'pickup'>('delivery');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [address, setAddress] = useState('');
  const [pickupStore, setPickupStore] = useState(STORE_LOCATIONS[0]);
  const [formError, setFormError] = useState<string | null>(null);
  const [receipt, setReceipt] = useState<OrderReceipt | null>(null);

  if (!isOpen) return null;

  const totalOrderAmount = items.reduce(
    (sum, item) => sum + item.netTotal * item.quantity,
    0
  );
  const totalSavings = items.reduce(
    (sum, item) => sum + item.tradeInCredit * item.quantity,
    0
  );

  const handleSubmitOrder = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);

    if (!fullName.trim()) {
      setFormError('Please enter your full name.');
      return;
    }
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setFormError('Please enter a valid email address for your receipt.');
      return;
    }
    if (fulfillment === 'delivery' && address.trim().length < 8) {
      setFormError('Please enter a complete shipping address.');
      return;
    }

    const orderNum = `APL-2026-${Math.floor(100000 + Math.random() * 900000)}`;
    const nowStr = new Date().toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });

    setReceipt({
      orderNumber: orderNum,
      placedAt: nowStr,
      fulfillment,
      customerName: fullName.trim(),
      customerEmail: email.trim(),
      destination:
        fulfillment === 'delivery' ? address.trim() : pickupStore,
      deliveryWindow:
        fulfillment === 'delivery'
          ? 'Estimated Delivery: Sept 18 – Sept 22, 2026'
          : 'Ready for Pickup: Sept 18, 2026 · 10:00 AM',
      items: [...items],
      totalDue: totalOrderAmount,
    });
    onClearBag();
    setStep('receipt');
  };

  const handleResetAndClose = () => {
    setStep('bag');
    setReceipt(null);
    setFormError(null);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/40 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="Shopping Bag"
    >
      <div className="flex h-full w-full max-w-lg flex-col bg-white shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-black/[0.08] px-6 py-4">
          <div className="flex items-center gap-2">
            {step === 'checkout' && (
              <button
                type="button"
                onClick={() => setStep('bag')}
                className="rounded-full p-1 text-[#6E6E73] hover:bg-black/[0.05] hover:text-[#1D1D1F] cursor-pointer"
                aria-label="Back to bag"
              >
                <ArrowLeft className="h-4 w-4" />
              </button>
            )}
            <h2 className="font-display text-lg font-bold text-[#1D1D1F]">
              {step === 'bag'
                ? 'Your Bag'
                : step === 'checkout'
                  ? 'Pre-Order Checkout'
                  : 'Pre-Order Confirmed'}
            </h2>
          </div>

          <button
            type="button"
            onClick={handleResetAndClose}
            className="flex h-8 w-8 items-center justify-center rounded-full text-[#6E6E73] transition-colors hover:bg-black/[0.06] hover:text-[#1D1D1F] cursor-pointer"
            aria-label="Close bag"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-6 py-6">
          {step === 'bag' && (
            <>
              {items.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center py-16 text-center">
                  <p className="font-display text-xl font-bold text-[#1D1D1F]">
                    Your bag is empty.
                  </p>
                  <p className="mt-2 max-w-xs text-sm text-[#6E6E73]">
                    Explore the 2026 lineup or configure iPhone 18 Pro or iPhone Duo to start your pre-order.
                  </p>
                  <a
                    href="#preorder"
                    onClick={onClose}
                    className="mt-6 rounded-full bg-[#0071E3] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#0077ED]"
                  >
                    Configure an iPhone
                  </a>
                </div>
              ) : (
                <div className="space-y-6">
                  {items.map((item) => (
                    <div
                      key={item.cartId}
                      className="flex gap-4 border-b border-black/[0.08] pb-6"
                    >
                      <div className="flex h-24 w-20 shrink-0 items-center justify-center rounded-2xl bg-[#F5F5F7] p-2">
                        <DeviceIllustration
                          formFactor={item.formFactor}
                          hex={item.finishHex}
                          size="sm"
                          className="!h-20"
                        />
                      </div>

                      <div className="flex flex-1 flex-col justify-between">
                        <div>
                          <div className="flex items-start justify-between gap-2">
                            <h3 className="font-display text-base font-bold text-[#1D1D1F]">
                              {item.modelName}
                            </h3>
                            <span className="text-sm font-semibold text-[#1D1D1F] tabular-nums">
                              ${(item.netTotal * item.quantity).toLocaleString()}
                            </span>
                          </div>
                          <p className="mt-0.5 text-xs text-[#6E6E73]">
                            {item.finishName} · {item.storage} · {item.carrierName}
                          </p>
                          {item.tradeInCredit > 0 && (
                            <p className="mt-1 text-xs font-medium text-[#0071E3] tabular-nums">
                              Includes -${item.tradeInCredit} trade-in ({item.tradeInLabel})
                            </p>
                          )}
                        </div>

                        <div className="mt-3 flex items-center justify-between">
                          <div className="inline-flex items-center gap-2 rounded-full border border-black/10 px-2 py-1">
                            <button
                              type="button"
                              onClick={() => onUpdateQuantity(item.cartId, -1)}
                              aria-label="Decrease quantity"
                              className="rounded-full p-0.5 text-[#424245] hover:bg-black/[0.06] cursor-pointer"
                            >
                              <Minus className="h-3.5 w-3.5" />
                            </button>
                            <span className="min-w-[1.25rem] text-center text-xs font-semibold tabular-nums">
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() => onUpdateQuantity(item.cartId, 1)}
                              aria-label="Increase quantity"
                              className="rounded-full p-0.5 text-[#424245] hover:bg-black/[0.06] cursor-pointer"
                            >
                              <Plus className="h-3.5 w-3.5" />
                            </button>
                          </div>

                          <button
                            type="button"
                            onClick={() => onRemoveItem(item.cartId)}
                            className="inline-flex items-center gap-1 text-xs text-[#6E6E73] hover:text-red-600 cursor-pointer"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                            Remove
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </>
          )}

          {step === 'checkout' && (
            <form id="preorder-checkout-form" onSubmit={handleSubmitOrder} className="space-y-6">
              <div>
                <p className="text-xs font-semibold text-[#6E6E73]">
                  How would you like to receive your order?
                </p>
                <div className="mt-3 grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setFulfillment('delivery')}
                    className={`flex flex-col items-start gap-1.5 rounded-2xl border p-4 text-left transition-all cursor-pointer ${
                      fulfillment === 'delivery'
                        ? 'border-[#0071E3] ring-1 ring-[#0071E3] bg-[#0071E3]/[0.03]'
                        : 'border-black/15'
                    }`}
                  >
                    <Truck className="h-4 w-4 text-[#0071E3]" />
                    <span className="text-xs font-semibold text-[#1D1D1F]">
                      Standard Delivery
                    </span>
                    <span className="text-[11px] text-[#6E6E73]">
                      Free · Sept 18–22
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setFulfillment('pickup')}
                    className={`flex flex-col items-start gap-1.5 rounded-2xl border p-4 text-left transition-all cursor-pointer ${
                      fulfillment === 'pickup'
                        ? 'border-[#0071E3] ring-1 ring-[#0071E3] bg-[#0071E3]/[0.03]'
                        : 'border-black/15'
                    }`}
                  >
                    <Store className="h-4 w-4 text-[#0071E3]" />
                    <span className="text-xs font-semibold text-[#1D1D1F]">
                      Apple Store Pickup
                    </span>
                    <span className="text-[11px] text-[#6E6E73]">
                      Ready Sept 18
                    </span>
                  </button>
                </div>
              </div>

              <div className="space-y-4">
                <div>
                  <label htmlFor="checkout-name" className="block text-xs font-medium text-[#424245]">
                    Full Name
                  </label>
                  <input
                    id="checkout-name"
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Alex Morgan"
                    className="mt-1.5 w-full rounded-xl border border-black/15 px-3.5 py-2.5 text-sm text-[#1D1D1F] focus:border-[#0071E3] focus:outline-none focus:ring-2 focus:ring-[#0071E3]/20"
                  />
                </div>

                <div>
                  <label htmlFor="checkout-email" className="block text-xs font-medium text-[#424245]">
                    Email Address
                  </label>
                  <input
                    id="checkout-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="alex@example.com"
                    className="mt-1.5 w-full rounded-xl border border-black/15 px-3.5 py-2.5 text-sm text-[#1D1D1F] focus:border-[#0071E3] focus:outline-none focus:ring-2 focus:ring-[#0071E3]/20"
                  />
                </div>

                {fulfillment === 'delivery' ? (
                  <div>
                    <label htmlFor="checkout-address" className="block text-xs font-medium text-[#424245]">
                      Shipping Address
                    </label>
                    <textarea
                      id="checkout-address"
                      rows={3}
                      required
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      placeholder="1 Infinite Loop, Cupertino, CA 95014"
                      className="mt-1.5 w-full rounded-xl border border-black/15 px-3.5 py-2.5 text-sm text-[#1D1D1F] focus:border-[#0071E3] focus:outline-none focus:ring-2 focus:ring-[#0071E3]/20"
                    />
                  </div>
                ) : (
                  <div>
                    <label htmlFor="checkout-store" className="block text-xs font-medium text-[#424245]">
                      Select Apple Store
                    </label>
                    <select
                      id="checkout-store"
                      value={pickupStore}
                      onChange={(e) => setPickupStore(e.target.value)}
                      className="mt-1.5 w-full rounded-xl border border-black/15 bg-white px-3.5 py-2.5 text-sm text-[#1D1D1F] focus:border-[#0071E3] focus:outline-none focus:ring-2 focus:ring-[#0071E3]/20"
                    >
                      {STORE_LOCATIONS.map((loc) => (
                        <option key={loc} value={loc}>
                          {loc}
                        </option>
                      ))}
                    </select>
                  </div>
                )}
              </div>

              {formError && (
                <p role="alert" className="rounded-xl bg-red-50 px-3.5 py-2.5 text-xs font-medium text-red-700">
                  {formError}
                </p>
              )}

              <div className="rounded-2xl bg-[#F5F5F7] p-4 text-xs">
                <div className="flex justify-between font-semibold text-[#1D1D1F]">
                  <span>Order Total ({items.reduce((a, b) => a + b.quantity, 0)} items)</span>
                  <span className="tabular-nums">${totalOrderAmount.toLocaleString()}</span>
                </div>
                <p className="mt-1 text-[#6E6E73]">
                  Simulated pre-order reservation — no real charge is processed.
                </p>
              </div>
            </form>
          )}

          {step === 'receipt' && receipt && (
            <div className="space-y-6">
              <div className="rounded-3xl bg-[#F5F5F7] p-6">
                <div className="flex items-center gap-2.5 text-[#0071E3]">
                  <CheckCircle2 className="h-6 w-6" />
                  <span className="text-xs font-semibold tracking-wide uppercase">
                    Reservation Confirmed
                  </span>
                </div>
                <h3 className="mt-3 font-display text-2xl font-bold text-[#1D1D1F]">
                  Thank you, {receipt.customerName}.
                </h3>
                <p className="mt-1 text-sm text-[#424245]">
                  Your pre-order confirmation has been issued to{' '}
                  <span className="font-medium text-[#1D1D1F]">{receipt.customerEmail}</span>.
                </p>

                <dl className="mt-5 space-y-2.5 border-t border-black/[0.08] pt-4 text-xs">
                  <div className="flex justify-between gap-4">
                    <dt className="text-[#6E6E73]">Order Number</dt>
                    <dd className="font-mono font-semibold text-[#1D1D1F] tabular-nums">
                      {receipt.orderNumber}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="text-[#6E6E73]">Order Date</dt>
                    <dd className="font-medium text-[#1D1D1F]">{receipt.placedAt}</dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="text-[#6E6E73]">Window</dt>
                    <dd className="font-medium text-[#0071E3] text-right">
                      {receipt.deliveryWindow}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="text-[#6E6E73]">
                      {receipt.fulfillment === 'delivery' ? 'Shipping To' : 'Pickup Store'}
                    </dt>
                    <dd className="font-medium text-[#1D1D1F] text-right max-w-[220px]">
                      {receipt.destination}
                    </dd>
                  </div>
                </dl>
              </div>

              <div>
                <h4 className="text-xs font-semibold text-[#6E6E73]">
                  Itemized Devices
                </h4>
                <div className="mt-3 space-y-3">
                  {receipt.items.map((item) => (
                    <div
                      key={item.cartId}
                      className="flex items-center justify-between rounded-2xl border border-black/[0.08] p-3.5 text-sm"
                    >
                      <div>
                        <p className="font-semibold text-[#1D1D1F]">
                          {item.modelName} × {item.quantity}
                        </p>
                        <p className="text-xs text-[#6E6E73]">
                          {item.finishName} · {item.storage} · {item.carrierName}
                        </p>
                      </div>
                      <span className="font-semibold text-[#1D1D1F] tabular-nums">
                        ${(item.netTotal * item.quantity).toLocaleString()}
                      </span>
                    </div>
                  ))}
                </div>
                <div className="mt-4 flex justify-between border-t border-black/[0.08] pt-4 text-base font-bold text-[#1D1D1F]">
                  <span>Total</span>
                  <span className="tabular-nums">${receipt.totalDue.toLocaleString()}</span>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer Actions */}
        {step === 'bag' && items.length > 0 && (
          <div className="border-t border-black/[0.08] bg-white px-6 py-5">
            <div className="flex justify-between text-sm">
              <span className="text-[#6E6E73]">Subtotal</span>
              <span className="font-bold text-[#1D1D1F] tabular-nums">
                ${totalOrderAmount.toLocaleString()}
              </span>
            </div>
            {totalSavings > 0 && (
              <div className="mt-1 flex justify-between text-xs text-[#0071E3]">
                <span>Trade-In Credit Applied</span>
                <span className="tabular-nums">-${totalSavings.toLocaleString()}</span>
              </div>
            )}
            <button
              type="button"
              onClick={() => setStep('checkout')}
              className="mt-4 w-full rounded-full bg-[#0071E3] py-3 text-sm font-semibold text-white transition-colors hover:bg-[#0077ED] cursor-pointer"
            >
              Proceed to Pre-Order Checkout
            </button>
          </div>
        )}

        {step === 'checkout' && (
          <div className="border-t border-black/[0.08] bg-white px-6 py-5">
            <button
              type="submit"
              form="preorder-checkout-form"
              className="w-full rounded-full bg-[#0071E3] py-3 text-sm font-semibold text-white transition-colors hover:bg-[#0077ED] cursor-pointer"
            >
              Submit Pre-Order
            </button>
          </div>
        )}

        {step === 'receipt' && (
          <div className="border-t border-black/[0.08] bg-white px-6 py-5">
            <button
              type="button"
              onClick={handleResetAndClose}
              className="w-full rounded-full bg-[#1D1D1F] py-3 text-sm font-semibold text-white transition-colors hover:bg-black cursor-pointer"
            >
              Done
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
