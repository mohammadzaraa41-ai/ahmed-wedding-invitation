import { weddingConfig } from '../data/weddingConfig';

/**
 * Opens the native share sheet when available, otherwise falls back to WhatsApp.
 */
export async function shareInvitation(): Promise<void> {
  const url = window.location.href;
  const { title, text } = weddingConfig.share;

  if (typeof navigator.share === 'function') {
    try {
      await navigator.share({ title, text, url });
      return;
    } catch (error) {
      if (error instanceof DOMException && error.name === 'AbortError') return;
    }
  }

  const message = encodeURIComponent(`${text}\n${url}`);
  window.open(`https://wa.me/?text=${message}`, '_blank', 'noopener,noreferrer');
}
