const blocks = [
  '.wrap.section:not(.detail-body, .presence, .cases, [data-library], [data-jobs])',
  '.page-hero > :is(.hero-intro, .hero-image)',
  '.business-hero-inner > *',
  '.detail-hero + .media',
  '.detail-body > :is(.takeaways, .stack, .reading)',
  '.case-story',
  '.logo-strip',
  '.home-gateways > .gateway-column',
  '.presence > :is(h2, img, .presence-caption)',
  '.cases > :is(.cases-heading, .case-track)',
  '.home-closing .home-section-title',
  '.home-closing-pair > article',
  '.home-project > .wrap',
  '.directory-intro',
  '.directory-detail',
  '.directory-process',
  '.directory-comparison > .wrap',
  '.sector-intro',
  '.sector-section:not(.sector-work)',
  '.sector-work-layout',
  '.industry-close-inner',
  '.contact-layout',
  '[data-library] :is(.featured, [data-entry])',
  '[data-jobs] .job',
  '.cta > .wrap',
].join(', ');

export function initScrollReveal(main: HTMLElement) {
  if (!('IntersectionObserver' in window) || !('animate' in Element.prototype)) return;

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
  }, { rootMargin: '0px 0px -24px' });

  for (const block of main.querySelectorAll(blocks)) {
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

  main.addEventListener('focusin', revealFocusedBlock);
  reduced.addEventListener('change', cancelAnimations);
  return () => {
    observer.disconnect();
    cancelAnimations();
    main.removeEventListener('focusin', revealFocusedBlock);
    reduced.removeEventListener('change', cancelAnimations);
  };
}
