import { useRef, useEffect, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * VideoScrollSection (Canvas-based Image Sequence edition)
 *
 * A full-viewport, pinned section that scrubs a cinematic sequence of WebP
 * images in lockstep with the user's scroll — like a flipbook that never skips.
 *
 * Smoothness is achieved via:
 *  • preloading all WebP frames into memory to guarantee zero network lag
 *  • rendering to an HTML5 canvas scaled to device pixel ratio
 *  • using GSAP's scrub tween to smoothly ease the frame values (Apple-style scroll lag)
 *  • avoiding video seek latency entirely
 *
 * @param {Object}   props
 * @param {string}   props.framePath      – Path prefix for the frame sequence
 * @param {number}   props.frameCount     – Total number of frames in the sequence
 * @param {Object}   props.overlay        – { title, subtitle } centred over the canvas
 * @param {number}   props.scrollFactor   – Viewport-height multiplier (default = 2)
 * @param {string}   props.className      – Extra classes for the wrapping <section>
 */
export default function VideoScrollSection({
  framePath = '/sequence/1/frame_',
  frameCount = 240,
  overlay = { title: 'Timeless Craft', subtitle: 'Scroll to explore the journey' },
  scrollFactor = 2,
  className = '',
}) {
  const sectionRef = useRef(null);
  const canvasRef = useRef(null);
  const titleRef = useRef(null);
  const subtitleRef = useRef(null);
  const progressElRef = useRef(null);
  const barElRef = useRef(null);

  const [ready, setReady] = useState(false);
  const [loading, setLoading] = useState(true);
  const [buffered, setBuffered] = useState(0);

  const imagesRef = useRef([]);
  const lastDrawnFrameRef = useRef(-1);
  const firstFrameLoaded = useRef(false);

  /* ================================================================ */
  /*  1. Preload Image Sequence                                       */
  /* ================================================================ */
  useEffect(() => {
    let active = true;
    const images = [];
    let loadedCount = 0;

    const drawInitialFrame = () => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext('2d');
      const img = images[0];
      if (!ctx || !img || !img.complete) return;

      const rect = canvas.getBoundingClientRect();
      const dpr = window.devicePixelRatio || 1;
      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;

      // Draw first frame
      const w = canvas.width;
      const h = canvas.height;
      const iw = img.width;
      const ih = img.height;
      const r = Math.min(w / iw, h / ih);
      let nw = iw * r;
      let nh = ih * r;
      let cx, cy, cw, ch;

      if (nw < w) {
        const scale = w / nw;
        nw *= scale;
        nh *= scale;
      }
      if (nh < h) {
        const scale = h / nh;
        nw *= scale;
        nh *= scale;
      }

      cx = (iw - (w / nw) * iw) * 0.5;
      cy = (ih - (h / nh) * ih) * 0.5;
      cw = (w / nw) * iw;
      ch = (h / nh) * ih;

      ctx.drawImage(img, cx, cy, cw, ch, 0, 0, w, h);
      lastDrawnFrameRef.current = 0;
    };

    const preloadImages = () => {
      for (let i = 1; i <= frameCount; i++) {
        const img = new Image();
        const numStr = String(i).padStart(4, '0');
        img.src = `${framePath}${numStr}.webp`;
        
        img.onload = () => {
          if (!active) return;
          loadedCount++;
          setBuffered(loadedCount / frameCount);

          if (i === 1) {
            firstFrameLoaded.current = true;
            // Draw first frame immediately as a poster frame
            drawInitialFrame();
          }

          if (loadedCount === frameCount) {
            setLoading(false);
            setReady(true);
          }
        };

        img.onerror = () => {
          if (!active) return;
          loadedCount++;
          setBuffered(loadedCount / frameCount);
          if (loadedCount === frameCount) {
            setLoading(false);
            setReady(true);
          }
        };

        images.push(img);
      }
      imagesRef.current = images;
    };

    preloadImages();

    return () => {
      active = false;
    };
  }, [framePath, frameCount]);

  /* ================================================================ */
  /*  2. Canvas Helper & Resizing                                     */
  /* ================================================================ */
  const drawFrame = (index) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const img = imagesRef.current[index];
    if (!img || !img.complete) return;

    if (lastDrawnFrameRef.current === index) return;
    lastDrawnFrameRef.current = index;

    const w = canvas.width;
    const h = canvas.height;
    const iw = img.width;
    const ih = img.height;
    const r = Math.min(w / iw, h / ih);
    let nw = iw * r;
    let nh = ih * r;
    let cx, cy, cw, ch;

    if (nw < w) {
      const scale = w / nw;
      nw *= scale;
      nh *= scale;
    }
    if (nh < h) {
      const scale = h / nh;
      nw *= scale;
      nh *= scale;
    }

    cx = (iw - (w / nw) * iw) * 0.5;
    cy = (ih - (h / nh) * ih) * 0.5;
    cw = (w / nw) * iw;
    ch = (h / nh) * ih;

    ctx.drawImage(img, cx, cy, cw, ch, 0, 0, w, h);
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const handleResize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = window.devicePixelRatio || 1;
      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;

      if (lastDrawnFrameRef.current >= 0) {
        const temp = lastDrawnFrameRef.current;
        lastDrawnFrameRef.current = -1; // force redraw
        drawFrame(temp);
      }
    };

    window.addEventListener('resize', handleResize);
    // Initial resize sizing setup
    handleResize();

    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, [ready]);

  /* ================================================================ */
  /*  3. ScrollTrigger + Canvas scrubbing                              */
  /* ================================================================ */
  useEffect(() => {
    if (!ready) return;

    const section = sectionRef.current;
    const titleEl = titleRef.current;
    const subtitleEl = subtitleRef.current;
    const pEl = progressElRef.current;
    const bEl = barElRef.current;

    if (!section) return;

    const vh = window.innerHeight;
    const scrollPx = vh * scrollFactor;

    // Local object to tween with GSAP
    const frameObj = { val: 0 };

    /* ── Main ScrollTrigger & scrub tween ── */
    const tween = gsap.to(frameObj, {
      val: frameCount - 1,
      ease: 'none',
      scrollTrigger: {
        trigger: section,
        start: 'top top',
        end: `+=${scrollPx}px`,
        pin: true,
        anticipatePin: 1,
        scrub: 0.5, // Apple-style lag/easing duration
        invalidateOnRefresh: true,
      },
      onUpdate: () => {
        const frameIndex = Math.round(frameObj.val);
        drawFrame(frameIndex);

        // Update HUD
        const progress = frameObj.val / (frameCount - 1);
        const pc = Math.round(progress * 100);
        if (pEl) pEl.textContent = `${pc}%`;
        if (bEl) bEl.style.width = `${pc}%`;
      },
    });

    /* ── text in (first 40 %) ── */
    let ti;
    if (titleEl || subtitleEl) {
      ti = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: `+=${scrollPx * 0.4}px`,
          scrub: 1,
        },
      });
      if (titleEl)
        ti.fromTo(
          titleEl,
          { opacity: 0, y: 50, scale: 0.95 },
          { opacity: 1, y: 0, scale: 1, ease: 'power2.out' }
        );
      if (subtitleEl)
        ti.fromTo(
          subtitleEl,
          { opacity: 0, y: 30 },
          { opacity: 1, y: 0, ease: 'power2.out' },
          '-=0.15'
        );
    }

    /* ── text out (last 20 %) ── */
    let to;
    if (titleEl || subtitleEl) {
      to = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: `+=${scrollPx * 0.8}px`,
          end: `+=${scrollPx * 0.2}px`,
          scrub: 1,
        },
      });
      if (titleEl)
        to.to(titleEl, { opacity: 0, y: -30, scale: 0.95, ease: 'power2.in' });
      if (subtitleEl)
        to.to(subtitleEl, { opacity: 0, y: -20, ease: 'power2.in' }, '-=0.15');
    }

    return () => {
      if (tween.scrollTrigger) tween.scrollTrigger.kill();
      tween.kill();
      if (ti && ti.scrollTrigger) ti.scrollTrigger.kill();
      if (ti) ti.kill();
      if (to && to.scrollTrigger) to.scrollTrigger.kill();
      if (to) to.kill();
    };
  }, [ready, scrollFactor, frameCount]);

  /* ================================================================ */
  /*  Render                                                           */
  /* ================================================================ */
  const barW = `${Math.round(buffered * 100)}%`;

  return (
    <section
      ref={sectionRef}
      id="video-scroll"
      className={
        'relative w-full h-screen overflow-hidden bg-dark-950 text-light-50 ' +
        className
      }
      style={{ isolation: 'isolate', contain: 'paint layout style' }}
    >
      {/* ── canvas element (GPU composited layer) ── */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full object-cover"
        style={{ willChange: 'transform' }}
      />

      {/* ── dark overlay for text legibility ── */}
      <div className="absolute inset-0 bg-dark-950/20 z-10 pointer-events-none" />

      {/* ── gradient edge blends ── */}
      <div className="absolute inset-x-0 top-0 h-48 bg-gradient-to-b from-dark-950 via-dark-950/50 to-transparent z-10 pointer-events-none" />
      <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-dark-950 via-dark-950/50 to-transparent z-10 pointer-events-none" />

      {/* ── Kashmiri decorative details ── */}
      <div className="absolute top-1/2 left-6 lg:left-12 w-px h-32 bg-gradient-to-b from-transparent via-accent-500/20 to-transparent hidden lg:block z-10" />
      <div className="absolute top-1/2 right-6 lg:right-12 w-px h-32 bg-gradient-to-b from-transparent via-accent-500/20 to-transparent hidden lg:block z-10" />

      <div className="absolute top-8 left-8 w-6 h-6 border-t border-l border-accent-500/20 z-10 hidden md:block" />
      <div className="absolute top-8 right-8 w-6 h-6 border-t border-r border-accent-500/20 z-10 hidden md:block" />
      <div className="absolute bottom-8 left-8 w-6 h-6 border-b border-l border-accent-500/20 z-10 hidden md:block" />
      <div className="absolute bottom-8 right-8 w-6 h-6 border-b border-r border-accent-500/20 z-10 hidden md:block" />

      {/* ── loading state ── */}
      {loading && (
        <div className="absolute inset-0 z-30 flex flex-col items-center justify-center bg-dark-950">
          <div className="w-14 h-14 border-2 border-accent-500/30 border-t-accent-500 rounded-none animate-spin mb-5" />
          <p className="text-caption text-fur-400 tracking-widest uppercase">
            Loading experience
          </p>
          <div className="mt-3 w-44 h-1 bg-dark-800 rounded-none overflow-hidden">
            <div
              className="h-full bg-accent-500/60 rounded-none transition-all duration-300"
              style={{ width: barW }}
            />
          </div>
        </div>
      )}

      {/* ── overlay title / subtitle ── */}
      <div className="absolute inset-0 z-20 flex flex-col items-center justify-center text-center px-6 pointer-events-none">
        <h2
          ref={titleRef}
          className="font-serif text-heading-xl md:text-display-md lg:text-display-lg text-light-50 mb-4 opacity-0 will-change-transform"
          style={{ textShadow: '0 4px 40px rgba(0,0,0,0.6)' }}
        >
          {overlay.title}
        </h2>
        <p
          ref={subtitleRef}
          className="text-body-lg md:text-heading-sm text-accent-400/90 font-light tracking-[0.2em] uppercase opacity-0 will-change-transform"
          style={{ textShadow: '0 2px 24px rgba(0,0,0,0.5)' }}
        >
          {overlay.subtitle}
        </p>
      </div>

      {/* ── scroll HUD ── */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2 pointer-events-none">
        <span ref={progressElRef} className="text-caption text-fur-400/70 font-mono tracking-wider">
          0%
        </span>
        <div className="w-20 h-px bg-fur-800/50 relative overflow-hidden">
          <div
            ref={barElRef}
            className="absolute inset-y-0 left-0 w-0 bg-accent-500/50"
          />
        </div>
      </div>

      {/* ── scroll-down chevron ── */}
      <div className="absolute bottom-24 left-1/2 -translate-x-1/2 z-20 animate-float pointer-events-none opacity-40">
        <svg
          className="w-5 h-5"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={1.5}
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
      </div>
    </section>
  );
}

