'use client';

import { useState, useCallback, useRef, type FormEvent, type KeyboardEvent } from 'react';
import { motion } from 'framer-motion';
import suggestedQuestions from '../data/faqs';

const CONVEX_URL = import.meta.env.VITE_CONVEX_URL ?? '';
const CHAT_URL = CONVEX_URL.replace('.convex.cloud', '.convex.site') + '/api/chat';
const SESSION_ID = 'landing-demo';

interface ChatMessage {
  role: 'visitor' | 'agent';
  text: string;
}

function SparkleIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M4.667 2A4.667 4.667 0 0 0 8 4.667 4.667 4.667 0 0 0 4.667 2Zm0 0A4.667 4.667 0 0 0 4.667 8 4.667 4.667 0 0 0 4.667 2Zm0 0h.006H4.667Z"
        fill="currentColor"
      />
      <path
        d="M12 8c-1.5 0-3 1-3 3s1.5 3 3 3 3-1 3-3-1.5-3-3-3Z"
        fill="currentColor"
      />
      <path
        d="M4.667 2c0 2 1.333 3.333 3.333 3.333C6 5.333 4.667 4 4.667 2Z"
        fill="currentColor"
      />
    </svg>
  );
}

function ArrowUpIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M8 2v10.667M8 2l-4 4M8 2l4 4"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ThinkingDots() {
  return (
    <span style={{ display: 'inline-flex', gap: 4, alignItems: 'center' }} aria-label="Thinking">
      {[0, 1, 2].map((i) => (
        <motion.span
          key={i}
          style={{
            width: 6,
            height: 6,
            borderRadius: '50%',
            background: 'var(--text-secondary)',
            display: 'inline-block',
          }}
          animate={{ opacity: [0.3, 1, 0.3] }}
          transition={{ duration: 1.2, repeat: Infinity, delay: i * 0.2 }}
        />
      ))}
    </span>
  );
}

export default function ChatInput() {
  const [input, setInput] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'error'>('idle');
  const [errorCount, setErrorCount] = useState(0);
  const [messageCount, setMessageCount] = useState(0);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const abortRef = useRef<AbortController | null>(null);

  const sendToChat = useCallback(async (text: string) => {
    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;

    setStatus('loading');
    setMessages((prev) => {
      if (prev.length === 0) {
        return [
          { role: 'agent', text: "Hi! I'm Aurora, the AI agent running on this demo store. I can help you shop, answer questions about Conversell, or both. What can I help with?" },
          { role: 'visitor', text },
        ];
      }
      return [...prev, { role: 'visitor', text }];
    });

    try {
      const res = await fetch(CHAT_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          sessionId: SESSION_ID,
          message: text,
          pageUrl: window.location.href,
        }),
        signal: controller.signal,
      });

      if (res.status === 429) {
        setStatus('rateLimited' as any);
        return;
      }

      if (!res.ok) {
        throw new Error(`HTTP ${res.status}`);
      }

      const responseText = await res.text();
      const cleanText = responseText
        .replace(/^\s*\{[\s\S]*?"response"\s*:\s*"/, '')
        .replace(/"\s*\}\s*$/, '')
        .replace(/\\n/g, '\n')
        .replace(/\\"/g, '"');

      setMessages((prev) => [...prev, { role: 'agent', text: cleanText }]);
      setMessageCount((c) => c + 1);
      setErrorCount(0);
      setStatus('idle');
    } catch (err: any) {
      if (err?.name === 'AbortError') return;
      const next = errorCount + 1;
      setErrorCount(next);
      setStatus('error');
    }
  }, [errorCount]);

  const handleSubmit = useCallback(
    async (text: string) => {
      const trimmed = text.trim();
      if (!trimmed || status === 'loading') return;
      setInput('');
      await sendToChat(trimmed);
    },
    [status, sendToChat],
  );

  const handleFormSubmit = (e: FormEvent) => {
    e.preventDefault();
    handleSubmit(input);
  };

  const handleQuestionClick = (q: string) => {
    setInput('');
    sendToChat(q);
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(input);
    }
  };

  if (status === 'rateLimited' as any || messageCount >= 3 || errorCount >= 3) {
    return (
      <div
        style={{
          background: '#FFFFFF',
          borderRadius: 16,
          padding: '32px 24px',
          textAlign: 'center',
        }}
      >
        <p
          style={{
            fontSize: 15,
            color: 'var(--text-primary)',
            fontFamily: 'var(--font-sans)',
          }}
        >
          Demo limit reached.{' '}
          <a
            href="https://cal.com/conversell/demo"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              color: 'var(--text-accent)',
              textDecoration: 'none',
              fontWeight: 500,
            }}
          >
            Book a demo &rarr;
          </a>
        </p>
      </div>
    );
  }

  return (
    <div
      style={{
        background: '#FFFFFF',
        borderRadius: 16,
        padding: '24px 24px 16px',
        maxWidth: 650,
        margin: '0 auto',
        position: 'relative',
      }}
    >
      <span
        style={{
          position: 'absolute',
          top: -10,
          right: 16,
          background: 'var(--text-accent)',
          color: 'var(--text-on-dark)',
          fontSize: 11,
          fontWeight: 600,
          padding: '3px 10px',
          borderRadius: 999,
          textTransform: 'uppercase',
          letterSpacing: '0.05em',
        }}
      >
        DEMO
      </span>
      {messages.length === 0 && (
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: 8,
            marginBottom: 16,
          }}
        >
          {suggestedQuestions.map((q) => (
            <button
              key={q}
              type="button"
              onClick={() => handleQuestionClick(q)}
              disabled={status === 'loading'}
              style={{
                background: 'var(--bg-canvas)',
                color: 'var(--text-accent)',
                border: '1px solid var(--border-subtle)',
                borderRadius: 20,
                padding: '8px 16px',
                fontSize: 14,
                fontFamily: 'var(--font-sans)',
                cursor: 'pointer',
                transition: 'border-color 0.2s ease, background 0.2s ease',
                opacity: status === 'loading' ? 0.6 : 1,
              }}
              onMouseEnter={(e) => {
                const el = e.currentTarget;
                el.style.borderColor = 'var(--text-accent)';
                el.style.background = 'var(--bg-blue-tint)';
              }}
              onMouseLeave={(e) => {
                const el = e.currentTarget;
                el.style.borderColor = 'var(--border-subtle)';
                el.style.background = 'var(--bg-canvas)';
              }}
            >
              {q}
            </button>
          ))}
        </div>
      )}

      {messages.length > 0 && (
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            maxHeight: 300,
            overflowY: 'auto',
            marginBottom: 16,
          }}
        >
          {messages.map((m, i) => (
            <div
              key={i}
              style={{
                background: m.role === 'agent' ? 'var(--bg-cream)' : 'var(--bg-blue-tint)',
                color: 'var(--text-primary)',
                padding: '10px 14px',
                borderRadius: 12,
                marginBottom: 8,
                fontSize: 14,
                lineHeight: 1.5,
                alignSelf: m.role === 'agent' ? 'flex-start' : 'flex-end',
                maxWidth: '90%',
                whiteSpace: 'pre-wrap',
              }}
            >
              {m.role === 'agent' && status === 'loading' && i === messages.length - 1 ? (
                <ThinkingDots />
              ) : (
                m.text
              )}
            </div>
          ))}
        </div>
      )}

      {status === 'error' && (
        <p
          style={{
            fontSize: 13,
            color: 'var(--text-secondary)',
            textAlign: 'center',
            marginBottom: 12,
            fontFamily: 'var(--font-sans)',
          }}
        >
          Something went wrong. Please try again.
        </p>
      )}

      <form
        onSubmit={handleFormSubmit}
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 8,
          borderTop: '1px solid var(--border-subtle)',
          paddingTop: 12,
        }}
      >
        <SparkleIcon />
        <input
          type="text"
          placeholder="Try Conversell on a demo store"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          disabled={status === 'loading'}
          aria-label="Ask Conversell a question"
          style={{
            flex: 1,
            border: 'none',
            outline: 'none',
            fontSize: 14,
            fontFamily: 'var(--font-sans)',
            color: 'var(--text-primary)',
            background: 'transparent',
          }}
        />
        <button
          type="submit"
          disabled={!input.trim() || status === 'loading'}
          aria-label="Send message"
          style={{
            width: 32,
            height: 32,
            borderRadius: '50%',
            background: !input.trim() || status === 'loading'
              ? 'var(--border-subtle)'
              : 'var(--bg-navy)',
            color: '#FFFFFF',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            border: 'none',
            cursor: !input.trim() || status === 'loading' ? 'default' : 'pointer',
            transition: 'background 0.2s ease',
            flexShrink: 0,
          }}
        >
          <ArrowUpIcon />
        </button>
      </form>
    </div>
  );
}
