'use client';

import { FormEvent, useState } from 'react';

type State = 'idle' | 'loading' | 'success' | 'error';

export function InquiryForm() {
  const [status, setStatus] = useState<State>('idle');
  const [message, setMessage] = useState('');

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus('loading');
    setMessage('');

    const formData = new FormData(event.currentTarget);
    const payload = Object.fromEntries(formData.entries());

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(payload)
      });

      const data = (await response.json()) as { message?: string };

      if (!response.ok) {
        throw new Error(data.message || 'Si è verificato un errore.');
      }

      setStatus('success');
      setMessage(data.message || 'Richiesta inviata con successo.');
      event.currentTarget.reset();
    } catch (error) {
      setStatus('error');
      setMessage(error instanceof Error ? error.message : 'Impossibile inviare la richiesta.');
    }
  }

  return (
    <form className="inquiry-form" onSubmit={handleSubmit}>
      <div className="form-grid">
        <label>
          Nome
          <input type="text" name="name" placeholder="Il tuo nome" required />
        </label>
        <label>
          Email
          <input type="email" name="email" placeholder="nome@email.it" required />
        </label>
        <label>
          Telefono
          <input type="tel" name="phone" placeholder="+39" />
        </label>
        <label>
          Arrivo
          <input type="date" name="checkIn" />
        </label>
        <label>
          Partenza
          <input type="date" name="checkOut" />
        </label>
        <label>
          Ospiti
          <input type="number" name="guests" min="1" max="6" defaultValue="2" />
        </label>
      </div>
      <label>
        Messaggio
        <textarea name="message" rows={5} placeholder="Indicaci date, esigenze o preferenze." required />
      </label>
      <button type="submit" className="button button--primary" disabled={status === 'loading'}>
        {status === 'loading' ? 'Invio in corso...' : 'Richiedi disponibilità'}
      </button>
      {message ? <p className={`form-message form-message--${status}`}>{message}</p> : null}
    </form>
  );
}
