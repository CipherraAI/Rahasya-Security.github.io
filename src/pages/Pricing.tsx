import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { ACCENT_GRAD, BG, GREEN, LINE, SURFACE, TEXT } from '../theme';

/* Higher-contrast tones than the home page: this page is read closely, on a solid background. */
const MUTED = '#c4cee6';
const ACCENT = '#a9bcff';
const STRUCK = '#8f9cbb';

/* The studio's subscription plans, as on studio.cipherra.ai/pricing (companion/billing.py in the app).
   `price` is the beta price charged now; `was` is the regular price. Usage is said in work, never in rupees. */
const STUDIO = 'https://studio.cipherra.ai';
const MAILTO = 'mailto:contact@cipherra.ai?subject=' + encodeURIComponent('Project enquiry');

type Plan = { id: string; name: string; price: number; was: number; blurb: string; work: string; requests: number; images: string; featured?: boolean };
const PLANS: Plan[] = [
  { id: 'starter', name: 'Starter', price: 2500, was: 3000, blurb: 'For trying Cipherra on a live project.',
    work: '1–2 projects a month', requests: 30, images: '5 photoreal images' },
  { id: 'studio', name: 'Studio', price: 10000, was: 15000, blurb: 'Moderate use: a steady stream of projects, with drawings and models moving every week.',
    work: '5–10 projects a month', requests: 170, images: '100 photoreal images', featured: true },
  { id: 'practice', name: 'Professional', price: 15000, was: 30000, blurb: 'Heavy use: many projects on the boards at once, worked on every day.',
    work: '8–20 projects a month', requests: 260, images: 'Unlimited photoreal images' },
];
const TOPUPS = [
  { id: 'topup_small', name: 'Small top-up', price: 1000, blurb: 'When a month runs a little short.', work: 'About 15 more requests' },
  { id: 'topup_medium', name: 'Medium top-up', price: 5000, blurb: 'For a deadline that needs extra work.', work: 'About two more projects' },
  { id: 'topup_large', name: 'Large top-up', price: 10000, blurb: 'For a project sprint on top of your plan.', work: 'About five more projects' },
];
/* What "a project" means on the plans. */
const PROJECT = [
  { title: 'Floor plans drafted', note: 'Two floors, from a one-line brief' },
  { title: 'BIM model built', note: 'Every storey, with interiors and services' },
  { title: 'About 20 rounds of changes', note: 'To the drawings and the model' },
  { title: 'A few renders', note: 'To review and present the design' },
];
const FAQ = [
  { q: 'How much work is in a plan?', a: 'A typical project end to end, as described above, uses about a Starter month. Small changes and questions use far less than a full drafting or modelling run, so the figures on each plan are a guide, not a limit on the number of projects.' },
  { q: 'What does the monthly allowance pay for?', a: 'Every agent turn (editing a drawing, building or changing a model, drafting a plan) calls an AI model. Your plan’s monthly allowance covers that. Photoreal images are counted separately, as listed on each plan.' },
  { q: 'What happens when I use up a month’s allowance?', a: 'Agents stop starting new work until your plan renews, or until you add a top-up. Everything you have made stays in your projects: you can open, review, download and export it.' },
  { q: 'How long does beta pricing last?', a: 'While Cipherra is in beta. Subscribers are told before any change to their plan’s price.' },
  { q: 'How do I cancel or change plans?', a: 'Cancel from your account page at any time. Nothing more is charged, and your plan keeps working until the end of the month you have paid for. To change plans, cancel and then choose the new one.' },
];

const inr = (n: number) => '₹' + n.toLocaleString('en-IN');
const off = (p: Plan) => Math.round(100 - (100 * p.price) / p.was);

function Svg({ children, size = 20 }: { children: React.ReactNode; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {children}
    </svg>
  );
}
const ICONS = {
  check: <path d="M5 12.5l4.5 4.5L19 7.5" />,
  mail: <><rect x="2" y="4" width="20" height="16" rx="2" /><path d="m22 7-10 6L2 7" /></>,
  arrow: <path d="M5 12h14M13 6l6 6-6 6" />,
};

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: (delay = 0) => ({
    opacity: 1, y: 0,
    transition: { duration: 0.55, ease: [0.16, 1, 0.3, 1] as any, delay },
  }),
};
function FadeUp({ children, delay = 0, className }: { children: React.ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-50px' }}
      custom={delay} variants={fadeUp} className={className}>
      {children}
    </motion.div>
  );
}
function Eyebrow({ children }: { children: React.ReactNode }) {
  return <p className="font-semibold uppercase tracking-widest text-xs mb-3" style={{ color: ACCENT }}>{children}</p>;
}

const card: React.CSSProperties = { background: SURFACE, border: `1px solid ${LINE}` };

function Check({ children }: { children: React.ReactNode }) {
  return (
    <li className="flex gap-2.5 items-start text-sm" style={{ color: TEXT, lineHeight: 1.55 }}>
      <span className="mt-0.5 shrink-0" style={{ color: GREEN }}><Svg size={17}>{ICONS.check}</Svg></span>
      <span>{children}</span>
    </li>
  );
}

function PlanCard({ p }: { p: Plan }) {
  return (
    <div className="relative rounded-2xl p-7 h-full flex flex-col" style={{
      ...card,
      ...(p.featured ? { border: `1px solid ${ACCENT}`, boxShadow: '0 0 0 1px rgba(169,188,255,0.5), 0 24px 60px rgba(59,111,255,0.18)' } : {}),
    }}>
      {p.featured && (
        <span className="absolute -top-3 left-7 rounded-full px-3 py-1 text-xs font-semibold"
          style={{ background: ACCENT_GRAD, color: '#fff' }}>Most chosen</span>
      )}
      <h3 className="font-bold" style={{ color: TEXT, fontSize: '1.4rem' }}>{p.name}</h3>
      <p className="text-sm mt-1" style={{ color: MUTED }}>{p.blurb}</p>
      <div className="mt-6 flex items-baseline gap-3">
        <span className="line-through" style={{ color: STRUCK }}>{inr(p.was)}</span>
        <span className="rounded-full px-2.5 py-0.5 text-xs font-semibold"
          style={{ color: GREEN, background: 'rgba(105,230,174,0.10)', border: '1px solid rgba(105,230,174,0.35)' }}>
          Beta · {off(p)}% off
        </span>
      </div>
      <p className="font-extrabold mt-1" style={{ color: TEXT, fontSize: 'clamp(2.2rem, 3.4vw, 2.8rem)', lineHeight: 1.1 }}>
        {inr(p.price)}<span className="ml-2 font-medium" style={{ color: MUTED, fontSize: '0.95rem' }}>/ month</span>
      </p>
      <ul className="mt-6 mb-7 grid gap-3 list-none">
        <Check><strong className="font-semibold">{p.work}</strong>, or around {p.requests} requests to the agents</Check>
        <Check>{p.images}</Check>
        <Check>CAD drafting and floor plans</Check>
        <Check>BIM models</Check>
      </ul>
      <a href={`${STUDIO}/?buy=${p.id}`}
        className="mt-auto inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 font-semibold text-sm transition-all hover:-translate-y-0.5"
        style={p.featured
          ? { background: ACCENT_GRAD, color: '#fff', boxShadow: '0 8px 28px rgba(107,143,255,0.35)' }
          : { color: ACCENT, border: `1px solid ${ACCENT}` }}>
        Subscribe to {p.name} <Svg size={16}>{ICONS.arrow}</Svg>
      </a>
    </div>
  );
}

export default function Pricing() {
  useEffect(() => {
    window.scrollTo(0, 0);
    const title = document.title;
    document.title = 'Pricing | Cipherra';
    return () => { document.title = title; };
  }, []);

  return (
    <>
      {/* Header + beta offer */}
      <section className="relative pt-32 pb-12 md:pt-40 md:pb-16 overflow-hidden z-10">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <FadeUp>
            <div className="grid grid-cols-1 lg:grid-cols-[1fr_auto] gap-8 lg:gap-12 items-center">
              <div>
                <Eyebrow>The AI Production Team for Architects</Eyebrow>
                <h1 className="font-extrabold mb-5 tracking-tight" style={{ color: TEXT, fontSize: 'clamp(2.4rem, 5vw, 3.8rem)', lineHeight: 1.05 }}>
                  Plans & <span className="gradient-text">Pricing</span>
                </h1>
                <p style={{ color: MUTED, fontSize: '1.1rem', lineHeight: 1.7, maxWidth: 640 }}>
                  Monthly plans for drafting, modelling and rendering with Cipherra’s agents, from a sketch to a building.
                  Cancel any time.
                </p>
              </div>
              <div className="rounded-2xl px-8 py-6" style={{
                background: 'rgba(105,230,174,0.06)', border: `1px dashed ${GREEN}`,
                boxShadow: '0 0 50px rgba(105,230,174,0.08)',
              }}>
                <p className="font-semibold uppercase tracking-widest text-xs mb-2" style={{ color: GREEN }}>Beta pricing</p>
                <p className="font-extrabold" style={{ color: TEXT, fontSize: '3rem', lineHeight: 1 }}>
                  <span className="font-bold mr-2" style={{ fontSize: '1.1rem' }}>UP TO</span>50%<span className="ml-2 font-bold" style={{ fontSize: '1.1rem' }}>OFF</span>
                </p>
                <p className="mt-2 text-sm" style={{ color: MUTED }}>On every plan, while we are in beta.</p>
              </div>
            </div>
          </FadeUp>
        </div>
      </section>

      {/* Plans */}
      <section className="pb-16 md:pb-20 relative z-10">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 pt-3">
            {PLANS.map((p, i) => (
              <FadeUp key={p.id} delay={i * 0.08} className="h-full">
                <PlanCard p={p} />
              </FadeUp>
            ))}
          </div>
          <p className="text-xs mt-5" style={{ color: MUTED, lineHeight: 1.7 }}>
            Prices in Indian rupees. Plans renew each month by UPI Autopay or card until you cancel. Each month’s allowance is for that
            month: unused usage does not carry over. Payments are processed by Cashfree Payments. See the full terms on{' '}
            <a href={`${STUDIO}/pricing`} style={{ color: ACCENT }}>studio.cipherra.ai/pricing</a>.
          </p>
        </div>
      </section>

      {/* What a project means */}
      <section className="pb-16 md:pb-20 relative z-10">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <FadeUp>
            <div className="rounded-2xl p-6 md:p-8" style={card}>
              <Eyebrow>What “a project” means</Eyebrow>
              <p className="font-bold" style={{ color: TEXT, fontSize: '1.25rem' }}>One project, end to end, in the studio</p>
              <ol className="grid grid-cols-2 md:grid-cols-4 gap-6 list-none mt-6">
                {PROJECT.map((s, i) => (
                  <li key={s.title} className="text-center">
                    <span className="inline-flex w-9 h-9 rounded-full items-center justify-center font-bold text-sm mb-3"
                      style={{ background: ACCENT_GRAD, color: '#ffffff' }}>{i + 1}</span>
                    <p className="font-semibold" style={{ color: TEXT }}>{s.title}</p>
                    <p className="text-sm mt-1" style={{ color: MUTED }}>{s.note}</p>
                  </li>
                ))}
              </ol>
              <p className="text-sm mt-6" style={{ color: MUTED, lineHeight: 1.6 }}>
                Smaller jobs (a single change, a question about a drawing) use a fraction of that, so a month goes further on
                lighter work.
              </p>
            </div>
          </FadeUp>
        </div>
      </section>

      {/* Top-ups */}
      <section className="pb-16 md:pb-20 relative z-10">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <FadeUp>
            <h2 className="font-bold" style={{ color: TEXT, fontSize: 'clamp(1.6rem, 3vw, 2.1rem)' }}>Top-ups</h2>
            <p className="text-sm mt-1 mb-6" style={{ color: MUTED, maxWidth: 640 }}>
              Need more in a busy month? Subscribers can add a one-time top-up. It is used after your plan’s monthly allowance and lasts a year.
            </p>
          </FadeUp>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {TOPUPS.map((t, i) => (
              <FadeUp key={t.id} delay={i * 0.08} className="h-full">
                <div className="rounded-2xl p-6 h-full flex flex-col" style={card}>
                  <h3 className="font-bold" style={{ color: TEXT, fontSize: '1.1rem' }}>{t.name}</h3>
                  <p className="font-extrabold mt-2" style={{ color: TEXT, fontSize: '1.8rem' }}>
                    {inr(t.price)}<span className="ml-2 font-medium" style={{ color: MUTED, fontSize: '0.85rem' }}>one time</span>
                  </p>
                  <p className="text-sm mt-1" style={{ color: MUTED }}>{t.blurb}</p>
                  <ul className="mt-4 mb-5 list-none"><Check>{t.work}</Check></ul>
                  <a href={`${STUDIO}/?buy=${t.id}`} className="mt-auto inline-flex items-center gap-2 font-semibold text-sm" style={{ color: ACCENT }}>
                    Add {t.name.toLowerCase()} <Svg size={16}>{ICONS.arrow}</Svg>
                  </a>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* Questions */}
      <section className="pb-16 md:pb-20 relative z-10">
        <div className="max-w-4xl mx-auto px-6 lg:px-8">
          <FadeUp>
            <h2 className="font-bold mb-6" style={{ color: TEXT, fontSize: 'clamp(1.6rem, 3vw, 2.1rem)' }}>Questions</h2>
            <div className="grid gap-3">
              {FAQ.map((f) => (
                <details key={f.q} className="rounded-xl px-5 py-4" style={{ background: BG, border: `1px solid ${LINE}` }}>
                  <summary className="cursor-pointer font-semibold" style={{ color: TEXT }}>{f.q}</summary>
                  <p className="mt-3 text-sm" style={{ color: MUTED, lineHeight: 1.7 }}>{f.a}</p>
                </details>
              ))}
            </div>
          </FadeUp>

          {/* Bespoke work */}
          <FadeUp>
            <div className="rounded-2xl p-6 md:p-8 mt-10 flex flex-col md:flex-row md:items-center md:justify-between gap-5"
              style={{ ...card, background: `linear-gradient(135deg, rgba(59,111,255,0.14) 0%, ${SURFACE} 70%)` }}>
              <div style={{ maxWidth: 560 }}>
                <Eyebrow>Walkthroughs and large projects</Eyebrow>
                <p className="font-bold mb-2" style={{ color: TEXT, fontSize: '1.35rem' }}>Quoted per project</p>
                <p className="text-sm" style={{ color: MUTED, lineHeight: 1.6 }}>
                  Narrated walkthrough films, enhanced presentation stills, and townships, campuses or large developments are quoted on scope.
                </p>
              </div>
              <a href={MAILTO} className="inline-flex items-center gap-2 font-semibold text-sm shrink-0" style={{ color: ACCENT }}>
                <Svg size={18}>{ICONS.mail}</Svg> contact@cipherra.ai
              </a>
            </div>
          </FadeUp>
        </div>
      </section>

      {/* Get started */}
      <section className="py-20 md:py-28 relative overflow-hidden z-10">
        <div style={{
          position: 'absolute', inset: 0, pointerEvents: 'none',
          background: 'radial-gradient(ellipse at center, rgba(107,143,255,0.14) 0%, transparent 70%)',
        }} />
        <div className="max-w-3xl mx-auto px-6 lg:px-8 text-center relative z-10">
          <FadeUp>
            <h2 className="font-bold mb-4" style={{ color: TEXT, fontSize: 'clamp(2rem, 4vw, 3rem)', lineHeight: 1.15 }}>
              Ready to <span className="gradient-text">get started?</span>
            </h2>
            <p className="mb-9 max-w-xl mx-auto" style={{ color: MUTED, lineHeight: 1.7, fontSize: '1.05rem' }}>
              Open the studio, choose a plan, and ask for your first drawing in one sentence. Beta pricing applies to every plan.
            </p>
            <a href={STUDIO}
              className="inline-flex items-center gap-2.5 px-8 py-4 rounded-full text-white font-semibold text-base transition-all hover:-translate-y-0.5"
              style={{ background: ACCENT_GRAD, boxShadow: '0 8px 28px rgba(107,143,255,0.35)' }}>
              Open the studio <Svg size={18}>{ICONS.arrow}</Svg>
            </a>
          </FadeUp>
        </div>
      </section>
    </>
  );
}
