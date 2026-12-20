export function navigateTo(path: string) {
  if (typeof window === 'undefined') return;
  const [rawPathname, hash] = path.split('#');
  const targetPathname = rawPathname || '/';

  window.history.pushState({}, '', path);
  window.dispatchEvent(new PopStateEvent('popstate'));

  if (hash) {
    requestAnimationFrame(() => {
      setTimeout(() => {
        document.getElementById(hash)?.scrollIntoView({ behavior: 'smooth' });
      }, 40);
    });
  } else if (targetPathname !== window.location.pathname || !hash) {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }
}
