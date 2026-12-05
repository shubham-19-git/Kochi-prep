"use client";

import { useState } from "react";
import {
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  Asterisk,
  Check,
  Layers3,
  Menu,
  Play,
  Plus,
  Sparkles,
  Target,
  X,
  ChartNoAxesCombined,
} from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { landingConfig as config } from "@/data/landingConfig";

const reveal = {
  hidden: { opacity: 0, y: 22 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] } },
};

function Reveal({ children, className = "", delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  return (
    <motion.div
      className={className}
      variants={reveal}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.15 }}
      transition={{ delay }}
    >
      {children}
    </motion.div>
  );
}

function SectionHeading({ eyebrow, title, description, dark = false }: { eyebrow: string; title: string; description?: string; dark?: boolean }) {
  return (
    <div className={`mb-10 flex flex-col gap-5 md:mb-14 md:flex-row md:items-end md:justify-between ${dark ? "text-white" : ""}`}>
      <div className="max-w-3xl">
        <p className={`mb-4 text-[11px] font-semibold tracking-[0.16em] ${dark ? "text-white/45" : "text-black/45"}`}>{eyebrow}</p>
        <h2 className="text-balance text-4xl font-medium leading-[1.05] tracking-[-0.055em] md:text-6xl">{title}</h2>
      </div>
      {description && <p className={`max-w-sm text-sm leading-6 md:pb-1 ${dark ? "text-white/55" : "text-black/55"}`}>{description}</p>}
    </div>
  );
}

function MediaPlaceholder({ label, className = "", play = false, onPlay }: { label: string; className?: string; play?: boolean; onPlay?: () => void }) {
  return (
    <div className={`relative isolate flex h-full w-full items-end overflow-hidden rounded-[inherit] ${className}`}>
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_68%_30%,rgba(216,255,105,0.22),transparent_27%),radial-gradient(ellipse_at_28%_74%,rgba(150,165,155,0.18),transparent_38%),linear-gradient(130deg,#232724,#101210_60%,#282a25)]" />
      <div className="media-grain absolute inset-0 opacity-30" />
      <div className="absolute left-[12%] top-[15%] h-[55%] w-[41%] rotate-[-9deg] rounded-[30%] border border-white/10 bg-white/[0.035] shadow-[0_30px_90px_rgba(0,0,0,0.25)] backdrop-blur-[2px]" />
      <div className="absolute right-[13%] top-[17%] h-[48%] w-[35%] rotate-[8deg] rounded-[34%] border border-white/10 bg-[radial-gradient(ellipse_at_38%_35%,rgba(255,255,255,.19),rgba(255,255,255,.015)_50%,rgba(0,0,0,.2))]" />
      <div className="relative z-10 flex w-full items-end justify-between p-5 text-white md:p-8">
        <div>
          <span className="mb-2 block text-[10px] uppercase tracking-[0.18em] text-white/45">{label}</span>
          <span className="block text-xs text-white/70">A considered point of view, brought to life.</span>
        </div>
        {play && (
          <motion.button
            onClick={onPlay}
            whileHover={{ scale: 1.06 }}
            whileTap={{ scale: 0.96 }}
            aria-label="Play studio showreel"
            className="flex items-center gap-3 rounded-full border border-white/20 bg-white/10 px-4 py-3 text-xs backdrop-blur-md transition-colors hover:bg-white/20"
          >
            <span className="grid h-7 w-7 place-items-center rounded-full bg-lime text-ink"><Play size={11} fill="currentColor" /></span>
            <span>Play showreel</span>
          </motion.button>
        )}
      </div>
    </div>
  );
}

export default function Home() {
  const [activeService, setActiveService] = useState(0);
  const [activeFaq, setActiveFaq] = useState<number | null>(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [contactNotice, setContactNotice] = useState("");
  const [showreelOpen, setShowreelOpen] = useState(false);

  const iconMap = {
    sparkles: Sparkles,
    layers: Layers3,
    target: Target,
    chart: ChartNoAxesCombined,
  };

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const subject = `Project enquiry from ${String(formData.get("name"))}`;
    const body = [
      `Name: ${String(formData.get("name"))}`,
      `Email: ${String(formData.get("email"))}`,
      "",
      String(formData.get("message")),
    ].join("\n");
    window.location.href = `mailto:${config.brand.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setContactNotice("Your email app should open with your message ready to send.");
  }

  return (
    <main className="overflow-hidden">
      <header className="fixed inset-x-0 top-3 z-50 px-3 md:top-5 md:px-6">
        <nav className="relative mx-auto flex max-w-[1440px] items-center justify-between rounded-full border border-black/[0.08] bg-white/75 px-4 py-3 shadow-[0_8px_30px_rgba(0,0,0,.04)] backdrop-blur-xl md:px-5">
          <a href="#" className="flex items-center gap-2.5" aria-label={`${config.brand.name} home`}>
            <span className="grid h-8 w-8 place-items-center rounded-full bg-ink text-sm font-semibold text-white">{config.brand.mark}</span>
            <span className="text-sm font-semibold tracking-[-0.04em]">{config.brand.name}</span>
          </a>
          <div className="hidden items-center gap-8 md:flex">
            {config.navigation.map((item) => <a key={item.label} href={item.href} className="text-xs text-black/60 transition-colors hover:text-black">{item.label}</a>)}
          </div>
          <a href="#contact" className="hidden items-center gap-2 rounded-full bg-ink px-5 py-3 text-xs font-medium text-white transition-transform hover:scale-[1.03] md:flex">
            Let’s talk <ArrowUpRight size={14} />
          </a>
          <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="grid h-10 w-10 place-items-center rounded-full border border-black/10 md:hidden" aria-label="Toggle navigation">
            {mobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
          <AnimatePresence>
            {mobileMenuOpen && (
              <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} className="absolute left-0 right-0 top-[calc(100%+8px)] rounded-3xl border border-black/10 bg-white p-3 shadow-xl md:hidden">
                {config.navigation.map((item) => <a key={item.label} href={item.href} onClick={() => setMobileMenuOpen(false)} className="block rounded-2xl px-4 py-3 text-sm hover:bg-black/5">{item.label}</a>)}
                <a href="#contact" onClick={() => setMobileMenuOpen(false)} className="mt-1 flex items-center justify-between rounded-2xl bg-ink px-4 py-3 text-sm text-white">Let’s talk <ArrowUpRight size={15} /></a>
              </motion.div>
            )}
          </AnimatePresence>
        </nav>
      </header>

      <AnimatePresence>
        {showreelOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[70] grid place-items-center bg-black/70 p-4 backdrop-blur-md"
            role="dialog"
            aria-modal="true"
            aria-label="Northstar showreel"
            onClick={() => setShowreelOpen(false)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.25 }}
              className="relative h-[56vw] max-h-[720px] min-h-[280px] w-full max-w-5xl overflow-hidden rounded-3xl bg-ink"
              onClick={(event) => event.stopPropagation()}
            >
              <MediaPlaceholder label="Northstar · Showreel 2025" className="rounded-3xl" />
              <button
                type="button"
                onClick={() => setShowreelOpen(false)}
                className="absolute right-4 top-4 grid h-10 w-10 place-items-center rounded-full border border-white/20 bg-black/30 text-white backdrop-blur-md transition-colors hover:bg-white/20"
                aria-label="Close showreel"
              >
                <X size={18} />
              </button>
              <div className="absolute bottom-16 left-1/2 h-px w-[42%] -translate-x-1/2 overflow-hidden rounded-full bg-white/20">
                <motion.div
                  initial={{ x: "-100%" }}
                  animate={{ x: "100%" }}
                  transition={{ duration: 7, repeat: Infinity, ease: "linear" }}
                  className="h-full w-1/3 bg-lime"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <section className="mx-auto max-w-[1440px] px-4 pb-20 pt-32 md:px-8 md:pb-28 md:pt-40">
        <div className="mb-10 grid gap-8 md:mb-14 md:grid-cols-[1.45fr_.55fr] md:items-end md:gap-16">
          <Reveal>
            <p className="mb-5 text-[11px] font-semibold uppercase tracking-[0.16em] text-black/45">{config.hero.eyebrow}</p>
            <h1 className="text-balance max-w-5xl text-5xl font-medium leading-[0.98] tracking-[-0.07em] sm:text-6xl md:text-7xl lg:text-[96px]">{config.hero.title}</h1>
          </Reveal>
          <Reveal delay={0.12} className="md:pb-2">
            <p className="max-w-md text-sm leading-6 text-black/60 md:text-base md:leading-7">{config.hero.description}</p>
            <div className="mt-7 flex flex-wrap gap-x-6 gap-y-4">
              {config.hero.stats.map((stat) => <div key={stat.label}><div className="text-xl font-medium tracking-tight">{stat.value}</div><div className="mt-1 text-[10px] uppercase tracking-[0.12em] text-black/45">{stat.label}</div></div>)}
            </div>
          </Reveal>
        </div>
        <Reveal>
          <div className="h-[420px] rounded-3xl bg-ink md:h-[650px]">
            <MediaPlaceholder label={`${config.hero.mediaLabel} · ${config.hero.videoLabel}`} play onPlay={() => setShowreelOpen(true)} />
          </div>
        </Reveal>
        <div className="mt-9 overflow-hidden border-y border-black/10 py-5">
          <div className="flex min-w-max animate-ticker items-center gap-14">
            {[...config.clients, ...config.clients].map((client, index) => <span key={`${client}-${index}`} className="text-xs font-semibold tracking-[0.15em] text-black/35">{client}</span>)}
          </div>
        </div>
      </section>

      <section id="work" className="mx-auto max-w-[1440px] px-4 py-16 md:px-8 md:py-24">
        <Reveal><SectionHeading eyebrow={config.work.eyebrow} title={config.work.title} description={config.work.description} /></Reveal>
        <div className="grid gap-x-7 gap-y-10 md:grid-cols-2 md:gap-y-14">
          {config.work.projects.map((project, index) => (
            <Reveal key={project.title} delay={index % 2 ? 0.1 : 0} className={project.size === "tall" ? "md:mt-16" : ""}>
              <a href="#contact" className="group block">
                <div className={`aspect-[4/3] overflow-hidden rounded-3xl project-${project.tone} ${project.size === "tall" ? "md:aspect-[.94]" : ""}`}>
                  <div className="relative h-full w-full transition-transform duration-700 ease-out group-hover:scale-[1.04]">
                    <div className="absolute inset-0 bg-gradient-to-br from-white/10 via-transparent to-black/20" />
                    <div className="absolute left-[13%] top-[14%] h-[62%] w-[68%] rotate-[-7deg] rounded-[32px] border border-white/40 bg-white/10 shadow-2xl backdrop-blur-[1px] transition-transform duration-700 group-hover:rotate-[-3deg] group-hover:scale-105" />
                    <div className="absolute bottom-5 left-5 rounded-full bg-white/75 px-3 py-2 text-[10px] font-medium tracking-[0.12em] text-black/65 backdrop-blur-md md:bottom-7 md:left-7">{project.visual}</div>
                    <span className="absolute right-5 top-5 grid h-10 w-10 place-items-center rounded-full bg-white text-black transition-transform duration-300 group-hover:rotate-45"><ArrowUpRight size={16} /></span>
                    <span className="absolute bottom-6 right-7 text-[10px] uppercase tracking-[0.12em] text-black/45">Visual concept · 1440 × 1080</span>
                  </div>
                </div>
                <div className="mt-4 flex flex-wrap items-start justify-between gap-3">
                  <div><h3 className="text-lg font-medium tracking-[-0.04em]">{project.title}</h3><p className="mt-1 text-xs text-black/45">{project.client}</p></div>
                  <div className="flex items-center gap-2 text-[10px] text-black/50"><span>{project.year}</span><span className="rounded-full border border-black/10 px-3 py-1.5">{project.category}</span></div>
                </div>
              </a>
            </Reveal>
          ))}
        </div>
        <div className="mt-12 flex justify-center md:mt-16">
          <a href="#contact" className="group inline-flex items-center gap-4 rounded-full border border-black/15 px-6 py-3.5 text-xs transition-colors hover:bg-ink hover:text-white">{config.work.cta}<span className="grid h-6 w-6 place-items-center rounded-full bg-black/5 transition-colors group-hover:bg-white/15"><ArrowRight size={13} /></span></a>
        </div>
      </section>

      <section id="about" className="mx-auto max-w-[1440px] px-4 py-16 md:px-8 md:py-24">
        <Reveal><SectionHeading eyebrow={config.metrics.eyebrow} title={config.metrics.title} /></Reveal>
        <div className="grid gap-4 md:grid-cols-3">
          {config.metrics.items.map((item, index) => (
            <Reveal key={item.value} delay={index * 0.08}>
              <div className={`flex min-h-[300px] flex-col justify-between rounded-3xl p-7 md:min-h-[360px] md:p-9 ${item.tone === "dark" ? "bg-ink text-white" : item.tone === "lime" ? "bg-lime text-ink" : "bg-white"}`}>
                <div className="flex items-start justify-between"><span className={`text-xs ${item.tone === "dark" ? "text-white/45" : "text-black/40"}`}>0{index + 1} / 03</span><ArrowDownRight className={item.tone === "dark" ? "text-white/40" : "text-black/35"} size={18} /></div>
                <div><div className="mb-3 text-6xl font-medium tracking-[-0.08em] md:text-7xl">{item.value}</div><h3 className="text-base font-medium">{item.label}</h3><p className={`mt-2 max-w-xs text-sm leading-6 ${item.tone === "dark" ? "text-white/55" : "text-black/55"}`}>{item.description}</p></div>
                {index === 1 && <div className="mt-5 flex -space-x-2">{["MC", "JR", "AO", "+"].map((avatar, i) => <span key={avatar} className={`grid h-8 w-8 place-items-center rounded-full border-2 border-lime text-[9px] font-semibold ${i === 3 ? "bg-ink text-white" : "bg-white text-ink"}`}>{avatar}</span>)}</div>}
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section id="services" className="mx-2 my-14 rounded-3xl bg-ink px-5 py-14 text-white md:mx-6 md:my-20 md:px-16 md:py-20">
        <div className="mx-auto max-w-[1312px]">
          <Reveal><SectionHeading eyebrow={config.services.eyebrow} title={config.services.title} description={config.services.description} dark /></Reveal>
          <div className="border-t border-white/15">
            {config.services.items.map((service, index) => (
              <div key={service.number} className="border-b border-white/15">
                <button onClick={() => setActiveService(activeService === index ? -1 : index)} aria-expanded={activeService === index} className="grid w-full grid-cols-[42px_1fr_24px] items-center gap-3 py-6 text-left md:grid-cols-[70px_1fr_30px] md:py-8">
                  <span className="text-[10px] tracking-wider text-white/40">{service.number}</span>
                  <span className="text-2xl font-medium tracking-[-0.05em] md:text-4xl">{service.title}</span>
                  <motion.span animate={{ rotate: activeService === index ? 45 : 0 }} className="justify-self-end text-white/55"><Plus size={19} /></motion.span>
                </button>
                <AnimatePresence initial={false}>
                  {activeService === index && (
                    <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.3 }} className="overflow-hidden">
                      <div className="grid gap-5 pb-7 md:grid-cols-[70px_1fr_30px]">
                        <span />
                        <div className="max-w-3xl"><p className="mb-5 max-w-xl text-sm leading-6 text-white/55">{service.description}</p><div className="flex flex-wrap gap-2">{service.tags.map((tag) => <span key={tag} className="rounded-full border border-white/15 px-3 py-2 text-[10px] text-white/70">{tag}</span>)}</div></div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
          <div className="mt-8 flex justify-end"><a href="#contact" className="inline-flex items-center gap-3 rounded-full bg-lime px-5 py-3 text-xs font-medium text-ink transition-transform hover:scale-[1.03]">{config.services.cta}<ArrowUpRight size={14} /></a></div>
        </div>
      </section>

      <section className="mx-auto max-w-[1440px] px-4 py-16 md:px-8 md:py-24">
        <Reveal><SectionHeading eyebrow={config.strengths.eyebrow} title={config.strengths.title} /></Reveal>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {config.strengths.items.map((item, index) => {
            const Icon = iconMap[item.icon];
            return <Reveal key={item.title} delay={index * 0.06}><div className="min-h-[205px] rounded-3xl border border-black/10 bg-white p-6 md:p-7"><span className="mb-9 grid h-10 w-10 place-items-center rounded-full bg-canvas"><Icon size={18} strokeWidth={1.6} /></span><h3 className="text-base font-medium tracking-tight">{item.title}</h3><p className="mt-2 max-w-[230px] text-xs leading-5 text-black/55">{item.description}</p></div></Reveal>;
          })}
        </div>
      </section>

      <section id="testimonials" className="mx-auto max-w-[1440px] px-4 py-16 md:px-8 md:py-24">
        <Reveal>
          <div className="mb-10 flex flex-col gap-5 md:mb-14 md:flex-row md:items-end md:justify-between">
            <div><p className="mb-4 text-[11px] font-semibold tracking-[0.16em] text-black/45">{config.testimonials.eyebrow}</p><h2 className="text-4xl font-medium leading-[1.05] tracking-[-0.055em] md:text-6xl">{config.testimonials.title}</h2></div>
            <div className="flex items-center gap-3 rounded-full border border-black/10 bg-white px-4 py-3"><span className="text-sm text-[#d3a82e]">★★★★★</span><span className="text-xs font-medium">{config.testimonials.rating}</span><span className="text-[10px] text-black/45">{config.testimonials.reviewCount}</span></div>
          </div>
        </Reveal>
        <div className="grid gap-4 md:grid-cols-3">
          {config.testimonials.items.map((item, index) => <Reveal key={item.name} delay={index * 0.08}><article className="flex min-h-[260px] flex-col justify-between rounded-3xl bg-white p-6 md:p-8"><div><Asterisk size={20} className="mb-5 text-black/35" /><p className="text-base leading-7 tracking-[-0.02em]">“{item.quote}”</p></div><div className="mt-8 flex items-center gap-3"><span className={`grid h-10 w-10 place-items-center rounded-full text-[10px] font-semibold ${item.color}`}>{item.initials}</span><div><p className="text-xs font-medium">{item.name}</p><p className="mt-1 text-[10px] text-black/45">{item.role}</p></div></div></article></Reveal>)}
        </div>
        <div className="mt-12 grid grid-cols-2 border-y border-black/10 py-6 md:mt-16 md:grid-cols-4 md:py-8">
          {config.testimonials.metrics.map((metric, index) => <div key={metric.label} className={`py-3 md:py-0 ${index % 2 ? "md:border-l md:border-black/10 md:pl-8" : ""} ${index > 1 ? "border-t border-black/10 md:border-t-0" : ""}`}><p className="text-3xl font-medium tracking-[-0.06em] md:text-4xl">{metric.value}</p><p className="mt-1 text-[10px] uppercase tracking-[0.1em] text-black/45">{metric.label}</p></div>)}
        </div>
      </section>

      <section className="mx-auto max-w-[1440px] px-4 py-16 md:px-8 md:py-24">
        <div className="mb-12 grid gap-8 md:grid-cols-2 md:items-end">
          <Reveal><p className="mb-4 text-[11px] font-semibold tracking-[0.16em] text-black/45">{config.team.eyebrow}</p><h2 className="max-w-xl text-balance text-4xl font-medium leading-[1.05] tracking-[-0.055em] md:text-6xl">{config.team.title}</h2><a href="#contact" className="mt-7 inline-flex items-center gap-3 rounded-full border border-black/15 px-5 py-3 text-xs transition-colors hover:bg-ink hover:text-white">{config.team.cta}<ArrowRight size={14} /></a></Reveal>
          <Reveal delay={0.1}><p className="max-w-md text-sm leading-7 text-black/60 md:justify-self-end">{config.team.description}</p></Reveal>
        </div>
        <div className="grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-5">
          {config.team.members.map((member, index) => <Reveal key={member.name} delay={index * 0.06}><div><div className={`portrait-${member.tone} relative aspect-[3/4] overflow-hidden rounded-2xl`}><div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/10 to-transparent" /><span className="absolute bottom-3 left-3 rounded-full bg-white/70 px-2.5 py-1.5 text-[9px] uppercase tracking-wider text-black/50 backdrop-blur-md">Portrait · 3:4</span></div><h3 className="mt-3 text-xs font-medium">{member.name}</h3><p className="mt-1 text-[10px] text-black/45">{member.role}</p></div></Reveal>)}
        </div>
      </section>

      <section className="mx-auto grid max-w-[1440px] gap-10 px-4 py-16 md:grid-cols-[.8fr_1.2fr] md:gap-20 md:px-8 md:py-24">
        <div className="md:sticky md:top-32 md:h-fit"><Reveal><p className="mb-4 text-[11px] font-semibold tracking-[0.16em] text-black/45">{config.faq.eyebrow}</p><h2 className="max-w-md text-balance text-4xl font-medium leading-[1.05] tracking-[-0.055em] md:text-6xl">{config.faq.title}</h2></Reveal></div>
        <div className="border-t border-black/15">
          {config.faq.items.map((item, index) => <div key={item.question} className="border-b border-black/15">
            <button onClick={() => setActiveFaq(activeFaq === index ? null : index)} aria-expanded={activeFaq === index} className="flex w-full items-center justify-between gap-5 py-5 text-left md:py-6"><span className="text-sm font-medium tracking-[-0.02em] md:text-base">{item.question}</span><motion.span animate={{ rotate: activeFaq === index ? 45 : 0 }} className="shrink-0 text-black/55"><Plus size={18} /></motion.span></button>
            <AnimatePresence initial={false}>{activeFaq === index && <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.25 }} className="overflow-hidden"><p className="max-w-2xl pb-6 pr-10 text-sm leading-6 text-black/55">{item.answer}</p></motion.div>}</AnimatePresence>
          </div>)}
        </div>
      </section>

      <section id="contact" className="mx-auto grid max-w-[1440px] gap-10 px-4 py-16 md:grid-cols-2 md:gap-20 md:px-8 md:py-24">
        <Reveal><p className="mb-4 text-[11px] font-semibold tracking-[0.16em] text-black/45">{config.contact.eyebrow}</p><h2 className="max-w-xl text-balance text-5xl font-medium leading-[1.02] tracking-[-0.065em] md:text-7xl">{config.contact.title}</h2><p className="mt-5 max-w-md text-sm leading-6 text-black/55">{config.contact.description}</p><div className="mt-9 space-y-3">{config.contact.trust.map((trust) => <p key={trust} className="flex items-center gap-3 text-xs text-black/65"><span className="grid h-5 w-5 place-items-center rounded-full bg-lime"><Check size={12} /></span>{trust}</p>)}</div></Reveal>
        <Reveal delay={0.1}><form onSubmit={handleSubmit} className="rounded-3xl bg-white p-5 md:p-8">
          <div className="grid gap-5 sm:grid-cols-2"><label className="block"><span className="mb-2 block text-[10px] uppercase tracking-[0.12em] text-black/45">Your name</span><input required name="name" autoComplete="name" placeholder="Alex Morgan" className="w-full border-b border-black/15 bg-transparent py-3 text-sm outline-none transition-colors placeholder:text-black/25 focus:border-black" /></label><label className="block"><span className="mb-2 block text-[10px] uppercase tracking-[0.12em] text-black/45">Email address</span><input required name="email" type="email" autoComplete="email" placeholder="alex@company.com" className="w-full border-b border-black/15 bg-transparent py-3 text-sm outline-none transition-colors placeholder:text-black/25 focus:border-black" /></label></div>
          <label className="mt-7 block"><span className="mb-2 block text-[10px] uppercase tracking-[0.12em] text-black/45">A little about your project</span><textarea required name="message" rows={4} placeholder="What are you thinking about?" className="w-full resize-none border-b border-black/15 bg-transparent py-3 text-sm outline-none transition-colors placeholder:text-black/25 focus:border-black" /></label>
          <button type="submit" className="mt-7 flex w-full items-center justify-between rounded-full bg-ink px-5 py-4 text-xs font-medium text-white transition-colors hover:bg-black/80">{config.contact.submit}<span className="grid h-7 w-7 place-items-center rounded-full bg-white/15"><ArrowUpRight size={14} /></span></button>
          {contactNotice && <p role="status" className="mt-3 text-center text-xs text-black/55">{contactNotice}</p>}
          <p className="mt-4 text-center text-[10px] text-black/40">By submitting, you agree to our privacy policy.</p>
        </form></Reveal>
      </section>

      <footer className="mx-2 mb-2 rounded-3xl bg-ink px-5 py-8 text-white md:mx-6 md:px-10 md:py-10">
        <div className="mx-auto max-w-[1360px]">
          <div className="flex flex-col gap-6 border-b border-white/15 pb-7 md:flex-row md:items-center md:justify-between">
            <p className="text-xs text-white/50">{config.brand.tagline}</p>
            <div className="flex flex-wrap gap-x-6 gap-y-3">{config.footer.social.map((link) => <a key={link.label} href={link.href} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-xs text-white/70 transition-colors hover:text-lime">{link.label}<ArrowUpRight size={11} /></a>)}</div>
          </div>
          <div className="py-9 md:py-14"><a href="#" className="block text-[17vw] font-medium leading-[0.8] tracking-[-0.09em] md:text-[15vw]">{config.brand.name}</a></div>
          <div className="flex flex-col gap-4 border-t border-white/15 pt-5 text-[10px] text-white/45 sm:flex-row sm:items-center sm:justify-between">
            <p>{config.brand.copyright}</p>
            <div className="flex gap-5">{config.footer.legal.map((link) => <a key={link.label} href={link.href} className="transition-colors hover:text-white">{link.label}</a>)}</div>
            <a href={`mailto:${config.brand.email}`} className="transition-colors hover:text-white">{config.brand.email}</a>
          </div>
        </div>
      </footer>
    </main>
  );
}
