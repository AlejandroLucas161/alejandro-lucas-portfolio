import type { MouseEvent } from 'react';

export function scrollToTop(event: MouseEvent<HTMLAnchorElement>) {
  event.preventDefault();
  window.scrollTo({ top: 0, behavior: 'smooth' });
  if (window.location.hash) {
    history.replaceState(
      null,
      '',
      window.location.pathname + window.location.search,
    );
  }
}
