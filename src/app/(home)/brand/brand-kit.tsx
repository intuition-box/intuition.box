'use client';

import { useEffect, useRef, useState } from 'react';
import { Check, Copy } from 'lucide-react';
import { cn } from '@/lib/cn';

interface CopyButtonProps {
  /** Static text to copy (used for color values). */
  value?: string;
  /** Same-origin file to fetch and copy as text (used for SVG logos). */
  src?: string;
  /** Default label shown before copying. */
  label?: string;
  className?: string;
}

export function CopyButton({
  value,
  src,
  label = 'Copy',
  className,
}: CopyButtonProps) {
  const [copied, setCopied] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(
    () => () => {
      if (timer.current) clearTimeout(timer.current);
    },
    [],
  );

  async function handleCopy() {
    try {
      const text: string =
        value ??
        (src
          ? await fetch(src).then((res): Promise<string> => {
              if (!res.ok) throw new Error('Failed to fetch asset');
              return res.text();
            })
          : '');

      await navigator.clipboard.writeText(text);
      setCopied(true);
      if (timer.current) clearTimeout(timer.current);
      timer.current = setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard access can be denied or unavailable; fail silently.
    }
  }

  return (
    <button
      type="button"
      onClick={handleCopy}
      aria-label={copied ? 'Copied' : label}
      className={cn(
        'inline-flex items-center gap-1.5 rounded-lg border border-fd-border bg-fd-card px-2.5 py-1.5 text-xs font-medium text-fd-muted-foreground transition-colors hover:border-ib-brand/40 hover:text-fd-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ib-brand/50',
        className,
      )}
    >
      {copied ? (
        <Check aria-hidden className="size-3.5 text-ib-brand" />
      ) : (
        <Copy aria-hidden className="size-3.5" />
      )}
      {copied ? 'Copied' : label}
    </button>
  );
}

interface ColorSwatchProps {
  name: string;
  token: string;
  hex: string;
  rgb: string;
}

export function ColorSwatch({ name, token, hex, rgb }: ColorSwatchProps) {
  const [copied, setCopied] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(
    () => () => {
      if (timer.current) clearTimeout(timer.current);
    },
    [],
  );

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(hex);
      setCopied(true);
      if (timer.current) clearTimeout(timer.current);
      timer.current = setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard access can be denied or unavailable; fail silently.
    }
  }

  return (
    <button
      type="button"
      onClick={handleCopy}
      aria-label={`Copy ${name} hex code ${hex}`}
      className="group flex flex-col overflow-hidden rounded-2xl border border-fd-border bg-fd-card text-left transition-colors hover:border-ib-brand/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ib-brand/50"
    >
      <span
        className="flex h-24 w-full items-end justify-between p-3"
        style={{ backgroundColor: hex }}
      >
        <span
          className={cn(
            'inline-flex items-center gap-1 rounded-full bg-black/50 px-2 py-1 text-[11px] font-medium text-white backdrop-blur transition-opacity',
            copied ? 'opacity-100' : 'opacity-0 group-hover:opacity-100',
          )}
        >
          {copied ? (
            <>
              <Check aria-hidden className="size-3" />
              Copied
            </>
          ) : (
            <>
              <Copy aria-hidden className="size-3" />
              Copy
            </>
          )}
        </span>
      </span>
      <span className="flex flex-col gap-1 p-4">
        <span className="flex items-center justify-between gap-2">
          <span className="text-sm font-semibold text-fd-foreground">
            {name}
          </span>
          <span className="font-mono text-[11px] text-fd-muted-foreground">
            {token}
          </span>
        </span>
        <span className="text-xs text-fd-muted-foreground">
          {hex} · rgb({rgb})
        </span>
      </span>
    </button>
  );
}
