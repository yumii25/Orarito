import { LOCALES, type Locale } from "@/lib/config";

// Privacy policy (her approved opening 30 Nov: docs/05-content/legal/privacy-openings-v4-30nov.md "MERGED";
// body: docs/05-content/legal/privacy-policy-v3-creative-director-30nov.md). English only (Arabic hidden).
const CONTACT_EMAIL = "oraritoritul25@gmail.com"; // her email, 30 Nov

export function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}

const H = ({ children }: { children: React.ReactNode }) => (
  <h2 className="font-display text-[30px] md:text-[34px] leading-tight mt-6">{children}</h2>
);
const P = ({ children }: { children: React.ReactNode }) => <p className="text-[17px] leading-relaxed">{children}</p>;
// Linen-pink highlight on the words that matter (her order 30 Nov: "a feminine feeling")
const Hl = ({ children }: { children: React.ReactNode }) => (
  <span style={{ background: "linear-gradient(transparent 38%, #F1DCD2 38%, #F1DCD2 96%, transparent 96%)", padding: "0 .08em", borderRadius: "2px" }}>{children}</span>
);
const Mail = () => <a className="underline underline-offset-4" href={`mailto:${CONTACT_EMAIL}`}><strong>{CONTACT_EMAIL}</strong></a>;

export default async function Privacy({ params }: { params: Promise<{ locale: Locale }> }) {
  await params;
  return (
    <div lang="en" dir="ltr">
      <section className="c-sage px-6 py-14 md:py-20">
        <div className="mx-auto max-w-2xl grid gap-5">
          <p className="caps-label">Privacy policy</p>
          <p className="font-display text-[30px] md:text-[38px] leading-snug">
            We have a <em style={{ color: "#E8C4B8" }}>confession</em>: for years, our skin got the whole evening, and our smile got the last minute of it.
          </p>
          <P>And we kept hearing one line: <span className="font-display italic text-[21px]" style={{ color: "#E8C4B8" }}>&ldquo;No one ever told me that.&rdquo;</span></P>
          <P>The dentist among us is one of us: she stands at the same shelf and asks the same questions. For years, she heard them in her chair too. Which toothpaste? Is this normal? Women wished for one place to feel as sure about their smile as they do about their skin.</P>
          <P>We believe your smile deserves the ritual your skin already has. So we gathered everything, the method, the tools, the science, and placed it in one calm room. A dentist&rsquo;s knowledge. Your ritual. Finally together.</P>
          <p className="font-display italic text-[22px] md:text-[24px]">You are worth that certainty. Your trust gets the same care.</p>
        </div>
      </section>

      <article className="tex-cream px-6 py-12 md:py-16">
        <div className="mx-auto max-w-2xl grid gap-4">
          <p className="text-[13px] tracking-wide opacity-70">Last updated: 30 November 2026</p>
          <P>This page is how we care for it: what we keep, why we keep it, and the choices that stay yours.</P>

          <H>What we keep, and why</H>
          <P>Every detail we keep has a reason. Here is each one.</P>
          <P><strong>When you whisper a question.</strong> Whisper It is where you ask what you would never say out loud. We keep your question, the language you wrote it in and the time you sent it, so the dentist among us can read it and answer it in our library. <Hl>We never ask for your name.</Hl> Please leave out anything that could identify you, such as your phone number or email.</P>
          <P><strong>When you build your ritual.</strong> Your routine, your Smile Profile answers, Your Ritual Shelf and your progress in The 21-Day Smile Ritual are <Hl>saved on your own device</Hl>, in your browser, so they are waiting for you tonight. <Hl>They are not sent to us.</Hl></P>
          <P><strong>When you join Orarito.</strong> Orarito accounts and our email letters are opening soon. When you join, we will keep your email address and, if you choose to share them, your first name and your preferred language. We use them to keep your ritual with you on every device, to send the guides and reminders you asked for, and to tell you when something new arrives. Every email has a link to <Hl>unsubscribe in one tap</Hl>. Orarito accounts are for people aged 18 and over.</P>
          <P><strong>When you visit.</strong> Like every website, our hosting provider keeps standard technical logs, such as the type of device and browser and the time of a visit, to keep the site secure and running well.</P>

          <H>Cookies and on-device storage</H>
          <P>We use only what the site needs to work: the storage that remembers your ritual and your cookie choice. <Hl>We do not run analytics today.</Hl> If we add them one day, to learn which steps help you most, they will run <Hl>only after you say yes</Hl>, and you can change your choice at any time.</P>

          <H>Who helps us run Orarito</H>
          <P>A few trusted providers handle data for us, only for the reasons on this page:</P>
          <ul className="list-disc ps-6 text-[17px] leading-relaxed grid gap-1">
            <li><strong>Vercel</strong> hosts the website.</li>
            <li><strong>Supabase</strong> stores Whisper It questions and, when you join, your account.</li>
            <li><strong>Our email provider</strong> sends the emails you asked for.</li>
          </ul>
          <P>These providers may store data on servers outside your country.</P>
          <P>When you open a link to a store, you leave Orarito, and that store&rsquo;s own privacy policy applies. Some store links may earn us a commission; our affiliate disclosure explains how.</P>
          <P><strong><Hl>We never sell your personal data.</Hl></strong></P>

          <H>How long we keep it</H>
          <P>We keep your information only as long as we need it for the reasons above.</P>
          <ul className="list-disc ps-6 text-[17px] leading-relaxed grid gap-1">
            <li>You can ask us to delete your account, your email or a question you whispered at any time. Because Whisper It never asks for your name, tell us the words of your question and roughly when you sent it, and we will find it.</li>
            <li>Clearing your browser data deletes everything saved on your device.</li>
          </ul>

          <H>How we protect it</H>
          <P>We protect what you share with care and limit who can see it. No website can promise perfect security, so we keep only what each feature needs.</P>

          <H>Your choices</H>
          <P>You can ask us to:</P>
          <ul className="list-disc ps-6 text-[17px] leading-relaxed grid gap-1">
            <li>show you the information we hold about you,</li>
            <li>correct it,</li>
            <li>delete it,</li>
            <li>stop sending you emails.</li>
          </ul>
          <P>Write to us at <Mail /> and we will <Hl>reply within 30 days</Hl>.</P>

          <H>Under 18</H>
          <P>Everyone is welcome to read Orarito. Accounts are for people aged 18 and over. If you are under 18, please do not include personal details in a question you whisper.</P>

          <H>When this page changes</H>
          <P>As Orarito grows, this page grows with it. When we make an important change, we will update the date at the top and, if you have joined us, tell you by email.</P>

          <H>Contact</H>
          <P>Questions about your privacy: <Mail /></P>
          <P>When this page says &ldquo;Orarito&rdquo;, &ldquo;we&rdquo; or &ldquo;us&rdquo;, it means the team behind Orarito.</P>
        </div>
      </article>
    </div>
  );
}
