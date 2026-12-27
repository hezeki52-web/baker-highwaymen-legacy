'use client';

import { useEffect, useState } from 'react';
import type { FormEvent } from 'react';

type Props = { recipient: string; artworks: { id: string; title: string }[] };
const topics = [
 'Artwork availability or purchase',
 'Pricing or payment questions',
 'Shipping or delivery',
 'Commission inquiry',
 'Exhibitions or gallery opportunities',
 'Press or media',
 'Highwaymen family legacy',
 'Other',
];

export default function ContactForm({ recipient, artworks }: Props) {
 const [topic, setTopic] = useState('');
 const [artworkId, setArtworkId] = useState('');
 const [draft, setDraft] = useState<{ subject: string; body: string; href: string } | null>(null);
 const [copyStatus, setCopyStatus] = useState('');

 useEffect(() => {
  const id = new URLSearchParams(window.location.search).get('artwork');
  if (id && artworks.some(artwork => artwork.id === id)) {
   setArtworkId(id);
   setTopic(topics[0]);
  }
 }, [artworks]);

 function handleSubmit(event: FormEvent<HTMLFormElement>) {
  event.preventDefault();
  const formData = new FormData(event.currentTarget);
  const name = String(formData.get('name') ?? '').trim();
  const email = String(formData.get('email') ?? '').trim();
  const message = String(formData.get('message') ?? '').trim();
  if (!name || !email || !topic || !message) {
   setCopyStatus('Please complete the required fields.');
   return;
  }
  const artworkTitle = artworks.find(artwork => artwork.id === artworkId)?.title;
  const subject = artworkTitle ? `Artwork inquiry: ${artworkTitle}` : `Artist inquiry: ${topic}`;
  const body = [
   'Dear Hezekiah Baker Jr.,',
   '',
   message,
   '',
   `Inquiry type: ${topic}`,
   ...(artworkTitle ? [`Artwork: ${artworkTitle}`] : []),
   `Name: ${name}`,
   `Reply email: ${email}`,
  ].join('\n');
  const href = `mailto:${recipient}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  setDraft({ subject, body, href });
  setCopyStatus('');
  window.location.href = href;
 }

 async function copyDraft() {
  if (!draft) return;
  try {
   await navigator.clipboard.writeText(`Subject: ${draft.subject}\n\n${draft.body}`);
   setCopyStatus('Inquiry copied. You can paste it into your email and send it to ' + recipient + '.');
  } catch {
   setCopyStatus('Could not copy automatically. You can select and copy the draft below.');
  }
 }

 return <form className="artist-inquiry-form" onSubmit={handleSubmit}>
  <div className="inquiry-fields">
   <label><span className="inquiry-label">Full name <small aria-hidden="true">*</small></span>
    <input name="name" autoComplete="name" placeholder="Your name" required maxLength={100}/>
   </label>
   <label><span className="inquiry-label">Email address <small aria-hidden="true">*</small></span>
    <input name="email" autoComplete="email" type="email" placeholder="you@example.com" required maxLength={150}/>
   </label>
  </div>
  <label><span className="inquiry-label">Reason for contacting <small aria-hidden="true">*</small></span>
   <select name="topic" value={topic} onChange={event => setTopic(event.target.value)} required>
    <option value="" disabled>Select an inquiry type</option>
    {topics.map(item => <option key={item} value={item}>{item}</option>)}
   </select>
  </label>
  <label><span className="inquiry-label">Artwork of interest <small>(optional)</small></span>
   <select name="artwork" value={artworkId} onChange={event => setArtworkId(event.target.value)}>
    <option value="">Select a painting</option>
    {artworks.map(artwork => <option key={artwork.id} value={artwork.id}>{artwork.title}</option>)}
   </select>
  </label>
  <label><span className="inquiry-label">Message <small aria-hidden="true">*</small></span>
   <textarea name="message" rows={6} placeholder="Hello, I’m interested in learning more about one of your original paintings. Is it still available?" required maxLength={1200}/>
  </label>
  <p className="inquiry-helper">Required fields are marked *. This form opens a draft in your email app; you can review it and send it directly to the artist. Nothing is submitted automatically.</p>
  <button type="submit" className="button button-dark inquiry-submit">Open email draft <span aria-hidden="true">↗</span></button>
  <p role="status" className="inquiry-status">{copyStatus}</p>
  {draft && <div className="inquiry-draft">
   <h3>Your inquiry is ready.</h3>
   <p>If your email app did not open, copy the prepared inquiry and send it to <a href={`mailto:${recipient}`}>{recipient}</a>.</p>
   <label>Prepared message
    <textarea rows={7} readOnly value={`Subject: ${draft.subject}\n\n${draft.body}`}/>
   </label>
   <div className="inquiry-draft-actions">
    <button type="button" className="button button-dark" onClick={copyDraft}>Copy inquiry</button>
    <a className="under-link" href={draft.href}>Open email app ↗</a>
   </div>
  </div>}
 </form>;
}
