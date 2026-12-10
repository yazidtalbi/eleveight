const blocks = [
  '.wrap.section:not(.detail-body, .home-expertise, .presence, .cases, .about-purpose, .offices-section, [data-library])',
  '.offices-section > .offices',
  '.page-hero > :is(.hero-intro, .hero-image)',
  '.business-hero-inner > *',
  '.detail-hero + .media',
  '.detail-body > :is(.takeaways, .stack, .reading)',
  '.case-story',
  '.logo-strip',
  '.presence-content',
  '.cases > :is(.cases-heading, .case-track)',
  '.home-project > .wrap',
  '.directory-intro',
  '.directory-sections > :is(.editorial-rows-layout, .directory-detail)',
  '.sector-intro',
  '.sector-section',
  '.related-directory',
  '.contact-layout',
  '[data-library] :is(.featured, [data-entry])',
  '.interior-page .cta-banner',
].join(', ');

const landingBlocks = [
  '.expertise-heading h2',
  '.expertise-card',
  '.presence-content > *',
  '.cases > :is(.cases-heading, .case-track, .cases-controls)',
  '.home-careers .careers-stage',
  '.home-contact .logo-strip',
  '.page-end .cta-banner-content',
].join(', ');

export function initScrollReveal(root: HTMLElement) {
  if (!('IntersectionObserver' in window) || !('animate' in Element.prototype)) return;

  const landing = root.classList.contains('landing-page');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const active = new Map<Element, Animation>();
  const observer = new IntersectionObserver(entries => {
    for (const { target, isIntersecting } of entries) {
      if (!isIntersecting) continue;
      observer.unobserve(target);
      if (reduced.matches || target.matches(':focus-within')) continue;

      const animation = target.animate(
        [{ opacity: 0, translate: '0 24px' }, { opacity: 1, translate: '0 0' }],
        { duration: 640, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' },
      );
      active.set(target, animation);
      const forget = () => active.delete(target);
      animation.onfinish = forget;
      animation.oncancel = forget;
    }
  }, { rootMargin: landing ? '0px' : '0px 0px -24px' });

  for (const block of root.querySelectorAll(landing ? landingBlocks : blocks)) {
    const { top, bottom, height } = block.getBoundingClientRect();
    if (height && top < innerHeight && bottom > 0) continue;
    observer.observe(block);
  }

  function cancelAnimations() {
    for (const animation of active.values()) animation.cancel();
    active.clear();
  }

  function revealFocusedBlock(event: FocusEvent) {
    if (!(event.target instanceof Element)) return;
    for (const [block, animation] of active) {
      if (block.contains(event.target)) animation.cancel();
    }
  }

  root.addEventListener('focusin', revealFocusedBlock);
  reduced.addEventListener('change', cancelAnimations);
  return () => {
    observer.disconnect();
    cancelAnimations();
    root.removeEventListener('focusin', revealFocusedBlock);
    reduced.removeEventListener('change', cancelAnimations);
  };
}
