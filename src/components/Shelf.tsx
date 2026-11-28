"use client";
import Link from "next/link";
import { useState } from "react";
import type { Locale } from "@/lib/config";
import { t } from "@/lib/i18n";
import { products, headFamilies, type Product } from "@/content/guide";
import { track } from "@/lib/track";
import { useStored } from "@/lib/store";
import { Offers } from "./Offers";

type Item = { id?: string; name: string; added: string };

export function Shelf({ locale }: { locale: Locale }) {
  const en = locale === "en";
  const [items, setItems, ready] = useStored<Item[]>("shelf", []);
  const [pick, setPick] = useState("");
  const [manual, setManual] = useState("");
  const [q, setQ] = useState("");
  const [remind, setRemind] = useStored<boolean>("head_reminder", false);
  const handles = products.filter((p) => p.category === "electric-brushes" && p.heads);
  if (!ready) return null;

  const save = (it: Item) => { setItems([...items, it]); track("shelf_item_saved", { id: it.id ?? "manual" }); };
  const hits = q.length > 1 ? products.filter((p) => `${p.brand} ${p.name}`.toLowerCase().includes(q.toLowerCase())) : [];

  return (
    <div className="mx-auto max-w-3xl px-6 pt-10 grid gap-10">
      <div className="grid gap-3">
        <h1 className="font-display text-[40px] leading-tight">{en ? "My tools" : "My tools"}</h1>
        <p className="text-[17px] text-muted leading-relaxed">{en ? "Save your tools once. We'll show you what fits them in Kuwait, and when to replace." : "احفظي أدواتكِ مرة واحدة، ونريكِ ما يناسبها في الكويت ومتى تغيّرينها."}</p>
      </div>

      <section className="bg-linen panel p-6 grid gap-4">
        <h2 className="font-display text-[24px]">{en ? "Add a tool" : "أضيفي أداة"}</h2>
        <label className="grid gap-1 text-sm">{en ? "Choose your electric brush" : "اختاري فرشاتكِ الكهربائية"}
          <select value={pick} onChange={(e) => setPick(e.target.value)} className="min-h-12 rounded-full border hairline bg-white px-4">
            <option value="">{en ? "Select…" : "اختاري…"}</option>
            {handles.map((p) => <option key={p.id} value={p.id}>{p.brand} {p.name}</option>)}
          </select>
        </label>
        <button disabled={!pick} onClick={() => { const p = products.find((x) => x.id === pick)!; save({ id: p.id, name: `${p.brand} ${p.name}`, added: new Date().toISOString().slice(0, 10) }); setPick(""); }} className="btn-primary justify-self-start disabled:opacity-40">{en ? "Save to my shelf" : "احفظي في رفّي"}</button>
        <label className="grid gap-1 text-sm">{en ? "Not in the list? Type its name (we'll review it)" : "ليست في القائمة؟ اكتبي اسمها (سنراجعها)"}
          <input value={manual} onChange={(e) => setManual(e.target.value)} className="min-h-12 rounded-full border hairline bg-white px-4" />
        </label>
        <button disabled={manual.trim().length < 2} onClick={() => { save({ name: manual.trim(), added: new Date().toISOString().slice(0, 10) }); setManual(""); }} className="btn-secondary justify-self-start disabled:opacity-40">{en ? "Send for review" : "أرسليها للمراجعة"}</button>
      </section>

      {items.length > 0 && (
        <section className="grid gap-6">
          <h2 className="font-display text-[26px]">{en ? "Saved" : "المحفوظ"}</h2>
          {items.map((it, i) => {
            const p = it.id ? products.find((x) => x.id === it.id) : undefined;
            const heads: Product[] = p?.heads ? products.filter((x) => x.category === "replacement-heads" && x.heads === p.heads) : [];
            return (
              <article key={i} className="tex-cream panel p-6 grid gap-4 border hairline">
                <div className="flex justify-between gap-4">
                  <div><p className="font-display text-[22px]">{it.name}</p><p className="text-[12px] text-muted">{en ? "Saved " : "حُفظت "}{it.added}{!p && (en ? " · waiting for manual review" : " · بانتظار المراجعة")}</p></div>
                  <button onClick={() => setItems(items.filter((_, j) => j !== i))} className="text-sm underline">{en ? "Remove" : "إزالة"}</button>
                </div>
                {p?.heads && <p className="text-[15px] text-muted">{t(headFamilies[p.heads], locale)}</p>}
                {heads.length > 0 && (
                  <div className="grid gap-3" onMouseEnter={() => track("compatible_head_viewed", { handle: p!.id })}>
                    <p className="text-[13px] text-olive">{en ? "Compatible replacement heads in Kuwait" : "رؤوس متوافقة متوفرة في الكويت"}</p>
                    {heads.map((h) => <div key={h.id} className="grid gap-2"><Link href={`/${locale}/guide/product/${h.id}`} className="underline">{h.brand} {h.name}</Link><Offers product={h} locale={locale} /></div>)}
                  </div>
                )}
                {p?.heads && heads.length === 0 && <p className="text-[14px] text-muted">{en ? "[PLACEHOLDER] No compatible heads in our Kuwait data yet." : "[نص مؤقت] لا رؤوس متوافقة في بياناتنا بعد."}</p>}
                <p className="text-[14px]">{en ? "When to replace: every 3–4 months, or sooner if the bristles splay." : "متى تغيّرينها: كل ٣–٤ أشهر، أو أبكر إذا تفرّقت الشعيرات."}</p>
              </article>
            );
          })}
          <label className="flex gap-3 items-start text-[15px]"><input type="checkbox" checked={remind} onChange={(e) => setRemind(e.target.checked)} className="mt-1 w-5 h-5 accent-[#5F6B4B]" />{en ? "Email me a reminder every 3 months (you'll confirm by email)." : "أرسلوا لي تذكيرًا كل ٣ أشهر (ستؤكدين عبر البريد)."}</label>
        </section>
      )}

      <section className="grid gap-3">
        <h2 className="font-display text-[24px]">{en ? "Saw a new product? Compare it with what I have" : "رأيتِ منتجًا جديدًا؟ قارنيه بما عندك"}</h2>
        <input value={q} onChange={(e) => setQ(e.target.value)} onBlur={() => q && track("compare_new_product_searched", { q })} placeholder={en ? "e.g. Sonicare, Waterpik" : "مثلًا: Sonicare، Waterpik"} className="min-h-12 rounded-full border hairline bg-white px-5" aria-label={en ? "Search products" : "ابحثي عن منتج"} />
        <ul className="grid gap-2">{hits.map((p) => <li key={p.id}><Link href={`/${locale}/guide/product/${p.id}`} className="underline">{p.brand} {p.name}</Link></li>)}</ul>
        {q.length > 1 && hits.length === 0 && <p className="text-muted text-sm">{en ? "Not in our data yet. We note every search to know what to add." : "غير موجود في بياناتنا بعد. نسجّل كل بحث لنعرف ما نضيفه."}</p>}
      </section>

      <p className="text-[13px] text-muted border-t hairline pt-4">{en ? "Your tools are stored only to show what fits them. Never sold or shared." : "تُحفظ أدواتكِ فقط لنريكِ ما يناسبها. لا تُباع ولا تُشارك أبدًا."}</p>
    </div>
  );
}
