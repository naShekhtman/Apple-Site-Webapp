import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSpotlight } from './components/HeroSpotlight';
import { LineupExplorer } from './components/LineupExplorer';
import { CompareMatrix } from './components/CompareMatrix';
import { HistoryTimeline } from './components/HistoryTimeline';
import {
  PreOrderConfigurator,
  type ConfiguredOrderItem,
} from './components/PreOrderConfigurator';
import { BagDrawer } from './components/BagDrawer';
import { SpecialistAssistant } from './components/SpecialistAssistant';
import type { ConfigurableModelId, LineupModel } from './data/iphones';

export default function App() {
  const [bagItems, setBagItems] = useState<ConfiguredOrderItem[]>([]);
  const [bagOpen, setBagOpen] = useState(false);
  const [highlightedLineupId, setHighlightedLineupId] = useState<string | null>(null);

  // Compare matrix state
  const [compareIds, setCompareIds] = useState<[string, string, string]>([
    'iphone-18-pro-max',
    'iphone-duo',
    'iphone-2007',
  ]);
  const [compareColumns, setCompareColumns] = useState<2 | 3>(3);

  // Pre-order configurator state
  const [preorderModelId, setPreorderModelId] =
    useState<ConfigurableModelId>('iphone-18-pro');
  const [preorderFinishId, setPreorderFinishId] = useState<string>('burgundy');

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handlePreorderJump = (
    modelId: ConfigurableModelId,
    finishId?: string
  ) => {
    setPreorderModelId(modelId);
    if (finishId) {
      setPreorderFinishId(finishId);
    } else {
      setPreorderFinishId(modelId === 'iphone-duo' ? 'night-sky' : 'burgundy');
    }
    scrollToSection('preorder');
  };

  const handleLearnMore = (modelId: string) => {
    setHighlightedLineupId(modelId);
    scrollToSection('lineup');
    setTimeout(() => setHighlightedLineupId(null), 2600);
  };

  const handleAddToBag = (newItem: ConfiguredOrderItem) => {
    setBagItems((prev) => {
      const existing = prev.find((item) => item.cartId === newItem.cartId);
      if (existing) {
        return prev.map((item) =>
          item.cartId === newItem.cartId
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, newItem];
    });
    setBagOpen(true);
  };

  const handleLineupConfigure = (model: LineupModel, finishId: string) => {
    if (model.configurableId) {
      handlePreorderJump(model.configurableId, finishId);
      return;
    }
  };

  const handleCompareSelect = (modelId: string) => {
    setCompareIds((prev) => [modelId, prev[1], prev[2]]);
    scrollToSection('compare');
  };

  const handleUpdateBagQuantity = (cartId: string, delta: number) => {
    setBagItems((prev) =>
      prev
        .map((item) =>
          item.cartId === cartId
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveBagItem = (cartId: string) => {
    setBagItems((prev) => prev.filter((item) => item.cartId !== cartId));
  };

  const totalBagCount = bagItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="min-h-screen bg-white text-[#1D1D1F]">
      <Navbar
        bagCount={totalBagCount}
        onOpenBag={() => setBagOpen(true)}
        onJumpToPreorder={() => scrollToSection('preorder')}
      />

      <main>
        <HeroSpotlight
          onPreorderModel={handlePreorderJump}
          onLearnMore={handleLearnMore}
        />

        <LineupExplorer
          onConfigureModel={handleLineupConfigure}
          onCompareModel={handleCompareSelect}
          highlightedModelId={highlightedLineupId}
        />

        <CompareMatrix
          selectedIds={compareIds}
          columnCount={compareColumns}
          onChangeSlot={(slotIdx, modelId) =>
            setCompareIds((prev) => {
              const next: [string, string, string] = [...prev];
              next[slotIdx] = modelId;
              return next;
            })
          }
          onChangeColumnCount={setCompareColumns}
        />

        <HistoryTimeline />

        <PreOrderConfigurator
          selectedModelId={preorderModelId}
          selectedFinishId={preorderFinishId}
          onSelectModel={setPreorderModelId}
          onSelectFinish={setPreorderFinishId}
          onAddToBag={handleAddToBag}
        />
      </main>

      <footer className="border-t border-black/[0.08] bg-[#F5F5F7] py-12 text-xs text-[#6E6E73]">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 border-b border-black/[0.08] pb-8 sm:flex-row sm:items-center">
            <div>
              <p className="font-display text-sm font-semibold text-[#1D1D1F]">
                iPhone Ecosystem Showcase
              </p>
              <p className="mt-1">
                2007–2026 Hardware Archive, Side-by-Side Comparison &amp; Pre-Order Studio.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-6 font-medium text-[#424245]">
              <a href="#lineup" className="hover:text-[#1D1D1F]">
                Lineup
              </a>
              <a href="#compare" className="hover:text-[#1D1D1F]">
                Compare
              </a>
              <a href="#history" className="hover:text-[#1D1D1F]">
                History
              </a>
              <a href="#preorder" className="hover:text-[#1D1D1F]">
                Pre-Order
              </a>
              <a
                href="https://www.apple.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#0071E3] hover:underline"
              >
                apple.com ↗
              </a>
            </div>
          </div>
          <p className="mt-6">
            Trade-in values vary based on condition, year, and configuration. Pre-order checkout inside this studio is a simulated reservation experience. For official purchases, visit{' '}
            <a
              href="https://www.apple.com/iphone/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#0071E3] hover:underline"
            >
              apple.com/iphone
            </a>
            .
          </p>
        </div>
      </footer>

      <BagDrawer
        isOpen={bagOpen}
        items={bagItems}
        onClose={() => setBagOpen(false)}
        onUpdateQuantity={handleUpdateBagQuantity}
        onRemoveItem={handleRemoveBagItem}
        onClearBag={() => setBagItems([])}
      />

      <SpecialistAssistant onQuickPreorder={(id) => handlePreorderJump(id)} />
    </div>
  );
}
