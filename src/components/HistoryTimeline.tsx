import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  EVOLUTION_FRAMES,
  HISTORY_MILESTONES,
  type EvolutionFrame,
  type TimelineCategory,
} from '../data/iphones';
import { DeviceIllustration } from './DeviceIllustration';

const CATEGORIES: TimelineCategory[] = [
  'All Eras',
  'Display & Design',
  'Camera Evolution',
  'Silicon & Connectivity',
];

const EvolutionVisualStage: React.FC<{ frame: EvolutionFrame }> = ({ frame }) => {
  const baseHeight = 220;
  const h = Math.round(baseHeight * frame.scaleFactor);
  const w = frame.isFoldable ? Math.round(h * 0.94) : Math.round(h * 0.48);
  const cornerRadius = frame.year <= 2013 ? 16 : 24;
  const screenRadius = Math.max(cornerRadius - frame.bezelPx, 4);

  const screenX = frame.bezelPx;
  const screenY = frame.year <= 2013 ? frame.bezelPx + 14 : frame.bezelPx;
  const screenW = w - frame.bezelPx * 2;
  const screenH =
    frame.year <= 2013
      ? h - (frame.bezelPx + 14) * 2
      : h - frame.bezelPx * 2;

  return (
    <div className="flex flex-col items-center justify-center">
      <div className="flex h-[260px] items-end justify-center gap-8">
        {/* Front Display Evolution Silhouette */}
        <div className="flex flex-col items-center">
          <svg
            width={w}
            height={h}
            viewBox={`0 0 ${w} ${h}`}
            className="transition-all duration-300 drop-shadow-[0_14px_28px_rgba(0,0,0,0.45)]"
            aria-label={`${frame.label} front display geometry`}
          >
            <defs>
              <linearGradient id="evo-wallpaper" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#0D192E" />
                <stop offset="55%" stopColor="#1E3F72" />
                <stop offset="100%" stopColor="#09111F" />
              </linearGradient>
            </defs>

            {/* Outer chassis */}
            <rect
              x="0"
              y="0"
              width={w}
              height={h}
              rx={cornerRadius}
              fill={frame.bodyColor}
            />
            <rect
              x="2"
              y="2"
              width={w - 4}
              height={h - 4}
              rx={Math.max(cornerRadius - 2, 4)}
              fill="#0A0A0D"
            />

            {/* Active Screen */}
            <rect
              x={screenX}
              y={screenY}
              width={screenW}
              height={screenH}
              rx={screenRadius}
              fill="url(#evo-wallpaper)"
            />

            {/* Subtle screen diagonal highlight */}
            <path
              d={`M${screenX} ${screenY + screenH * 0.65} Q${screenX + screenW * 0.5} ${screenY + screenH * 0.42} ${screenX + screenW} ${screenY + screenH * 0.25} L${screenX + screenW} ${screenY + screenH} L${screenX} ${screenY + screenH} Z`}
              fill="#60A5FA"
              opacity="0.16"
            />

            {/* Foldable subtle center axis */}
            {frame.isFoldable && (
              <line
                x1={w / 2}
                y1={2}
                x2={w / 2}
                y2={h - 2}
                stroke="#FFFFFF"
                strokeWidth="0.8"
                opacity="0.18"
              />
            )}

            {/* Legacy Home Button & Speaker */}
            {frame.hasHomeButton && (
              <g>
                <rect
                  x={w / 2 - 12}
                  y={screenY - 12}
                  width="24"
                  height="3"
                  rx="1.5"
                  fill="#3F3F46"
                />
                <circle
                  cx={w / 2}
                  cy={h - (frame.bezelPx + 14) / 2 - 1}
                  r="10"
                  fill="#121215"
                  stroke={frame.hasTouchIdRing ? '#D4B98C' : '#3A3A40'}
                  strokeWidth={frame.hasTouchIdRing ? '1.6' : '1'}
                />
              </g>
            )}

            {/* Notch (2017–2021) */}
            {frame.topCutout === 'notch' && (
              <path
                d={`M${w / 2 - 22} ${screenY} L${w / 2 + 22} ${screenY} L${w / 2 + 18} ${screenY + 9} Q${w / 2 + 16} ${screenY + 12} ${w / 2 + 12} ${screenY + 12} L${w / 2 - 12} ${screenY + 12} Q${w / 2 - 16} ${screenY + 12} ${w / 2 - 18} ${screenY + 9} Z`}
                fill="#0A0A0D"
              />
            )}

            {/* Dynamic Island (2022–2025) */}
            {frame.topCutout === 'island' && (
              <rect
                x={w / 2 - 14}
                y={screenY + 5}
                width="28"
                height="7.5"
                rx="3.75"
                fill="#050507"
              />
            )}

            {/* Under-display Face ID (2026) */}
            {frame.topCutout === 'under-display' && (
              <circle
                cx={frame.isFoldable ? w * 0.72 : w / 2}
                cy={screenY + 7}
                r="1.8"
                fill="#1E293B"
                opacity="0.7"
              />
            )}
          </svg>
          <span className="mt-3 text-[11px] font-medium text-[#98989D]">
            Display · {frame.screenInches}
          </span>
        </div>

        {/* Camera Module Evolution Detail */}
        <div className="hidden sm:flex flex-col items-center">
          <div className="flex h-[150px] w-[150px] items-center justify-center rounded-2xl border border-white/10 bg-white/[0.04]">
            <svg viewBox="0 0 120 120" className="h-28 w-28" aria-label={frame.cameraDesc}>
              <rect
                x="14"
                y="14"
                width="92"
                height="92"
                rx="22"
                fill={frame.bodyColor}
                opacity="0.92"
              />
              {frame.cameraStyle === 'single-small' && (
                <g>
                  <circle cx="42" cy="42" r="10" fill="#111215" stroke="#52525B" strokeWidth="2" />
                  <circle cx="42" cy="42" r="4" fill="#1E293B" />
                  {frame.year >= 2010 && (
                    <circle cx="62" cy="42" r="4.5" fill="#FDE68A" opacity="0.85" />
                  )}
                </g>
              )}
              {frame.cameraStyle === 'dual-vert' && (
                <g>
                  <rect x="26" y="24" width="28" height="58" rx="14" fill="#18181B" />
                  <circle cx="40" cy="39" r="9.5" fill="#0B132B" stroke="#3F4248" strokeWidth="2" />
                  <circle cx="40" cy="67" r="9.5" fill="#0B132B" stroke="#3F4248" strokeWidth="2" />
                  <circle cx="40" cy="53" r="3.5" fill="#FDE68A" opacity="0.85" />
                </g>
              )}
              {(frame.cameraStyle === 'triple-pro' || frame.cameraStyle === 'foldable') && (
                <g>
                  <rect x="24" y="24" width="66" height="66" rx="18" fill="#141418" stroke="rgba(255,255,255,0.16)" strokeWidth="1" />
                  <circle cx="41" cy="41" r="11" fill="#0B132B" stroke="#4B4F58" strokeWidth="2" />
                  {frame.year >= 2026 && (
                    <circle cx="41" cy="41" r="5.5" fill="none" stroke="#93C5FD" strokeWidth="1" opacity="0.8" />
                  )}
                  <circle cx="41" cy="72" r="11" fill="#0B132B" stroke="#4B4F58" strokeWidth="2" />
                  {frame.cameraStyle === 'triple-pro' && (
                    <circle cx="71" cy="56.5" r="11" fill="#0B132B" stroke="#4B4F58" strokeWidth="2" />
                  )}
                  <circle cx="71" cy="36" r="3.5" fill="#FDE68A" opacity="0.9" />
                  <circle cx="71" cy="77" r="3.5" fill="#27272A" />
                </g>
              )}
            </svg>
          </div>
          <span className="mt-3 text-[11px] font-medium text-[#98989D]">
            Camera Module
          </span>
        </div>
      </div>
    </div>
  );
};

export const HistoryTimeline: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<TimelineCategory>('All Eras');
  const [sliderIdx, setSliderIdx] = useState<number>(6); // Default to iPhone 18 Pro Max (2026)

  const currentFrame = EVOLUTION_FRAMES[sliderIdx] || EVOLUTION_FRAMES[0];

  const filteredMilestones =
    activeCategory === 'All Eras'
      ? HISTORY_MILESTONES
      : HISTORY_MILESTONES.filter((m) => m.category === activeCategory);

  return (
    <section id="history" className="bg-[#F5F5F7] py-20 sm:py-24">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-medium tracking-wide text-[#6E6E73]">
            2007 — 2026
          </p>
          <h2 className="mt-1.5 font-display text-[clamp(2rem,3.5vw,3rem)] font-bold tracking-[-0.025em] text-[#1D1D1F] text-balance">
            Nineteen years of reinvention.
          </h2>
          <p className="mt-2.5 text-base leading-relaxed text-[#6E6E73]">
            From a 3.5-inch Multi-Touch pioneer in 2007 to 2nm variable-aperture Pro systems and foldable titanium engineering in 2026.
          </p>
        </div>

        {/* Interactive Evolution Visual Slider */}
        <div className="mt-10 overflow-hidden rounded-3xl bg-[#0A0A0D] p-6 text-white sm:p-10">
          <div className="grid items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="text-xs font-medium tracking-wide text-[#A1A1A6]">
                Evolution Visual Slider
              </p>
              <h3 className="mt-2 font-display text-2xl font-bold tracking-tight sm:text-3xl">
                {currentFrame.label}
              </h3>
              <p className="mt-1 font-mono text-sm text-[#60A5FA] tabular-nums">
                {Math.floor(currentFrame.year)} · {currentFrame.screenInches}
              </p>

              <dl className="mt-6 space-y-3 border-t border-white/10 pt-5 text-sm">
                <div className="flex justify-between gap-4">
                  <dt className="text-[#98989D]">Display &amp; Bezels</dt>
                  <dd className="text-right font-medium text-white">{currentFrame.bezelDesc}</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-[#98989D]">Camera System</dt>
                  <dd className="text-right font-medium text-white">{currentFrame.cameraDesc}</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-[#98989D]">Authentication</dt>
                  <dd className="text-right font-medium text-white">{currentFrame.authDesc}</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-[#98989D]">Connector</dt>
                  <dd className="text-right font-medium text-white">{currentFrame.portDesc}</dd>
                </div>
              </dl>
            </div>

            <div className="lg:col-span-7">
              <EvolutionVisualStage frame={currentFrame} />
            </div>
          </div>

          {/* Scrub Slider + Clickable Stops */}
          <div className="mt-8 border-t border-white/10 pt-6">
            <label htmlFor="evolution-slider" className="sr-only">
              Scrub iPhone evolution from 2007 to 2026
            </label>
            <input
              id="evolution-slider"
              type="range"
              min={0}
              max={EVOLUTION_FRAMES.length - 1}
              step={1}
              value={sliderIdx}
              onChange={(e) => setSliderIdx(Number(e.target.value))}
              className="w-full accent-[#0071E3] cursor-pointer"
            />
            <div className="mt-3 grid grid-cols-4 gap-2 sm:grid-cols-8">
              {EVOLUTION_FRAMES.map((frame, idx) => {
                const active = idx === sliderIdx;
                return (
                  <button
                    key={frame.label}
                    type="button"
                    onClick={() => setSliderIdx(idx)}
                    className={`rounded-xl px-2 py-1.5 text-center transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#0071E3] text-white'
                        : 'bg-white/[0.06] text-[#A1A1A6] hover:bg-white/[0.12] hover:text-white'
                    }`}
                  >
                    <span className="block font-mono text-[11px] font-semibold tabular-nums">
                      {frame.year === 2026.5 ? '2026 Duo' : frame.year}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div className="mt-14 flex flex-wrap items-center justify-between gap-4">
          <div
            role="tablist"
            aria-label="Filter timeline by category"
            className="inline-flex flex-wrap items-center gap-1 rounded-2xl bg-black/[0.05] p-1"
          >
            {CATEGORIES.map((category) => {
              const active = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveCategory(category)}
                  className={`rounded-xl px-4 py-2 text-xs font-medium transition-colors duration-150 whitespace-nowrap cursor-pointer ${
                    active
                      ? 'bg-white text-[#1D1D1F] shadow-sm'
                      : 'text-[#6E6E73] hover:text-[#1D1D1F]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
          <p className="text-xs text-[#6E6E73] tabular-nums">
            Showing {filteredMilestones.length} of {HISTORY_MILESTONES.length} eras
          </p>
        </div>

        {/* Timeline Milestone Grid */}
        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredMilestones.map((item) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.28 }}
              className="flex flex-col justify-between rounded-3xl border border-black/[0.06] bg-white p-7"
            >
              <div>
                <div className="flex items-center justify-between gap-2 text-xs text-[#6E6E73]">
                  <span className="font-mono font-semibold text-[#1D1D1F] tabular-nums">
                    {item.years}
                  </span>
                  <span>{item.category}</span>
                </div>

                <div className="my-5 flex h-40 items-center justify-center rounded-2xl bg-[#F5F5F7]">
                  <DeviceIllustration
                    formFactor={item.formFactor}
                    hex={item.finishHex}
                    size="sm"
                  />
                </div>

                <p className="text-xs font-medium text-[#0071E3]">{item.models}</p>
                <h3 className="mt-1 font-display text-xl font-bold tracking-tight text-[#1D1D1F]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#424245]">
                  {item.summary}
                </p>

                <ul className="mt-4 space-y-1.5 border-t border-black/[0.06] pt-4 text-xs text-[#6E6E73]">
                  {item.breakthroughs.map((point) => (
                    <li key={point} className="flex items-start gap-2">
                      <span aria-hidden="true" className="text-[#0071E3] font-bold">
                        ·
                      </span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-5 flex items-center justify-between border-t border-black/[0.06] pt-3 text-[11px] text-[#6E6E73] tabular-nums">
                <span>{item.screenSpec}</span>
                <span>{item.chipSpec}</span>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};
