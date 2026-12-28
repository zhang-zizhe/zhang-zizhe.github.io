'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import SiteFrame from './components/SiteFrame';
import DotCard from './components/DotCard';
import { publications } from './data/publications';
import { authorDirectory } from './data/authors';
import { news } from './data/news';
import { experienceService } from './data/experience';
import { personalIntro } from './data/personalIntro';
import { siteConfig } from './data/siteConfig';

const heroTypeLines = [
  'build Human-Centered Robotic Intelligence.',
  'develop SAGE - SAfe AGile and GEneralizable Robotics.',
];

const itemAnim = {
  hidden: { opacity: 0, y: 18 },
  show: (i = 1) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1], delay: i * 0.06 },
  }),
};

function SectionTitle({ title }) {
  return (
    <motion.div initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.3 }} variants={itemAnim}>
      <h2 className="flex items-baseline gap-2.5 text-xl font-semibold tracking-[-0.01em] text-ink md:text-2xl">
        <span className="code-marker">##</span>
        {title}
      </h2>
    </motion.div>
  );
}

function HeroTypewriter() {
  const FIXED_PREFIX = 'I seek to ';
  const START_DELAY = 450;
  const TYPE_DELAY = 82;
  const PREFIX_TYPE_DELAY = 90;
  const DELETE_DELAY = 56;
  const HOLD_DELAY = 1500;

  const [suffixIndex, setSuffixIndex] = useState(0);
  const [typedPrefixLength, setTypedPrefixLength] = useState(0);
  const [typedText, setTypedText] = useState('');
  const [phase, setPhase] = useState('waiting');

  useEffect(() => {
    if (phase === 'waiting') {
      const startTimer = setTimeout(() => {
        setPhase('typing-prefix');
      }, START_DELAY);

      return () => clearTimeout(startTimer);
    }

    if (phase === 'typing-prefix') {
      if (typedPrefixLength < FIXED_PREFIX.length) {
        const prefixTimer = setTimeout(() => {
          setTypedPrefixLength((prev) => prev + 1);
        }, PREFIX_TYPE_DELAY);

        return () => clearTimeout(prefixTimer);
      }

      setPhase('typing');
      return;
    }

    const targetText = heroTypeLines[suffixIndex];
    const isAtTarget = typedText === targetText;
    const isAtStart = typedText.length === 0;
    const delay = phase === 'holding' ? HOLD_DELAY : phase === 'deleting' ? DELETE_DELAY : TYPE_DELAY;

    const timer = setTimeout(() => {
      if (phase === 'holding') {
        setPhase('deleting');
        return;
      }

      if (phase === 'deleting') {
        if (!isAtStart) {
          setTypedText((prev) => prev.slice(0, -1));
          return;
        }

        setSuffixIndex((prev) => (prev + 1) % heroTypeLines.length);
        setPhase('typing');
        return;
      }

      if (!isAtTarget) {
        const nextLength = typedText.length + 1;
        setTypedText(targetText.slice(0, nextLength));
        return;
      }

      setPhase('holding');
    }, delay);

    return () => clearTimeout(timer);
  }, [typedPrefixLength, typedText, phase, suffixIndex, FIXED_PREFIX, START_DELAY, TYPE_DELAY, PREFIX_TYPE_DELAY, DELETE_DELAY, HOLD_DELAY]);

  const hasStarted = phase !== 'waiting';
  const visiblePrefix = FIXED_PREFIX.slice(0, typedPrefixLength);

  const longestLine = heroTypeLines.reduce((a, b) => (a.length >= b.length ? a : b), '');

  return (
    <div className="hero-typewriter">
      <span className="hero-typewriter-glow" aria-hidden="true" />
      <div className="hero-typewriter-inner relative">
        <RobotIcon />
        <div className="grid flex-1 items-center" style={{ gridTemplateColumns: '1fr' }}>
          <p className="hero-typewriter-text invisible" style={{ gridArea: '1/1' }} aria-hidden="true">
            <span className="hero-typewriter-prefix">&gt; </span>
            <span className="hero-typewriter-main">{FIXED_PREFIX}</span>
            <span className="hero-typewriter-suffix">{longestLine}</span>
            <span className="hero-typewriter-caret">|</span>
          </p>
          <p className="hero-typewriter-text" style={{ gridArea: '1/1' }}>
            {hasStarted ? <span className="hero-typewriter-prefix">&gt; </span> : null}
            <span className="hero-typewriter-main">{visiblePrefix}</span>
            <span className="hero-typewriter-suffix">{typedText}</span>
            {hasStarted ? (
              <span className="hero-typewriter-caret" aria-hidden="true">
                |
              </span>
            ) : null}
          </p>
        </div>
      </div>
    </div>
  );
}

function RobotIcon() {
  return (
    <svg
      className="hero-robot"
      width="32"
      height="32"
      viewBox="0 0 32 32"
      fill="none"
      overflow="visible"
      aria-hidden="true"
    >
      {/* Antenna stem — y2 animates to follow the circle */}
      <line
        x1="16" y1="8" x2="16" y2="5"
        stroke="rgb(var(--c-accent))"
        strokeWidth="1.5"
        strokeLinecap="round"
      >
        <animate
          attributeName="y2"
          values="5;3;5"
          dur="2s"
          repeatCount="indefinite"
          calcMode="spline"
          keyTimes="0;0.5;1"
          keySplines="0.42 0 0.58 1;0.42 0 0.58 1"
        />
      </line>
      {/* Antenna tip */}
      <circle
        cx="16" cy="3"
        r="2"
        stroke="rgb(var(--c-accent))"
        strokeWidth="1.5"
        fill="none"
      >
        <animate
          attributeName="cy"
          values="3;1;3"
          dur="2s"
          repeatCount="indefinite"
          calcMode="spline"
          keyTimes="0;0.5;1"
          keySplines="0.42 0 0.58 1;0.42 0 0.58 1"
        />
      </circle>
      {/* Head */}
      <rect
        x="7" y="8" width="18" height="14" rx="2"
        stroke="rgb(var(--c-accent))"
        strokeWidth="1.5"
        fill="none"
      />
      {/* Left eye */}
      <rect
        x="11" y="13" width="3" height="3" rx="0.5"
        fill="rgb(var(--c-accent))"
      >
        <animate attributeName="height" values="3;3;0.5;3;3" keyTimes="0;0.42;0.45;0.48;1" dur="3s" repeatCount="indefinite" />
        <animate attributeName="y" values="13;13;14.25;13;13" keyTimes="0;0.42;0.45;0.48;1" dur="3s" repeatCount="indefinite" />
      </rect>
      {/* Right eye */}
      <rect
        x="18" y="13" width="3" height="3" rx="0.5"
        fill="rgb(var(--c-accent))"
      >
        <animate attributeName="height" values="3;3;0.5;3;3" keyTimes="0;0.42;0.45;0.48;1" dur="3s" repeatCount="indefinite" />
        <animate attributeName="y" values="13;13;14.25;13;13" keyTimes="0;0.42;0.45;0.48;1" dur="3s" repeatCount="indefinite" />
      </rect>
      {/* Mouth */}
      <line
        x1="12" y1="19" x2="20" y2="19"
        stroke="rgb(var(--c-accent))"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      {/* Left ear */}
      <line
        x1="7" y1="12" x2="4" y2="12"
        stroke="rgb(var(--c-accent))"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      {/* Right ear */}
      <line
        x1="25" y1="12" x2="28" y2="12"
        stroke="rgb(var(--c-accent))"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      {/* Body */}
      <rect
        x="10" y="23" width="12" height="6" rx="1.5"
        stroke="rgb(var(--c-accent))"
        strokeWidth="1.5"
        fill="none"
      />
    </svg>
  );
}

function AuthorList({ authors }) {
  return (
    <p className="mt-2.5 text-[13.5px] leading-[1.75] text-muted/78">
      {authors.map((author, idx) => {
        const profile = authorDirectory[author.id] || { name: author.id };
        const isLast = idx === authors.length - 1;
        const isSecondLast = idx === authors.length - 2;
        const separator = isLast ? '' : isSecondLast ? ', and ' : ', ';
        const nameClass = profile.isSelf
          ? 'text-ink underline decoration-accent/60 underline-offset-2'
          : 'text-muted/78 transition hover:text-accent';
        const mark = author.mark === '*' ? <sup>*</sup> : author.mark || '';

        return (
          <span key={`${author.id}-${idx}`}>
            {profile.homepage ? (
              <a href={profile.homepage} className={nameClass} rel="external nofollow noopener" target="_blank">
                {profile.name}
              </a>
            ) : (
              <span className={profile.isSelf ? nameClass : ''}>{profile.name}</span>
            )}
            {mark}
            {separator}
          </span>
        );
      })}
    </p>
  );
}

function IconLabel({ icon, label }) {
  // Keep the icon glued to the first word so a line never breaks right after the icon.
  const [first, ...rest] = label.split(' ');
  return (
    <>
      <span className="whitespace-nowrap">
        <i className={`${icon} mr-[0.2em]`} />
        {first}
      </span>
      {rest.length > 0 && ` ${rest.join(' ')}`}
    </>
  );
}

export default function HomePage() {
  const { profile, links } = siteConfig;

  return (
    <SiteFrame>
      <main id="top" className="mx-auto w-full max-w-6xl min-[1440px]:max-w-[965px] min-[1440px]:w-[60%] px-6 pb-20 pt-6 md:px-10 md:pt-8">
        {/* Text column keeps the width it had with the old 56px gutter (60% of content minus
            that gutter); the photo column absorbs the whole reclaimed gap. */}
        <section className="mb-10 grid min-h-[calc(100vh-8rem)] content-center items-end gap-10 md:mb-12 md:gap-x-0 md:gap-y-6 md:grid-cols-[calc((100%-3.5rem)*0.6)_1fr]">
          <motion.div className="order-2 mt-6 space-y-5 md:order-1 md:mt-10" initial="hidden" animate="show" variants={{ show: { transition: { staggerChildren: 0.12 } } }}>
            <motion.div variants={itemAnim}>
              <h1 className="flex items-baseline gap-3 text-3xl font-bold leading-[1.15] tracking-[-0.02em] text-ink md:text-4xl">
                <span className="code-marker">#</span>
                {profile.name}
              </h1>
              <p className="mt-1.5 flex items-baseline gap-3 text-lg text-muted/80 md:text-xl">
                <span className="code-marker">#</span>
                {profile.nameZh}
              </p>
            </motion.div>
            <motion.p variants={itemAnim} className="md:max-w-xl text-[15px] leading-[1.75] text-muted/85">
              {personalIntro.bio.beforePhd}
              <a href={personalIntro.bio.phdUrl} className="theme-link" rel="external nofollow noopener" target="_blank">
                {personalIntro.bio.phdName}
              </a>
              {personalIntro.bio.beforeAdvisor}
              <a href={personalIntro.bio.phdAdvisorUrl} className="theme-link" rel="external nofollow noopener" target="_blank">
                {personalIntro.bio.phdAdvisorName}
              </a>
              {personalIntro.bio.beforeAffiliations}
              {personalIntro.bio.affiliations.map((aff, i, arr) => (
                <span key={aff.short}>
                  <a href={aff.url} title={aff.name} className="theme-link" rel="external nofollow noopener" target="_blank">
                    {aff.short}
                  </a>
                  {i < arr.length - 2 ? ', ' : i === arr.length - 2 ? ', and ' : ''}
                </span>
              ))}
              {personalIntro.bio.beforeLab}
              <a href={personalIntro.bio.labUrl} className="theme-link" rel="external nofollow noopener" target="_blank">
                {personalIntro.bio.labName}
              </a>
              {personalIntro.bio.afterLab}
              <a href={personalIntro.bio.advisorUrl} className="theme-link" rel="external nofollow noopener" target="_blank">
                {personalIntro.bio.advisorName}
              </a>
              {personalIntro.bio.afterAdvisor}
              <a href={personalIntro.bio.undergradUrl} className="theme-link" rel="external nofollow noopener" target="_blank">
                {personalIntro.bio.undergradName}
              </a>
              {personalIntro.bio.afterUndergrad}
              <a href={personalIntro.bio.exchangeUrl} className="theme-link" rel="external nofollow noopener" target="_blank">
                {personalIntro.bio.exchangeName}
              </a>
              {personalIntro.bio.afterExchange}
            </motion.p>
            <motion.p variants={itemAnim} className="md:max-w-xl text-[15px] leading-[1.75] text-muted/85">
              {personalIntro.research.text}
            </motion.p>
          </motion.div>

          <motion.div
            className="order-3 space-y-5 md:col-span-2"
            initial="hidden"
            animate="show"
            variants={{ show: { transition: { staggerChildren: 0.12, delayChildren: 0.24 } } }}
          >
            <motion.p variants={itemAnim} className="text-[15px] leading-[1.75] text-muted/80">
              {personalIntro.cvContact.beforeCv}
              <a href={links.cv} className="font-semibold text-accent/95 hover:text-ink">
                <IconLabel icon="fa-regular fa-file-lines" label={personalIntro.cvContact.cvLabel} />
              </a>
              {personalIntro.cvContact.afterCv}
              <a href={`mailto:${links.email}`} className="font-semibold text-accent/95 hover:text-ink">
                <IconLabel icon="fa-regular fa-envelope" label={personalIntro.cvContact.emailLabel} />
              </a>
              {personalIntro.cvContact.afterEmail}
              <a
                href={links.booking}
                className="font-semibold text-accent/95 hover:text-ink"
                rel="external nofollow noopener"
                target="_blank"
              >
                <IconLabel icon="fa-regular fa-calendar-plus" label={personalIntro.cvContact.bookingLabel} />
              </a>
              {personalIntro.cvContact.tail}
            </motion.p>
            <motion.p variants={itemAnim} className="text-[15px] leading-[1.75] text-muted/80">
              <i className="fa-solid fa-microphone text-accent" /> Unsure how to pronounce my name? <em>Zizhe</em> sounds like <em>Dzuh-JUH</em> and <em>Zhang</em> sounds like <em>Jahng</em>.
            </motion.p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="order-1 mt-6 justify-self-center self-end md:order-2 md:mt-0 md:self-center"
          >
            <div className="relative w-[80vw] max-w-[360px] md:w-[280px]">
              <div className="dot-shadow absolute -bottom-5 -right-5 h-full w-full" />
              <div className="relative aspect-[4/5] overflow-hidden border border-line/45 bg-panel">
                <img src={links.profileImage} alt={profile.name} className="h-full w-full object-cover" />
              </div>
            </div>
          </motion.div>

          <motion.div
            className="order-4 mt-6 md:col-span-2 md:mt-10"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1], delay: 0.28 }}
          >
            <HeroTypewriter />
          </motion.div>
        </section>

        <section className="mb-20 space-y-6">
          <SectionTitle title="News" />
          <DotCard>
            <motion.div
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.2 }}
              variants={{ show: { transition: { staggerChildren: 0.06 } } }}
              className="max-h-[280px] space-y-1 overflow-y-auto border border-line/45 bg-panel p-5"
            >
              {news.map((item, idx) => (
                <motion.div
                  key={`${item.date}-${idx}`}
                  variants={itemAnim}
                  custom={idx + 1}
                  className="grid items-start gap-2 border-b border-line/35 py-2.5 first:pt-0 last:border-0 last:pb-0 md:grid-cols-[124px_1fr]"
                >
                  <span className="text-[13px] leading-[1.7] text-accent/70">{item.date}</span>
                  <span className="text-[14.5px] leading-[1.7] text-muted/82">{item.text}</span>
                </motion.div>
              ))}
            </motion.div>
          </DotCard>
        </section>

        {/* 21px + the 3px half-leading above body text = 24px optical, matching the box-first sections */}
        <section id="research" className="mb-20 space-y-[21px]">
          <SectionTitle title="Publications" />
          <motion.p
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.3 }}
            variants={itemAnim}
            className="text-[14px] leading-[1.75] text-muted/70"
          >
            <span className="code-marker">// </span>
            Listed in reverse chronological order. <sup>*</sup> and <span>†</span> denote equal contribution; highlighted entries are selected works. The up-to-date publication list is{' '}
            <a href={links.scholar} className="font-semibold text-accent/95 hover:text-ink">here</a>.
          </motion.p>
          <div className="space-y-6">
            {publications.map((pub) => (
              <DotCard key={pub.title} highlight={pub.selected}>
                <article
                  className={`group cursor-pointer border p-6 transition duration-300 hover:scale-[1.02] ${
                    pub.selected
                      ? 'card-bg-selected'
                      : 'border-line/45 bg-panelSoft hover:border-accent/45 hover:bg-panelSoft'
                  }`}
                  onClick={(e) => {
                    if (e.target.closest('a')) return;
                    const link = pub.links.find((l) => l.label === 'Website') || pub.links.find((l) => l.label === 'arXiv');
                    if (link) window.open(link.url, '_blank', 'noopener,noreferrer');
                  }}
                >
                  <div className="flex flex-col gap-5 md:flex-row">
                    {pub.preview && (
                      <div className="flex-shrink-0 self-center overflow-hidden border border-line/40 md:w-[200px]">
                        {pub.preview.type === 'video' ? (
                          <video
                            src={pub.preview.src}
                            autoPlay
                            loop
                            muted
                            playsInline
                            className="w-full object-contain"
                          />
                        ) : (
                          <img
                            src={pub.preview.src}
                            alt={`${pub.title} preview`}
                            className="w-full object-contain"
                          />
                        )}
                      </div>
                    )}
                    <div className="min-w-0 flex-1">
                      <h3 className="text-[15px] font-semibold leading-snug text-ink md:text-base">{pub.title}</h3>
                      <AuthorList authors={pub.authors} />
                      <div className="mt-3 flex flex-wrap items-center gap-2.5">
                        <span
                          className="border px-2 py-0.5 text-xs"
                          style={{ background: 'var(--venue-bg)', borderColor: 'var(--venue-border)', color: 'var(--venue-text)' }}
                        >
                          {pub.venue}
                        </span>
                        {pub.awards.map((award) => (
                          <span
                            key={award}
                            className="border px-2 py-0.5 text-xs"
                            style={{ background: 'var(--award-bg)', borderColor: 'var(--award-border)', color: 'var(--award-text)' }}
                          >
                            {award}
                          </span>
                        ))}
                      </div>
                      <div className="mt-3 flex flex-wrap gap-3">
                        {pub.links.map((link) => (
                          <a
                            key={link.label}
                            href={link.url}
                            className={`text-[13px] transition ${link.label === 'Awards' ? 'font-bold' : 'theme-link'}`}
                            style={link.label === 'Awards' ? { color: 'var(--award-text)' } : undefined}
                            rel="external nofollow noopener"
                            target="_blank"
                          >
                            [{link.label}]
                          </a>
                        ))}
                      </div>
                    </div>
                  </div>
                </article>
              </DotCard>
            ))}
          </div>
        </section>

        <section id="about" className="mb-20 space-y-6">
          <SectionTitle title="Experience & Service" />
          <div className="grid gap-10 md:grid-cols-[11fr_9fr] md:gap-16">
          <div className="space-y-6">
            <motion.p initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.3 }} variants={itemAnim} className="text-[11px] uppercase tracking-[0.12em] text-muted/42"><span className="code-marker">//&nbsp;</span>RESEARCH EXPERIENCE</motion.p>
            <div className="space-y-6">
              {experienceService.educationExperience.map((item) => (
                <DotCard key={item.place}>
                  <div className="flex items-center gap-4 border border-line/45 bg-panel px-4 py-4">
                    {item.logoDark && (
                      <div className="h-24 w-24 shrink-0">
                        <img src={item.logoDark} alt={item.place} className="h-full w-full object-contain logo-dark" />
                        <img src={item.logoLight} alt={item.place} className="h-full w-full object-contain logo-light" />
                      </div>
                    )}
                    <div>
                      <p className="text-[14.5px] font-semibold text-ink">
                        {item.placeUrl ? (
                          <a href={item.placeUrl} className="theme-link" rel="external nofollow noopener" target="_blank">{item.place}</a>
                        ) : item.place}
                      </p>
                      {(item.roles ?? [{ role: item.role, time: item.time }]).map((r, idx) => (
                        <div key={r.role} className={idx > 0 ? 'mt-[1px]' : ''}>
                          <p className="mt-1 text-[13.5px] leading-[1.6] text-ink">{r.role}</p>
                          <p className="text-[11.5px] leading-[1.6] text-accent/70">{r.time}</p>
                        </div>
                      ))}
                      {(item.lab || item.advisor) && (
                        <p className="mt-1 text-[13.5px] leading-[1.6] text-ink">
                          {item.lab && <a href={item.labUrl} className="theme-link" rel="external nofollow noopener" target="_blank">{item.lab}</a>}
                          {item.advisor && <>{item.lab && <br />}{item.advisorLabel ?? 'Advised by'} {item.advisorUrl ? <a href={item.advisorUrl} className="theme-link" rel="external nofollow noopener" target="_blank">{item.advisor}</a> : item.advisor}</>}
                        </p>
                      )}
                    </div>
                  </div>
                </DotCard>
              ))}
            </div>
          </div>

          <div className="space-y-10">
            <div className="space-y-6">
            <motion.p initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.3 }} variants={itemAnim} className="text-[11px] uppercase tracking-[0.12em] text-muted/42"><span className="code-marker">//&nbsp;</span>TEACHING EXPERIENCE</motion.p>
            <div className="space-y-6">
              <DotCard>
                <div className="border border-line/45 bg-panel p-5">
                  <p className="text-[11px] uppercase tracking-[0.12em] text-muted/48"><span className="code-marker">#&nbsp;</span>{experienceService.service.teaching.role}</p>
                  <p className="mt-2.5 text-[13.5px] leading-[1.7] text-muted/82">
                    {experienceService.service.teaching.course}
                    <br />{experienceService.service.teaching.place}, {experienceService.service.teaching.time}
                  </p>
                </div>
              </DotCard>
            </div>
            </div>

            <div className="space-y-6">
            <motion.p initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.3 }} variants={itemAnim} className="text-[11px] uppercase tracking-[0.12em] text-muted/42"><span className="code-marker">//&nbsp;</span>SERVICE</motion.p>
            <div className="space-y-6">
              <DotCard>
                <div className="border border-line/45 bg-panel p-5">
                  <p className="text-[11px] uppercase tracking-[0.12em] text-muted/48"><span className="code-marker">#&nbsp;</span>Reviewer</p>
                  <p className="mt-2.5 text-[13.5px] leading-[1.7] text-muted/82">
                    Journals: {experienceService.service.reviewerJournals.map((venue, idx) => (
                      <span key={venue.label}>
                        <a href={venue.url} className="theme-link" rel="external nofollow noopener" target="_blank">
                          {venue.label}
                        </a>
                        {idx < experienceService.service.reviewerJournals.length - 1 ? ', ' : ''}
                      </span>
                    ))}
                  </p>
                  <p className="mt-1 text-[13.5px] leading-[1.7] text-muted/82">
                    Conferences: {experienceService.service.reviewerConferences.map((venue, idx) => (
                      <span key={venue.label}>
                        <a href={venue.url} className="theme-link" rel="external nofollow noopener" target="_blank">
                          {venue.label}
                        </a>
                        {idx < experienceService.service.reviewerConferences.length - 1 ? ', ' : ''}
                      </span>
                    ))}
                  </p>
                </div>
              </DotCard>
              <DotCard>
                <div className="border border-line/45 bg-panel p-5">
                  <p className="text-[11px] uppercase tracking-[0.12em] text-muted/48"><span className="code-marker">#&nbsp;</span>Volunteer</p>
                  <p className="mt-2.5 text-[13.5px] leading-[1.7] text-muted/82">
                    <a
                      href={experienceService.service.volunteer.url}
                      className="theme-link"
                      rel="external nofollow noopener"
                      target="_blank"
                    >
                      {experienceService.service.volunteer.label}
                    </a>
                  </p>
                </div>
              </DotCard>
            </div>
            </div>
          </div>
          </div>
        </section>

        <section id="miscellaneous" className="mb-20 scroll-mt-20 space-y-[21px]">
          <SectionTitle title="Miscellaneous" />
          <motion.p
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.3 }}
            variants={itemAnim}
            className="text-[15px] leading-[1.75] text-muted/82"
          >
            CS2, Football Manager, and{' '}
            <Link href="/board-games/" className="theme-link whitespace-nowrap underline decoration-accent/60 underline-offset-4">
              board game
            </Link>{' '}
            enthusiast. Former varsity soccer player. Huge fan of{' '}
            <a href="https://www.lcfc.com/" className="theme-link" rel="external nofollow noopener" target="_blank">
              Leicester City
            </a>{' '}
            and{' '}
            <a href="https://www.inter.it/en" className="theme-link" rel="external nofollow noopener" target="_blank">
              Inter Milan
            </a>
            .
          </motion.p>
        </section>
      </main>
    </SiteFrame>
  );
}
