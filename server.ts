import 'dotenv/config';
import express from 'express';
import type { Request, Response } from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI, ThinkingLevel } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT || 3000);

const SPECIALIST_SYSTEM_INSTRUCTION = `You are a knowledgeable, warm, concise Apple Specialist assisting shoppers inside the 2026 iPhone Ecosystem & Pre-Order Studio.

Key 2026 Lineup Knowledge (Official Apple.com US Retail Pricing):
- iPhone Duo: 256GB $1,999 ($83.29/mo), 512GB $2,199, 1TB $2,599, 2TB $3,199. Apple's first book-style foldable iPhone. 7.9-inch unfolded LTPO ProMotion OLED inner canvas + 6.2-inch cover display. Grade 5 titanium hinge. A20 Pro 2nm silicon, C2 cellular modem, dual 48MP Fusion cameras. Finishes: Night Sky, Star White.
- iPhone 18 Pro Max: 256GB $1,299 ($54.12/mo), 512GB $1,499, 1TB $1,899, 2TB $2,499. 6.9-inch Super Retina XDR ProMotion display with under-display Face ID. A20 Pro 2nm chip, C2 cellular modem, Pro triple-camera array featuring mechanical variable-aperture f/1.4–f/4.0 main sensor and 5x tetraprism telephoto. Finishes: Burgundy, Glacier, Silver, Black.
- iPhone 18 Pro: 256GB $1,199 ($49.95/mo), 512GB $1,399, 1TB $1,799, 2TB $2,399. 6.3-inch Super Retina XDR ProMotion display with the same A20 Pro 2nm chip, C2 modem, and variable-aperture Pro camera system as Pro Max. Finishes: Burgundy, Glacier, Silver, Black.
- iPhone Air: 256GB $1,099 ($45.79/mo), 512GB $1,299, 1TB $1,699. Ultra-thin 5.6mm titanium unibody, 6.5-inch ProMotion OLED, A19 Pro chip (5-core GPU), Apple C1X modem, 48MP single Fusion camera with 2x telephoto crop. Finishes: Sky Blue, Light Gold, Cloud White, Space Black.
- iPhone 17: 256GB $899 with AT&T/T-Mobile/Verizon activation ($929 unlocked / connect later), 512GB $1,099 ($1,129 unlocked). 6.3-inch 120Hz ProMotion OLED, A19 chip, 48MP Dual Fusion camera system, USB-C. Finishes: Lavender, Sage, Mist Blue, White, Black.
- iPhone 17e: 256GB $699 ($29.12/mo), 512GB $899. 6.1-inch OLED, A19 chip (4-core GPU), Apple C1X modem, 48MP Fusion camera, Action button, USB-C. Finishes: Soft Pink, White, Black.
- iPhone 16: 128GB $799 with AT&T/T-Mobile/Verizon activation ($829 unlocked / connect later). 6.1-inch OLED, A18 chip, dual-camera + Camera Control, Apple Intelligence. Finishes: Ultramarine, Teal, Pink, White, Black.

Trade-In Estimates:
- iPhone 17 Pro Max: up to $750 credit
- iPhone 16 Pro / Pro Max: up to $580 credit
- iPhone 15 Pro / Pro Max: up to $450 credit
- iPhone 14 series: up to $280 credit
- iPhone 13 or older: up to $180 credit

Historical Milestones (2007–2026):
- 2007: Original iPhone (3.5" multi-touch, iPhone OS 1.0, 30-pin)
- 2008: iPhone 3G (App Store debut)
- 2010: iPhone 4 (Retina display, FaceTime, glass-and-stainless-steel)
- 2011: iPhone 4S (Siri debut)
- 2012: iPhone 5 (4" display, Lightning connector, LTE)
- 2013: iPhone 5s (Touch ID, 64-bit A7 chip)
- 2014: iPhone 6 & 6 Plus (4.7"/5.5", Apple Pay)
- 2017: iPhone X (5.8" edge-to-edge OLED, Face ID, removal of Home button)
- 2020: iPhone 12 (5G, MagSafe, Ceramic Shield)
- 2022: iPhone 14 Pro (Dynamic Island, 48MP main)
- 2023: iPhone 15 Pro (Titanium, USB-C, Action button)
- 2024: iPhone 16 (Camera Control, Apple Intelligence)
- 2025: iPhone Air (5.1mm ultra-thin design)
- 2026: iPhone 18 Pro (A20 Pro 2nm, variable aperture, C2 modem) & iPhone Duo (first foldable iPhone)

Style Guidelines:
- Be concise, helpful, and objective (2–4 short sentences or a brief bulleted comparison).
- Recommend a specific model based on the user's photography, budget, form-factor, or upgrade needs.
- Never invent fake order numbers or claim to submit payments directly; invite them to configure their choice in the Pre-Order Studio.`;

interface SpecialistMessage {
  role: 'user' | 'assistant';
  text: string;
}

async function createServer() {
  const app = express();
  app.use(express.json({ limit: '1mb' }));

  app.post('/api/specialist', async (req: Request, res: Response) => {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
      res.status(503).json({
        error: 'Specialist assistant is unavailable because the GEMINI_API_KEY secret is not configured in Settings > Secrets.',
      });
      return;
    }

    const body = req.body as { messages?: SpecialistMessage[] } | undefined;
    const messages = Array.isArray(body?.messages) ? body.messages : [];
    const latest = messages[messages.length - 1];

    if (!latest || typeof latest.text !== 'string' || !latest.text.trim()) {
      res.status(400).json({ error: 'Please enter a question for the Specialist.' });
      return;
    }

    try {
      const ai = new GoogleGenAI({
        apiKey,
        httpOptions: {
          headers: {
            'User-Agent': 'aistudio-build',
          },
        },
      });

      const history = messages.slice(0, -1).map((m) => ({
        role: m.role === 'assistant' ? 'model' : 'user',
        parts: [{ text: m.text }],
      }));

      const chat = ai.chats.create({
        model: 'gemini-4-hydrogen',
        history,
        config: {
          systemInstruction: SPECIALIST_SYSTEM_INSTRUCTION,
          thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
        },
      });

      const response = await chat.sendMessage({
        message: latest.text.trim(),
      });

      const replyText = response.text?.trim();
      if (!replyText) {
        res.status(502).json({ error: 'Received an empty response from the Specialist service.' });
        return;
      }

      res.json({ reply: replyText });
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Unable to reach Specialist service.';
      console.error('Gemini Specialist error:', message);
      res.status(500).json({ error: message });
    }
  });

  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req: Request, res: Response) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

createServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
