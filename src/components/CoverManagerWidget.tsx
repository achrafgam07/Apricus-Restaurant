import { useEffect, useRef } from "react";

declare global {
  interface Window {
    iFrameResize?: (opts?: unknown, target?: Element) => void;
  }
}

interface CoverManagerWidgetProps {
  height?: number;
  title?: string;
  className?: string;
}

export default function CoverManagerWidget({
  height = 550,
  title = "Reservas — Apricus Gastrobar",
  className = "",
}: CoverManagerWidgetProps) {
  const iframeRef = useRef<HTMLIFrameElement | null>(null);
  const src = "https://www.covermanager.com/reservation/module_restaurant/gastrobar-apricus/spanish";

  useEffect(() => {
    let cancelled = false;

    const ensureScript = () =>
      new Promise<void>((resolve, reject) => {
        if (typeof window === "undefined") return resolve();
        if (window.iFrameResize) return resolve();
        
        const s = document.createElement("script");
        s.src = "https://www.covermanager.com/js/iframeResizer/iframeResizer.min.js";
        s.async = true;
        s.onload = () => resolve();
        s.onerror = () => reject(new Error("Failed to load iframeResizer"));
        document.head.appendChild(s);
      });

    ensureScript().then(() => {
      if (!cancelled && window.iFrameResize && iframeRef.current) {
        window.iFrameResize({ log: false }, iframeRef.current);
      }
    }).catch((error) => {
      console.warn("CoverManager iframe resizer failed to load:", error);
    });

    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <div className={`w-full ${className}`}>
      <iframe
        ref={iframeRef}
        id="gastrobar-apricus"
        title={title}
        src={src}
        allow="payment"
        frameBorder={0}
        width="100%"
        height={height}
        loading="lazy"
        className="w-full border-0 rounded-lg shadow-lg"
        style={{ minHeight: height }}
      />
      <noscript>
        <div className="p-6 bg-muted rounded-lg text-center">
          <p className="mb-4">JavaScript is required for the booking widget.</p>
          <a 
            href={src} 
            target="_blank" 
            rel="noopener noreferrer"
            className="inline-flex items-center px-6 py-3 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors"
          >
            Open Reservations
          </a>
        </div>
      </noscript>
    </div>
  );
}
