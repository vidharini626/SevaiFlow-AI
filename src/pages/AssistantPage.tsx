import React, { useEffect, useRef, useState } from 'react';
import {
  AlertCircle,
  Loader2,
  MessageSquareText,
  RefreshCw,
  Send,
  ShieldCheck,
  Trash2,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { appToEvaluatable, evaluateApplication } from '../utils/eligibility';
import type { ChatMessage } from '../types';

export function AssistantPage() {
  const {
    t,
    language,
    applications,
    chatMessages,
    addChatMessage,
    clearChatHistory,
    prefillAssistantPrompt,
    setPrefillAssistantPrompt,
  } = useApp();

  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [lastFailedPrompt, setLastFailedPrompt] = useState<string | null>(null);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (prefillAssistantPrompt) {
      setInput(prefillAssistantPrompt);
      setPrefillAssistantPrompt(null);
    }
  }, [prefillAssistantPrompt, setPrefillAssistantPrompt]);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [chatMessages, loading]);

  const buildWorkspaceSummary = () => {
    if (applications.length === 0) {
      return 'User currently has 0 stored demo applications.';
    }
    return applications
      .slice(0, 8)
      .map((app) => {
        const ev = evaluateApplication(appToEvaluatable(app));
        return `- ${app.referenceNumber}: ${app.applicantName}, Status=${app.status}, Completeness=${ev.completenessPercent}%, SampleRuleVerdict=${ev.verdict}`;
      })
      .join('\n');
  };

  const sendMessage = async (textOverride?: string, isRetry = false) => {
    const promptText = (textOverride ?? input).trim();
    if (!promptText || loading) return;

    // Build clean alternating conversation history excluding failed turns
    const cleanHistory: Array<{ role: 'user' | 'assistant'; content: string }> = [];
    for (let i = 0; i < chatMessages.length; i++) {
      const curr = chatMessages[i];
      if (curr.isError) continue;
      if (curr.role === 'user') {
        const next = chatMessages[i + 1];
        if (next && next.role === 'assistant' && !next.isError) {
          cleanHistory.push({ role: 'user', content: curr.content });
          cleanHistory.push({ role: 'assistant', content: next.content });
          i++;
        }
      }
    }
    const historyForApi = cleanHistory.slice(-8);

    if (!isRetry) {
      const userMsg: ChatMessage = {
        id: `msg-u-${Date.now()}`,
        role: 'user',
        content: promptText,
        timestamp: new Date().toISOString(),
        language,
      };
      addChatMessage(userMsg);
      setInput('');
    }

    setLastFailedPrompt(null);
    setLoading(true);

    const controller = new AbortController();
    const timeoutId = window.setTimeout(() => controller.abort(), 30000);

    try {
      const response = await fetch('/api/assistant/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        signal: controller.signal,
        body: JSON.stringify({
          message: promptText,
          language,
          history: historyForApi,
          workspaceSummary: buildWorkspaceSummary(),
        }),
      });

      const contentType = response.headers.get('content-type') || '';
      const data = contentType.includes('application/json')
        ? ((await response.json().catch(() => ({}))) as {
            reply?: string;
            error?: string;
            detail?: string;
          })
        : {};

      if (!response.ok || !data.reply) {
        setLastFailedPrompt(promptText);
        const displayError =
          data.error ||
          `${t.assistant.errorGeneric} (HTTP ${response.status})`;
        addChatMessage({
          id: `msg-e-${Date.now()}`,
          role: 'assistant',
          content: displayError,
          timestamp: new Date().toISOString(),
          language,
          isError: true,
        });
        return;
      }

      addChatMessage({
        id: `msg-a-${Date.now()}`,
        role: 'assistant',
        content: data.reply,
        timestamp: new Date().toISOString(),
        language,
      });
    } catch (err) {
      setLastFailedPrompt(promptText);
      const isAbort = err instanceof DOMException && err.name === 'AbortError';
      addChatMessage({
        id: `msg-e-${Date.now()}`,
        role: 'assistant',
        content: isAbort
          ? 'The assistant request timed out. Please try again.'
          : t.assistant.errorGeneric,
        timestamp: new Date().toISOString(),
        language,
        isError: true,
      });
    } finally {
      window.clearTimeout(timeoutId);
      setLoading(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    void sendMessage();
  };

  const renderStructuredText = (content: string) => {
    const blocks = content.split(/\n{2,}/);
    return (
      <div className="space-y-2.5 text-sm leading-relaxed">
        {blocks.map((block, bIdx) => {
          const lines = block
            .split('\n')
            .map((l) => l.trim())
            .filter(Boolean);
          const isList =
            lines.length > 1 &&
            lines.every((l) => /^([-*•]|\d+\.)\s+/.test(l));
          if (isList) {
            return (
              <ul key={bIdx} className="space-y-1.5 pl-4 list-disc">
                {lines.map((line, lIdx) => (
                  <li key={lIdx}>{line.replace(/^([-*•]|\d+\.)\s+/, '')}</li>
                ))}
              </ul>
            );
          }
          return (
            <p key={bIdx} className="whitespace-pre-line">
              {block}
            </p>
          );
        })}
      </div>
    );
  };

  return (
    <div className="space-y-5 max-w-5xl">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#0F2540]">
            {t.assistant.title}
          </h1>
          <p className="mt-1.5 text-sm text-[#334E6F] max-w-2xl">
            {t.assistant.subtitle}
          </p>
        </div>

        {chatMessages.length > 0 && (
          <button
            type="button"
            onClick={() => {
              clearChatHistory();
              setLastFailedPrompt(null);
            }}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-[#E5E1D8] bg-white hover:bg-[#FAF9F6] text-xs font-medium text-[#5B6F87] transition-colors whitespace-nowrap shrink-0"
          >
            <Trash2 className="w-3.5 h-3.5" />
            <span>{t.assistant.clearChat}</span>
          </button>
        )}
      </div>

      {/* Grounding & Safety Notice */}
      <div className="rounded-xl bg-white border border-[#E5E1D8] px-4 py-3 flex items-start gap-2.5 text-xs text-[#334E6F]">
        <ShieldCheck className="w-4 h-4 text-[#0F766E] shrink-0 mt-0.5" />
        <p className="leading-relaxed">{t.assistant.groundingNotice}</p>
      </div>

      {/* Chat Viewport */}
      <section className="rounded-xl bg-white border border-[#E5E1D8] flex flex-col min-h-[520px] max-h-[68vh]">
        <div
          className="flex-1 overflow-y-auto p-5 sm:p-6 space-y-5"
          aria-live="polite"
        >
          {/* Welcome Message */}
          <div className="flex items-start gap-3 max-w-3xl">
            <div className="w-8 h-8 rounded-lg bg-[#0F2540] text-[#5EEAD4] inline-flex items-center justify-center shrink-0 mt-0.5">
              <MessageSquareText className="w-4 h-4" />
            </div>
            <div className="rounded-xl bg-[#FAF9F6] border border-[#E5E1D8] p-4 text-[#0F2540]">
              <p className="text-xs font-semibold text-[#0F766E] mb-1">
                {t.assistant.assistantLabel}
              </p>
              <p className="text-sm text-[#334E6F] leading-relaxed">
                {t.assistant.welcomeMessage}
              </p>
            </div>
          </div>

          {/* Suggested Prompts when conversation is empty */}
          {chatMessages.length === 0 && (
            <div className="pl-11 space-y-2.5">
              <p className="text-xs font-medium text-[#5B6F87]">
                {t.assistant.suggestedHeading}
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {t.assistant.suggestedPrompts.map((prompt, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => void sendMessage(prompt)}
                    disabled={loading}
                    className="text-left p-3 rounded-lg border border-[#E5E1D8] bg-white hover:border-[#1D4ED8] hover:bg-[#FAF9F6] text-xs text-[#0F2540] transition-colors leading-relaxed"
                  >
                    {prompt}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Conversation Messages */}
          {chatMessages.map((msg) => {
            const isUser = msg.role === 'user';
            return (
              <div
                key={msg.id}
                className={`flex ${isUser ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-3xl rounded-xl p-4 ${
                    isUser
                      ? 'bg-[#0F2540] text-white'
                      : msg.isError
                      ? 'bg-[#FEF2F2] border border-[#FECACA] text-[#991B1B]'
                      : 'bg-[#FAF9F6] border border-[#E5E1D8] text-[#0F2540]'
                  }`}
                >
                  <div className="flex items-center gap-1.5 mb-1">
                    {msg.isError && (
                      <AlertCircle className="w-3.5 h-3.5 text-[#B91C1C]" />
                    )}
                    <p
                      className={`text-xs font-semibold ${
                        isUser
                          ? 'text-white/75'
                          : msg.isError
                          ? 'text-[#991B1B]'
                          : 'text-[#0F766E]'
                      }`}
                    >
                      {isUser
                        ? t.assistant.youLabel
                        : t.assistant.assistantLabel}
                    </p>
                  </div>
                  {renderStructuredText(msg.content)}
                  {msg.isError && lastFailedPrompt && (
                    <button
                      type="button"
                      onClick={() => void sendMessage(lastFailedPrompt, true)}
                      className="mt-3 inline-flex items-center gap-1.5 text-xs font-medium text-[#991B1B] underline underline-offset-4"
                    >
                      <RefreshCw className="w-3.5 h-3.5" />
                      <span>{t.assistant.retry}</span>
                    </button>
                  )}
                </div>
              </div>
            );
          })}

          {loading && (
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 rounded-lg bg-[#0F2540] text-[#5EEAD4] inline-flex items-center justify-center shrink-0">
                <Loader2 className="w-4 h-4 animate-spin" />
              </div>
              <div className="rounded-xl bg-[#FAF9F6] border border-[#E5E1D8] px-4 py-3 text-xs font-medium text-[#5B6F87]">
                {t.assistant.sending}
              </div>
            </div>
          )}

          <div ref={endRef} />
        </div>

        {/* Input Form */}
        <form
          onSubmit={handleSubmit}
          className="p-3.5 sm:p-4 border-t border-[#E5E1D8] bg-[#FAF9F6] rounded-b-xl flex items-center gap-2.5"
        >
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={t.assistant.inputPlaceholder}
            disabled={loading}
            aria-label={t.assistant.inputPlaceholder}
            className="flex-1 h-11 px-4 rounded-lg border border-[#D0C9BC] bg-white text-sm text-[#0F2540] placeholder:text-[#94A3B8] disabled:opacity-60"
          />
          <button
            type="submit"
            disabled={loading || !input.trim()}
            className="inline-flex items-center gap-2 px-5 h-11 rounded-lg bg-[#0F2540] hover:bg-[#1B365D] disabled:bg-[#94A3B8] text-white text-sm font-medium transition-colors whitespace-nowrap shrink-0"
          >
            <Send className="w-4 h-4" />
            <span className="hidden sm:inline">{t.assistant.send}</span>
          </button>
        </form>
      </section>
    </div>
  );
}
