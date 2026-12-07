import 'dotenv/config';
import express from 'express';
import type { Request, Response } from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI, ThinkingLevel } from '@google/genai';
import { buildAssistantKnowledgeContext } from './src/data/knowledgeBase.ts';
import type { LanguageCode } from './src/data/knowledgeBase.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT || 3000);
const ALLOWED_LANGUAGES = new Set<LanguageCode>(['en', 'ta', 'hi']);

const LANGUAGE_NAMES: Record<LanguageCode, string> = {
  en: 'English',
  ta: 'Tamil (தமிழ்)',
  hi: 'Hindi (हिन्दी)',
};

interface ChatHistoryEntry {
  role: 'user' | 'assistant';
  content: string;
}

function createGeminiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
    return null;
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

interface GeminiContentTurn {
  role: 'user' | 'model';
  parts: Array<{ text: string }>;
}

const MODEL_FALLBACK_CHAIN: Array<{
  model: string;
  thinkingLevel?: ThinkingLevel;
  maxAttempts: number;
}> = [
  { model: 'gemini-3.5-flash-lite', maxAttempts: 2 },
  { model: 'gemini-3.1-flash-lite', maxAttempts: 2 },
  { model: 'gemini-4-hydrogen', thinkingLevel: ThinkingLevel.LOW, maxAttempts: 1 },
];

function isRetryableOrFailoverError(error: unknown): boolean {
  const errObj = error as { status?: number };
  const status = typeof errObj?.status === 'number' ? errObj.status : 0;
  const msg = error instanceof Error ? error.message : String(error);
  return (
    status === 503 ||
    status === 500 ||
    status === 504 ||
    status === 429 ||
    msg.includes('503') ||
    msg.includes('429') ||
    msg.includes('UNAVAILABLE') ||
    msg.includes('RESOURCE_EXHAUSTED') ||
    msg.includes('DEADLINE_EXCEEDED') ||
    msg.includes('high demand')
  );
}

function isQuotaExceededError(error: unknown): boolean {
  const errObj = error as { status?: number };
  const status = typeof errObj?.status === 'number' ? errObj.status : 0;
  const msg = error instanceof Error ? error.message : String(error);
  return status === 429 || msg.includes('RESOURCE_EXHAUSTED');
}

function normalizeContentsForGemini(
  history: ChatHistoryEntry[],
  userMessage: string
): GeminiContentTurn[] {
  const turns: GeminiContentTurn[] = [];

  for (const entry of history) {
    const role: 'user' | 'model' = entry.role === 'user' ? 'user' : 'model';
    if (turns.length === 0 && role === 'model') {
      continue;
    }
    const prev = turns[turns.length - 1];
    if (prev && prev.role === role) {
      prev.parts[0].text = `${prev.parts[0].text}\n\n${entry.content}`;
    } else {
      turns.push({ role, parts: [{ text: entry.content }] });
    }
  }

  while (turns.length > 0 && turns[turns.length - 1].role === 'user') {
    turns.pop();
  }

  turns.push({ role: 'user', parts: [{ text: userMessage }] });
  return turns;
}

async function generateWithFailover(
  ai: GoogleGenAI,
  systemInstruction: string,
  contents: GeminiContentTurn[]
): Promise<{ text: string; modelUsed: string }> {
  let lastError: unknown;

  for (const candidate of MODEL_FALLBACK_CHAIN) {
    for (let attempt = 1; attempt <= candidate.maxAttempts; attempt++) {
      try {
        const response = await ai.models.generateContent({
          model: candidate.model,
          contents,
          config: {
            systemInstruction,
            ...(candidate.thinkingLevel
              ? { thinkingConfig: { thinkingLevel: candidate.thinkingLevel } }
              : {}),
          },
        });
        const text = response.text?.trim();
        if (!text) {
          throw new Error('EMPTY_MODEL_RESPONSE');
        }
        return { text, modelUsed: candidate.model };
      } catch (error) {
        lastError = error;
        console.warn(
          `[SevaiFlow AI] Model ${candidate.model} attempt ${attempt}/${candidate.maxAttempts} failed:`,
          error instanceof Error ? error.message.slice(0, 240) : String(error)
        );
        if (!isRetryableOrFailoverError(error)) {
          throw error;
        }
        // If quota is exhausted for this model, skip remaining retries on it and fail over immediately.
        if (isQuotaExceededError(error)) {
          break;
        }
        if (attempt < candidate.maxAttempts) {
          await new Promise((resolve) => setTimeout(resolve, 450 * attempt));
        }
      }
    }
  }

  throw lastError;
}

async function startServer() {
  const app = express();
  app.disable('x-powered-by');
  app.use(express.json({ limit: '100kb' }));

  app.get('/api/health', (_req: Request, res: Response) => {
    const hasKey = Boolean(
      process.env.GEMINI_API_KEY &&
        process.env.GEMINI_API_KEY.trim() !== '' &&
        process.env.GEMINI_API_KEY.trim() !== 'MY_GEMINI_API_KEY'
    );
    res.json({ ok: true, geminiConfigured: hasKey });
  });

  app.post('/api/assistant/chat', async (req: Request, res: Response) => {
    try {
      const body = req.body as {
        message?: unknown;
        language?: unknown;
        history?: unknown;
        workspaceSummary?: unknown;
      };

      if (typeof body?.message !== 'string' || body.message.trim().length === 0) {
        res.status(400).json({ error: 'Please enter a valid question.' });
        return;
      }

      const userMessage = body.message.trim().slice(0, 1500);
      const rawLang = typeof body.language === 'string' ? body.language : 'en';
      const language: LanguageCode = ALLOWED_LANGUAGES.has(rawLang as LanguageCode)
        ? (rawLang as LanguageCode)
        : 'en';

      const sanitizedHistory: ChatHistoryEntry[] = [];
      if (Array.isArray(body.history)) {
        for (const item of body.history.slice(-10)) {
          if (
            item &&
            typeof item === 'object' &&
            (item.role === 'user' || item.role === 'assistant') &&
            typeof item.content === 'string' &&
            item.content.trim().length > 0
          ) {
            sanitizedHistory.push({
              role: item.role,
              content: item.content.trim().slice(0, 1200),
            });
          }
        }
      }

      const workspaceSummary =
        typeof body.workspaceSummary === 'string'
          ? body.workspaceSummary.trim().slice(0, 1000)
          : '';

      const ai = createGeminiClient();
      if (!ai) {
        res.status(503).json({
          code: 'MISSING_API_KEY',
          error:
            'The AI Citizen Assistant is not configured with a Gemini API key in this environment. Please set GEMINI_API_KEY in Settings > Secrets.',
        });
        return;
      }

      const systemInstruction = [
        buildAssistantKnowledgeContext(),
        '',
        `TARGET RESPONSE LANGUAGE: ${LANGUAGE_NAMES[language]}.`,
        `You MUST write your entire response in ${LANGUAGE_NAMES[language]}.`,
        'Use plain, clear, polite language with short paragraphs or simple numbered/bulleted steps (no markdown code fences or raw HTML).',
        'Keep responses concise (around 80–220 words unless a step-by-step walkthrough is requested).',
        workspaceSummary
          ? `\nCURRENT USER DEMO WORKSPACE CONTEXT (simulated data stored in user browser):\n${workspaceSummary}`
          : '',
      ]
        .filter(Boolean)
        .join('\n');

      const contents = normalizeContentsForGemini(sanitizedHistory, userMessage);
      const { text: reply, modelUsed } = await generateWithFailover(
        ai,
        systemInstruction,
        contents
      );
      res.json({ reply, language, model: modelUsed });
    } catch (error) {
      const errObj = error as { status?: number; message?: string; code?: string | number };
      const message = error instanceof Error ? error.message : String(error);
      const status = typeof errObj?.status === 'number' ? errObj.status : 0;
      console.error('[SevaiFlow AI] /api/assistant/chat error:', status, message);

      const isDev = process.env.NODE_ENV !== 'production';
      const sanitizedDetail = message
        .replace(/AIza[0-9A-Za-z_-]{20,}/g, '[REDACTED_KEY]')
        .slice(0, 500);

      if (
        status === 403 ||
        message.includes('API_KEY_INVALID') ||
        message.includes('PERMISSION_DENIED') ||
        message.includes('API key not valid')
      ) {
        res.status(403).json({
          code: 'API_KEY_INVALID',
          error:
            'The Gemini API key could not be verified. Please check GEMINI_API_KEY in Settings > Secrets.',
          ...(isDev ? { detail: sanitizedDetail, upstreamStatus: status } : {}),
        });
        return;
      }
      if (status === 429 || message.includes('RESOURCE_EXHAUSTED') || message.includes('429')) {
        res.status(429).json({
          code: 'RATE_LIMITED',
          error:
            'The AI assistant has reached its temporary request quota. Please wait a moment and try again.',
          ...(isDev ? { detail: sanitizedDetail, upstreamStatus: status } : {}),
        });
        return;
      }
      if (status === 404 || message.includes('NOT_FOUND')) {
        res.status(404).json({
          code: 'MODEL_NOT_FOUND',
          error: 'The configured Gemini model could not be found by the API.',
          ...(isDev ? { detail: sanitizedDetail, upstreamStatus: status } : {}),
        });
        return;
      }
      if (status === 400 || message.includes('INVALID_ARGUMENT')) {
        res.status(400).json({
          code: 'INVALID_REQUEST',
          error:
            'The assistant request could not be processed. Please rephrase your question and try again.',
          ...(isDev ? { detail: sanitizedDetail, upstreamStatus: status } : {}),
        });
        return;
      }
      if (status === 503 || message.includes('UNAVAILABLE')) {
        res.status(503).json({
          code: 'MODEL_OVERLOADED',
          error:
            'The AI service is temporarily experiencing high demand. Please wait a few seconds and try again.',
          ...(isDev ? { detail: sanitizedDetail, upstreamStatus: status } : {}),
        });
        return;
      }
      res.status(502).json({
        code: 'UPSTREAM_ERROR',
        error: 'Unable to reach the AI Citizen Assistant right now. Please try again shortly.',
        ...(isDev ? { detail: sanitizedDetail, upstreamStatus: status } : {}),
      });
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
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req: Request, res: Response) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`SevaiFlow AI server running at http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start SevaiFlow AI server:', err);
  process.exit(1);
});
