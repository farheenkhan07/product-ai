import type { PromoBannerProps } from "@/components/rich/types";

export function PromoBanner({ title, subtitle }: PromoBannerProps) {
  return (
    <aside
      aria-label={title}
      className="rounded-xl border border-sky-200 bg-sky-50 px-6 py-8 text-center"
    >
      <h2 className="text-xl font-semibold tracking-tight text-slate-900">{title}</h2>
      <p className="mt-1 text-slate-700">{subtitle}</p>
    </aside>
  );
}
