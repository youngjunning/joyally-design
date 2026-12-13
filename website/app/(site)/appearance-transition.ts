let activeTransition: ViewTransition | null = null;

export function transitionAppearance(update: () => void) {
  const site = document.querySelector<HTMLElement>('.jyd-site');
  if (!site || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    update();
    return;
  }

  if (document.startViewTransition) {
    activeTransition?.skipTransition();
    site.classList.add('jyd-theme-transitioning');
    const transition = document.startViewTransition(update);
    activeTransition = transition;
    void transition.finished.finally(() => {
      if (activeTransition === transition) {
        activeTransition = null;
        site.classList.remove('jyd-theme-transitioning');
      }
    });
    return;
  }

  if (site.classList.contains('jyd-theme-cover')) return;
  site.style.setProperty('--jyd-transition-bg', getComputedStyle(site).backgroundColor);
  site.classList.add('jyd-theme-transitioning', 'jyd-theme-cover');
  window.setTimeout(() => {
    update();
    site.classList.remove('jyd-theme-cover');
    window.setTimeout(() => {
      site.classList.remove('jyd-theme-transitioning');
      site.style.removeProperty('--jyd-transition-bg');
    }, 280);
  }, 160);
}
