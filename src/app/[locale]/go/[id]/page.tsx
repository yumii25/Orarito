import { LOCALES, type Locale } from "@/lib/config";
import { products } from "@/content/guide";

// Tracked outbound redirect /go/[productId-offerIndex] (brief §3.5).
// In the server build this becomes a route handler that logs outbound_click, then 302s.
export function generateStaticParams() {
  return LOCALES.flatMap((locale) => products.flatMap((p) => p.offers.map((_, i) => ({ locale, id: `${p.id}-${i}` }))));
}

export default async function Go({ params }: { params: Promise<{ locale: Locale; id: string }> }) {
  const { id } = await params;
  const cut = id.lastIndexOf("-");
  const p = products.find((x) => x.id === id.slice(0, cut));
  const offer = p?.offers[Number(id.slice(cut + 1))];
  const url = offer?.url ?? "/";
  return (
    <div className="mx-auto max-w-xl px-6 pt-16 grid gap-3 min-w-0">
      <meta httpEquiv="refresh" content={`1; url=${url}`} />
      <p>Leaving Orarito for {offer?.store}…</p>
      <a href={url} rel={p?.commission ? "sponsored nofollow" : "nofollow"} className="underline break-all">{url}</a>
    </div>
  );
}
