import { MessageCircle } from 'lucide-react';
import { waLink } from '@/lib/site';

export function WhatsAppFab() {
  return (
    <a
      className="wa-fab"
      href={waLink('Hello AbhiSource, I have a valve / casting requirement.')}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with AbhiSource on WhatsApp"
    >
      <MessageCircle size={22} strokeWidth={1.5} aria-hidden />
      <span>WhatsApp</span>
    </a>
  );
}
