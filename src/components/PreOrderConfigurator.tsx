import React, { useEffect, useMemo, useState } from 'react';
import { Check, ShoppingBag, ShieldCheck } from 'lucide-react';
import {
  CARRIERS,
  CONFIGURABLE_MODELS,
  TRADE_IN_OPTIONS,
  type CarrierOption,
  type ConfigurableModel,
  type ConfigurableModelId,
  type PaymentPlan,
  type StorageOption,
} from '../data/iphones';
import { DeviceIllustration } from './DeviceIllustration';

export interface ConfiguredOrderItem {
  cartId: string;
  modelId: string;
  modelName: string;
  finishName: string;
  finishHex: string;
  formFactor: ConfigurableModel['formFactor'];
  storage: string;
  tradeInLabel: string;
  tradeInCredit: number;
  carrierName: string;
  paymentPlan: PaymentPlan;
  listPrice: number;
  netTotal: number;
  monthlyPayment: number;
  quantity: number;
}

interface PreOrderConfiguratorProps {
  selectedModelId: ConfigurableModelId;
  selectedFinishId: string;
  onSelectModel: (id: ConfigurableModelId) => void;
  onSelectFinish: (finishId: string) => void;
  onAddToBag: (item: ConfiguredOrderItem) => void;
}

export const PreOrderConfigurator: React.FC<PreOrderConfiguratorProps> = ({
  selectedModelId,
  selectedFinishId,
  onSelectModel,
  onSelectFinish,
  onAddToBag,
}) => {
  const activeModel = useMemo(
    () =>
      CONFIGURABLE_MODELS.find((m) => m.id === selectedModelId) ||
      CONFIGURABLE_MODELS[0],
    [selectedModelId]
  );

  const [storage, setStorage] = useState<StorageOption['capacity']>(
    activeModel.storageOptions[0].capacity
  );
  const [tradeInId, setTradeInId] = useState<string>('none');
  const [carrierId, setCarrierId] = useState<CarrierOption['id']>('unlocked');
  const [paymentPlan, setPaymentPlan] = useState<PaymentPlan>('installments');
  const [duoUnfolded, setDuoUnfolded] = useState<boolean>(true);
  const [justAdded, setJustAdded] = useState<boolean>(false);
  const [showOtherModels, setShowOtherModels] = useState<boolean>(
    activeModel.tierGroup === 'lineup'
  );

  // Sync valid storage & expand secondary lineup list whenever a lineup model is jumped to
  useEffect(() => {
    const valid = activeModel.storageOptions.some((s) => s.capacity === storage);
    if (!valid) {
      setStorage(activeModel.storageOptions[0].capacity);
    }
    if (activeModel.tierGroup === 'lineup') {
      setShowOtherModels(true);
    }
  }, [activeModel, storage]);

  const activeFinish = useMemo(
    () =>
      activeModel.finishes.find((f) => f.id === selectedFinishId) ||
      activeModel.finishes[0],
    [activeModel, selectedFinishId]
  );

  const activeStorage = useMemo(
    () =>
      activeModel.storageOptions.find((s) => s.capacity === storage) ||
      activeModel.storageOptions[0],
    [activeModel, storage]
  );

  const activeTradeIn = useMemo(
    () =>
      TRADE_IN_OPTIONS.find((t) => t.id === tradeInId) || TRADE_IN_OPTIONS[0],
    [tradeInId]
  );

  const activeCarrier = useMemo(
    () => CARRIERS.find((c) => c.id === carrierId) || CARRIERS[0],
    [carrierId]
  );

  const carrierUnlockedFee =
    activeModel.unlockedCarrierDelta && carrierId === 'unlocked'
      ? activeModel.unlockedCarrierDelta
      : 0;

  const listPrice =
    activeModel.basePrice + activeStorage.priceDelta + carrierUnlockedFee;
  const netTotal = Math.max(listPrice - activeTradeIn.credit, 0);
  const monthlyPayment =
    paymentPlan === 'upgrade-lease'
      ? Number(((netTotal * 0.72) / 24).toFixed(2))
      : Number((netTotal / 24).toFixed(2));

  const visibleModels = showOtherModels
    ? CONFIGURABLE_MODELS
    : CONFIGURABLE_MODELS.filter((m) => m.tierGroup === 'flagship');

  const handleAdd = () => {
    onAddToBag({
      cartId: `${activeModel.id}-${activeFinish.id}-${activeStorage.capacity}-${activeTradeIn.id}-${activeCarrier.id}-${paymentPlan}`,
      modelId: activeModel.id,
      modelName: activeModel.name,
      finishName: activeFinish.name,
      finishHex: activeFinish.hex,
      formFactor: activeModel.formFactor,
      storage: activeStorage.capacity,
      tradeInLabel: activeTradeIn.label,
      tradeInCredit: activeTradeIn.credit,
      carrierName: activeCarrier.name,
      paymentPlan,
      listPrice,
      netTotal,
      monthlyPayment,
      quantity: 1,
    });
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1800);
  };

  return (
    <section id="preorder" className="bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="border-b border-black/[0.08] pb-8">
          <p className="text-xs font-medium tracking-wide text-[#0071E3]">
            Apple Store Configurator · Official US Retail Pricing
          </p>
          <div className="mt-2 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <h2 className="font-display text-[clamp(2rem,3.5vw,3rem)] font-bold tracking-[-0.025em] text-[#1D1D1F] text-balance">
              Buy {activeModel.name}.
            </h2>
            <p className="text-sm font-medium text-[#1D1D1F] tabular-nums">
              From ${netTotal.toLocaleString()} or ${monthlyPayment.toFixed(2)}/mo. for 24 mo.
            </p>
          </div>
        </div>

        <div className="mt-10 grid items-start gap-10 lg:grid-cols-12">
          {/* Left Sticky Hardware Preview */}
          <div className="lg:sticky lg:top-20 lg:col-span-6">
            <div className="relative flex min-h-[400px] flex-col items-center justify-center rounded-3xl bg-[#F5F5F7] p-8 sm:min-h-[480px]">
              <DeviceIllustration
                formFactor={activeModel.formFactor}
                hex={activeFinish.hex}
                frameHex={activeFinish.frameHex}
                accentHex={activeFinish.accentHex}
                unfolded={activeModel.id === 'iphone-duo' ? duoUnfolded : true}
                size="lg"
              />

              {activeModel.id === 'iphone-duo' && (
                <div className="mt-6 inline-flex items-center gap-1 rounded-full bg-white p-1 shadow-sm">
                  <button
                    type="button"
                    onClick={() => setDuoUnfolded(true)}
                    className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                      duoUnfolded
                        ? 'bg-[#1D1D1F] text-white'
                        : 'text-[#6E6E73] hover:text-[#1D1D1F]'
                    }`}
                  >
                    Unfolded 7.9&quot;
                  </button>
                  <button
                    type="button"
                    onClick={() => setDuoUnfolded(false)}
                    className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                      !duoUnfolded
                        ? 'bg-[#1D1D1F] text-white'
                        : 'text-[#6E6E73] hover:text-[#1D1D1F]'
                    }`}
                  >
                    Folded 6.2&quot;
                  </button>
                </div>
              )}

              <div className="mt-6 text-center text-xs text-[#6E6E73]">
                <span className="font-semibold text-[#1D1D1F]">{activeModel.name}</span>
                <span aria-hidden="true"> · </span>
                <span>{activeFinish.name}</span>
                <span aria-hidden="true"> · </span>
                <span className="tabular-nums">{activeStorage.capacity}</span>
              </div>
            </div>
          </div>

          {/* Right 6-Step Configurator */}
          <div className="space-y-10 lg:col-span-6">
            {/* Step 1: Model */}
            <div>
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="font-display text-lg font-bold text-[#1D1D1F]">
                  1. Model. <span className="font-normal text-[#6E6E73]">Which iPhone is right for you?</span>
                </h3>
                <button
                  type="button"
                  onClick={() => setShowOtherModels((prev) => !prev)}
                  className="text-xs font-medium text-[#0071E3] hover:underline cursor-pointer"
                >
                  {showOtherModels ? 'Show 2026 Flagships only' : 'Show all 7 Apple.com models'}
                </button>
              </div>
              <div className="mt-4 space-y-3">
                {visibleModels.map((model) => {
                  const selected = model.id === activeModel.id;
                  return (
                    <button
                      key={model.id}
                      type="button"
                      onClick={() => {
                        onSelectModel(model.id);
                        onSelectFinish(model.finishes[0].id);
                      }}
                      className={`flex w-full items-center justify-between gap-4 rounded-2xl border p-4 text-left transition-all duration-150 cursor-pointer ${
                        selected
                          ? 'border-[#0071E3] ring-1 ring-[#0071E3] bg-[#0071E3]/[0.03]'
                          : 'border-black/15 hover:border-black/35 bg-white'
                      }`}
                    >
                      <div>
                        <p className="font-display text-base font-semibold text-[#1D1D1F]">
                          {model.name}
                        </p>
                        <p className="mt-0.5 text-xs text-[#6E6E73]">
                          {model.subtitle}
                        </p>
                      </div>
                      <p className="text-sm font-semibold text-[#1D1D1F] tabular-nums shrink-0">
                        From ${model.basePrice.toLocaleString()}
                        {model.unlockedCarrierDelta ? '*' : ''}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 2: Finish */}
            <div>
              <h3 className="font-display text-lg font-bold text-[#1D1D1F]">
                2. Finish. <span className="font-normal text-[#6E6E73]">Pick your favorite.</span>
              </h3>
              <p className="mt-2 text-sm font-medium text-[#1D1D1F]">
                Color — {activeFinish.name}
              </p>
              <div className="mt-3 flex flex-wrap items-center gap-3">
                {activeModel.finishes.map((finish) => {
                  const selected = finish.id === activeFinish.id;
                  return (
                    <button
                      key={finish.id}
                      type="button"
                      onClick={() => onSelectFinish(finish.id)}
                      aria-label={`Finish ${finish.name}`}
                      aria-pressed={selected}
                      className={`flex items-center gap-2.5 rounded-full border px-3.5 py-2 text-xs font-medium transition-all duration-150 cursor-pointer ${
                        selected
                          ? 'border-[#0071E3] ring-1 ring-[#0071E3] bg-[#0071E3]/[0.04] text-[#1D1D1F]'
                          : 'border-black/15 text-[#424245] hover:border-black/35'
                      }`}
                    >
                      <span
                        className="h-4 w-4 rounded-full border border-black/15"
                        style={{ backgroundColor: finish.hex }}
                      />
                      <span>{finish.name}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 3: Storage */}
            <div>
              <h3 className="font-display text-lg font-bold text-[#1D1D1F]">
                3. Storage. <span className="font-normal text-[#6E6E73]">How much space do you need?</span>
              </h3>
              <div className="mt-4 grid grid-cols-2 gap-3">
                {activeModel.storageOptions.map((option) => {
                  const selected = option.capacity === activeStorage.capacity;
                  const optionTotal =
                    activeModel.basePrice + option.priceDelta + carrierUnlockedFee;
                  return (
                    <button
                      key={option.capacity}
                      type="button"
                      onClick={() => setStorage(option.capacity)}
                      className={`flex flex-col justify-between rounded-2xl border p-4 text-left transition-all duration-150 cursor-pointer ${
                        selected
                          ? 'border-[#0071E3] ring-1 ring-[#0071E3] bg-[#0071E3]/[0.03]'
                          : 'border-black/15 hover:border-black/35 bg-white'
                      }`}
                    >
                      <div className="flex items-baseline justify-between gap-2">
                        <span className="font-display text-base font-bold text-[#1D1D1F] tabular-nums">
                          {option.capacity}
                        </span>
                        <span className="text-xs font-semibold text-[#1D1D1F] tabular-nums">
                          ${optionTotal.toLocaleString()}
                        </span>
                      </div>
                      <span className="mt-1.5 text-[11px] leading-snug text-[#6E6E73]">
                        {option.note}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 4: Apple Trade-In */}
            <div>
              <h3 className="font-display text-lg font-bold text-[#1D1D1F]">
                4. Apple Trade In. <span className="font-normal text-[#6E6E73]">Get instant credit toward your order.</span>
              </h3>
              <div className="mt-4">
                <label htmlFor="tradein-select" className="sr-only">
                  Select an iPhone to trade in
                </label>
                <select
                  id="tradein-select"
                  value={tradeInId}
                  onChange={(e) => setTradeInId(e.target.value)}
                  className="w-full rounded-2xl border border-black/15 bg-white px-4 py-3.5 text-sm font-medium text-[#1D1D1F] focus:border-[#0071E3] focus:outline-none focus:ring-2 focus:ring-[#0071E3]/20 cursor-pointer"
                >
                  {TRADE_IN_OPTIONS.map((t) => (
                    <option key={t.id} value={t.id}>
                      {t.credit > 0
                        ? `${t.label} — Save $${t.credit}`
                        : 'No trade-in'}
                    </option>
                  ))}
                </select>
                {activeTradeIn.credit > 0 && (
                  <p className="mt-2 text-xs font-medium text-[#0071E3] tabular-nums">
                    Estimated ${activeTradeIn.credit} instant credit applied for {activeTradeIn.label}.
                  </p>
                )}
              </div>
            </div>

            {/* Step 5: Payment & Carrier */}
            <div className="space-y-6">
              <div>
                <h3 className="font-display text-lg font-bold text-[#1D1D1F]">
                  5. Payment &amp; Connectivity. <span className="font-normal text-[#6E6E73]">Choose how you pay and connect.</span>
                </h3>
                <div className="mt-4 grid gap-3 sm:grid-cols-3">
                  {[
                    {
                      id: 'one-time' as PaymentPlan,
                      title: 'One-Time',
                      sub: `$${netTotal.toLocaleString()} total`,
                    },
                    {
                      id: 'installments' as PaymentPlan,
                      title: '24-Mo. 0% APR',
                      sub: `$${(netTotal / 24).toFixed(2)}/mo.`,
                    },
                    {
                      id: 'upgrade-lease' as PaymentPlan,
                      title: 'Upgrade Lease',
                      sub: `$${((netTotal * 0.72) / 24).toFixed(2)}/mo.`,
                    },
                  ].map((plan) => {
                    const selected = paymentPlan === plan.id;
                    return (
                      <button
                        key={plan.id}
                        type="button"
                        onClick={() => setPaymentPlan(plan.id)}
                        className={`rounded-2xl border p-3.5 text-left transition-all duration-150 cursor-pointer ${
                          selected
                            ? 'border-[#0071E3] ring-1 ring-[#0071E3] bg-[#0071E3]/[0.03]'
                            : 'border-black/15 hover:border-black/35'
                        }`}
                      >
                        <p className="text-xs font-semibold text-[#1D1D1F]">
                          {plan.title}
                        </p>
                        <p className="mt-1 text-xs text-[#6E6E73] tabular-nums">
                          {plan.sub}
                        </p>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between gap-2">
                  <p className="text-xs font-semibold text-[#6E6E73]">Carrier</p>
                  {activeModel.unlockedCarrierDelta && (
                    <p className="text-[11px] text-[#6E6E73]">
                      Apple.com applies +$30 for unlocked / connect later on {activeModel.name}
                    </p>
                  )}
                </div>
                <div className="mt-2.5 grid grid-cols-2 gap-2.5">
                  {CARRIERS.map((carrier) => {
                    const selected = carrier.id === carrierId;
                    const showsExtra =
                      activeModel.unlockedCarrierDelta && carrier.id === 'unlocked';
                    return (
                      <button
                        key={carrier.id}
                        type="button"
                        onClick={() => setCarrierId(carrier.id)}
                        className={`rounded-2xl border p-3 text-left transition-all duration-150 cursor-pointer ${
                          selected
                            ? 'border-[#0071E3] ring-1 ring-[#0071E3] bg-[#0071E3]/[0.03]'
                            : 'border-black/15 hover:border-black/35'
                        }`}
                      >
                        <p className="text-xs font-semibold text-[#1D1D1F]">
                          {carrier.name}
                          {showsExtra ? ' (+$30)' : ''}
                        </p>
                        <p className="mt-0.5 text-[11px] text-[#6E6E73]">
                          {carrier.detail}
                        </p>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Step 6: Summary & Add to Bag */}
            <div className="rounded-3xl bg-[#F5F5F7] p-6">
              <h3 className="font-display text-lg font-bold text-[#1D1D1F]">
                6. Your Order Summary
              </h3>
              <div className="mt-4 space-y-2 border-b border-black/[0.08] pb-4 text-sm">
                <div className="flex justify-between gap-4">
                  <span className="text-[#424245]">
                    {activeModel.name} · {activeFinish.name} · {activeStorage.capacity}
                  </span>
                  <span className="font-medium text-[#1D1D1F] tabular-nums">
                    ${listPrice.toLocaleString()}
                  </span>
                </div>
                {carrierUnlockedFee > 0 && (
                  <div className="flex justify-between gap-4 text-xs text-[#6E6E73]">
                    <span>Includes Unlocked (Connect Later) fee</span>
                    <span className="tabular-nums">+$30</span>
                  </div>
                )}
                {activeTradeIn.credit > 0 && (
                  <div className="flex justify-between gap-4 text-[#0071E3]">
                    <span>Trade-In Credit ({activeTradeIn.label})</span>
                    <span className="font-medium tabular-nums">
                      -${activeTradeIn.credit.toLocaleString()}
                    </span>
                  </div>
                )}
                <div className="flex justify-between gap-4 text-xs text-[#6E6E73]">
                  <span>Connectivity</span>
                  <span>{activeCarrier.name}</span>
                </div>
              </div>

              <div className="mt-4 flex items-baseline justify-between gap-4">
                <span className="text-sm font-semibold text-[#1D1D1F]">
                  {paymentPlan === 'one-time' ? 'Total Due Today' : 'Estimated Payment'}
                </span>
                <div className="text-right">
                  <p className="font-display text-2xl font-bold text-[#1D1D1F] tabular-nums">
                    {paymentPlan === 'one-time'
                      ? `$${netTotal.toLocaleString()}`
                      : `$${monthlyPayment.toFixed(2)}/mo.`}
                  </p>
                  {paymentPlan !== 'one-time' && (
                    <p className="text-xs text-[#6E6E73] tabular-nums">
                      24 months · ${netTotal.toLocaleString()} total after trade-in
                    </p>
                  )}
                </div>
              </div>

              <button
                type="button"
                onClick={handleAdd}
                className="mt-6 flex w-full items-center justify-center gap-2 rounded-full bg-[#0071E3] px-6 py-3.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#0077ED] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0071E3] focus-visible:ring-offset-2 cursor-pointer"
              >
                {justAdded ? (
                  <>
                    <Check className="h-4 w-4" />
                    Added to Bag
                  </>
                ) : (
                  <>
                    <ShoppingBag className="h-4 w-4" />
                    Add to Bag
                  </>
                )}
              </button>

              <p className="mt-3 flex items-center justify-center gap-1.5 text-xs text-[#6E6E73]">
                <ShieldCheck className="h-3.5 w-3.5 text-[#0071E3]" />
                Free delivery or Apple Store pickup · Apple.com US retail pricing
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
