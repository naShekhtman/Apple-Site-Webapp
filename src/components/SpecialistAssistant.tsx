import React, { useEffect, useRef, useState } from 'react';
import { MessageSquare, Send, X, ArrowRight } from 'lucide-react';

interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  text: string;
}

interface SpecialistAssistantProps {
  onQuickPreorder: (modelId: 'iphone-18-pro' | 'iphone-18-pro-max' | 'iphone-duo') => void;
}

const STARTER_PROMPTS = [
  '18 Pro vs. iPhone Duo for travel photography?',
  'Best upgrade from iPhone 14 Pro?',
  'How did iPhone cameras evolve since 2007?',
];

export const SpecialistAssistant: React.FC<SpecialistAssistantProps> = ({
  onQuickPreorder,
}) => {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      role: 'assistant',
      text: 'Hello. I can help compare the 2026 iPhone lineup, estimate trade-in value, or share milestones from iPhone history. What are you looking for?',
    },
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const scrollRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (open && scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, open, loading]);

  const sendMessage = async (promptText: string) => {
    const trimmed = promptText.trim();
    if (!trimmed || loading) return;

    setErrorMsg(null);
    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      role: 'user',
      text: trimmed,
    };
    const nextMessages = [...messages, userMsg];
    setMessages(nextMessages);
    setInput('');
    setLoading(true);

    try {
      const response = await fetch('/api/specialist', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: nextMessages
            .filter((m) => m.id !== 'welcome')
            .map((m) => ({ role: m.role, text: m.text })),
        }),
      });

      const data = (await response.json()) as { reply?: string; error?: string };
      if (!response.ok || !data.reply) {
        throw new Error(data.error || 'Unable to connect to the Specialist service.');
      }

      setMessages((prev) => [
        ...prev,
        {
          id: `a-${Date.now()}`,
          role: 'assistant',
          text: data.reply!,
        },
      ]);
    } catch (err: unknown) {
      const msg =
        err instanceof Error
          ? err.message
          : 'Unable to reach the Specialist right now.';
      setErrorMsg(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {/* Subtle Floating Trigger */}
      {!open && (
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="fixed right-5 bottom-5 z-40 inline-flex items-center gap-2 rounded-full border border-black/10 bg-white/95 px-4 py-2.5 text-xs font-semibold text-[#1D1D1F] shadow-lg backdrop-blur-md transition-transform duration-150 hover:-translate-y-0.5 hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0071E3] cursor-pointer"
          aria-label="Ask an Apple Specialist"
        >
          <MessageSquare className="h-4 w-4 text-[#0071E3]" />
          <span>Ask a Specialist</span>
        </button>
      )}

      {/* Clean Chat Drawer */}
      {open && (
        <aside
          aria-label="Apple Specialist Chat"
          className="fixed right-4 bottom-4 z-50 flex h-[540px] max-h-[82vh] w-[calc(100vw-2rem)] max-w-[390px] flex-col overflow-hidden rounded-3xl border border-black/10 bg-white shadow-2xl"
        >
          {/* Header */}
          <div className="flex items-center justify-between border-b border-black/[0.08] bg-[#F5F5F7] px-5 py-3.5">
            <div>
              <h2 className="font-display text-sm font-bold text-[#1D1D1F]">
                Apple Specialist
              </h2>
              <p className="text-[11px] text-[#6E6E73]">
                2026 Lineup &amp; Upgrade Guidance
              </p>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="flex h-8 w-8 items-center justify-center rounded-full text-[#6E6E73] transition-colors hover:bg-black/[0.06] hover:text-[#1D1D1F] cursor-pointer"
              aria-label="Close Specialist chat"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {/* Messages */}
          <div
            ref={scrollRef}
            className="flex-1 space-y-3.5 overflow-y-auto px-4 py-4"
          >
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex ${
                  msg.role === 'user' ? 'justify-end' : 'justify-start'
                }`}
              >
                <div
                  className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-[13px] leading-relaxed whitespace-pre-wrap ${
                    msg.role === 'user'
                      ? 'bg-[#0071E3] text-white'
                      : 'bg-[#F5F5F7] text-[#1D1D1F]'
                  }`}
                >
                  {msg.text}
                </div>
              </div>
            ))}

            {loading && (
              <div className="flex justify-start">
                <div className="rounded-2xl bg-[#F5F5F7] px-3.5 py-2.5 text-xs text-[#6E6E73]">
                  Thinking…
                </div>
              </div>
            )}

            {errorMsg && (
              <div
                role="alert"
                className="rounded-2xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs text-red-700"
              >
                {errorMsg}
              </div>
            )}

            {messages.length === 1 && !loading && (
              <div className="pt-2">
                <p className="text-[11px] font-medium text-[#6E6E73]">
                  Suggested questions
                </p>
                <div className="mt-2 flex flex-col gap-1.5">
                  {STARTER_PROMPTS.map((q) => (
                    <button
                      key={q}
                      type="button"
                      onClick={() => void sendMessage(q)}
                      className="rounded-xl border border-black/10 bg-white px-3 py-2 text-left text-xs text-[#1D1D1F] transition-colors hover:border-[#0071E3] hover:text-[#0071E3] cursor-pointer"
                    >
                      {q}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Quick Configurator Links */}
          <div className="flex items-center justify-between gap-2 border-t border-black/[0.06] bg-[#F5F5F7]/70 px-4 py-2 text-[11px]">
            <span className="text-[#6E6E73]">Jump to Studio:</span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  onQuickPreorder('iphone-18-pro');
                  setOpen(false);
                }}
                className="inline-flex items-center gap-0.5 font-medium text-[#0071E3] hover:underline cursor-pointer"
              >
                18 Pro <ArrowRight className="h-3 w-3" />
              </button>
              <button
                type="button"
                onClick={() => {
                  onQuickPreorder('iphone-duo');
                  setOpen(false);
                }}
                className="inline-flex items-center gap-0.5 font-medium text-[#0071E3] hover:underline cursor-pointer"
              >
                Duo <ArrowRight className="h-3 w-3" />
              </button>
            </div>
          </div>

          {/* Input Bar */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              void sendMessage(input);
            }}
            className="flex items-center gap-2 border-t border-black/[0.08] bg-white p-3"
          >
            <label htmlFor="specialist-input" className="sr-only">
              Ask a question
            </label>
            <input
              id="specialist-input"
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about models, cameras, or trade-in…"
              className="flex-1 rounded-full bg-[#F5F5F7] px-4 py-2 text-xs text-[#1D1D1F] placeholder:text-[#6E6E73] focus:outline-none focus:ring-2 focus:ring-[#0071E3]"
            />
            <button
              type="submit"
              disabled={!input.trim() || loading}
              aria-label="Send message"
              className="flex h-8 w-8 items-center justify-center rounded-full bg-[#0071E3] text-white transition-colors hover:bg-[#0077ED] disabled:opacity-40 cursor-pointer"
            >
              <Send className="h-3.5 w-3.5" />
            </button>
          </form>
        </aside>
      )}
    </>
  );
};
