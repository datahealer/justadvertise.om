'use client';

import { FormEvent, ReactNode } from 'react';
import { SITE } from '@/lib/data/site';

/**
 * The site is a static export with no server to post to, so the enquiry form
 * hands the message to WhatsApp, the channel the agency already answers on.
 * Fields are read by `name`; the surrounding markup stays the template's.
 */
export default function ContactForm({
  className,
  id,
  children,
}: {
  className?: string;
  id?: string;
  children: ReactNode;
}) {
  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const field = (key: string) => String(data.get(key) ?? '').trim();
    const lines = [
      `Hi ${SITE.name}, I am ${field('name') || 'reaching out from your website'}.`,
      field('subject') && `About: ${field('subject')}`,
      field('message'),
      field('email') && `Email: ${field('email')}`,
      field('phone') && `Phone: ${field('phone')}`,
    ].filter(Boolean);
    const url = `${SITE.whatsappHref}?text=${encodeURIComponent(lines.join('\n'))}`;
    window.open(url, '_blank', 'noopener');
  }

  return (
    <form id={id} className={className} onSubmit={onSubmit}>
      {children}
    </form>
  );
}
