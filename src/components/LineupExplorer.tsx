import React, { useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, ArrowRight } from 'lucide-react';
import { LINEUP_2026 } from '../data/iphones';
import type { LineupModel } from '../data/iphones';
import { DeviceIllustration } from './DeviceIllustration';

interface LineupExplorerProps {
  onConfigureModel: (model: LineupModel, finishId: string) => void;
  onCompareModel: (modelId: string) => void;
  highlightedModelId?: string | null;
}

export const LineupExplorer: React.FC<LineupExplorerProps> = ({
  onConfigureModel,
  onCompareModel,
  highlightedModelId,
}) => {
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const [selectedFinishes, setSelectedFinishes] = useState<Record<string, number>>(() => {
    const initial: Record<string, number> = {};
    LINEUP_2026.forEach((m) => {
      initial[m.id] = 0;
    });
    return initial;
  });
  const [duoUnfolded, setDuoUnfolded] = useState(true);

  const scrollByCard = (direction: 'left' | 'right') => {
    if (!scrollRef.current) return;
    const delta = direction === 'left' ? -380 : 380;
    scrollRef.current.scrollBy({ left: delta, behavior: 'smooth' });
  };

  return (
    <section id="lineup" className="bg-[#F5F5F7] py-20 sm:py-24">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-medium tracking-wide text-[#6E6E73]">
              2026 Hardware Lineup
            </p>
            <h2 className="mt-1.5 font-display text-[clamp(2rem,3.5vw,3rem)] font-bold tracking-[-0.025em] text-[#1D1D1F] text-balance">
              Explore the lineup.
            </h2>
          </div>

          <div className="flex items-center gap-2 self-start sm:self-auto">
            <button
              type="button"
              onClick={() => scrollByCard('left')}
              aria-label="Scroll lineup left"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-black/10 bg-white text-[#1D1D1F] transition-colors hover:bg-black/[0.04] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0071E3]"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={() => scrollByCard('right')}
              aria-label="Scroll lineup right"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-black/10 bg-white text-[#1D1D1F] transition-colors hover:bg-black/[0.04] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0071E3]"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Horizontal Interactive Product Showcase */}
        <div
          ref={scrollRef}
          className="no-scrollbar mt-10 flex gap-6 overflow-x-auto pb-4 snap-x snap-mandatory"
        >
          {LINEUP_2026.map((model) => {
            const finishIdx = selectedFinishes[model.id] ?? 0;
            const activeFinish = model.finishes[finishIdx] || model.finishes[0];
            const isHighlighted = highlightedModelId === model.id;

            return (
              <article
                key={model.id}
                className={`flex w-[320px] shrink-0 snap-start flex-col justify-between rounded-3xl bg-white p-7 transition-transform duration-200 hover:-translate-y-0.5 sm:w-[360px] ${
                  isHighlighted
                    ? 'ring-2 ring-[#0071E3]'
                    : 'border border-black/[0.06]'
                }`}
              >
                <div>
                  {/* Device Preview Stage */}
                  <div className="relative flex h-56 items-center justify-center rounded-2xl bg-[#F5F5F7] p-4">
                    <DeviceIllustration
                      formFactor={model.formFactor}
                      hex={activeFinish.hex}
                      frameHex={activeFinish.frameHex}
                      accentHex={activeFinish.accentHex}
                      unfolded={model.id === 'iphone-duo' ? duoUnfolded : true}
                      size="md"
                    />
                    {model.id === 'iphone-duo' && (
                      <button
                        type="button"
                        onClick={() => setDuoUnfolded((p) => !p)}
                        className="absolute bottom-3 right-3 rounded-full border border-black/10 bg-white/90 px-2.5 py-1 text-[11px] font-medium text-[#1D1D1F] backdrop-blur-sm transition-colors hover:bg-white cursor-pointer"
                      >
                        {duoUnfolded ? 'View Folded' : 'View Unfolded'}
                      </button>
                    )}
                  </div>

                  {/* Finish Swatches */}
                  <div className="mt-5 flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      {model.finishes.map((finish, idx) => {
                        const active = finishIdx === idx;
                        return (
                          <button
                            key={finish.id}
                            type="button"
                            onClick={() =>
                              setSelectedFinishes((prev) => ({
                                ...prev,
                                [model.id]: idx,
                              }))
                            }
                            aria-label={`${model.name} in ${finish.name}`}
                            aria-pressed={active}
                            className={`h-5 w-5 rounded-full border border-black/15 transition-transform duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0071E3] ${
                              active
                                ? 'ring-2 ring-[#0071E3] ring-offset-2 scale-110'
                                : 'hover:scale-105'
                            }`}
                            style={{ backgroundColor: finish.hex }}
                          />
                        );
                      })}
                    </div>
                    <span className="text-xs font-medium text-[#6E6E73]">
                      {activeFinish.name}
                    </span>
                  </div>

                  {/* Title & Tagline */}
                  <h3 className="mt-4 font-display text-2xl font-bold tracking-tight text-[#1D1D1F]">
                    {model.name}
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-[#6E6E73]">
                    {model.tagline}
                  </p>

                  {/* Pricing */}
                  <div className="mt-4 border-t border-black/[0.06] pt-4">
                    <p className="text-base font-semibold text-[#1D1D1F] tabular-nums">
                      From ${model.startingPrice.toLocaleString()}
                      {model.carrierDiscountEligible ? '*' : ''}
                    </p>
                    {model.monthlyPrice && (
                      <p className="text-xs text-[#6E6E73] tabular-nums">
                        or ${model.monthlyPrice.toFixed(2)}/mo. for 24 mo. before trade-in
                      </p>
                    )}
                    {model.carrierDiscountEligible && (
                      <p className="mt-0.5 text-[11px] text-[#6E6E73]">
                        *Includes $30 carrier activation discount (+$30 unlocked)
                      </p>
                    )}
                  </div>

                  {/* Key Specs */}
                  <ul className="mt-4 space-y-1.5 text-xs text-[#424245]">
                    <li className="flex items-baseline justify-between gap-2">
                      <span className="text-[#6E6E73]">Display</span>
                      <span className="font-medium text-right">{model.displaySize}</span>
                    </li>
                    <li className="flex items-baseline justify-between gap-2">
                      <span className="text-[#6E6E73]">Chip</span>
                      <span className="font-medium text-right">{model.chip}</span>
                    </li>
                    <li className="flex items-baseline justify-between gap-2">
                      <span className="text-[#6E6E73]">Camera</span>
                      <span className="font-medium text-right truncate max-w-[190px]" title={model.camera}>
                        {model.camera}
                      </span>
                    </li>
                    <li className="flex items-baseline justify-between gap-2">
                      <span className="text-[#6E6E73]">Battery</span>
                      <span className="font-medium text-right tabular-nums">{model.battery}</span>
                    </li>
                  </ul>
                </div>

                {/* Card Actions */}
                <div className="mt-6 flex items-center justify-between gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => onConfigureModel(model, activeFinish.id)}
                    className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full bg-[#0071E3] px-4 py-2 text-xs font-medium text-white transition-colors duration-150 hover:bg-[#0077ED] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0071E3] whitespace-nowrap cursor-pointer"
                  >
                    {model.id === 'iphone-18-pro' || model.id === 'iphone-duo'
                      ? 'Pre-order'
                      : 'Configure'}
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      onCompareModel(
                        model.id === 'iphone-18-pro' ? 'iphone-18-pro-only' : model.id
                      )
                    }
                    className="rounded-full px-3 py-2 text-xs font-medium text-[#0071E3] transition-colors hover:bg-[#0071E3]/10 whitespace-nowrap cursor-pointer"
                  >
                    Compare
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
