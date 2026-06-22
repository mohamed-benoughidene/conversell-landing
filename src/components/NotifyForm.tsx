import { useState } from 'react';
import copy from '../data/copy';

export default function NotifyForm() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed || !/\S+@\S+\.\S+/.test(trimmed)) return;

    setStatus('sending');

    const endpoint = import.meta.env.VITE_NOTIFY_ENDPOINT;
    if (!endpoint) {
      console.warn('[NotifyForm] VITE_NOTIFY_ENDPOINT not set');
      await new Promise((r) => setTimeout(r, 800));
      setStatus('success');
      return;
    }

    try {
      const res = await fetch(`${endpoint}/api/notify`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: trimmed }),
      });
      const data = await res.json();
      if (data.ok) setStatus('success');
      else setStatus('error');
    } catch {
      setStatus('error');
    }
  };

  if (status === 'success') {
    return (
      <p className="notify-success">
        You're on the list. We'll email you when we have product updates.
      </p>
    );
  }

  return (
    <div>
      <form className="notify-form" onSubmit={handleSubmit}>
        <input
          type="email"
          placeholder={copy.cta.notifyPlaceholder}
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          disabled={status === 'sending'}
          required
          aria-label="Email address"
        />
        <button type="submit" disabled={status === 'sending'}>
          {status === 'sending' ? 'Sending\u2026' : copy.cta.notifyButton}
        </button>
      </form>
      {status === 'error' && (
        <p
          style={{
            color: 'rgba(255,255,255,0.7)',
            fontSize: 13,
            marginTop: 8,
            fontFamily: 'var(--font-sans)',
          }}
        >
          Something went wrong. Try again or email us at support@notifications.conversell.tech.
        </p>
      )}
    </div>
  );
}
