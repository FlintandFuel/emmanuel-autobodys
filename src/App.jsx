/*
  EMMANUEL AUTOBODYS REPAIR — Silverton, Pretoria
  ------------------------------------------------------------
  Positioning angle: make the 4.9-star rating the literal
  headline, not a footer badge. No direct competitor (Artistic
  Autobody 4.8, Gideon Roux 4.5, Silverton Body & Auto Paint 4.9
  but paint/parts only) leads with their rating as the hero
  message, despite Emmanuel holding the strongest full-service
  rating in the set. Speed and follow-through, the two things
  that most damage trust in this category, are claimed directly
  rather than implied.

  Top trust signals: 4.9 stars across 50 reviews, specific
  on-time-delivery praise (a known category weak point), first-
  time-customer testimonials describing proper treatment despite
  no prior relationship.

  Primary CTA rationale: tel: "Call 084 084 3601" repeated in
  nav, hero, after the trust bar and in contact. Unlike the other
  panel-beater builds in this portfolio, this number is genuinely
  mobile-format (084, Cell C), and the client supplied it
  directly as the confirmed number for this business, so a real
  wa.me WhatsApp deep link was built using the same number rather
  than omitted, since there is no landline/mobile ambiguity here.

  Font pairing: Bebas Neue (display) for the "garage poster
  energy" the brief explicitly asks for, bold and condensed
  enough to carry a rating number as a headline; Inter (body)
  for clean, highly legible copy at 18px.

  Accent colour: #E63946 (confident red) used sparingly on the
  primary CTA buttons, quote marks, section labels and one
  decorative rule per section, never as a large background per
  the brief. Backgrounds stay soft neutral (#F5F5F5) throughout
  except the reviews and footer sections, which use near-black
  (#111111) for contrast and to close sections.

  Address: the brief could not independently verify Emmanuel's
  exact address or phone number and flagged both as required
  before publishing. The client has since confirmed phone
  084 084 3601 and address 353 Dykor St, Silverton, Pretoria,
  0184, used throughout this build and in the LocalBusiness
  schema in index.html.

  Images: no first-party photography was confirmed for this
  business (an Instagram account with a similar name could not
  be verified as belonging to Emmanuel), so every visual here is
  a bold gradient placeholder in the red/charcoal palette rather
  than stock photography of generic mechanics or cars, which the
  brief explicitly warns against. Real workshop and finished-
  vehicle photography is the top flagged asset gap.
*/

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import SalesBar from "@/components/SalesBar.jsx"
import "./index.css"

const PHONE_DISPLAY = "084 084 3601"
const PHONE_TEL = "+27840843601"
const CALL_URL = `tel:${PHONE_TEL}`
const WHATSAPP_URL = "https://wa.me/27840843601"
const EMAIL_URL = "mailto:info@emmanuelautobodys.co.za"
const ADDRESS_LINE = "353 Dykor St, Silverton, Pretoria, 0184"
const MAPS_URL = "https://www.google.com/maps/search/?api=1&query=353+Dykor+St+Silverton+Pretoria"
const MAPS_EMBED = "https://www.google.com/maps?q=353+Dykor+St,+Silverton,+Pretoria,+0184&output=embed"

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7 } },
}

const staggerParent = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
}

function SectionLabel({ children, dark = false }) {
  return (
    <span
      className={`block text-[13px] font-semibold tracking-[0.22em] uppercase mb-4 ${
        dark ? "text-flare" : "text-flare-deep"
      }`}
    >
      {children}
    </span>
  )
}

function Stars({ className = "" }) {
  return (
    <span className={`inline-flex gap-0.5 text-flare ${className}`} aria-hidden="true">
      {"★★★★★".split("").map((s, i) => (
        <span key={i}>{s}</span>
      ))}
    </span>
  )
}

const NAV_LINKS = [
  { href: "#services", label: "Services" },
  { href: "#why-us", label: "Why Us" },
  { href: "#reviews", label: "Reviews" },
  { href: "#faq", label: "FAQ" },
  { href: "#contact", label: "Contact" },
]

function Nav() {
  const [open, setOpen] = useState(false)

  return (
    <header className="fixed top-0 left-0 right-0 z-40">
      <nav className="bg-cloud/95 backdrop-blur-sm border-b border-ink/10">
        <div className="max-w-[1180px] mx-auto px-8 flex items-center justify-between h-[92px] md:h-[110px]">
          <a href="#top" className="shrink-0 flex items-center h-[44px] md:h-[52px]">
            <span className="font-display tracking-wide text-ink text-2xl md:text-[32px] leading-none">
              EMMANUEL <span className="text-flare">AUTOBODYS</span>
            </span>
          </a>

          <div className="hidden min-[1100px]:flex items-center gap-9">
            {NAV_LINKS.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="text-[15px] font-medium text-ink/80 hover:text-flare transition-colors"
              >
                {l.label}
              </a>
            ))}
            <a
              href={CALL_URL}
              className="inline-flex items-center justify-center min-h-[44px] px-6 bg-flare text-white text-[14px] font-semibold tracking-wide rounded-sm hover:bg-flare-deep transition-colors"
            >
              Call {PHONE_DISPLAY}
            </a>
          </div>

          <button
            onClick={() => setOpen(true)}
            aria-label="Open menu"
            className="min-[1100px]:hidden flex flex-col justify-center items-center gap-[5px] w-11 h-11"
          >
            <span className="block w-7 h-[2px] bg-ink" />
            <span className="block w-7 h-[2px] bg-ink" />
            <span className="block w-7 h-[2px] bg-ink" />
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 bg-ink z-50 flex flex-col"
          >
            <div className="flex items-center justify-between h-[92px] px-8">
              <span className="font-display tracking-wide text-white text-2xl">
                EMMANUEL AUTOBODYS
              </span>
              <button
                onClick={() => setOpen(false)}
                aria-label="Close menu"
                className="w-11 h-11 flex items-center justify-center text-white"
              >
                <svg width="22" height="22" viewBox="0 0 22 22" stroke="currentColor" strokeWidth="2" strokeLinecap="round" fill="none">
                  <path d="M2 2l18 18M20 2L2 20" />
                </svg>
              </button>
            </div>
            <div className="flex-1 flex flex-col items-start justify-center gap-8 px-8">
              {NAV_LINKS.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="text-4xl font-display tracking-wide text-white"
                >
                  {l.label}
                </a>
              ))}
              <a
                href={CALL_URL}
                className="mt-4 inline-flex items-center justify-center min-h-[52px] px-8 bg-flare text-white text-[15px] font-bold tracking-wide rounded-sm"
              >
                Call {PHONE_DISPLAY}
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}

function Hero() {
  return (
    <section
      id="top"
      className="relative pt-[92px] md:pt-[110px] bg-ink overflow-hidden"
      style={{ clipPath: "polygon(0 0, 100% 0, 100% 94%, 0 100%)", paddingBottom: "7vh" }}
    >
      <div className="absolute inset-0" aria-hidden="true">
        <div className="absolute inset-0 bg-gradient-to-br from-[#0d0d0d] via-[#171717] to-[#0d0d0d]" />
        <div className="absolute -inset-x-20 top-1/4 h-[45%] rotate-[-6deg] bg-gradient-to-r from-transparent via-flare/[0.14] to-transparent blur-2xl" />
        <div className="absolute -inset-x-20 top-[58%] h-[28%] rotate-[-6deg] bg-gradient-to-r from-transparent via-white/[0.05] to-transparent blur-2xl" />
      </div>

      <div className="relative max-w-[1180px] mx-auto px-8 min-h-[82vh] flex flex-col justify-center py-20">
        <motion.div
          variants={staggerParent}
          initial="hidden"
          animate="show"
          className="max-w-3xl"
        >
          <motion.span
            variants={fadeUp}
            className="inline-flex items-center gap-2 text-[13px] font-semibold tracking-[0.2em] uppercase text-white/60 mb-8"
          >
            <Stars />
            <span>50 Reviews &middot; Silverton, Pretoria</span>
          </motion.span>

          <motion.h1
            variants={fadeUp}
            className="font-display tracking-wide text-white leading-[0.95] mb-8"
            style={{ fontSize: "clamp(4.5rem, 12vw, 9rem)" }}
          >
            4.9 STARS.
          </motion.h1>

          <motion.p
            variants={fadeUp}
            className="text-white/75 text-lg md:text-xl font-light tracking-wide max-w-xl mb-10 leading-relaxed"
          >
            50 people came back just to say thank you. Panel beating and
            body kit fitting in Silverton, done on time, every time. Call
            now and find out why.
          </motion.p>

          <motion.div variants={fadeUp} className="flex flex-wrap items-center gap-6">
            <a
              href={CALL_URL}
              className="inline-flex items-center justify-center min-h-[52px] px-9 bg-flare text-white text-[15px] font-bold tracking-wide rounded-sm hover:bg-flare-deep transition-colors"
            >
              Call {PHONE_DISPLAY}
            </a>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-white/80 text-[15px] font-medium underline underline-offset-4 hover:text-white transition-colors"
            >
              Message us on WhatsApp
            </a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

const TRUST_FACTS = [
  { value: "4.9", label: "Google Rating" },
  { value: "50", label: "Reviews" },
  { value: "On Time", label: "Every Repair" },
  { value: "Day 1", label: "Treated Like a Regular" },
]

function TrustBar() {
  return (
    <section className="bg-cloud border-b border-ink/10">
      <motion.div
        variants={staggerParent}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        className="max-w-[1180px] mx-auto px-8 py-16 grid grid-cols-2 md:grid-cols-4 gap-10 md:gap-8"
      >
        {TRUST_FACTS.map((f) => (
          <motion.div key={f.label} variants={fadeUp} className="text-center md:text-left">
            <div className="font-display tracking-wide text-ink text-4xl md:text-5xl leading-none mb-2">
              {f.value}
            </div>
            <div className="text-[13px] tracking-[0.1em] uppercase text-meta font-medium">
              {f.label}
            </div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  )
}

const SERVICES = [
  {
    n: "01",
    title: "Panel Beating & Collision Repair",
    desc: "Dent, crash and collision damage repaired properly, not patched.",
  },
  {
    n: "02",
    title: "Body Kit Fitting",
    desc: "Clean, precise body kit fitting that actually sits right, the work reviewers call out by name.",
  },
  {
    n: "03",
    title: "Quick-Turnaround Repairs",
    desc: "Speed without shortcuts. You get your car back when you're told, not weeks later.",
  },
  {
    n: "04",
    title: "General Mechanical Work",
    desc: "Mechanical work alongside your body repair, sorted under one roof.",
  },
]

function Services() {
  return (
    <section id="services" className="bg-white py-24 md:py-32">
      <div className="max-w-[1180px] mx-auto px-8">
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          variants={fadeUp}
          className="max-w-xl mb-16"
        >
          <SectionLabel>Services</SectionLabel>
          <h2 className="font-display tracking-wide text-ink text-4xl md:text-5xl leading-tight">
            WHAT YOU GET
          </h2>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          variants={staggerParent}
          className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-14"
        >
          {SERVICES.map((s) => (
            <motion.div key={s.n} variants={fadeUp} className="border-t border-ink/15 pt-6">
              <span className="text-[13px] font-semibold tracking-[0.18em] text-flare/60">{s.n}</span>
              <h3 className="font-display tracking-wide text-ink text-2xl mt-3 mb-3 leading-snug">
                {s.title}
              </h3>
              <p className="text-ink/70 text-[16px] leading-relaxed">{s.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

const WHY_US = [
  {
    title: "Not slow.",
    desc: "You won't spend weeks chasing an update. Every job here moves on the timeline you were given.",
  },
  {
    title: "Not generic.",
    desc: "50 people didn't leave a 4.9-star review for 'quality workmanship.' They left it because the work actually held up.",
  },
  {
    title: "Not a gamble.",
    desc: "First time here? You get treated exactly like the person who's been coming for years.",
  },
]

function WhyUs() {
  return (
    <section
      id="why-us"
      className="relative bg-ink py-24 md:py-32"
      style={{ clipPath: "polygon(0 6%, 100% 0, 100% 100%, 0 100%)", marginTop: "-1px" }}
    >
      <div className="max-w-[1180px] mx-auto px-8 pt-10">
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          variants={fadeUp}
          className="max-w-2xl mb-16"
        >
          <SectionLabel dark>What We're Not</SectionLabel>
          <h2 className="font-display tracking-wide text-white text-4xl md:text-5xl leading-tight">
            EVERY OTHER SHOP MAKES YOU WONDER
          </h2>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          variants={staggerParent}
          className="grid grid-cols-1 md:grid-cols-3 gap-10"
        >
          {WHY_US.map((item) => (
            <motion.div key={item.title} variants={fadeUp}>
              <h3 className="font-display tracking-wide text-flare text-3xl mb-3">{item.title}</h3>
              <p className="text-white/80 text-[16px] leading-relaxed">{item.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

const REVIEWS = [
  {
    quote:
      "As a first time customer of Emmanuel Autobodys Repair I can say my needs have been provided in a proper manner. Their repair servers are recommendable as they seem to deliver on time too.",
    name: "Google Reviewer",
    source: "Google Review",
  },
  {
    quote:
      "It has been the best place, they were quick with my car and did a wonderful body kit fit on my car, definitely recommended.",
    name: "Google Reviewer",
    source: "Google Review",
  },
]

function Reviews() {
  return (
    <section id="reviews" className="bg-cloud py-24 md:py-32">
      <div className="max-w-[1180px] mx-auto px-8">
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          variants={fadeUp}
          className="max-w-2xl mb-16"
        >
          <SectionLabel>Reviews</SectionLabel>
          <p className="text-ink/80 text-lg leading-relaxed">
            Fifty people have reviewed Emmanuel AutoBodys Repair. The words
            that keep showing up: on time, proper, recommended. In a
            category known for slow and vague, that's the whole story.
          </p>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          variants={staggerParent}
          className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-8 max-w-3xl"
        >
          {REVIEWS.map((r, i) => (
            <motion.div key={i} variants={fadeUp} className="bg-white border border-ink/10 p-8 rounded-sm flex flex-col">
              <span className="font-display text-flare text-6xl leading-none mb-4">&ldquo;</span>
              <p className="text-ink text-[17px] leading-relaxed mb-6 flex-1">
                {r.quote}
              </p>
              <div className="border-t border-ink/10 pt-4">
                <Stars className="mb-2" />
                <p className="text-meta text-[13px] tracking-wide">
                  {r.name} &middot; {r.source}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

const FAQS = [
  {
    q: "How long does a typical panel beating or body kit fitting job take?",
    a: "It depends on the damage. Call 084 084 3601 and you'll get a straight answer on timing for your specific repair, not a vague estimate.",
  },
  {
    q: "Do you handle insurance claims or only private/cash work?",
    a: "Both. Emmanuel AutoBodys Repair takes on insurance-claim repairs and private cash customers to the same standard of work.",
  },
  {
    q: "Is this your first time using Emmanuel AutoBodys Repair, what should I expect?",
    a: "First-time customers are treated the same as returning ones: a straight quote, a realistic timeline, and updates so you're never left chasing for news on your car.",
  },
  {
    q: "Do you offer quotes before committing to the repair?",
    a: "Yes. Tell us what your car needs and you'll get a straight quote back before you commit to anything.",
  },
]

function FaqItem({ item, open, onToggle }) {
  return (
    <div className="border-b border-ink/15 py-6">
      <button
        onClick={onToggle}
        className="w-full flex items-center justify-between text-left gap-6 min-h-[44px]"
        aria-expanded={open}
      >
        <span className="font-display tracking-wide text-ink text-xl">{item.q}</span>
        <span className="shrink-0 text-flare text-2xl leading-none">{open ? "−" : "+"}</span>
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <p className="text-ink/70 text-[16px] leading-relaxed pt-4 max-w-2xl">{item.a}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

function QuoteForm() {
  const [status, setStatus] = useState("idle")

  function handleSubmit(e) {
    e.preventDefault()
    setStatus("sent")
  }

  return (
    <div className="max-w-[480px] mx-auto">
      {status === "sent" ? (
        <p className="text-center text-flare-deep font-medium text-lg py-8">
          Thank you. We&rsquo;ve got your details and we&rsquo;ll be in
          touch with a straight quote.
        </p>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Placeholder integration: replace action with Formspree, Mailchimp or Brevo endpoint */}
          <div>
            <label htmlFor="name" className="block text-[13px] font-medium text-ink/70 mb-1.5">
              First name
            </label>
            <input
              id="name"
              type="text"
              required
              className="w-full min-h-[48px] px-4 border border-ink/25 rounded-sm bg-white text-ink focus:outline-none focus:ring-2 focus:ring-flare/40"
            />
          </div>
          <div>
            <label htmlFor="email" className="block text-[13px] font-medium text-ink/70 mb-1.5">
              Email
            </label>
            <input
              id="email"
              type="email"
              required
              className="w-full min-h-[48px] px-4 border border-ink/25 rounded-sm bg-white text-ink focus:outline-none focus:ring-2 focus:ring-flare/40"
            />
          </div>
          <div>
            <label htmlFor="damage" className="block text-[13px] font-medium text-ink/70 mb-1.5">
              What your car needs
            </label>
            <textarea
              id="damage"
              rows={3}
              className="w-full px-4 py-3 border border-ink/25 rounded-sm bg-white text-ink focus:outline-none focus:ring-2 focus:ring-flare/40"
            />
          </div>
          <button
            type="submit"
            className="w-full inline-flex items-center justify-center min-h-[52px] bg-flare text-white text-[15px] font-semibold tracking-wide rounded-sm hover:bg-flare-deep transition-colors"
          >
            Get a straight quote
          </button>
          <p className="text-[13px] text-meta leading-relaxed">
            We will only use these details to get back to you with a
            quote. No spam, no mailing list.
          </p>
        </form>
      )}
    </div>
  )
}

function FaqAndQuote() {
  const [openIndex, setOpenIndex] = useState(0)

  return (
    <section id="faq" className="bg-white py-24 md:py-32">
      <div className="max-w-[1180px] mx-auto px-8 grid grid-cols-1 lg:grid-cols-2 gap-16">
        <div>
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            variants={fadeUp}
            className="mb-10"
          >
            <SectionLabel>Frequently Asked</SectionLabel>
            <h2 className="font-display tracking-wide text-ink text-4xl leading-tight">
              STRAIGHT ANSWERS
            </h2>
          </motion.div>

          <motion.div initial="hidden" whileInView="show" viewport={{ once: true }} variants={fadeUp}>
            {FAQS.map((item, i) => (
              <FaqItem
                key={item.q}
                item={item}
                open={openIndex === i}
                onToggle={() => setOpenIndex(openIndex === i ? -1 : i)}
              />
            ))}
          </motion.div>
        </div>

        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          variants={fadeUp}
          className="bg-cloud border border-ink/10 rounded-sm p-8 md:p-10 h-fit"
        >
          <p className="font-display tracking-wide text-ink text-3xl leading-tight mb-2">
            TELL US WHAT YOUR CAR NEEDS
          </p>
          <p className="text-ink/70 text-[16px] leading-relaxed mb-8">
            We&rsquo;ll get back to you with a straight quote, no pressure,
            no obligation.
          </p>
          <QuoteForm />
        </motion.div>
      </div>
    </section>
  )
}

function Contact() {
  return (
    <section id="contact" className="bg-cloud py-24 md:py-32">
      <div className="max-w-[1180px] mx-auto px-8">
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          variants={fadeUp}
          className="max-w-xl mb-16"
        >
          <SectionLabel>Contact &amp; Location</SectionLabel>
          <h2 className="font-display tracking-wide text-ink text-4xl md:text-5xl leading-tight mb-4">
            CALL NOW
          </h2>
          <p className="text-ink/70 text-lg leading-relaxed">
            The fastest way to get your car sorted is to call and tell us
            what happened.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            variants={staggerParent}
            className="space-y-8"
          >
            <motion.div variants={fadeUp}>
              <p className="text-[13px] tracking-[0.14em] uppercase text-meta font-medium mb-2">Phone</p>
              <a href={CALL_URL} className="font-display tracking-wide text-flare text-4xl hover:text-flare-deep transition-colors">
                {PHONE_DISPLAY}
              </a>
            </motion.div>
            <motion.div variants={fadeUp}>
              <p className="text-[13px] tracking-[0.14em] uppercase text-meta font-medium mb-2">WhatsApp</p>
              <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="font-display tracking-wide text-flare text-2xl hover:text-flare-deep transition-colors">
                Message us
              </a>
            </motion.div>
            <motion.div variants={fadeUp}>
              <p className="text-[13px] tracking-[0.14em] uppercase text-meta font-medium mb-2">Workshop Address</p>
              <a href={MAPS_URL} target="_blank" rel="noopener noreferrer" className="text-ink text-lg leading-relaxed hover:text-flare transition-colors underline underline-offset-4">
                {ADDRESS_LINE}
              </a>
            </motion.div>
            <motion.div variants={fadeUp}>
              <p className="text-[13px] tracking-[0.14em] uppercase text-meta font-medium mb-2">Hours</p>
              <p className="text-ink text-lg leading-relaxed">Monday to Friday, 08:00 to 17:00</p>
            </motion.div>
            <motion.div variants={fadeUp} className="rounded-sm overflow-hidden border border-ink/10 aspect-[4/3]">
              <iframe
                title="Emmanuel AutoBodys Repair location map"
                src={MAPS_EMBED}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </motion.div>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            variants={fadeUp}
            className="bg-white border border-ink/10 rounded-sm p-8 md:p-10 flex flex-col justify-center items-start"
          >
            <p className="font-display tracking-wide text-ink text-3xl leading-tight mb-4">
              50 PEOPLE CAME BACK JUST TO SAY THANK YOU.
            </p>
            <p className="text-ink/70 text-[16px] leading-relaxed mb-8">
              Call {PHONE_DISPLAY} now and find out why.
            </p>
            <a
              href={CALL_URL}
              className="inline-flex items-center justify-center min-h-[52px] px-9 bg-flare text-white text-[15px] font-bold tracking-wide rounded-sm hover:bg-flare-deep transition-colors"
            >
              Call {PHONE_DISPLAY}
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="bg-ink text-white">
      <div className="max-w-[1180px] mx-auto px-8 py-20 grid grid-cols-1 md:grid-cols-3 gap-12">
        <div>
          <span className="font-display tracking-wide text-2xl">
            EMMANUEL <span className="text-flare">AUTOBODYS</span>
          </span>
          <p className="text-white/60 text-[15px] mt-4 leading-relaxed max-w-xs">
            Panel beating, body kit fitting and quick-turnaround repairs
            in Silverton, Pretoria.
          </p>
        </div>
        <div>
          <p className="text-[13px] tracking-[0.14em] uppercase text-white/50 font-medium mb-3">Contact</p>
          <a href={CALL_URL} className="block text-white text-lg font-medium mb-2 hover:text-flare transition-colors">
            {PHONE_DISPLAY}
          </a>
          <a href={EMAIL_URL} className="block text-white/80 hover:text-flare transition-colors mb-2">
            info@emmanuelautobodys.co.za
          </a>
          <a href={MAPS_URL} target="_blank" rel="noopener noreferrer" className="block text-white/70 text-[15px] leading-relaxed hover:text-flare transition-colors">
            {ADDRESS_LINE}
          </a>
        </div>
        <div>
          <p className="text-[13px] tracking-[0.14em] uppercase text-white/50 font-medium mb-3">Reputation</p>
          <div className="flex items-center gap-2 mb-2">
            <Stars />
            <span className="text-white font-medium">4.9</span>
          </div>
          <p className="text-white/70 text-[15px]">50 Google Reviews</p>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="max-w-[1180px] mx-auto px-8 py-6 text-center">
          <a
            href="https://flintandfuel.co.za"
            target="_blank"
            rel="noopener"
            className="text-white/40 text-[13px] underline hover:opacity-70"
          >
            Website design by Flint and Fuel Creative
          </a>
        </div>
      </div>
    </footer>
  )
}

function App() {
  return (
    <div className="pb-24">
      <Nav />
      <Hero />
      <TrustBar />
      <Services />
      <WhyUs />
      <Reviews />
      <FaqAndQuote />
      <Contact />
      <Footer />
      <SalesBar />
    </div>
  )
}

export default App
