import { useEffect } from 'react';

/**
 * Goes to the part of the page that the address names, as in /#teachers. The browser does it by itself on
 * the built pages, but in development the page is still empty at that moment.
 */
export function useScrollToSection(isNeeded) {
  useEffect(() => {
    const id = window.location.hash.slice(1);
    if (isNeeded && id) document.getElementById(id)?.scrollIntoView({ behavior: 'instant' });
  }, [isNeeded]);
}
