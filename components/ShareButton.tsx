"use client";

import { useState } from "react";
import { site } from "@/lib/site";

export function ShareButton({ className = "btn btn-bone" }: { className?: string }) {
  const [msg, setMsg] = useState("");

  async function share() {
    const url = window.location.href.split("#")[0];
    try {
      if (navigator.share) {
        await navigator.share({ title: site.share.title, text: site.share.text, url });
        return;
      }
      await navigator.clipboard.writeText(url);
      setMsg("Enlace copiado al portapapeles");
    } catch (err) {
      if ((err as DOMException)?.name === "AbortError") return;
      setMsg("No se pudo compartir. Copia la dirección de la barra del navegador.");
    }
    window.setTimeout(() => setMsg(""), 4000);
  }

  return (
    <div>
      <button type="button" onClick={share} className={className}>
        <span className="btn-label">{site.share.label}</span>
        <span className="btn-arrow" aria-hidden>
          →
        </span>
      </button>
      <p role="status" aria-live="polite" className="mt-4 min-h-5 font-sans text-sm text-bone/70">
        {msg}
      </p>
    </div>
  );
}
