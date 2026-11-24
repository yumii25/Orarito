"use client";
import Link from "next/link";
import type { Locale } from "@/lib/config";
import type { Product } from "@/content/guide";
import { track } from "@/lib/track";

const STALE_DAYS = 60;
const isStale = (d: string) => (Date.now() - new Date(d).getTime()) / 86400000 > STALE_DAYS;

// Local availability: store, KWD price, last-verified date. Stale (>60 days) → "check price at store".
// Outbound links go through /go/[id] (tracked redirect, rel="sponsored nofollow" when a commission exists).
export function Offers({ product, locale }: { product: Product; locale: Locale }) {
  const en = locale === "en";
  if (!product.offers.length) return <p className="text-[14px] text-muted">{en ? "Not found in Kuwait in our last check." : "لم نجده في الكويت في آخر تحقق."}</p>;
  return (
    <ul className="grid gap-2">
      {product.offers.map((o, i) => {
        const stale = isStale(o.verifiedAt);
        return (
          <li key={i} className="flex flex-wrap items-center justify-between gap-2 border-t hairline pt-2 text-[14px]">
            <span>{o.store} · <span className="text-muted">{o.stock}</span></span>
            <span className="flex items-center gap-3">
              <span className="font-numeral text-lg">{stale || o.priceKWD == null ? (en ? "Check price at store" : "تحققي من السعر في المتجر") : `${o.priceKWD.toFixed(3)} KWD`}</span>
              <Link
                href={`/${locale}/go/${product.id}-${i}`}
                rel={product.commission ? "sponsored nofollow" : "nofollow"}
                onClick={() => track("local_availability_clicked", { store: o.store, product: product.id, country: "KW" })}
                className="underline"
              >{en ? "View" : "عرض"}</Link>
            </span>
            <span className="w-full text-[11px] text-muted">{en ? "Last checked " : "آخر تحقق "}{o.verifiedAt}</span>
          </li>
        );
      })}
    </ul>
  );
}
