import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, ChevronDown } from 'lucide-react';
import { LINEUP_2026 } from '../data/iphones';
import { DeviceIllustration } from './DeviceIllustration';

interface HeroSpotlightProps {
  onPreorderModel: (modelId: 'iphone-18-pro' | 'iphone-18-pro-max' | 'iphone-duo', finishId?: string) => void;
  onLearnMore: (modelId: string) => void;
}

export const HeroSpotlight: React.FC<HeroSpotlightProps> = ({
  onPreorderModel,
  onLearnMore,
}) => {
  const [spotlight, setSpotlight] = useState<'pro' | 'duo'>('pro');
  const [proFinishIndex, setProFinishIndex] = useState(0); // Burgundy default
  const [duoFinishIndex, setDuoFinishIndex] = useState(0); // Night Sky default
  const [duoUnfolded, setDuoUnfolded] = useState(true);
  const [heroImgFailed, setHeroImgFailed] = useState(false);

  const proModel = LINEUP_2026[1];
  const duoModel = LINEUP_2026[0];
  const activeProFinish = proModel.finishes[proFinishIndex];
  const activeDuoFinish = duoModel.finishes[duoFinishIndex];

  const isPro = spotlight === 'pro';

  return (
    <section
      id="top"
      className="relative overflow-hidden bg-black text-white"
    >
      {/* Subtle studio ambient backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_18%,rgba(105,38,56,0.22),transparent_58%)] transition-opacity duration-500"
        style={{ opacity: isPro ? 1 : 0 }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_20%,rgba(46,96,178,0.22),transparent_60%)] transition-opacity duration-500"
        style={{ opacity: isPro ? 0 : 1 }}
      />

      <div className="relative mx-auto max-w-[1200px] px-4 pt-10 pb-16 sm:px-6 sm:pt-14 sm:pb-20 lg:px-8">
        {/* Flagship Switcher */}
        <div className="flex justify-center">
          <div
            role="tablist"
            aria-label="Flagship release spotlight"
            className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-white/[0.06] p-1 backdrop-blur-md"
          >
            <button
              type="button"
              role="tab"
              aria-selected={isPro}
              onClick={() => setSpotlight('pro')}
              className={`rounded-full px-4 py-1.5 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                isPro
                  ? 'bg-white text-black'
                  : 'text-white/75 hover:text-white'
              }`}
            >
              iPhone 18 Pro &amp; Pro Max
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={!isPro}
              onClick={() => setSpotlight('duo')}
              className={`rounded-full px-4 py-1.5 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                !isPro
                  ? 'bg-white text-black'
                  : 'text-white/75 hover:text-white'
              }`}
            >
              iPhone Duo Foldable
            </button>
          </div>
        </div>

        {/* Hero Headline Block */}
        <motion.div
          key={spotlight}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="mt-8 text-center"
        >
          <p className="text-xs font-medium tracking-[0.04em] text-[#A1A1A6]">
            {isPro
              ? '2026 Flagship · A20 Pro 2nm · Apple C2 Modem'
              : '2026 Breakthrough · First Foldable iPhone · Titanium Hinge'}
          </p>
          <h1 className="mx-auto mt-3 max-w-3xl font-display text-[clamp(2.5rem,5.2vw,4.25rem)] font-bold leading-[1.04] tracking-[-0.03em] text-balance text-white">
            {isPro ? 'iPhone 18 Pro.' : 'iPhone Duo.'}
          </h1>
          <p className="mx-auto mt-3 max-w-2xl text-lg font-medium tracking-tight text-[#D2D2D7] sm:text-2xl">
            {isPro
              ? '2nm silicon. Variable aperture optics. Aerospace titanium.'
              : 'Pocketable 6.2-inch cover. Expansive 7.9-inch zero-crease canvas.'}
          </p>

          {/* Unboxed Specs Line */}
          <div className="mt-4 flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1 text-xs text-[#98989D] sm:text-sm">
            {isPro ? (
              <>
                <span>6.3&quot; &amp; 6.9&quot; ProMotion</span>
                <span aria-hidden="true">·</span>
                <span>f/1.4–f/4.0 Variable Aperture</span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">From $1,199</span>
              </>
            ) : (
              <>
                <span>7.9&quot; Inner LTPO OLED</span>
                <span aria-hidden="true">·</span>
                <span>A20 Pro 2nm + C2 Modem</span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">From $1,999</span>
              </>
            )}
          </div>

          {/* Dual CTAs */}
          <div className="mt-7 flex flex-wrap items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => onLearnMore(isPro ? 'iphone-18-pro' : 'iphone-duo')}
              className="inline-flex items-center gap-1.5 rounded-full border border-white/25 px-6 py-2.5 text-sm font-medium text-white transition-colors duration-150 hover:border-white/50 hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0071E3] whitespace-nowrap shrink-0 cursor-pointer"
            >
              Learn more
              <ChevronDown className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() =>
                onPreorderModel(
                  isPro ? 'iphone-18-pro' : 'iphone-duo',
                  isPro ? activeProFinish.id : activeDuoFinish.id
                )
              }
              className="inline-flex items-center gap-1.5 rounded-full bg-[#0071E3] px-6 py-2.5 text-sm font-medium text-white transition-colors duration-150 hover:bg-[#0077ED] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0071E3] focus-visible:ring-offset-2 focus-visible:ring-offset-black whitespace-nowrap shrink-0 cursor-pointer"
            >
              Pre-order
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </motion.div>

        {/* Studio Visual Stage */}
        <div className="mt-10 flex flex-col items-center">
          <div className="relative flex w-full max-w-[920px] items-center justify-center overflow-hidden rounded-3xl border border-white/[0.08] bg-[#070709] min-h-[320px] sm:min-h-[420px]">
            {isPro ? (
              proFinishIndex === 0 && !heroImgFailed ? (
                <div className="relative h-[320px] w-full sm:h-[420px]">
                  <img
                    src="/src/assets/images/hero_iphone_pro_flagship_1797000105679.jpg"
                    alt="iPhone 18 Pro in brushed Burgundy titanium finish"
                    referrerPolicy="no-referrer"
                    onError={() => setHeroImgFailed(true)}
                    className="h-full w-full object-cover object-center"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/25"
                  />
                </div>
              ) : (
                <motion.div
                  key={activeProFinish.id}
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.25 }}
                  className="flex flex-col items-center justify-center py-10"
                >
                  <DeviceIllustration
                    formFactor="pro-18"
                    hex={activeProFinish.hex}
                    frameHex={activeProFinish.frameHex}
                    accentHex={activeProFinish.accentHex}
                    size="lg"
                  />
                </motion.div>
              )
            ) : (
              <motion.div
                key={`${activeDuoFinish.id}-${duoUnfolded}`}
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                className="flex flex-col items-center justify-center py-10"
              >
                <DeviceIllustration
                  formFactor="duo"
                  hex={activeDuoFinish.hex}
                  frameHex={activeDuoFinish.frameHex}
                  accentHex={activeDuoFinish.accentHex}
                  unfolded={duoUnfolded}
                  size="lg"
                />
              </motion.div>
            )}

            {/* Studio Overlay Control Bar */}
            <div className="absolute bottom-4 left-4 right-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-white/10 bg-black/65 px-4 py-2.5 backdrop-blur-md">
              <div className="flex items-center gap-3">
                <span className="text-xs font-medium text-[#D2D2D7]">
                  Finish:{' '}
                  <strong className="font-semibold text-white">
                    {isPro ? activeProFinish.name : activeDuoFinish.name}
                  </strong>
                </span>
                <div className="flex items-center gap-2">
                  {(isPro ? proModel.finishes : duoModel.finishes).map((finish, idx) => {
                    const selected = (isPro ? proFinishIndex : duoFinishIndex) === idx;
                    return (
                      <button
                        key={finish.id}
                        type="button"
                        onClick={() =>
                          isPro ? setProFinishIndex(idx) : setDuoFinishIndex(idx)
                        }
                        aria-label={`Select ${finish.name} finish`}
                        aria-pressed={selected}
                        className={`h-5 w-5 rounded-full transition-transform duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0071E3] ${
                          selected
                            ? 'ring-2 ring-white ring-offset-2 ring-offset-black scale-110'
                            : 'opacity-80 hover:opacity-100 hover:scale-105'
                        }`}
                        style={{ backgroundColor: finish.hex }}
                      />
                    );
                  })}
                </div>
              </div>

              {!isPro ? (
                <div className="flex items-center gap-1 rounded-full bg-white/10 p-0.5">
                  <button
                    type="button"
                    onClick={() => setDuoUnfolded(true)}
                    className={`rounded-full px-3 py-1 text-xs font-medium transition-colors cursor-pointer ${
                      duoUnfolded ? 'bg-white text-black' : 'text-white/75 hover:text-white'
                    }`}
                  >
                    Unfolded 7.9&quot;
                  </button>
                  <button
                    type="button"
                    onClick={() => setDuoUnfolded(false)}
                    className={`rounded-full px-3 py-1 text-xs font-medium transition-colors cursor-pointer ${
                      !duoUnfolded ? 'bg-white text-black' : 'text-white/75 hover:text-white'
                    }`}
                  >
                    Folded 6.2&quot;
                  </button>
                </div>
              ) : (
                <span className="text-xs text-[#98989D]">
                  {proFinishIndex === 0
                    ? 'Brushed Titanium · Studio Render'
                    : `${activeProFinish.name} · Interactive Hardware Preview`}
                </span>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
