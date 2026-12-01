import Link from "next/link";
import { LOCALES, type Locale, BRAND_NAME, SHARE_IMAGE } from "@/lib/config";
import "../../../about.css";

// About = her approved Claude Design file (30 Nov): docs/06-design/claude-design-30nov/about/orarito-about.html.
// Text word for word. The site's own header and footer wrap it (the design's nav and footer are not repeated).
// Open items done: door icons = the site's real tab icons · buttons and links wired · hero photo = hero-room-hq.jpg (2752 px).
// English only (Arabic hidden).
const ABOUT_DESC = "Dr. Yumna Aboughaly, Aesthetic dentist and orthodontist, founder of Orarito: oral care as considered as your skincare.";
// Link preview (1 Dec): the share card shows "About · Orarito" (its existing page title), not just "Orarito".
export const metadata = {
  title: "About",
  description: ABOUT_DESC,
  openGraph: { title: `About · ${BRAND_NAME}`, description: ABOUT_DESC, siteName: BRAND_NAME, type: "website", images: [SHARE_IMAGE] },
  twitter: { card: "summary_large_image", title: `About · ${BRAND_NAME}`, description: ABOUT_DESC, images: [SHARE_IMAGE.url] },
};

export function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}

const Ico = ({ children }: { children: React.ReactNode }) => (
  <svg viewBox="0 0 24 24" className="ico" aria-hidden="true">{children}</svg>
);

export default async function About({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  const L = (p: string) => `/${locale}${p}`;
  return (
    <div className="abt" lang="en" dir="ltr">
      <header className="hero"><div className="wrap">
        <p className="caps">DENTIST-LED · EVIDENCE-INFORMED</p>
        <h1>Your smile.<br />Your <em>ritual</em>.</h1>
        <div className="intro">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="avatar" src="/img/dr-yumna-avatar.jpg" alt="Dr. Yumna Aboughaly" width={64} height={64} />
          <p>I&rsquo;m Dr. Yumna Aboughaly, Aesthetic dentist and orthodontist — founder of Orarito, where oral care becomes a ritual, as considered as your skincare. Explore the method, the tools and the science behind your smile.</p>
        </div>
        <div className="btns"><Link className="btn solid" href={L("/daily-ritual#evening")}>Start tonight&rsquo;s step</Link><Link className="btn ghost" href={L("#whisper-h")}>Whisper it</Link></div>
        <div className="links caps"><Link href={L("/ritual")}>THE RITUAL</Link><Link href={L("/guide")}>ORAL BOUTIQUE</Link><Link href={L("/health")}>ORAL LAB</Link><Link href={L("#whisper-h")}>WHISPER IT</Link></div>
      </div></header>

      <section className="s-cream tex"><div className="wrap"><div className="narrow">
        <div className="label"><span className="num">01</span><span className="caps">MY STORYLINE</span></div>
        <h2>It began in my chair. <em>With the questions women ask quietly.</em></h2>
        <p>We have a confession: for years, our skin got the whole evening, and our smile got the last minute of it.</p>
        <p>And I kept hearing one line: &quot;No one ever told me that.&quot;</p>
        <p>I am the dentist among us, and I am one of us: I stand at the same shelf and ask the same questions. For years, I heard them in my chair too. Which toothpaste? Is this normal? Women wished for one place to feel as sure about their smile as they do about their skin.</p>
      </div></div></section>

      <section className="s-khaki tex chair"><div className="wrap">
        <p className="caps">HEARD IN MY CHAIR</p>
        <div className="quotes"><div className="quote">&quot;Why do my gums bleed when I brush?&quot;</div><div className="quote">&quot;Which toothpaste should I take home?&quot;</div><div className="quote">&quot;Is this normal?&quot;</div></div>
        <p className="under">So I started writing them down. That list is where Orarito began.</p>
      </div></section>

      <section className="s-linen tex"><div className="wrap"><div className="narrow">
        <div className="label"><span className="num">02</span><span className="caps">THE GAP</span></div>
        <h2>The questions were never the problem. <em>The answers were scattered.</em></h2>
        <p>Over the years, I saw a gap between what women asked me and what they could find: no one place that shows what is right, what is wrong, and why. Orarito is how I fill it.</p>
      </div></div></section>

      <section className="s-sage tex"><div className="wrap">
        <div className="narrow">
          <div className="label"><span className="num">03</span><span className="caps">THE AESTHETIC AND WELLNESS DUO</span></div>
          <h2>Your smile deserves the ritual your <em>skin</em> already has.</h2>
          <p>So we gathered everything, the method, the tools, the science, and placed it in one calm room. A dentist&rsquo;s knowledge. Your ritual. Finally together.</p>
        </div>
        <div className="doors">
          <Link className="door" href={L("/ritual")}>
            <Ico><g transform="rotate(-32 12 12)"><path d="M2.5 14.2h9.5" /><rect x="12" y="12.9" width="8" height="2.6" rx="1.3" /><path d="M13.8 12.9v-2.6M15.9 12.9v-2.6M18 12.9v-2.6" /></g><path d="M17.6 16.2c1.1 1.3 1.7 2.3 1.7 3a1.7 1.7 0 0 1-3.4 0c0-.7.6-1.7 1.7-3z" /></Ico>
            <h3>The Ritual</h3><p className="tag">The way.</p><p>How to brush, clean between your teeth, care for your tongue and rinse, step by step, in the right order.</p>
          </Link>
          <Link className="door" href={L("/guide")}>
            <Ico><path d="M4 9.5h16l-1.5-5h-13z" /><path d="M4 9.5a2 2 0 0 0 4 0 2 2 0 0 0 4 0 2 2 0 0 0 4 0 2 2 0 0 0 4 0" /><path d="M5.5 11.3v9.2h13v-9.2" /><path d="M10 20.5v-4.3a2 2 0 0 1 4 0v4.3" /></Ico>
            <h3>Oral boutique</h3><p className="tag">The things.</p><p>Every tool in a routine, explained: which one, for whom, and when.</p>
          </Link>
          <Link className="door" href={L("/health")}>
            <Ico><path d="M9.5 3.5h5" /><path d="M10.5 3.5v5.2L5.4 17.6a2 2 0 0 0 1.7 2.9h9.8a2 2 0 0 0 1.7-2.9l-5.1-8.9V3.5" /><path d="M12 18.3c-.1-2.4 1.3-4 3.3-4.4.2 2.3-1.1 4-3.3 4.4z" /><path d="M12 18.3c.6-1.2 1.6-2.2 2.6-2.8" /></Ico>
            <h3>Oral Lab</h3><p className="tag">The why.</p><p>Your mouth&rsquo;s microbiome, and what your mouth shares with the rest of your body, each link with its source.</p>
          </Link>
        </div>
      </div></section>

      <section className="s-cream tex"><div className="wrap">
        <div className="narrow"><div className="label"><span className="num">04</span><span className="caps">HOW IT WORKS FOR YOU</span></div>
        <h2>Come with a concern. <em>Leave with tonight&rsquo;s step.</em></h2></div>
        <ol className="steps">
          <li><span className="n">1</span><b>Bring your question.</b> Bleeding, dryness, sensitivity, breath: start where you are.</li>
          <li><span className="n">2</span><b>Find your tools.</b> See which ones suit your mouth, and why.</li>
          <li><span className="n">3</span><b>Do it tonight.</b> Watch the method, then try it at your sink.</li>
        </ol>
      </div></section>

      <section className="s-pink tex"><div className="wrap"><div className="narrow">
        <div className="label"><span className="num">05</span><span className="caps">WHO WRITES IT</span></div>
        <h2>Every guide, written and reviewed by me. <em>Every source, shown.</em></h2>
        <p>I write and review the guides myself, from my years in dentistry and from the evidence. Each one shows its sources.</p>
        <p>No brand can pay to change a comparison. If a link ever earns us a commission, we will say so.</p>
        <p className="caps trust">WRITTEN AND REVIEWED BY DR. YUMNA ABOUGHALY</p>
      </div></div></section>

      <section className="s-linen tex whisper"><div className="wrap"><div className="narrow">
        <p className="caps">WHISPER IT</p>
        <h2>Your question may be <em>her</em> answer.</h2>
        <p>The question you are shy to ask is rarely yours alone. What you ask through Whisper It may help another woman who never asked.</p>
        <Link className="btn solid" href={L("#whisper-h")}>Whisper it</Link>
      </div></div></section>

      <section className="s-mocha tex close"><div className="wrap"><div className="narrow">
        <h2>Longevity is not a number. <em>It is a moment.</em></h2>
        <p>Biting into an apple. Sharing a meal with the people you love. Feeling at home in your smile at seventy. It starts with one small step, tonight.</p>
        <p>You are worth that certainty. Your trust gets the same care.</p>
        <p className="sig">Until tonight,<br />Dr. Yumna Aboughaly</p>
        <Link className="btn" href={L("/daily-ritual#evening")}>Start tonight&rsquo;s step</Link>
      </div></div></section>
    </div>
  );
}
