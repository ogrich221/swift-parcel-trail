import { useEffect } from "react";

const TAWK_SRC = "https://embed.tawk.to/6b181dcb6e074d41cb46cbfd/1k9b38p5j";

declare global {
  interface Window {
    Tawk_API?: Record<string, unknown>;
    Tawk_LoadStart?: Date;
  }
}

export function TawkChat() {
  useEffect(() => {
    if (document.querySelector(`script[src="${TAWK_SRC}"]`)) return;

    window.Tawk_API = window.Tawk_API || {};
    window.Tawk_LoadStart = new Date();

    const script = document.createElement("script");
    script.async = true;
    script.src = TAWK_SRC;
    script.charset = "UTF-8";
    document.body.appendChild(script);
  }, []);

  return null;
}
