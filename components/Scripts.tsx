'use client';

import { useEffect } from 'react';

/**
 * The original site loaded these vendor + init scripts, in this exact order,
 * at the very end of <body>. Two hard requirements shape how we load them:
 *
 *  1. Strict order — jQuery must exist before its plugins; GSAP core before
 *     its plugins; everything before `script.js` / `script-gsap.js`.
 *  2. Post-DOM execution — `script-gsap.js` calls `ScrollSmoother.create(...)`
 *     immediately (not inside a ready handler) and bails unless
 *     `#smooth-wrapper` already exists. So the init must run after the page
 *     markup is in the DOM, i.e. end-of-body, exactly as the original did.
 *
 * `next/script` guarantees order only for `beforeInteractive`, which runs in
 * <head> before the body exists — that would break requirement 2. So we inject
 * the scripts ourselves, sequentially (awaiting each `onload`), after mount.
 * This is the single source of truth for the script list (DRY); the three
 * contact-form scripts are harmless no-ops on pages without a form.
 *
 * Because we inject after mount, the real `DOMContentLoaded` / `load` events
 * have usually already fired — yet `script.js` registers its preloader,
 * custom-cursor and other setup on exactly those events. So once every script
 * has loaded we re-dispatch both events, which triggers those freshly
 * registered handlers and reproduces the original end-of-body timing.
 */
const SCRIPTS: string[] = [
  '/cdn-cgi/scripts/5c5dd728/cloudflare-static/email-decode.min.js',
  '/js/jquery.js',
  '/js/popper.min.js',
  '/js/bootstrap.min.js',
  '/js/jquery.fancybox.js',
  '/js/jquery-ui.js',
  '/js/gsap.js',
  '/js/three.js',
  '/js/hover-effect.umd.js',
  '/js/gsap-scroll-to-plugin.js',
  '/js/gsap-scroll-smoother.js',
  '/js/gsap-scroll-trigger.js',
  '/js/gsap-split-text.js',
  '/js/split-type.min.js',
  '/js/parallaxie.js',
  '/js/jquery.magnific-popup.min.js',
  '/js/wow.js',
  '/js/bxslider.js',
  '/js/nice-select.min.js',
  '/js/knob.js',
  '/js/appear.js',
  '/js/slick.js',
  '/js/swiper.min.js',
  '/js/mixitup.js',
  '/js/script.js',
  '/js/script-gsap.js',
  // Form handling — only active where a matching form exists.
  '/js/jquery.validate.min.js',
  '/js/jquery.form.min.js',
  '/js/custom-contact.js',
];

export default function Scripts() {
  useEffect(() => {
    // Guard against double-injection under React Strict Mode / Fast Refresh.
    if (document.getElementById('legacy-script-0')) return;

    let cancelled = false;
    const load = (src: string, id: string) =>
      new Promise<void>((resolve) => {
        const s = document.createElement('script');
        s.src = src;
        s.id = id;
        s.async = false;
        s.onload = () => resolve();
        s.onerror = () => resolve(); // don't stall the chain on a single failure
        document.body.appendChild(s);
      });

    (async () => {
      for (let i = 0; i < SCRIPTS.length; i++) {
        if (cancelled) return;
        await load(SCRIPTS[i], `legacy-script-${i}`);
      }
      if (cancelled) return;
      // Fire the lifecycle events the just-loaded scripts are waiting on.
      document.dispatchEvent(new Event('DOMContentLoaded'));
      window.dispatchEvent(new Event('load'));
    })();

    return () => {
      cancelled = true;
    };
  }, []);

  return null;
}
