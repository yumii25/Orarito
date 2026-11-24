"use client";
import { useState } from "react";
import type { Locale } from "@/lib/config";

// Newsletter & founding members (brief §3.8): bilingual, double opt-in, no checkout.
// Production: POST to /api/subscribe → Supabase `subscribers` + Resend confirmation email.
export function FoundingMembers({ locale }: { locale: Locale }) {
  const en = locale === "en";
  const [done, setDone] = useState(false);
  return (
    <div className="bg-linen panel p-7 md:p-10 grid md:grid-cols-2 gap-6 items-center">
      <div className="grid gap-2">
        <h2 className="font-display text-[28px] leading-tight">{en ? "Become a founding member" : "كوني من العضوات المؤسِّسات"}</h2>
        <p className="text-muted leading-relaxed">{en ? "Early access to new guides, tools and services as we build them. No dates or prices promised." : "وصول مبكر إلى الأدلة والأدوات والخدمات الجديدة أثناء بنائها. دون وعود بمواعيد أو أسعار."}</p>
      </div>
      {done ? (
        <p className="text-olive">{en ? "Almost there: check your inbox to confirm." : "اقتربنا: تحققي من بريدك للتأكيد."}</p>
      ) : (
        <form className="grid gap-3" onSubmit={(e) => { e.preventDefault(); setDone(true); }}>
          <label className="grid gap-1 text-sm">{en ? "Email" : "البريد الإلكتروني"}
            <input required type="email" className="min-h-12 rounded-full border hairline bg-white px-4" />
          </label>
          <label className="flex gap-3 text-sm items-start"><input required type="checkbox" className="mt-1 w-5 h-5 accent-[#5F6B4B]" />
            <span>{en ? "Yes, email me about Orarito. I can unsubscribe any time." : "نعم، راسلوني عن Orarito، ويمكنني إلغاء الاشتراك في أي وقت."}</span>
          </label>
          <button className="btn-primary">{en ? "Join" : "انضمّي"}</button>
        </form>
      )}
    </div>
  );
}

export function MagicLink({ locale, purpose }: { locale: Locale; purpose: "routine" | "ritual" | "shelf" }) {
  const en = locale === "en";
  const [sent, setSent] = useState(false);
  // Production: supabase.auth.signInWithOtp({ email, options: { emailRedirectTo } }).
  if (sent) return <p className="text-olive">{en ? "Check your email for a sign-in link. No password needed." : "تحققي من بريدك، أرسلنا رابط الدخول. لا حاجة لكلمة مرور."}</p>;
  return (
    <form className="grid gap-3" onSubmit={(e) => { e.preventDefault(); setSent(true); }}>
      <label className="grid gap-1 text-sm">{en ? "Email" : "البريد الإلكتروني"}
        <input required type="email" className="min-h-12 rounded-full border hairline bg-white px-4" />
      </label>
      <label className="flex gap-3 text-sm items-start"><input required type="checkbox" className="mt-1 w-5 h-5 accent-[#5F6B4B]" />
        <span>{en ? "I am 18 or older." : "عمري ١٨ عامًا أو أكثر."}</span>
      </label>
      {purpose !== "shelf" && (
        <label className="flex gap-3 text-sm items-start"><input required type="checkbox" className="mt-1 w-5 h-5 accent-[#5F6B4B]" />
          <span>{en ? "I agree that my answers are stored to build my routine. I can export or delete them any time." : "أوافق على حفظ إجاباتي لبناء روتيني، ويمكنني تصديرها أو حذفها في أي وقت."}</span>
        </label>
      )}
      <button className="btn-primary">{en ? "Email me a sign-in link" : "أرسلوا لي رابط الدخول"}</button>
    </form>
  );
}
