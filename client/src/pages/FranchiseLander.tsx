/**
 * LOCAL HANDYMAN — FRANCHISE RECRUITMENT LANDING PAGE
 * Design: Orange (#F04E23) + Dark Navy (#1C2B4A) + White — Montserrat/Barlow Condensed
 * Modeled on: Monty's disruptor hook + TruBlue 3-path entry + Kona Ice social proof
 * FDD COMPLIANCE: No earnings claims, no revenue figures, no financial projections
 * Sections: Nav → Hero+Form → Why Now → Why LH → How It Works → Franchisee Proof → Investment → FAQ → Final CTA
 */
import { useState, useEffect, useRef, useId, type ChangeEvent, type KeyboardEvent } from "react";
import { ChevronDown, CheckCircle, MapPin, TrendingUp, Shield, Users, DollarSign, Clock, Star, Phone, Mail, ArrowRight } from "lucide-react";


// Scroll reveal animation component
function Reveal({ children, delay = 0, className = "" }: { children: any; delay?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) { setVisible(true); return; }
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setTimeout(() => setVisible(true), delay); observer.unobserve(el); } },
      { threshold: 0.1, rootMargin: "0px 0px -40px 0px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [delay]);

  return (
    <div ref={ref} className={`transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"} ${className}`}>
      {children}
    </div>
  );
}

const LH_ORANGE = "#D03A12";
const LH_ORANGE_ON_DARK = "#FF6A3D"; // orange text on navy or black: 4.9:1 on navy
const HANDYMAN_1987_IMG = "/images/lh-1987-bg-clean_9dba94aa.jpg";
const LH_NAVY = "#1C2B4A";
const LOGO_URL = "/images/handymanlogo_d9f89eaa.png";

// Text alternative for each video (WCAG 1.2.3/1.2.5). The videos carry burned-in captions;
// the transcript adds who is on screen and where, which the audio alone doesn't say.
const VIDEO_TRANSCRIPTS: Record<string, string[]> = {
  "Unfair Advantage": [
    "Colin Sprake, in a Local Handyman polo, speaks to the camera outside a house.",
    "My name's Colin Sprake, I'm the CEO of Local Handyman. You're on this page because you're obviously interested in a business or a business opportunity. Really awesome. Well, on this page is everything you need to know about becoming a franchisee. We're a brand that really goes above and beyond to make you feel super special and part of a family.",
    "Most importantly, read everything you need down below, get in touch with us. You can book a call with one of our team members. There's no obligation to the call. It's just about finding out more information, learning more about who we are, and then you can make a decision from there. Make sure you get it done right now.",
  ],
  "Regina, SK": [
    "The Regina partner speaks to the camera outside Colin's house after the partner event.",
    "We've just finished up our two-day event with Colin at his lovely house. It's the most inspiring event I've ever been to. Truly pumped, and to feel that after all this, we're gonna succeed one million percent.",
  ],
  "Kelowna, BC": [
    "Sydney and Ken, the Kelowna partners, speak to the camera outside Colin's house at the convention.",
    "We are Sydney and Ken from the Kelowna, BC territory. This was our first convention and it was fantastic. Definitely 10 out of 10, recommend. It was insane. Energy was insane. Coming back every year, forever, forever. That's it. No questions asked. We're here for the long haul. Long haul, we're not going anywhere. We're on it, 100%.",
    "Colin is amazing. Nate's amazing. Everybody, the team is just, you get support. Like, you know, they say you're in business for yourself, but not by yourself. And that's the beauty part. We have a plan. This is going to go to the next level. And all's I'm saying is they're gonna be a force to be reckoned with. Yeah. Do it. See you next year. Oh yeah, next year for sure.",
  ],
  "Lethbridge, AB": [
    "Mark and Nicole, the Lethbridge partners, speak to the camera outside at the convention.",
    "I'm Mark, this is my wife, Nicole. We're from Lethbridge, Alberta. Colin, Nathan and the other partners here invited us to come out for a national convention. There's a lot of components that resonate with me. A lot of things stick in my mind. I've made multiple files, multiple notes within my little reMarkable. The wealth of information and support that we have from the franchise, both Colin and Nathan, it's very encouraging. I love it, honestly.",
    "It's empowering, and it makes me think that, you know what, I can actually achieve certainly more than what I've created as a limit within my own mind. And I love that. I truly do. My success is their success. And they encourage you to push more, grow more, achieve more, be better, love yourselves, love one another. It's awesome. Everything is beautiful. The sun shines. Thank you.",
  ],
  "Calgary, AB": [
    "Marcia and Courtney, the Calgary partners, speak to the camera outside Colin's house at the convention.",
    "Marcia: Hi, I'm Marcia. This is my husband, Courtney. So we were so excited to come to the convention because we felt like it was a reset for our team, and it was a way to meet all the people in our team that actually have the same mindset as us. Colin has shown us that mindset is important, and that it's important to set your priorities and to really dig in, because there's really so much to learn and so many things to share, and we're a team. Collaboration is so important. So I was really excited to be here. What about you?",
    "Courtney: For me, it was amazing. We decided to take the drive down from Airdrie, Calgary. It was about nine, 10 hours, but it was well worth it. One of my biggest things is mindset. I have to change our mindset. We've been in handyman for seven years, and actually this is the first time that we've ever gotten together as a group. I'm so excited to be working with Colin and Nathan. They are just inspiring. Colin has just opened up my mind to think differently. He's opened up my mind to what we can achieve. We have such a great opportunity. We have a very big territory, and we're just excited to get back and start implementing what we learned this weekend.",
    "Marcia: It's been an awesome time. I am so happy. I'm so grateful to Colin, so grateful to Nathan and all the rest of the Local Handyman team. Thank you all, and we hope to do this again soon.",
  ],
};

function VideoTranscript({ name }: { name: string }) {
  return (
    <details className="mt-2 text-sm text-gray-700">
      <summary className="cursor-pointer font-semibold">Read the transcript</summary>
      <div className="mt-2 space-y-2 leading-relaxed">
        {VIDEO_TRANSCRIPTS[name].map((line, i) => <p key={i} className={i === 0 ? "italic text-gray-600" : undefined}>{line}</p>)}
      </div>
    </details>
  );
}
const HERO_IMG = "/images/lh-franchise-hero-v2_6c1b7f20.jpg";
const OWNER_IMG = "/images/lh-franchise-owner-v2_ff931b44.jpg";
const NIKKI_IMG = "/images/nikki-zavradinos.jpg";
const CHUNKCHUNK_IMG = "/images/lh-chunkchunk-ad_8623bf04.jpg";


const HERO_FULLBLEED = "/images/lh-hero-fullbleed_cd3bc2e2.jpg";

// Real LH franchisee photos from Google Drive
// Real LH franchisee work photos (correct branding)
const PHOTO_CAULKING = "/images/loc-13-image-1781038744882_mq74hesy_884fdd46_2483a293.png";
const PHOTO_BASEBOARD = "/images/loc-22-image-1784834356703_mrxwajmn_86eeb15d_a86325b9.png";
const PHOTO_REPAIR_2 = "/images/loc-5-image-1780506589508_mpybnh38_63a6a0d7_b46aa351.png";
const PHOTO_DECK_RAILING = "/images/loc-19-image-1780507361162_mpyc40i2_13c55fff_79953019.png";
const PHOTO_REPAIR_1 = "/images/loc-49-image-1780942860891_mq5jea8r_f2757d34_c37a95d1.png";
const PHOTO_REPAIR_3 = "/images/loc-49-image-1784829542283_mrxtfcsr_45d5640d_a3b026a6.png";
const PHOTO_REPAIR_4 = "/images/loc-13-image-1780935139706_mq5essje_381bacb4_423239b3.png";
const PHOTO_BEFORE_AFTER_CLT = "/images/cohort2_v6_north_charlotte_0f724800_bb836084.webp";

// Real franchisee team photos from Supabase (correct LH branding)
const PHOTO_ATLANTA_VAN = "/images/atlanta_team_1_eaff8329.jpg";
const PHOTO_ATLANTA_TEAM = "/images/atlanta_team_3_38aba96a.jpg";
const PHOTO_RALEIGH_OWNER = "/images/raleigh_team_1_23719365.jpg";
const PHOTO_RALEIGH_TEAM = "/images/raleigh_team_2_8585b8f5.jpg";
const PHOTO_CALGARY_TEAM = "/images/calgary_team_1_46bfda53.jpg";
const HERO_VAN_TECH = "/images/lh-hero-v3_1e396437.jpg";



function useFadeIn() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    el.style.opacity = "0";
    el.style.transform = "translateY(32px)";
    el.style.transition = "opacity 0.7s cubic-bezier(0.23,1,0.32,1), transform 0.7s cubic-bezier(0.23,1,0.32,1)";
    const obs = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        el.style.opacity = "1";
        el.style.transform = "translateY(0)";
        obs.disconnect();
      }
    }, { threshold: 0.1 });
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return ref;
}

const faqs = [
  { q: "Do I need trades experience to own a Local Handyman franchise?", a: "No. We provide the systems; you provide the leadership. Our most successful franchisees come from operations, sales, and management backgrounds — not the trades. You hire and manage the skilled technicians." },
  { q: "What is the total investment to get started?", a: "We recommend a minimum of $400,000 in liquid capital for first-year sustainability. This covers the $60,000 franchise fee, vehicle and wrap, tools, marketing materials, and operating reserves to support you through your first year of growth. Financing options are available and will be discussed on your discovery call." },
  { q: "What are the royalties?", a: "6%–10% royalty depending on annual revenues. This includes ongoing field support, your dedicated franchise success coach, national marketing campaigns, and access to our proprietary booking and CRM software." },
  { q: "What financing options are available?", a: "Financing options are available and will be discussed in detail on your discovery call. We want to ensure every new partner is properly capitalized for long-term success." },
  { q: "How quickly can I be operational?", a: "Most franchisees are fully operational within 60\u201390 days of signing. Our proprietary 60-day Momentum program supports franchise owners in becoming confident business operators \u2014 covering cashflow, sales, marketing, and operations." },
  { q: "How do territories work?", a: "Territories are defined by population and geography. Available territories, exclusivity, and any adjacent-territory rights are discussed during discovery and confirmed in your franchise agreement." },
  { q: "How do I find and hire handymen?", a: "We provide comprehensive tools, training, and proven recruitment systems to help you build your team. From job posting templates to interview frameworks and onboarding checklists — our team supports you through the entire hiring process." },
  { q: "What marketing support do you provide?", a: "Focused quick-launch tactics including print, offline, web, social media, and online tools. All websites, design, SEO, copywriting, and content are managed by Local Handyman Group. We also have regular marketing calls with all franchise owners to discuss what\u2019s working." },
  { q: "What training and support programs do you offer?", a: "We offer a proprietary 60-day Momentum program that turns Franchise Owners into Business Owners and helps them fully understand all aspects of the business from Cashflow, Sales, Marketing and Operations. Plus, we have multiple training and collaboration calls each month to fully support in all areas of business." },
  { q: "Will there be ongoing training for new products, services, or updates?", a: "Yes. We have frequent system-wide calls with all Franchise Owners to share updates, new services, and best practices across the network." },
  { q: "Can franchisees contribute ideas or participate in local marketing efforts?", a: "Absolutely. We have regular marketing calls with all the Franchise Owners to discuss what is working and new initiatives to implement." },
  { q: "Can I speak with current franchisees?", a: "Yes. We are more than happy to make introductions to our current franchise owners during the discovery period so you can learn directly from their experience." },
];

const steps = [
  { num: "01", title: "Submit Your Info", desc: "Fill out the short form below. Takes 90 seconds. No obligation." },
  { num: "02", title: "Discovery Call", desc: "An informative call with our franchise team. We'll answer every question and walk you through the opportunity in detail." },
  { num: "03", title: "Review the FDD", desc: "We send you the Franchise Disclosure Document. Take your time — no pressure." },
  { num: "04", title: "Territory Agreement", desc: "Sign your agreement, complete training, and launch your Local Handyman location." },
];

const whyItems = [
  { icon: Users, title: "You're the Conductor, Not the Technician", desc: "You don't swing a hammer. You don't need to be 'handy.' You hire skilled tradespeople and direct the business — like a conductor leads an orchestra." },
  { icon: Shield, title: "No Trades Experience Required", desc: "Our most successful owners come from corporate, sales, and operations backgrounds. You bring leadership. We bring the systems, training, and playbooks." },
  { icon: TrendingUp, title: "Scalable to 4 Vans", desc: "Build to four vans per territory in 12–18 months. Multiple revenue streams: residential repairs, commercial contracts, and recurring service plans." },
  { icon: DollarSign, title: "$700B+ Market, Bar on the Floor", desc: "Your competition uses paper invoices and whiteboard scheduling. Less than 1% of revenue goes to technology. The opportunity is massive." },
  { icon: MapPin, title: "Defined Territory", desc: "Your territory is defined by population and geography. Exclusivity and any adjacent-territory rights are confirmed in your franchise agreement." },
  { icon: Clock, title: "60-Day Momentum Launch", desc: "Our proprietary 60-day program supports you in becoming a confident business operator — covering cashflow, sales, marketing, and operations." },
];

const REQUIRED_MESSAGES: Record<string, string> = {
  firstName: "Enter your first name.",
  lastName: "Enter your last name.",
  email: "Enter your email address.",
  phone: "Enter your phone number.",
  zip: "Enter your zip or postal code.",
  capitalConfirm: "Confirm you have access to the minimum liquid capital to continue.",
};

// Plain-language message for an invalid field, or "" when it is valid.
function fieldError(input: HTMLInputElement) {
  if (input.validity.valueMissing) return REQUIRED_MESSAGES[input.name] ?? "This field is required.";
  if (input.validity.typeMismatch && input.type === "email") return "Enter an email address in the format name@example.com.";
  return input.validity.valid ? "" : input.validationMessage;
}

function TextField({ id, name, label, type = "text", autoComplete, placeholder, value, error, onChange }: {
  id: string; name: string; label: string; type?: string; autoComplete: string; placeholder: string; value: string; error?: string;
  onChange: (e: ChangeEvent<HTMLInputElement>) => void;
}) {
  return (
    <div>
      {/* The asterisk is visual only; the input's required state tells screen readers. */}
      <label htmlFor={id} className="text-xs font-semibold uppercase tracking-wide block mb-1" style={{ color: "#1C2B4A" }}>{label} <span aria-hidden="true">*</span></label>
      <input id={id} name={name} type={type} autoComplete={autoComplete} required value={value} onChange={onChange}
        aria-invalid={Boolean(error)} aria-describedby={error ? `${id}-error` : undefined}
        className={`w-full px-3 py-2.5 rounded-lg bg-gray-50 border text-gray-900 placeholder-gray-400 text-sm focus:outline-none focus:border-orange-400 focus:bg-white transition-all ${error ? "border-red-700" : "border-gray-200"}`}
        placeholder={placeholder} />
      {error && <p id={`${id}-error`} className="mt-1 text-xs font-semibold text-red-700">{error}</p>}
    </div>
  );
}

const OWNER_PHOTOS = [
  { src: "/images/IMG_8179_100c1d9f.jpeg", label: "Fraser Valley, BC", w: "280px" },
  { src: "/images/IMG_8175_16a0d172.jpeg", label: "Raleigh, NC", w: "280px" },
  { src: "/images/1747_0d4047bf.JPG", label: "St. Louis, MO", w: "320px" },
  { src: PHOTO_CAULKING, label: "Oklahoma City, OK", w: "280px" },
  { src: PHOTO_BASEBOARD, label: "Pittsburgh, PA", w: "280px" },
];

// Horizontally scrolling owner photos (AudioEye #48/#49): a named, focusable region holding a list,
// scrolled with Left/Right/Home/End when focused and with Previous/Next buttons, which work in a
// screen reader's browse mode where arrow keys are taken by the reader. aria-disabled (not disabled)
// keeps focus on a button when it reaches the end.
function OwnerPhotoStrip() {
  const scroller = useRef<HTMLUListElement>(null);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);
  const update = () => {
    const el = scroller.current;
    if (!el) return;
    setAtStart(el.scrollLeft <= 1);
    setAtEnd(el.scrollLeft + el.clientWidth >= el.scrollWidth - 1);
  };
  useEffect(() => {
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);
  const scroll = (to: "prev" | "next" | "start" | "end") => {
    const el = scroller.current;
    if (!el) return;
    const behavior: ScrollBehavior = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";
    const step = (el.querySelector("li")?.getBoundingClientRect().width ?? 280) + 16;
    if (to === "start") el.scrollTo({ left: 0, behavior });
    else if (to === "end") el.scrollTo({ left: el.scrollWidth, behavior });
    else el.scrollBy({ left: to === "next" ? step : -step, behavior });
  };
  const onKeyDown = (e: KeyboardEvent<HTMLUListElement>) => {
    const keys: Record<string, "prev" | "next" | "start" | "end"> = { ArrowLeft: "prev", ArrowRight: "next", Home: "start", End: "end" };
    const to = keys[e.key];
    if (!to) return;
    e.preventDefault();
    scroll(to);
  };
  const buttonClass = "w-11 h-11 rounded-full flex items-center justify-center bg-white/10 text-white border border-white/30 hover:bg-white/20 aria-disabled:opacity-40 aria-disabled:cursor-not-allowed transition-colors";
  return (
    <div>
      <ul ref={scroller} id="owner-photos" role="list" tabIndex={0} aria-label={`Franchise location photos, ${OWNER_PHOTOS.length} locations. Use the left and right arrow keys or the buttons below to scroll.`}
        onScroll={update} onKeyDown={onKeyDown}
        className="flex gap-4 px-4 md:px-8 overflow-x-auto pb-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-white" style={{ scrollSnapType: "x mandatory" }}>
        {OWNER_PHOTOS.map(({ src, label, w }) => (
          <li key={label} className="flex-shrink-0 rounded-2xl overflow-hidden relative" style={{ width: w, height: "260px", scrollSnapAlign: "start" }}>
            <img src={src} alt={`Local Handyman ${label}`} className="w-full h-full object-cover object-top" />
            <div aria-hidden="true" className="absolute bottom-0 left-0 right-0 p-4" style={{ background: "linear-gradient(to top, rgba(0,0,0,0.8), transparent)" }}>
              <div className="text-white font-bold text-sm uppercase tracking-wide">{label}</div>
            </div>
          </li>
        ))}
      </ul>
      <div className="flex justify-center gap-3 mt-4">
        <button type="button" aria-controls="owner-photos" aria-label="Previous photos" aria-disabled={atStart} onClick={() => !atStart && scroll("prev")} className={buttonClass}>
          <ArrowRight aria-hidden="true" className="w-5 h-5 rotate-180" />
        </button>
        <button type="button" aria-controls="owner-photos" aria-label="Next photos" aria-disabled={atEnd} onClick={() => !atEnd && scroll("next")} className={buttonClass}>
          <ArrowRight aria-hidden="true" className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
}

function ApplicationForm() {
  const [submitted, setSubmitted] = useState(false);
  // Field errors keyed by input id; each is shown under its field and linked with aria-describedby.
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [sendError, setSendError] = useState("");
  const [sending, setSending] = useState(false);
  const successRef = useRef<HTMLDialogElement>(null);
  useEffect(() => { if (submitted) successRef.current?.showModal(); }, [submitted]);
  const [form, setForm] = useState({ firstName: "", lastName: "", email: "", phone: "", zip: "", capitalConfirm: false });

  const onFieldChange = (e: ChangeEvent<HTMLInputElement>) => {
    const input = e.target;
    setForm(current => ({ ...current, [input.name]: input.type === "checkbox" ? input.checked : input.value }));
    // Clear a field's error as soon as it is fixed; new errors only appear on submit.
    if (errors[input.id] && !fieldError(input)) setErrors(({ [input.id]: _fixed, ...rest }) => rest);
  };

  if (submitted) {
    return (
      <dialog ref={successRef} aria-labelledby="application-success-title" onCancel={() => setSubmitted(false)} className="fixed inset-0 z-[9999] m-auto p-4 bg-transparent backdrop:bg-black/60">
        <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full p-8 text-center relative animate-in fade-in zoom-in duration-300">
          <CheckCircle aria-hidden="true" className="w-16 h-16 mx-auto mb-4" style={{ color: LH_ORANGE }} />
          <h3 id="application-success-title" className="text-2xl font-black mb-2" style={{ fontFamily: "Montserrat, sans-serif", color: "#1C2B4A" }}>You're In. Here's What Happens Next.</h3>
          <div className="mt-6 text-left space-y-4">
            <div className="flex items-start gap-3">
              <div className="flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center text-white font-bold text-sm" style={{ backgroundColor: LH_ORANGE }}>1</div>
              <div>
                <p className="font-bold text-gray-900 text-sm">Territory Check</p>
                <p className="text-gray-600 text-xs">We verify your zip code against available territories.</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center text-white font-bold text-sm" style={{ backgroundColor: LH_ORANGE }}>2</div>
              <div>
                <p className="font-bold text-gray-900 text-sm">Franchise Advisor Call</p>
                <p className="text-gray-600 text-xs">A member of our team will reach out within 1 business day to discuss your territory and answer questions.</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center text-white font-bold text-sm" style={{ backgroundColor: LH_ORANGE }}>3</div>
              <div>
                <p className="font-bold text-gray-900 text-sm">You Decide</p>
                <p className="text-gray-600 text-xs">No pressure. No broker fees. Just a conversation about whether this is the right fit.</p>
              </div>
            </div>
          </div>
          <button onClick={() => setSubmitted(false)} className="mt-6 w-full py-3 rounded-lg text-white font-bold text-sm transition-all hover:opacity-90" style={{ backgroundColor: LH_ORANGE }}>
            Back to Page
          </button>
          <p className="mt-3 text-xs text-gray-500">Check your email for a confirmation.</p>
        </div>
      </dialog>
    );
  }

  return (
    <form noValidate aria-label="Franchise territory availability application" onSubmit={async (e) => {
        e.preventDefault();
        if (sending) return;
        const invalid = Array.from(e.currentTarget.querySelectorAll<HTMLInputElement>("input")).filter(input => fieldError(input));
        setErrors(Object.fromEntries(invalid.map(input => [input.id, fieldError(input)])));
        setSendError("");
        if (invalid.length) { invalid[0].focus(); return; }
        setSending(true);
        try {
          const response = await fetch("https://localhandyman.app.n8n.cloud/webhook/franchise-lead", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              ...form,
              source: "welcome.localhandyman.com",
              timestamp: new Date().toISOString(),
              page_url: window.location.href
            })
          });
          if (!response.ok) throw new Error("Submission failed");
        } catch {
          setSendError("Your application could not be sent. Please try again.");
          setSending(false);
          return;
        }
        setSending(false);
        // Push lead data to GTM dataLayer
        if (typeof window !== 'undefined' && (window as any).dataLayer) {
          (window as any).dataLayer.push({
            event: 'lead_form_submit',
            lead_name: `${form.firstName} ${form.lastName}`,
            lead_email: form.email,
            lead_phone: form.phone,
            lead_zip: form.zip,
          });
        }
        // Fire Meta Pixel Lead event
        if (typeof window !== 'undefined' && (window as any).fbq) {
          (window as any).fbq('track', 'Lead', {
            content_name: 'Franchise Lead Form',
            content_category: 'franchise_recruitment',
          });
        }
        setSubmitted(true);
      }} className="space-y-3">
      {/* Announced on submit; not focusable, so the Tab order goes straight to the fields. */}
      <div role="alert" className="text-sm text-red-800">
        {Object.keys(errors).length > 0 && <p className="rounded-lg border border-red-700 p-3">{Object.keys(errors).length === 1 ? "1 field needs attention." : `${Object.keys(errors).length} fields need attention.`} Each error is shown below its field.</p>}
        {sendError && <p className="rounded-lg border border-red-700 p-3">{sendError}</p>}
      </div>
      <p className="text-xs text-gray-600" aria-hidden="true">* Required</p>
      <div className="grid grid-cols-2 gap-3">
        <TextField id="application-firstName" name="firstName" label="First Name" autoComplete="given-name" placeholder="First name" value={form.firstName} error={errors["application-firstName"]} onChange={onFieldChange} />
        <TextField id="application-lastName" name="lastName" label="Last Name" autoComplete="family-name" placeholder="Last name" value={form.lastName} error={errors["application-lastName"]} onChange={onFieldChange} />
      </div>
      <TextField id="application-email" name="email" type="email" label="Email Address" autoComplete="email" placeholder="your@email.com" value={form.email} error={errors["application-email"]} onChange={onFieldChange} />
      <TextField id="application-phone" name="phone" type="tel" label="Phone Number" autoComplete="tel" placeholder="(555) 000-0000" value={form.phone} error={errors["application-phone"]} onChange={onFieldChange} />
      <TextField id="application-zip" name="zip" label="Zip / Postal Code" autoComplete="postal-code" placeholder="Enter your zip or postal code" value={form.zip} error={errors["application-zip"]} onChange={onFieldChange} />
      <div className="py-1">
        <div className="flex items-start gap-2">
          <input required type="checkbox" id="capitalConfirm" name="capitalConfirm" aria-invalid={Boolean(errors.capitalConfirm)} aria-describedby={errors.capitalConfirm ? "capitalConfirm-error" : undefined} checked={form.capitalConfirm} onChange={onFieldChange}
            className="mt-0.5 w-4 h-4 rounded border-gray-300 accent-orange-500" />
          <label htmlFor="capitalConfirm" className="text-xs text-gray-600 leading-tight">
            I confirm I have access to a minimum of <strong>$400,000 in liquid capital</strong> or equivalent financing capacity.
          </label>
        </div>
        {errors.capitalConfirm && <p id="capitalConfirm-error" className="mt-1 text-xs font-semibold text-red-700">{errors.capitalConfirm}</p>}
      </div>
      <button type="submit" disabled={sending} aria-busy={sending}
        className="w-full py-4 rounded-xl font-black text-white text-base uppercase tracking-wider transition-all duration-150 active:scale-[0.98] hover:brightness-110"
        style={{ backgroundColor: LH_ORANGE, fontFamily: "Montserrat, sans-serif", letterSpacing: "0.08em" }}>
        {sending ? "SENDING…" : <>CHECK AVAILABILITY <span aria-hidden="true">→</span></>}
      </button>
      <p className="text-gray-500 text-xs text-center">No obligation. No broker fees. 100% confidential.</p>
    </form>
  );
}

function FAQItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  const id = useId();
  return (
    <li className="border-b border-gray-200 last:border-0">
      <h3>
      <button type="button" id={`${id}-trigger`} aria-expanded={open} aria-controls={`${id}-answer`} onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between py-5 text-left gap-4 hover:text-orange-600 transition-colors group">
        <span className="font-bold text-sm md:text-base" style={{ color: LH_NAVY, fontFamily: "Montserrat, sans-serif" }}>{q}</span>
        <ChevronDown aria-hidden="true" className={`w-5 h-5 flex-shrink-0 transition-transform duration-200 ${open ? "rotate-180" : ""}`} style={{ color: LH_ORANGE }} />
      </button>
      </h3>
      <p id={`${id}-answer`} hidden={!open} className="pb-5 text-gray-600 text-sm leading-relaxed">{a}</p>
    </li>
  );
}

export default function FranchiseLander() {
  return (
    <div onClick={(event) => {
      const link = (event.target as HTMLElement).closest<HTMLAnchorElement>('a[href^="#"]');
      const href = link?.getAttribute("href");
      if (!href || href === "#") return;
      const section = document.getElementById(href.slice(1));
      if (!section) return;
      event.preventDefault();
      const target = (href === "#apply" ? section.querySelector<HTMLElement>("input") : section.querySelector<HTMLElement>("h1, h2, h3")) ?? section;
      if (!target.matches("input, button, a[href]")) target.tabIndex = -1;
      section.scrollIntoView({ behavior: "smooth", block: "start" });
      target.focus({ preventScroll: true });
    }} className="min-h-screen bg-white" style={{ fontFamily: "Montserrat, Open Sans, sans-serif" }}>
      <a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[100] focus:bg-white focus:p-3">Skip to main content</a>
      {/* ── NAV ── */}
      <nav aria-label="Main navigation" className="sticky top-0 z-50 bg-white border-b border-gray-100 shadow-sm">
        <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
          <img src={LOGO_URL} alt="Local Handyman" className="h-9 w-auto" />
          <ul role="list" className="hidden md:flex items-center gap-6 text-sm font-semibold text-gray-600">
            <li><a href="#why-now" className="hover:text-orange-600 transition-colors">Why Now</a></li>
            <li><a href="#how-it-works" className="hover:text-orange-600 transition-colors">How It Works</a></li>
            <li><a href="#investment" className="hover:text-orange-600 transition-colors">Investment</a></li>
            <li><a href="#faq" className="hover:text-orange-600 transition-colors">FAQ</a></li>
          </ul>
          <a href="#apply"
            className="px-5 py-2.5 rounded-lg text-white text-sm font-black uppercase tracking-wide transition-all hover:brightness-110 active:scale-95"
            style={{ backgroundColor: LH_ORANGE, fontFamily: "Montserrat, sans-serif" }}>
            Apply Now
          </a>
        </div>
      </nav>

      <main id="main-content" tabIndex={-1}>
      {/* ── HERO + FORM — full-bleed Kona-style ── */}
      <section id="apply" className="relative min-h-screen flex items-center overflow-hidden">
        {/* Full-bleed background */}
        <div className="absolute inset-0">
          <img src={HERO_VAN_TECH} alt="" className="w-full h-full object-cover" style={{ objectPosition: "center 30%" }} />
          <div className="absolute inset-0" style={{ background: "linear-gradient(to right, rgba(28,43,74,0.90) 0%, rgba(28,43,74,0.70) 45%, rgba(28,43,74,0.20) 100%)" }} />
          <div className="absolute inset-0" style={{ background: "linear-gradient(to top, rgba(28,43,74,0.55) 0%, transparent 45%)" }} />
        </div>

        <div className="relative z-10 w-full max-w-6xl mx-auto px-4 py-20">
          <div className="grid lg:grid-cols-[1fr_420px] gap-10 items-center">
            {/* Left — Copy */}
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest mb-6"
                style={{ backgroundColor: `${LH_ORANGE}33`, color: LH_ORANGE, border: `1px solid ${LH_ORANGE}66` }}>
                <span className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ backgroundColor: LH_ORANGE }} />
                Territories Available Now
              </div>

              <h1 className="text-3xl sm:text-4xl md:text-6xl lg:text-7xl font-black text-white leading-none mb-4 md:mb-6 uppercase"
                style={{ fontFamily: "Montserrat, sans-serif", letterSpacing: "-0.02em", textShadow: "0 2px 20px rgba(0,0,0,0.4)" }}><span className="sr-only">Dominate a $700B Industry Still Running on Pencil & Paper.</span><span aria-hidden="true">
                Dominate a<br />$700B Industry<br />
                <span style={{ color: LH_ORANGE }}>Still Running on Pencil & Paper.</span>
              </span></h1>

              <p className="text-white/85 text-lg leading-relaxed mb-8 max-w-lg" style={{ textShadow: "0 1px 8px rgba(0,0,0,0.5)" }}>
                McKinsey ranks the trades as the 2nd-to-last digitized industry on Earth. For forward-thinking investors, this is the dip — recession-proof, AI-proof, and backed by $700B in annual demand. This window won't be open forever.
              </p>

              <div className="flex flex-wrap gap-4 mb-8">
                {["$700B+ Market", "Defined Territory", "60-Day Launch", "No Trades Experience Required"].map(item => (
                  <div key={item} className="flex items-center gap-2">
                    <CheckCircle aria-hidden="true" className="w-4 h-4 flex-shrink-0" style={{ color: LH_ORANGE }} />
                    <span className="text-white font-semibold text-sm" style={{ textShadow: "0 1px 4px rgba(0,0,0,0.6)" }}>{item}</span>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap gap-6">
                {([["13K+", "Customers Served"], ["4.9★", "Google Rating"], ["BBB A+", "Accredited"]] as [string,string][]).map(([val, label], i) => (
                  <div key={label} className="flex items-center gap-3">
                    {i > 0 && <div className="w-px h-8 bg-white/30 hidden sm:block" />}
                    <div>
                      <div className="text-2xl font-black" style={{ color: i === 2 ? LH_ORANGE : "white", fontFamily: "Montserrat, sans-serif", textShadow: "0 2px 8px rgba(0,0,0,0.5)" }}>{val.replace("★", "")}{val.includes("★") && <><span aria-hidden="true">★</span><span className="sr-only"> stars</span></>}</div>
                      <div className="text-white/60 text-xs uppercase tracking-wide">{label}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right — Form floats on hero */}
            <div className="rounded-2xl p-6 md:p-8 backdrop-blur-sm"
              style={{ backgroundColor: "rgba(255,255,255,0.97)", boxShadow: "0 24px 80px rgba(0,0,0,0.4)", border: "1px solid rgba(255,255,255,0.6)" }}>
              <div className="mb-5">
                <h2 className="text-2xl md:text-3xl font-black mb-3" style={{ fontFamily: "Montserrat, sans-serif", color: "#1C2B4A" }}>
                  See If Your Territory Is Available
                </h2>
                
              </div>
              <ApplicationForm />
            </div>
          </div>
        </div>
      </section>

      {/* ── WHY NOW ── */}

      <section id="why-now" className="py-20" style={{ backgroundColor: "#FFF8F5" }}>
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-14">
            <p className="text-xs font-bold uppercase tracking-widest mb-3" style={{ color: LH_ORANGE }}>The Investment Thesis</p>
            <h2 className="text-3xl md:text-4xl font-black uppercase mb-4" style={{ color: LH_NAVY, fontFamily: "Montserrat, sans-serif" }}><span className="sr-only">Own a Business That AI Will Never Replace.</span><span aria-hidden="true">
              Own a Business That AI<br />Will Never Replace.
            </span></h2>
            <p className="text-gray-600 max-w-2xl mx-auto text-lg leading-relaxed">
              $700 billion in annual demand. Recession-proof. AI-proof. And the competition is still running on paper and pencil. High demand, slow to adopt technology, and safe from disruption — this is the rare business that only grows as everything else gets automated away.
            </p>
          </div>

          <p className="text-center text-gray-600 mb-12">Explore the franchise opportunity below, or apply to speak with our team.</p>

          {/* Your Competition Is Stuck in 1987 — Clean Two Column */}
          <div className="rounded-2xl overflow-hidden shadow-sm mt-12" style={{ border: "1px solid #e5e7eb" }}>
            <div className="grid md:grid-cols-2">
              {/* Left — 1987 handyman image */}
              <div className="relative min-h-[400px] md:min-h-[600px]">
                <img src={HANDYMAN_1987_IMG} alt="Handyman stuck in 1987 — paper invoices, cash, no technology" className="absolute inset-0 w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                <div className="absolute bottom-6 left-6 right-6">
                  <h3 className="font-black text-2xl md:text-3xl uppercase text-white" style={{ fontFamily: "Montserrat, sans-serif" }}><span className="sr-only">Your Competition Is Stuck in 1987</span><span aria-hidden="true">
                    Your Competition<br />Is Stuck in 1987
                  </span></h3>
                </div>
              </div>
              {/* Right — Bottom 7% headline + evidence */}
              <div className="bg-white p-8 md:p-10 flex flex-col justify-center">
                <p className="text-xs font-bold uppercase tracking-widest mb-3" style={{ color: LH_ORANGE }}>McKinsey Global Institute</p>
                <h3 className="text-4xl md:text-5xl font-black mb-2" style={{ color: LH_ORANGE, fontFamily: "Montserrat, sans-serif" }}>
                  Bottom 7%
                </h3>
                <p className="text-lg font-bold mb-2" style={{ color: LH_NAVY }}>
                  Technology Adoption
                </p>
                <p className="text-sm text-gray-600 mb-8 leading-relaxed">
                  The home services industry ranks lower than 93% of all industries in technology adoption. Most operators still run on paper, cash, and word-of-mouth — spending less than 1% of revenue on IT.
                </p>

                <div className="space-y-3">
                  {[
                    { fact: "Carbon-copy invoices", detail: "Triplicate paper forms, no digital records" },
                    { fact: "Cash & check only", detail: "No digital payments, no receipts" },
                    { fact: "28% of calls missed", detail: "No answering system — customers hang up" },
                    { fact: "Whiteboard scheduling", detail: "No online booking, no dispatch software" },
                    { fact: "One van, one person", detail: "No scalability, no growth plan" },
                    { fact: "<1% IT spending", detail: "Less than any other industry on Earth" },
                    { fact: "No CRM or follow-up", detail: "Customer calls once, never hears back" },
                    { fact: "Word-of-mouth only", detail: "No website, no reviews, no presence" },
                  ].map(item => (
                    <div key={item.fact} className="flex items-start gap-3">
                      <span className="w-2 h-2 rounded-full shrink-0 mt-2" style={{ backgroundColor: LH_ORANGE }} />
                      <div>
                        <span className="text-sm font-bold" style={{ color: LH_NAVY }}>{item.fact}</span>
                        <span className="text-xs text-gray-500 ml-2">{item.detail}</span>
                      </div>
                    </div>
                  ))}
                </div>

                <p className="text-sm mt-8 font-bold" style={{ color: LH_ORANGE }}>
                  This is who you're up against. This is why the window is wide open.
                </p>
              </div>
            </div>
          </div>

          {/* ── DEMAND vs SUPPLY — VISUAL CHART ── */}
          <div className="mt-16 max-w-5xl mx-auto">
            <h3 className="text-xl md:text-2xl font-black uppercase text-center mb-3" style={{ color: LH_NAVY, fontFamily: "Montserrat, sans-serif" }}>
              The Demand Is Real. The Supply Can't Keep Up.
            </h3>
            <p className="text-center text-sm text-gray-500 mb-10 max-w-2xl mx-auto">Homeowner demand is surging. But the industry's ability to serve it hasn't changed in decades. The gap between the two is your opportunity.</p>

            {/* Visual Demand vs Supply Chart */}
            <div className="rounded-2xl bg-white shadow-sm border border-gray-100 p-6 md:p-8 mb-8">
              <div className="flex flex-wrap items-center justify-between mb-6 gap-4">
                <div className="flex items-center gap-6">
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-1 rounded-full" style={{ backgroundColor: LH_ORANGE }} />
                    <span className="text-xs font-bold text-gray-600">Demand Growth</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-1 rounded-full bg-gray-300" />
                    <span className="text-xs font-bold text-gray-600">Industry Tech Adoption</span>
                  </div>
                </div>
                <span className="text-xs text-gray-500">Sources: ABC, McKinsey, Angi, BLS</span>
              </div>

              {/* SVG Chart */}
              <div className="relative w-full" style={{ height: "300px" }}>
                <svg viewBox="0 0 800 300" className="w-full h-full" preserveAspectRatio="xMidYMid meet" role="img" aria-labelledby="demand-chart-title" aria-describedby="demand-chart-desc">
                  <title id="demand-chart-title">Line chart: homeowner demand vs. industry supply, 2018 to 2026</title>
                  <desc id="demand-chart-desc">Demand rises from low in 2018 to peak in 2026, with a jump at COVID in 2020 (+150% bookings). Supply, measured by industry tech adoption, stays low and nearly flat. The widening gap between the lines is the opportunity. The data table that follows lists each year.</desc>
                  {/* Grid */}
                  <line x1="60" y1="40" x2="60" y2="260" stroke="#e5e7eb" strokeWidth="1" />
                  <line x1="60" y1="260" x2="760" y2="260" stroke="#e5e7eb" strokeWidth="1" />
                  <line x1="60" y1="190" x2="760" y2="190" stroke="#f3f4f6" strokeWidth="1" strokeDasharray="4" />
                  <line x1="60" y1="120" x2="760" y2="120" stroke="#f3f4f6" strokeWidth="1" strokeDasharray="4" />
                  {/* Y-axis */}
                  <text x="50" y="265" textAnchor="end" fontSize="11" fill="#9ca3af">Low</text>
                  <text x="50" y="195" textAnchor="end" fontSize="11" fill="#9ca3af">Med</text>
                  <text x="50" y="125" textAnchor="end" fontSize="11" fill="#9ca3af">High</text>
                  <text x="50" y="55" textAnchor="end" fontSize="11" fill="#9ca3af">Peak</text>
                  {/* X-axis */}
                  <text x="100" y="280" textAnchor="middle" fontSize="11" fill="#9ca3af">2018</text>
                  <text x="240" y="280" textAnchor="middle" fontSize="11" fill="#9ca3af">2020</text>
                  <text x="380" y="280" textAnchor="middle" fontSize="11" fill="#9ca3af">2022</text>
                  <text x="520" y="280" textAnchor="middle" fontSize="11" fill="#9ca3af">2024</text>
                  <text x="660" y="280" textAnchor="middle" fontSize="11" fill="#9ca3af">2026</text>
                  {/* Shaded gap area */}
                  <path d="M 100 220 C 180 210, 220 195, 280 170 C 340 145, 380 120, 440 95 C 500 72, 560 58, 640 48 C 680 43, 700 40, 720 38 L 720 215 C 600 218, 500 220, 400 222 C 300 225, 200 228, 100 230 Z" fill="#F04E23" fillOpacity="0.07" />
                  {/* Supply line — FLAT */}
                  <path d="M 100 230 C 200 228, 300 225, 400 222 C 500 220, 600 218, 720 215" fill="none" stroke="#d1d5db" strokeWidth="3" strokeLinecap="round" />
                  <circle cx="720" cy="215" r="5" fill="#d1d5db" />
                  {/* Demand line — SURGING */}
                  <path d="M 100 220 C 180 210, 220 195, 280 170 C 340 145, 380 120, 440 95 C 500 72, 560 58, 640 48 C 680 43, 700 40, 720 38" fill="none" stroke="#F04E23" strokeWidth="3.5" strokeLinecap="round" />
                  <circle cx="720" cy="38" r="6" fill="#F04E23" />
                  {/* Gap annotation */}
                  <line x1="640" y1="52" x2="640" y2="217" stroke="#F04E23" strokeWidth="1.5" strokeDasharray="4" />
                  <text x="655" y="130" fontSize="13" fontWeight="bold" fill="#D03A12">THE GAP</text>
                  <text x="655" y="148" fontSize="10" fill="#6b7280">= Your Opportunity</text>
                  {/* COVID marker */}
                  <line x1="240" y1="45" x2="240" y2="260" stroke="#F04E23" strokeWidth="1" strokeDasharray="2" opacity="0.4" />
                  <text x="248" y="55" fontSize="9" fill="#D03A12" opacity="0.8">COVID</text>
                  <text x="248" y="67" fontSize="9" fill="#D03A12" opacity="0.6">+150% bookings</text>
                  {/* Line labels */}
                  <text x="730" y="35" fontSize="11" fontWeight="bold" fill="#D03A12">DEMAND</text>
                  <text x="730" y="220" fontSize="11" fontWeight="bold" fill="#9ca3af">SUPPLY</text>
                </svg>
              </div>
              {/* Text alternative for the chart (AudioEye #44/#45). Levels are read from the chart's own axis. */}
              <table className="sr-only">
                <caption>Demand vs. supply by year (relative level, from the chart above)</caption>
                <thead><tr><th scope="col">Year</th><th scope="col">Homeowner demand</th><th scope="col">Supply (industry tech adoption)</th></tr></thead>
                <tbody>
                  {[
                    ["2018", "Low", "Low"],
                    ["2020", "Medium (COVID: +150% bookings)", "Low"],
                    ["2022", "High", "Low"],
                    ["2024", "Between high and peak", "Low"],
                    ["2026", "Peak", "Low"],
                  ].map(([year, demand, supply]) => <tr key={year}><th scope="row">{year}</th><td>{demand}</td><td>{supply}</td></tr>)}
                </tbody>
              </table>
            </div>

            {/* Key stats row below chart */}
            <Reveal>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
              {[
                { stat: "+150%", label: "Booking demand since 2020", source: "Angi", color: LH_ORANGE },
                { stat: "4–8 wk", label: "Average wait for a contractor", source: "ABC", color: LH_NAVY },
                { stat: "28%", label: "Service calls go unanswered", source: "VocalyAI", color: LH_ORANGE },
                { stat: "20:1", label: "Job openings vs. workers entering trades", source: "McKinsey", color: LH_NAVY },
              ].map(item => (
                <div key={item.label} className="text-center p-4 rounded-xl bg-white shadow-sm border border-gray-100">
                  <div className="text-2xl md:text-3xl font-black mb-1" style={{ color: item.color, fontFamily: "Montserrat, sans-serif" }}>{item.stat}</div>
                  <div className="text-xs text-gray-600 leading-tight font-medium">{item.label}</div>
                  <div className="text-[10px] text-gray-500 mt-1">Source: {item.source}</div>
                </div>
              ))}
            </div>
            </Reveal>

            {/* Bloomberg + McKinsey demand-supply quote */}
            <Reveal delay={200}>
            <div className="rounded-2xl p-6 md:p-8 text-center" style={{ backgroundColor: LH_NAVY }}>
              <p className="text-xs font-bold uppercase tracking-widest mb-2" style={{ color: LH_ORANGE }}>Bloomberg, January 2026</p>
              <p className="text-white text-lg md:text-xl font-bold leading-relaxed max-w-2xl mx-auto">
                "The home services sector is already worth nearly <span style={{ color: LH_ORANGE }}>$700 billion</span> and on track to top <span style={{ color: LH_ORANGE }}>$1.4 trillion</span> by the end of the decade."
              </p>
              <p className="text-white/60 text-sm mt-4 max-w-xl mx-auto">Meanwhile, McKinsey projects <span className="text-white font-bold">20x more job openings than workers entering the trades</span> — demand is surging while the workforce to serve it is shrinking.</p>
            </div>
            </Reveal>
          </div>
        </div>
      </section>


      {/* ── PHOTO MOSAIC STRIP ── */}
      <section className="py-0 overflow-hidden">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-1">
          <div className="aspect-[4/3] overflow-hidden">
            <img src={PHOTO_REPAIR_2} alt="Pressure washing driveway" className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
          </div>
          <div className="aspect-[4/3] overflow-hidden">
            <img src={PHOTO_REPAIR_3} alt="Local Handyman repair work" className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
          </div>
          <div className="aspect-[4/3] overflow-hidden">
            <img src={PHOTO_BASEBOARD} alt="Before and after — Pittsburgh" className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
          </div>
          <div className="aspect-[4/3] overflow-hidden">
            <img src={PHOTO_REPAIR_4} alt="Local Handyman technician at work" className="w-full h-full object-cover object-top hover:scale-105 transition-transform duration-500" />
          </div>
        </div>
      </section>

      {/* ── WHY LOCAL HANDYMAN ── */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-14">
            <Reveal><p className="text-xs font-bold uppercase tracking-widest mb-3" style={{ color: LH_ORANGE }}>The Ownership Model</p></Reveal>
            <h2 className="text-3xl md:text-4xl font-black uppercase mb-4" style={{ color: LH_NAVY, fontFamily: "Montserrat, sans-serif" }}><span className="sr-only">You Run the Business. Not the Repairs.</span><span aria-hidden="true">
              You Run the Business.<br />Not the Repairs.
            </span></h2>
            <p className="text-gray-600 max-w-2xl mx-auto text-lg leading-relaxed">You don't need to be "handy." You don't need trades experience. You're the director — hiring skilled technicians, managing the system, and growing the business. Think of it like owning a restaurant without being the chef.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
            {whyItems.map(({ icon: Icon, title, desc }) => (
              <div key={title} className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow">
                <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-4" style={{ backgroundColor: `${LH_ORANGE}20` }}>
                  <Icon aria-hidden="true" className="w-6 h-6" style={{ color: LH_ORANGE }} />
                </div>
                <h3 className="font-black text-base mb-2" style={{ color: LH_NAVY, fontFamily: "Montserrat, sans-serif" }}>{title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── INTRODUCING LOCAL HANDYMAN ── */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <Reveal><p className="text-xs font-bold uppercase tracking-widest mb-3" style={{ color: LH_ORANGE }}>The Solution</p></Reveal>
              <h2 className="text-3xl md:text-4xl font-black uppercase mb-6" style={{ color: LH_NAVY, fontFamily: "Montserrat, sans-serif" }}><span className="sr-only">Local Handyman Is Built for This Moment.</span><span aria-hidden="true">
                Local Handyman Is Built<br />for This Moment.
              </span></h2>
              <p className="text-gray-600 text-lg leading-relaxed mb-6">
                While the rest of the industry runs on paper calendars and missed calls, Local Handyman operates on Technology-driven dispatch, streamlined booking, real-time customer communication, and a marketing engine that fills your calendar before you open the doors.
              </p>
              <div className="space-y-4">
                {[
                  "Proprietary tech stack — CRM, dispatch, invoicing, and reviews automated from day one",
                  "Built by Colin Sprake — 4x bestselling author, CEO, and 110,000+ entrepreneurs trained",
                  "Defined territories — rights confirmed in your franchise agreement",
                  "Full training program — no trades experience required, operational in 60 days",
                ].map((item) => (
                  <div key={item} className="flex items-start gap-3">
                    <div className="w-2 h-2 rounded-full mt-2 flex-shrink-0" style={{ backgroundColor: LH_ORANGE }} />
                    <p className="text-gray-700 text-base">{item}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative">
              <img src="/images/1747_0d4047bf.JPG" alt="Local Handyman franchise owner with branded vans" className="rounded-2xl shadow-xl w-full object-cover" style={{ aspectRatio: "1/1" }} />
              <div className="absolute -bottom-4 -left-4 bg-white rounded-xl shadow-lg p-4">
                <div className="text-2xl font-black" style={{ color: LH_ORANGE }}>60+</div>
                <div className="text-xs text-gray-500 font-medium">Territories Sold</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── HOW IT WORKS ── */}
      <section id="how-it-works" className="py-20" style={{ backgroundColor: LH_NAVY }}>
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-14">
            <p className="text-xs font-bold uppercase tracking-widest mb-3" style={{ color: LH_ORANGE_ON_DARK }}>The Process</p>
            <h2 className="text-3xl md:text-4xl font-black uppercase mb-4 text-white" style={{ fontFamily: "Montserrat, sans-serif" }}><span className="sr-only">From Decision to Revenue in 60 Days</span><span aria-hidden="true">
              From Decision to Revenue<br />in 60 Days
            </span></h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {steps.map((step, i) => (
              <div key={step.num} className="relative">
                {i < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-8 left-full w-full h-0.5 -translate-x-1/2 z-0" style={{ backgroundColor: `${LH_ORANGE}30` }} />
                )}
                <div className="relative z-10 text-center">
                  <div className="w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4 text-white font-black text-xl"
                    style={{ backgroundColor: LH_ORANGE, fontFamily: "Montserrat, sans-serif" }}>
                    {step.num}
                  </div>
                  <h3 className="font-black text-base mb-2 text-white" style={{ fontFamily: "Montserrat, sans-serif" }}>{step.title}</h3>
                  <p className="text-white/60 text-sm leading-relaxed">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FRANCHISEE PROOF ── */}
      <section className="py-20" style={{ backgroundColor: LH_NAVY }}>
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest mb-3" style={{ color: LH_ORANGE_ON_DARK }}>Franchisee Story</p>
              <h2 className="text-3xl md:text-4xl font-black uppercase text-white mb-6" style={{ fontFamily: "Montserrat, sans-serif" }}><span className="sr-only">"I Had a Waiting List on My Launch Week. The Demand Is Real."</span><span aria-hidden="true">
                "I Had a Waiting List<br />on My Launch Week.<br />
                <span style={{ color: LH_ORANGE_ON_DARK }}>The Demand Is Real."</span>
              </span></h2>
              <p className="text-white/75 text-lg leading-relaxed mb-8">
                "I had no trades experience at all — I came from a corporate technology and operations background. My whole tech team was booked the first week we opened. I had a waiting list on launch week. The demand in this market is real, and Local Handyman gave me the brand and systems to capture it."
              </p>
              <div className="flex items-center gap-4 mb-8">
                <div className="w-14 h-14 rounded-full flex items-center justify-center font-black text-xl text-white"
                  style={{ backgroundColor: LH_ORANGE, fontFamily: "Montserrat, sans-serif" }}>C</div>
                <div>
                  <div className="text-white font-bold">Nikki Zavradinos</div>
                  <div className="text-white/60 text-sm">St. Louis, MO — Franchisee</div>
                  <div className="flex gap-0.5 mt-1" role="img" aria-label="5 out of 5 stars">
                    {[...Array(5)].map((_, i) => <Star key={i} aria-hidden="true" className="w-3.5 h-3.5 fill-current" style={{ color: "#F5C518" }} />)}
                  </div>
                </div>
              </div>
              <a href="#apply"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-white font-black uppercase tracking-wide text-sm transition-all hover:brightness-110 active:scale-95"
                style={{ backgroundColor: LH_ORANGE, fontFamily: "Montserrat, sans-serif" }}>
                Start Your Story <ArrowRight aria-hidden="true" className="w-4 h-4" />
              </a>
            </div>
            <div className="relative">
              <img src={NIKKI_IMG} alt="Nikki Zavradinos — Local Handyman Franchisee" className="rounded-2xl w-full object-cover shadow-2xl" style={{ maxHeight: "480px" }} />
              <div className="absolute -bottom-4 -left-4 rounded-xl p-4 shadow-xl" style={{ backgroundColor: LH_ORANGE }}>
                <div className="text-white font-black text-xl leading-tight" style={{ fontFamily: "Montserrat, sans-serif" }}>Booked<br />Week 1</div>
                <div className="text-white text-xs uppercase tracking-wide mt-1">Launch Week</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── WE FIX EVERYTHING MOSAIC ── */}

      {/* ── WE FIX EVERYTHING MOSAIC ── */}

      {/* ── PARTNER VIDEO TESTIMONIALS ── */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-10">
            <p className="text-xs font-bold uppercase tracking-widest mb-3" style={{ color: LH_ORANGE }}>Success Partners</p>
            <h2 className="text-2xl md:text-3xl font-black uppercase" style={{ color: LH_NAVY, fontFamily: "Montserrat, sans-serif" }}>
              Hear from Our Partners
            </h2>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            {[
              { label: "Regina, SK", src: "https://assets.cdn.filesafe.space/ZsBUSW0nlx5d5Mjpk3ph/media/67fcd4be71384bfbb2b4a6d3.mp4#t=0.5" },
              { label: "Kelowna, BC", src: "https://assets.cdn.filesafe.space/ZsBUSW0nlx5d5Mjpk3ph/media/67fcd7fbc7a01536ded82be3.mp4#t=0.5" },
              { label: "Lethbridge, AB", src: "https://assets.cdn.filesafe.space/ZsBUSW0nlx5d5Mjpk3ph/media/67fce03fc7a015f2f6d833a6.mp4#t=0.5" },
              { label: "Calgary, AB", src: "https://assets.cdn.filesafe.space/ZsBUSW0nlx5d5Mjpk3ph/media/67fcdcee56be24f746e4ad2b.mp4#t=0.5" },
            ].map(({ label, src }) => (
              <figure key={label} className="rounded-2xl overflow-hidden shadow-lg">
                <video style={{ aspectRatio: "16/9" }} controls tabIndex={0} title={`Video: Local Handyman ${label} partner testimonial`} aria-label={`Video: Local Handyman ${label} partner testimonial`} preload="metadata" className="w-full h-full object-cover">
                  <source src={src} type="video/mp4" />
                </video>
                <figcaption className="p-4 bg-gray-50">
                  <p className="font-bold text-sm" style={{ color: LH_NAVY }}>Local Handyman {label}</p>
                  <VideoTranscript name={label} />
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* ── WRITTEN TESTIMONIALS ── */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-12">
            <Reveal><p className="text-xs font-bold uppercase tracking-widest mb-3" style={{ color: LH_ORANGE }}>Our Success Partners</p></Reveal>
            <h2 className="text-3xl md:text-4xl font-black uppercase" style={{ color: LH_NAVY, fontFamily: "Montserrat, sans-serif" }}>
              What They're Saying
            </h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { location: "Regina, SK", quote: "We couldn't be happier with our choice.", body: "Local Handyman Group Head Office has offered unwavering support. It's been about 5 years since we opened Handyman Regina, and we couldn't be happier with our choice. The training, resources, and ongoing assistance have exceeded our expectations, making it possible for us to deliver top-notch services to our community.", img: "/images/tmp4ml9n3qa_423588a3.webp" },
              { location: "Vancouver, BC", quote: "Joining the Local Handyman Group has been a game-changer.", body: "Their franchise model provided a proven recipe for success, offering the support and structure I needed to grow a reputable handyman business. Joining the Local Handyman Group has been a game-changer, allowing me to work smarter, not harder, and focus on providing top-quality services without the heavy lifting.", img: "/images/tmpu5slgdnq_66616ecb.webp" },
              { location: "Calgary, AB", quote: "From day one, they've been there every step of the way.", body: "Starting a business has many challenges, but the journey has been so rewarding. A key factor in our success has been the unwavering support from our franchise Head Office. From day one, they've been there every step of the way, offering guidance, resources, and encouragement that have made all the difference.", img: "/images/tmpmyx91iia_63a0e156.webp" },
            ].map(({ location, quote, body, img }) => (
              <div key={location} className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow">
                <div className="aspect-[4/3] overflow-hidden">
                  <img src={img} alt={`Local Handyman ${location} team`} className="w-full h-full object-cover" />
                </div>
                <div className="p-8">
                <div className="flex gap-0.5 mb-4" role="img" aria-label="5 out of 5 stars">
                  {[...Array(5)].map((_, i) => <Star key={i} aria-hidden="true" className="w-4 h-4 fill-current" style={{ color: "#F5C518" }} />)}
                </div>
                <h3 className="font-black text-lg mb-3" style={{ color: LH_NAVY, fontFamily: "Montserrat, sans-serif" }}>"{quote}"</h3>
                <p className="text-gray-600 text-sm leading-relaxed mb-6">{body}</p>
                <div className="flex items-center gap-3 pt-4 border-t border-gray-100">
                  <div className="w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm text-white" style={{ backgroundColor: LH_ORANGE }}>{location[0]}</div>
                  <div>
                    <div className="font-bold text-sm" style={{ color: LH_NAVY }}>Local Handyman {location}</div>
                    <div className="text-xs text-gray-500">Success Partner</div>
                  </div>
                </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── WE FIX EVERYTHING MOSAIC ── */}
      <section className="py-0 bg-white overflow-hidden">
        <div className="text-center py-12 px-4">
          <Reveal>
          <p className="text-xs font-bold uppercase tracking-widest mb-2" style={{ color: LH_ORANGE }}>Our Scope</p>
          <h2 className="text-3xl md:text-4xl font-black uppercase" style={{ color: LH_NAVY, fontFamily: "Montserrat, sans-serif" }}><span className="sr-only">We Handle What Homeowners Actually Call About.</span><span aria-hidden="true">We Handle What Homeowners<br />Actually Call About.</span></h2>
          <p className="text-gray-600 mt-4 max-w-2xl mx-auto text-base leading-relaxed">We don't do electrical, roofing, or major plumbing — those require specialized licensing. What we do is everything else: the 80% of home repair calls that solo operators fumble because they're disorganized, overbooked, or unreachable. Drywall repair, door and hardware installation, interior painting, tile and backsplash, furniture assembly, shelving and mounting, deck and fence repair, caulking and weatherproofing — backed by Technology-driven dispatch, streamlined booking, and a tech stack that gets your team to the job faster, more specialized, and more effective than any single-van operator in your market.</p>
          </Reveal>
        </div>
        {/* Kona-style full-width asymmetric mosaic */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-0" style={{ height: "auto" }}>
          <div className="relative overflow-hidden col-span-2 row-span-1" style={{ aspectRatio: "2/1" }}>
            <img src={PHOTO_CAULKING} alt="Bathroom caulking" className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" />
            <div className="absolute bottom-0 left-0 right-0 p-3 text-white text-xs font-bold uppercase tracking-wide" style={{ background: "linear-gradient(to top, rgba(0,0,0,0.7), transparent)" }}>Bathroom Renovation</div>
          </div>
          <div className="relative overflow-hidden" style={{ aspectRatio: "1/1" }}>
            <img src={PHOTO_BASEBOARD} alt="Interior painting" className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" />
            <div className="absolute bottom-0 left-0 right-0 p-3 text-white text-xs font-bold uppercase tracking-wide" style={{ background: "linear-gradient(to top, rgba(0,0,0,0.7), transparent)" }}>Interior Painting</div>
          </div>
          <div className="relative overflow-hidden" style={{ aspectRatio: "1/1" }}>
            <img src={PHOTO_DECK_RAILING} alt="Deck railing installation" className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" />
            <div className="absolute bottom-0 left-0 right-0 p-3 text-white text-xs font-bold uppercase tracking-wide" style={{ background: "linear-gradient(to top, rgba(0,0,0,0.7), transparent)" }}>Door Installation</div>
          </div>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-0" style={{ height: "auto" }}>
          <div className="relative overflow-hidden" style={{ aspectRatio: "1/1" }}>
            <img src={PHOTO_REPAIR_1} alt="Handyman repair work" className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" />
            <div className="absolute bottom-0 left-0 right-0 p-3 text-white text-xs font-bold uppercase tracking-wide" style={{ background: "linear-gradient(to top, rgba(0,0,0,0.7), transparent)" }}>General Repairs</div>
          </div>
          <div className="relative overflow-hidden" style={{ aspectRatio: "1/1" }}>
            <img src={PHOTO_REPAIR_2} alt="Home repair services" className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" />
            <div className="absolute bottom-0 left-0 right-0 p-3 text-white text-xs font-bold uppercase tracking-wide" style={{ background: "linear-gradient(to top, rgba(0,0,0,0.7), transparent)" }}>Home Services</div>
          </div>
          <div className="relative overflow-hidden" style={{ aspectRatio: "1/1" }}>
            <img src={PHOTO_CAULKING} alt="Before and after — Oklahoma City" className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" />
            <div className="absolute bottom-0 left-0 right-0 p-3 text-white text-xs font-bold uppercase tracking-wide" style={{ background: "linear-gradient(to top, rgba(0,0,0,0.7), transparent)" }}>Before & After — Oklahoma City</div>
          </div>
        </div>
      </section>

      {/* ── INVESTMENT ── */}
      <section id="investment" className="py-20" style={{ backgroundColor: "#FFF8F5" }}>
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-14">
            <Reveal><p className="text-xs font-bold uppercase tracking-widest mb-3" style={{ color: LH_ORANGE }}>Investment</p></Reveal>
            <h2 className="text-3xl md:text-4xl font-black uppercase mb-4" style={{ color: LH_NAVY, fontFamily: "Montserrat, sans-serif" }}><span className="sr-only">What It Costs to Get In While the Window Is Open.</span><span aria-hidden="true">
              What It Costs to Get In<br />While the Window Is Open.
            </span></h2>
            <p className="text-gray-600 max-w-xl mx-auto">We believe in full transparency. Here's what it costs to open a Local Handyman franchise — and what you get for it.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6 mb-10">
            {[
              { label: "Franchise Fee", amount: "$60,000", desc: "Per territory. Includes territory rights, brand license, and the 60-day Momentum onboarding program." },
              { label: "Minimum Capital", amount: "$400K+", desc: "Minimum liquid capital required for first-year sustainability. Covers franchise fee, build-out, vehicle, marketing, and operating reserves.", highlight: true },
              { label: "Royalty", amount: "6%–10%", desc: "Based on annual revenues. Royalty percentages reduce as sales targets are achieved. Includes ongoing field support, software platform, national marketing, and your franchise success coach." },
            ].map(item => (
              <div key={item.label} className={`rounded-2xl p-8 text-center ${item.highlight ? "shadow-xl" : ""}`}
                style={{ backgroundColor: item.highlight ? LH_NAVY : "#F8F9FA", border: item.highlight ? `2px solid ${LH_ORANGE}` : "none" }}>
                <div className="text-xs font-bold uppercase tracking-widest mb-3" style={{ color: item.highlight ? LH_ORANGE_ON_DARK : "#6B7280" }}>{item.label}</div>
                <div className="text-4xl font-black mb-3" style={{ color: item.highlight ? "white" : LH_NAVY, fontFamily: "Montserrat, sans-serif" }}>{item.amount}</div>
                <p className="text-sm leading-relaxed" style={{ color: item.highlight ? "rgba(255,255,255,0.7)" : "#6B7280" }}>{item.desc}</p>
              </div>
            ))}
          </div>
          <div className="rounded-2xl p-6 flex flex-col md:flex-row items-center justify-between gap-4" style={{ backgroundColor: `${LH_ORANGE}10`, border: `1px solid ${LH_ORANGE}30` }}>
            <div>
              <p className="font-bold text-base" style={{ color: LH_NAVY }}>Want the full financial breakdown?</p>
              <p className="text-gray-600 text-sm">We'll walk through the complete FDD on your discovery call. All financial details are disclosed in full — no surprises, no pressure.</p>
            </div>
            <a href="#apply"
              className="flex-shrink-0 px-6 py-3 rounded-xl text-white font-black uppercase tracking-wide text-sm transition-all hover:brightness-110 whitespace-nowrap"
              style={{ backgroundColor: LH_ORANGE, fontFamily: "Montserrat, sans-serif" }}>
              Get the Numbers <span aria-hidden="true">→</span>
            </a>
          </div>
        </div>
      </section>


      {/* ── OWNERS STRIP ── */}
      <section className="py-16 overflow-hidden" style={{ background: LH_NAVY }}>
        <div className="max-w-6xl mx-auto px-4 mb-10 text-center">
          <p className="text-xs font-bold uppercase tracking-widest mb-2" style={{ color: LH_ORANGE_ON_DARK }}>Growing Network</p>
          <h2 className="text-3xl font-black uppercase text-white" style={{ fontFamily: "Montserrat, sans-serif" }}>Smart Investors Already In. More Territories Closing.</h2>
          <p className="text-gray-300 mt-3 max-w-xl mx-auto">From Raleigh to Calgary, franchisees are building the Local Handyman brand in their communities.</p>
        </div>
        <OwnerPhotoStrip />
      </section>

      {/* ── COLIN SPRAKE — MEET YOUR MENTOR ── */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4">
          <Reveal>
          <div className="text-center mb-10">
            <p className="text-xs font-bold uppercase tracking-widest mb-3" style={{ color: LH_ORANGE }}>Your Unfair Advantage</p>
            <h2 className="text-3xl md:text-4xl font-black uppercase leading-tight" style={{ color: LH_NAVY, fontFamily: "Montserrat, sans-serif" }}><span className="sr-only">The Unfair Advantage. A System Built by a 4x Bestselling Author.</span><span aria-hidden="true">
              The Unfair Advantage.<br />A System Built by a 4x Bestselling Author.
            </span></h2>
          </div>
          </Reveal>
          {/* Video */}
          <figure className="mb-10">
            <video controls tabIndex={0} title="Video: Your Unfair Advantage, Colin Sprake on the Local Handyman system" aria-label="Video: Your Unfair Advantage, Colin Sprake on the Local Handyman system" className="w-full rounded-3xl shadow-2xl" poster="https://assets.cdn.filesafe.space/ZsBUSW0nlx5d5Mjpk3ph/media/675ff435fb63bc30765fb086.png" style={{ aspectRatio: "16/9" }}>
              <source src="https://assets.cdn.filesafe.space/ZsBUSW0nlx5d5Mjpk3ph/media/677aeb68b0a11f29d6c5eb3d.mp4" type="video/mp4" />
            </video>
            <figcaption className="sr-only">Your Unfair Advantage: Colin Sprake, CEO and co-owner, on the Local Handyman system</figcaption>
            <VideoTranscript name="Unfair Advantage" />
          </figure>
          {/* Body copy */}
          <div className="max-w-3xl mx-auto">
            <p className="text-gray-600 text-lg leading-relaxed mb-6">
              Most franchise systems give you a brand and a manual. This one was built by one of North America's most accomplished entrepreneurs — a 4x bestselling author who has trained over 110,000 entrepreneurs across 21 years. As CEO and co-owner, Colin Sprake is actively involved in the growth and direction of every franchise location. The system isn't just technology. It's the entrepreneurial mind behind it.
            </p>
            <p className="text-gray-600 leading-relaxed mb-8">
              Colin Sprake is the CEO and co-owner of Local Handyman Group. His books — including <em>Entrepreneur Success Stories</em>, <em>Stand Apart</em> (co-authored with Dan Kennedy), and <em>Power Principles For Success</em> (co-authored with Brian Tracy) — have shaped the business thinking of entrepreneurs across dozens of industries. As a Local Handyman franchisee, you don't just get a playbook. You get direct access to the mind behind the system.
            </p>
            {/* Credential pills */}
            <div className="flex flex-wrap gap-3 mb-8 justify-center">
              {["4x Bestselling Author", "110K+ Entrepreneurs Trained", "21 Years as Founder & CEO", "Co-author with Dan Kennedy", "Co-author with Brian Tracy"].map(c => (
                <span key={c} className="px-3 py-1.5 rounded-full text-xs font-bold uppercase tracking-wide border-2" style={{ borderColor: LH_ORANGE, color: LH_NAVY }}>
                  {c}
                </span>
              ))}
            </div>
            <blockquote className="border-l-4 pl-5 italic text-gray-600 leading-relaxed" style={{ borderColor: LH_ORANGE }}>
              "We want you to be a business owner where your income continues no matter what your circumstances are. That's what a real franchise system does — it removes the ceiling."
              <p className="mt-2 text-sm font-bold not-italic" style={{ color: LH_NAVY }}>— Colin Sprake, CEO, Local Handyman Group</p>
            </blockquote>
          </div>
        </div>
      </section>


      {/* ── FINAL CTA ── */}
      <section className="py-20" style={{ backgroundColor: LH_NAVY }}>
        <div className="max-w-3xl mx-auto px-4 text-center">
          <p className="text-xs font-bold uppercase tracking-widest mb-4" style={{ color: LH_ORANGE_ON_DARK }}>Limited Territories Available</p>
          <h2 className="text-3xl md:text-5xl font-black uppercase text-white mb-6" style={{ fontFamily: "Montserrat, sans-serif" }}><span className="sr-only">Territories Are Closing. Is Yours Still Available?</span><span aria-hidden="true">
            Territories Are Closing.<br />Is Yours Still Available?
          </span></h2>
          <p className="text-white/70 text-lg mb-10 max-w-xl mx-auto leading-relaxed">
            Every day you wait, someone else is looking at your territory. Submit your information now — it takes 90 seconds and there's zero obligation.
          </p>
          <a href="#apply"
            className="inline-flex items-center gap-3 px-10 py-5 rounded-2xl text-white font-black uppercase tracking-wider text-lg transition-all hover:brightness-110 active:scale-95 shadow-2xl"
            style={{ backgroundColor: LH_ORANGE, fontFamily: "Montserrat, sans-serif" }}>
            See If My Territory Is Available <ArrowRight aria-hidden="true" className="w-5 h-5" />
          </a>
          <p className="text-white/80 text-sm mt-4">No obligation. No broker fees. 100% confidential.</p>
        </div>
      </section>



      {/* ── FAQ ── */}
      {/* ── 5-STAR REVIEWS ── */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-14">
            <p className="text-xs font-bold uppercase tracking-widest mb-3" style={{ color: LH_ORANGE }}>Proven Results</p>
            <h2 className="text-3xl md:text-5xl font-black uppercase mb-4" style={{ color: LH_NAVY, fontFamily: "Montserrat, sans-serif" }}>
              1,600+ Five-Star Google Reviews
            </h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto leading-relaxed">
              Across 35 locations in the US and Canada, our franchisees have earned 1,695 verified Google reviews with a 4.9-star average. That's not marketing — that's proof the system delivers results for owners and customers alike.
            </p>
          </div>

          {/* Star rating display */}
          <div className="flex justify-center items-center gap-2 mb-10">
            {[1,2,3,4,5].map(i => (
              <svg key={i} aria-hidden="true" focusable="false" className="w-8 h-8 text-yellow-400 fill-current" viewBox="0 0 20 20">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
            ))}
            <span className="text-2xl font-black ml-2" style={{ color: LH_NAVY }}>4.9 / 5.0</span>
            <span className="text-sm text-gray-500 ml-2">across 35 locations</span>
          </div>

          {/* Review cards */}
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { name: "Ron B.", location: "Oakville, ON", text: "Communication was easy, mostly by email and text. They completed six of seven jobs in a single day, and I was so happy with the results that I brought them back for the final task. I would recommend Local Handyman to anyone looking for reliable, efficient help around the home.", rating: 5 },
              { name: "Nick C.", location: "Fayetteville, AR", text: "Five stars for Brandon at Local Handyman. He was punctual, showed up when he said he would, and clearly knew his stuff — he sized up the job right away and got straight to work. In and out quickly with everything done right the first time.", rating: 5 },
              { name: "Stacey M.", location: "Memphis, TN", text: "This service was amazing!! I\'ve been looking for a company that works fast, affordable, and easy to contact! This company WAS IT!! Your care has given me a lot of peace of mind. I hope to do business with you again!", rating: 5 },
              { name: "Laura H.", location: "St. Louis, MO", text: "Communication and scheduling were super easy and efficient. Our mailbox repair was done beautifully. Our handyman Greg V. was friendly and did a great job — we would definitely work with him and Local Handyman again.", rating: 5 },
              { name: "Sherri W.", location: "Abbotsford, BC", text: "Mark did a very thorough job. He was so easy to work with and I was very happy with his attention to detail. He knows what he\'s doing, does a good job and then explains it all afterwards!", rating: 5 },
              { name: "Sean B.", location: "Pittsburgh, PA", text: "Extremely happy with our service. From the easy and responsive scheduling process to the quality of the work, highly recommend. Michael was friendly, came on time, and left the space spotless after.", rating: 5 },
            ].map((review, i) => (
              <div key={i} className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
                <div className="flex gap-1 mb-3" role="img" aria-label={`${review.rating} out of 5 stars`}>
                  {[1,2,3,4,5].map(s => (
                    <svg key={s} aria-hidden="true" focusable="false" className="w-4 h-4 text-yellow-400 fill-current" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <p className="text-gray-700 text-sm leading-relaxed mb-4">"{review.text}"</p>
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-bold" style={{ backgroundColor: LH_ORANGE }}>
                    {review.name.charAt(0)}
                  </div>
                  <div>
                    <p className="text-sm font-bold" style={{ color: LH_NAVY }}>{review.name}</p>
                    <p className="text-xs text-gray-500">{review.location}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-10">
            <p className="text-sm text-gray-500">Verified reviews from Google Business Profiles across all 35 Local Handyman locations · <a href="https://localhandymanreviews.com" target="_blank" rel="noopener noreferrer" className="underline hover:text-orange-600" style={{ color: LH_ORANGE }}>See all 1,695 reviews <span aria-hidden="true">→</span></a></p>
          </div>
        </div>
      </section>


      {/* ── FAQ ── */}
      <section id="faq" className="py-20 bg-white">
        <div className="max-w-3xl mx-auto px-4">
          <div className="text-center mb-14">
            <p className="text-xs font-bold uppercase tracking-widest mb-3" style={{ color: LH_ORANGE }}>Common Questions</p>
            <h2 className="text-3xl md:text-4xl font-black uppercase mb-4" style={{ color: LH_NAVY, fontFamily: "Montserrat, sans-serif" }}>
              Everything You Want to Know
            </h2>
          </div>
          <ul role="list" className="bg-white rounded-2xl shadow-sm p-6 md:p-8">
            {faqs.map(faq => <FAQItem key={faq.q} q={faq.q} a={faq.a} />)}
          </ul>
        </div>
      </section>

      </main>
      {/* ── FOOTER ── */}
      <footer className="py-8 border-t border-gray-200 bg-white">
        <div className="max-w-6xl mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-4">
          <img src={LOGO_URL} alt="Local Handyman" className="h-8 w-auto" />
          <div className="flex flex-wrap justify-center items-center gap-6 text-sm text-gray-500">
            <a aria-label="Call our franchise team at 778-770-4494" href="tel:+17787704494" className="flex items-center gap-1.5 hover:text-orange-600 transition-colors"><Phone aria-hidden="true" className="w-3.5 h-3.5" />778-770-4494</a>
            <a aria-label="Email our franchise team at franchise@localhandyman.com" href="mailto:franchise@localhandyman.com" className="flex items-center gap-1.5 hover:text-orange-600 transition-colors"><Mail aria-hidden="true" className="w-3.5 h-3.5" />franchise@localhandyman.com</a>
          </div>
          <p className="text-xs text-gray-500">© 2026 Local Handyman · LOCALHANDYMAN.COM · SUCCESS PARTNER NETWORK</p>
        </div>

      {/* ── SOURCES / FOOTNOTES ── */}
      <section className="py-12 bg-gray-50 border-t border-gray-100">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-xs font-bold uppercase tracking-widest mb-6 text-gray-500">Sources & Citations</h2>
          <div className="grid md:grid-cols-2 gap-x-12 gap-y-3 text-xs text-gray-500 leading-relaxed">
            <div>
              <h3 className="font-semibold text-gray-600 mb-2">Market Size & Growth</h3><ul role="list">
              <li><sup>1</sup> "$700B home services market" — <a href="https://www.bloomberg.com/news/videos/2026-01-13/inside-the-home-renovation-boom-video" target="_blank" rel="noopener" className="underline hover:text-orange-600">Bloomberg, January 2026</a></li>
              <li><sup>2</sup> "$1.4 trillion by end of decade" — <a href="https://www.researchandmarkets.com/report/united-states-home-service-market" target="_blank" rel="noopener" className="underline hover:text-orange-600">Research and Markets</a></li>
              <li><sup>3</sup> US Home Services Industry sizing — <a href="https://www.ibisworld.com/united-states/industry/handyman-services/4069/" target="_blank" rel="noopener" className="underline hover:text-orange-600">IBISWorld</a></li>
            </ul></div>
            <div>
              <h3 className="font-semibold text-gray-600 mb-2">Demand & Supply Gap</h3><ul role="list">
              <li><sup>4</sup> "+150% booking demand since 2020" — <a href="https://www.angi.com/press/2024-state-of-home-spending-report" target="_blank" rel="noopener" className="underline hover:text-orange-600">Angi State of Home Spending, 2024</a></li>
              <li><sup>5</sup> "4–8 week average wait" — <a href="https://www.abc.org/News-Media/News-Releases?Category=construction-backlog-indicator" target="_blank" rel="noopener" className="underline hover:text-orange-600">ABC Construction Backlog Indicator</a></li>
              <li><sup>6</sup> "28% of service calls go unanswered" — <a href="https://www.servicetitan.com/" target="_blank" rel="noopener" className="underline hover:text-orange-600">ServiceTitan Industry Data</a></li>
              <li><sup>7</sup> "20:1 job openings vs. workers" — <a href="https://www.mckinsey.com/capabilities/people-and-organizational-performance/our-insights/tradespeople-wanted-the-need-for-critical-trade-skills-in-the-us" target="_blank" rel="noopener" className="underline hover:text-orange-600">McKinsey, April 2024</a></li>
            </ul></div>
            <div>
              <h3 className="font-semibold text-gray-600 mb-2">Technology Adoption</h3><ul role="list">
              <li><sup>8</sup> "Bottom 7% / 2nd-to-last digitized industry" — <a href="https://www.mckinsey.com/capabilities/operations/our-insights/reinventing-construction-through-a-productivity-revolution" target="_blank" rel="noopener" className="underline hover:text-orange-600">McKinsey Global Institute, 2017</a></li>
              <li><sup>9</sup> "Less than 1% of revenue on IT" — <a href="https://www.alexanderjarvis.com/wp-content/uploads/2021/12/Reinventing-Construction-Route-to-Higher-Productivity.pdf" target="_blank" rel="noopener" className="underline hover:text-orange-600">MGI Full Report (PDF)</a></li>
            </ul></div>
            <div>
              <h3 className="font-semibold text-gray-600 mb-2">Local Handyman</h3><ul role="list">
              <li><sup>10</sup> "1,600+ five-star reviews" — <a href="https://localhandymanreviews.com" target="_blank" rel="noopener" className="underline hover:text-orange-600">localhandymanreviews.com</a></li>
              <li><sup>11</sup> "60-day launch program" — <a href="https://www.localhandyman.com/ignite" target="_blank" rel="noopener" className="underline hover:text-orange-600">localhandyman.com/ignite</a></li>
            </ul></div>
          </div>
        </div>
      </section>
      </footer>
    </div>
  );
}

