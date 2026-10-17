import { useEffect, useImperativeHandle, useRef, useState, type Ref } from "react";

const WIDGET_W = 304; // reCAPTCHA v2 checkbox size (fixed by Google)
const WIDGET_H = 78;
const MAX_SCALE = 0.85; // make it a bit smaller than default; use 1 for full size

/**
 * Lightweight Google reCAPTCHA v2 ("I'm not a robot" checkbox).
 * No extra npm package. The Google script is only loaded when the widget
 * scrolls near the viewport, so it doesn't hurt Lighthouse performance.
 */

type GRecaptcha = {
  render: (
    el: HTMLElement,
    opts: {
      sitekey: string;
      callback: (token: string) => void;
      "expired-callback": () => void;
      "error-callback": () => void;
    },
  ) => number;
  reset: (id?: number) => void;
};

declare global {
  interface Window {
    grecaptcha?: GRecaptcha;
    __onRecaptchaLoad?: () => void;
  }
}

export type RecaptchaHandle = { reset: () => void };

let loader: Promise<void> | null = null;

function loadRecaptchaScript(): Promise<void> {
  if (window.grecaptcha?.render) return Promise.resolve();
  loader ??= new Promise<void>((resolve, reject) => {
    window.__onRecaptchaLoad = () => resolve();
    const s = document.createElement("script");
    s.src =
      "https://www.google.com/recaptcha/api.js?onload=__onRecaptchaLoad&render=explicit";
    s.async = true;
    s.defer = true;
    s.onerror = () => {
      loader = null; // allow a retry
      reject(new Error("Failed to load reCAPTCHA"));
    };
    document.head.appendChild(s);
  });
  return loader;
}

export function Recaptcha({
  siteKey,
  onChange,
  ref,
}: {
  siteKey: string;
  /** token when solved, null when expired or errored */
  onChange: (token: string | null) => void;
  ref?: Ref<RecaptchaHandle>;
}) {
  const outer = useRef<HTMLDivElement>(null);
  const container = useRef<HTMLDivElement>(null);
  const widgetId = useRef<number | null>(null);
  const onChangeRef = useRef(onChange);
  const [scale, setScale] = useState(MAX_SCALE);

  // Shrink on narrow screens so the widget never overflows; never exceed MAX_SCALE.
  useEffect(() => {
    const el = outer.current;
    if (!el) return;
    const ro = new ResizeObserver(([entry]) => {
      setScale(Math.min(MAX_SCALE, entry.contentRect.width / WIDGET_W));
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    onChangeRef.current = onChange;
  });

  useImperativeHandle(ref, () => ({
    reset: () => {
      if (widgetId.current !== null) window.grecaptcha?.reset(widgetId.current);
      onChangeRef.current(null);
    },
  }));

  useEffect(() => {
    const el = container.current;
    if (!el || !siteKey) return;
    let cancelled = false;

    const render = async () => {
      try {
        await loadRecaptchaScript();
      } catch {
        return;
      }
      if (cancelled || widgetId.current !== null || !window.grecaptcha) return;
      widgetId.current = window.grecaptcha.render(el, {
        sitekey: siteKey,
        callback: (token) => onChangeRef.current(token),
        "expired-callback": () => onChangeRef.current(null),
        "error-callback": () => onChangeRef.current(null),
      });
    };

    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          io.disconnect();
          void render();
        }
      },
      { rootMargin: "400px" },
    );
    io.observe(el);

    return () => {
      cancelled = true;
      io.disconnect();
    };
  }, [siteKey]);

  // Google's checkbox is a fixed 304x78 px iframe. Scale it to fit its parent.
  return (
    <div
      ref={outer}
      className="w-full overflow-hidden"
      style={{ height: WIDGET_H * scale }}
    >
      <div
        ref={container}
        // Force Google's wrapper + iframe to their native size so no global CSS can enlarge them
        className="[&_iframe]:block [&_iframe]:h-19.5! [&_iframe]:w-76! [&_iframe]:max-w-none! [&>div]:h-[78px]! [&>div]:w-[304px]!"
        style={{
          width: WIDGET_W,
          height: WIDGET_H,
          transform: `scale(${scale})`,
          transformOrigin: "0 0",
        }}
      />
    </div>
  );
}
