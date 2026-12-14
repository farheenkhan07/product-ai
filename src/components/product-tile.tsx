"use client";

import { useState } from "react";
import { formatPrice } from "@/lib/format";
import { mirrorProductImage } from "@/lib/product-image";
import type { Product } from "@/lib/types";

type ProductTileProps = {
  product: Product;
  /** When the catalog host is down, start from the image mirror instead of requesting it. */
  preferMirror?: boolean;
};

const fallbackTone: Record<string, { background: string; foreground: string }> = {
  electronics: { background: "#dbeafe", foreground: "#1e3a8a" },
  jewelery: { background: "#fef3c7", foreground: "#92400e" },
  "men's clothing": { background: "#e2e8f0", foreground: "#1e293b" },
  "women's clothing": { background: "#fce7f3", foreground: "#9d174d" },
};

function escapeXml(value: string): string {
  return value.replace(/[&<>"']/g, (character) => {
    switch (character) {
      case "&":
        return "&amp;";
      case "<":
        return "&lt;";
      case ">":
        return "&gt;";
      case '"':
        return "&quot;";
      default:
        return "&#39;";
    }
  });
}

function fallbackImage(product: Product): string {
  const tone = fallbackTone[product.category] ?? { background: "#e2e8f0", foreground: "#334155" };
  const label = escapeXml(product.title.slice(0, 42));
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="640" height="640" viewBox="0 0 640 640">
    <rect width="640" height="640" fill="${tone.background}"/>
    <circle cx="320" cy="250" r="78" fill="none" stroke="${tone.foreground}" stroke-width="10"/>
    <path d="M250 470h140l-18-120h-104z" fill="none" stroke="${tone.foreground}" stroke-width="10" stroke-linejoin="round"/>
    <text x="320" y="560" text-anchor="middle" fill="${tone.foreground}" font-family="Arial,sans-serif" font-size="28">${label}</text>
  </svg>`;
  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}

function Star({ filled }: { filled: boolean }) {
  return (
    <svg viewBox="0 0 20 20" aria-hidden="true" className={`h-3.5 w-3.5 ${filled ? "text-amber-500" : "text-slate-300"}`}>
      <path
        fill="currentColor"
        d="M10 1.8 12.4 7l5.6.5-4.3 3.6 1.3 5.4L10 13.8 5 16.5l1.3-5.4L2 7.5 7.6 7 10 1.8Z"
      />
    </svg>
  );
}

function Rating({ rate, count }: { rate: number; count: number }) {
  const rounded = Math.round(rate);
  return (
    <p className="flex flex-wrap items-center gap-x-1.5 gap-y-0.5 text-xs text-slate-600 sm:text-sm">
      <span className="flex shrink-0" aria-hidden="true">
        {Array.from({ length: 5 }, (_, index) => (
          <Star key={index} filled={index < rounded} />
        ))}
      </span>
      <span className="sr-only">
        {rate.toFixed(1)} out of 5 stars, {count} reviews
      </span>
      <span aria-hidden="true" className="whitespace-nowrap tabular-nums">
        {rate.toFixed(1)} ({count})
      </span>
    </p>
  );
}

export function ProductTile({ product, preferMirror = false }: ProductTileProps) {
  const mirror = mirrorProductImage(product.image);
  const [imageSrc, setImageSrc] = useState(preferMirror && mirror ? mirror : product.image);
  const [added, setAdded] = useState(false);

  function handleImageError() {
    if (imageSrc.startsWith("data:")) return;
    if (mirror && imageSrc !== mirror) {
      setImageSrc(mirror);
      return;
    }
    setImageSrc(fallbackImage(product));
  }

  return (
    <article className="flex h-full flex-col rounded-xl border border-slate-200 bg-white p-3 shadow-sm">
      <div className="relative mb-3 aspect-square overflow-hidden rounded-lg bg-slate-100">
        {/* Remote catalog images are not optimized here so a blocked host can fall back locally. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={imageSrc}
          alt=""
          width={640}
          height={640}
          referrerPolicy="no-referrer"
          className="h-full w-full object-contain p-3"
          onError={handleImageError}
        />
      </div>
      <h2 className="line-clamp-2 min-h-12 text-sm font-medium leading-6 text-slate-900">{product.title}</h2>
      <p className="mt-2 text-base font-semibold text-slate-900">{formatPrice(product.price)}</p>
      <div className="mt-2 mb-4">
        <Rating rate={product.rating.rate} count={product.rating.count} />
      </div>
      <button
        type="button"
        aria-pressed={added}
        onClick={() => setAdded(true)}
        className={`mt-auto h-10 w-full shrink-0 rounded-lg text-sm font-semibold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 ${
          added
            ? "bg-emerald-700 text-white focus-visible:outline-emerald-700"
            : "bg-slate-900 text-white hover:bg-slate-700 focus-visible:outline-slate-900"
        }`}
      >
        {added ? "Added" : "Add to Cart"}
      </button>
    </article>
  );
}
