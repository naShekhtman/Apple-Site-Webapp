import React from 'react';
import { ALL_COMPARE_MODELS } from '../data/iphones';
import { DeviceIllustration } from './DeviceIllustration';

interface CompareMatrixProps {
  selectedIds: [string, string, string];
  columnCount: 2 | 3;
  onChangeSlot: (slotIndex: 0 | 1 | 2, modelId: string) => void;
  onChangeColumnCount: (count: 2 | 3) => void;
}

export const CompareMatrix: React.FC<CompareMatrixProps> = ({
  selectedIds,
  columnCount,
  onChangeSlot,
  onChangeColumnCount,
}) => {
  const visibleSlots = selectedIds.slice(0, columnCount);
  const models = visibleSlots.map(
    (id) => ALL_COMPARE_MODELS.find((m) => m.id === id) || ALL_COMPARE_MODELS[0]
  );

  const specRows: Array<{
    label: string;
    render: (m: (typeof models)[number]) => string;
  }> = [
    { label: 'Release Year', render: (m) => String(m.releaseYear) },
    { label: 'Display Size', render: (m) => m.displaySize },
    { label: 'Display Technology', render: (m) => m.displayTech },
    { label: 'Chip Generation', render: (m) => m.chip },
    { label: 'Camera Architecture', render: (m) => m.camera },
    { label: 'Battery Life', render: (m) => m.battery },
    { label: 'Connector Type', render: (m) => m.connector },
    { label: 'Cellular Modem', render: (m) => m.modem },
    { label: 'Thickness · Weight', render: (m) => `${m.thickness} · ${m.weight}` },
    {
      label: 'Starting Price',
      render: (m) =>
        `$${m.startingPrice.toLocaleString()}${m.carrierDiscountEligible ? ' (w/ carrier)' : ''}`,
    },
  ];

  return (
    <section id="compare" className="bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-medium tracking-wide text-[#6E6E73]">
              Side-by-Side Specifications
            </p>
            <h2 className="mt-1.5 font-display text-[clamp(2rem,3.5vw,3rem)] font-bold tracking-[-0.025em] text-[#1D1D1F] text-balance">
              Compare all iPhone models.
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-[#6E6E73]">
              Place any 2026 flagship beside iconic legacy generations from 2007 onward to see how silicon, optics, and connectors evolved.
            </p>
          </div>

          {/* 2 vs 3 column toggle */}
          <div className="inline-flex items-center gap-1 self-start rounded-full bg-[#F5F5F7] p-1 sm:self-auto">
            <button
              type="button"
              onClick={() => onChangeColumnCount(2)}
              className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                columnCount === 2
                  ? 'bg-white text-[#1D1D1F] shadow-sm'
                  : 'text-[#6E6E73] hover:text-[#1D1D1F]'
              }`}
            >
              2 Models
            </button>
            <button
              type="button"
              onClick={() => onChangeColumnCount(3)}
              className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                columnCount === 3
                  ? 'bg-white text-[#1D1D1F] shadow-sm'
                  : 'text-[#6E6E73] hover:text-[#1D1D1F]'
              }`}
            >
              3 Models
            </button>
          </div>
        </div>

        {/* Selector & Preview Grid */}
        <div
          className={`mt-10 grid gap-6 ${
            columnCount === 2 ? 'grid-cols-1 md:grid-cols-2' : 'grid-cols-1 md:grid-cols-3'
          }`}
        >
          {models.map((model, idx) => {
            const finish = model.finishes[0];
            return (
              <div
                key={`${model.id}-${idx}`}
                className="flex flex-col items-center rounded-3xl border border-black/[0.06] bg-[#F5F5F7]/65 p-6"
              >
                <label className="sr-only" htmlFor={`compare-select-${idx}`}>
                  Select model {idx + 1}
                </label>
                <select
                  id={`compare-select-${idx}`}
                  value={model.id}
                  onChange={(e) =>
                    onChangeSlot(idx as 0 | 1 | 2, e.target.value)
                  }
                  className="w-full rounded-xl border border-black/10 bg-white px-3.5 py-2.5 text-sm font-semibold text-[#1D1D1F] focus:border-[#0071E3] focus:outline-none focus:ring-2 focus:ring-[#0071E3]/20 cursor-pointer"
                >
                  <optgroup label="2026 Current Lineup">
                    {ALL_COMPARE_MODELS.filter((m) => m.era === '2026').map((m) => (
                      <option key={m.id} value={m.id}>
                        {m.name}
                      </option>
                    ))}
                  </optgroup>
                  <optgroup label="Iconic Legacy Generations">
                    {ALL_COMPARE_MODELS.filter((m) => m.era === 'Legacy').map((m) => (
                      <option key={m.id} value={m.id}>
                        {m.name}
                      </option>
                    ))}
                  </optgroup>
                </select>

                <div className="my-6 flex h-44 items-center justify-center">
                  <DeviceIllustration
                    formFactor={model.formFactor}
                    hex={finish.hex}
                    frameHex={finish.frameHex}
                    accentHex={finish.accentHex}
                    size="md"
                  />
                </div>

                <p className="font-display text-lg font-bold text-[#1D1D1F]">
                  {model.name}
                </p>
                <p className="mt-0.5 text-xs text-[#6E6E73] tabular-nums">
                  {model.era} · From ${model.startingPrice.toLocaleString()}
                </p>
              </div>
            );
          })}
        </div>

        {/* Comparison Table */}
        <div className="mt-8 overflow-x-auto rounded-3xl border border-black/[0.08]">
          <table className="w-full min-w-[640px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-black/[0.08] bg-[#F5F5F7]">
                <th className="w-48 px-6 py-4 text-xs font-semibold text-[#6E6E73]">
                  Specification
                </th>
                {models.map((m, idx) => (
                  <th
                    key={`head-${m.id}-${idx}`}
                    className="px-6 py-4 font-display text-sm font-bold text-[#1D1D1F]"
                  >
                    {m.name}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-black/[0.06] bg-white">
              {specRows.map((row) => (
                <tr key={row.label} className="hover:bg-[#F5F5F7]/45 transition-colors">
                  <td className="px-6 py-4 text-xs font-medium text-[#6E6E73]">
                    {row.label}
                  </td>
                  {models.map((m, idx) => (
                    <td
                      key={`${row.label}-${m.id}-${idx}`}
                      className="px-6 py-4 text-sm font-medium text-[#1D1D1F] tabular-nums"
                    >
                      {row.render(m)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
};
