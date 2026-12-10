"use client";

import { useState } from "react";
import { Check, Link2 } from "lucide-react";
import { LinkedinIcon, WhatsAppIcon } from "@/components/ui/Icon";
import { site } from "@/config/site";

export function ShareLinks({ title, path }: { title: string; path: string }) {
  const [copied, setCopied] = useState(false);
  const url = `${site.url}${path}`;

  return (
    <div className="share" aria-label="Compartilhar artigo">
      <span>Compartilhar:</span>
      <a
        href={`https://wa.me/?text=${encodeURIComponent(`${title} — ${url}`)}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Compartilhar no WhatsApp"
      >
        <WhatsAppIcon size={17} />
      </a>
      <a
        href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Compartilhar no LinkedIn"
      >
        <LinkedinIcon size={16} />
      </a>
      <button
        type="button"
        aria-label={copied ? "Link copiado" : "Copiar link"}
        onClick={async () => {
          try {
            await navigator.clipboard.writeText(window.location.href);
            setCopied(true);
            setTimeout(() => setCopied(false), 2500);
          } catch {
            /* sem permissão de área de transferência */
          }
        }}
      >
        {copied ? <Check size={16} aria-hidden="true" /> : <Link2 size={16} aria-hidden="true" />}
      </button>
      <span className="sr-only" role="status">
        {copied ? "Link copiado" : ""}
      </span>
    </div>
  );
}
