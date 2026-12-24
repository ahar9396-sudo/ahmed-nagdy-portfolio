'use client';

import React, { useEffect, useState } from 'react';
import { Send, CheckCircle2, AlertTriangle, Info, ArrowUpRight, Loader2 } from 'lucide-react';
import { useLanguage } from '@/components/LanguageProvider';
import { SITE_CONFIG, getVerifiedSocials } from '@/lib/site';
import { Reveal } from '@/components/Reveal';

type SubmitState = 'idle' | 'loading' | 'success' | 'unconfigured' | 'error';

export function ContactView() {
  const { t } = useLanguage();
  const socials = getVerifiedSocials();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [projectType, setProjectType] = useState<string>(t.contactPage.form.projectTypes[0]);
  const [message, setMessage] = useState('');
  // Honeypot spam trap
  const [website, setWebsite] = useState('');

  // Keep selected projectType aligned when switching EN <-> AR
  useEffect(() => {
    const validOptions: readonly string[] = t.contactPage.form.projectTypes;
    if (!validOptions.includes(projectType)) {
      setProjectType(validOptions[0]);
    }
  }, [t.contactPage.form.projectTypes, projectType]);

  const [state, setState] = useState<SubmitState>('idle');
  const [feedback, setFeedback] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFeedback('');

    if (name.trim().length < 2) {
      setState('error');
      setFeedback(t.contactPage.form.validationName);
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setState('error');
      setFeedback(t.contactPage.form.validationEmail);
      return;
    }
    if (message.trim().length < 10) {
      setState('error');
      setFeedback(t.contactPage.form.validationMessage);
      return;
    }

    setState('loading');

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          company: company.trim(),
          projectType,
          message: message.trim(),
          website,
        }),
      });

      const data = (await res.json().catch(() => ({}))) as { status?: string; error?: string };

      if (res.ok && data.status === 'sent') {
        setState('success');
        setFeedback(t.contactPage.form.successBody);
        setName('');
        setEmail('');
        setCompany('');
        setMessage('');
      } else if (res.status === 503 && data.status === 'unconfigured') {
        setState('unconfigured');
        setFeedback(t.contactPage.form.unconfiguredBody);
      } else {
        setState('error');
        setFeedback(data.error || t.contactPage.form.errorGeneric);
      }
    } catch {
      setState('error');
      setFeedback(t.contactPage.form.errorGeneric);
    }
  };

  return (
    <div className="bg-[#080B12] pb-24 pt-28 lg:pt-36">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
        <Reveal>
          <p className="font-mono text-[11px] tracking-[0.22em] text-accent-secondary">
            {t.contactPage.eyebrow}
          </p>
          <h1 className="font-display mt-4 text-[clamp(2.4rem,5.4vw,4.8rem)] font-bold leading-[1.0] tracking-[-0.035em] text-white">
            {t.contactPage.title}
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-ink-secondary">
            {t.contactPage.subtitle}
          </p>
        </Reveal>

        <div className="mt-14 grid gap-12 lg:grid-cols-12">
          {/* Contact Form */}
          <Reveal className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="editorial-card space-y-6 rounded-sm p-6 sm:p-8"
            >
              {/* Hidden honeypot */}
              <div className="hidden" aria-hidden="true">
                <label htmlFor="website">Website</label>
                <input
                  id="website"
                  name="website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={website}
                  onChange={(e) => setWebsite(e.target.value)}
                />
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="name" className="mb-2 block text-xs font-medium text-white/90">
                    {t.contactPage.form.name} *
                  </label>
                  <input
                    id="name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder={t.contactPage.form.namePlaceholder}
                    className="w-full rounded-sm border border-white/12 bg-[#080B12] px-4 py-3 text-sm text-white placeholder:text-ink-muted focus:border-accent-secondary focus:outline-none"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="mb-2 block text-xs font-medium text-white/90">
                    {t.contactPage.form.email} *
                  </label>
                  <input
                    id="email"
                    type="email"
                    dir="ltr"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder={t.contactPage.form.emailPlaceholder}
                    className="w-full rounded-sm border border-white/12 bg-[#080B12] px-4 py-3 text-sm text-white placeholder:text-ink-muted focus:border-accent-secondary focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="company" className="mb-2 block text-xs font-medium text-white/90">
                    {t.contactPage.form.company}
                  </label>
                  <input
                    id="company"
                    type="text"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    placeholder={t.contactPage.form.companyPlaceholder}
                    className="w-full rounded-sm border border-white/12 bg-[#080B12] px-4 py-3 text-sm text-white placeholder:text-ink-muted focus:border-accent-secondary focus:outline-none"
                  />
                </div>

                <div>
                  <label htmlFor="projectType" className="mb-2 block text-xs font-medium text-white/90">
                    {t.contactPage.form.projectType}
                  </label>
                  <select
                    id="projectType"
                    value={projectType}
                    onChange={(e) => setProjectType(e.target.value)}
                    className="w-full rounded-sm border border-white/12 bg-[#080B12] px-4 py-3 text-sm text-white focus:border-accent-secondary focus:outline-none"
                  >
                    {t.contactPage.form.projectTypes.map((opt) => (
                      <option key={opt} value={opt} className="bg-[#080B12]">
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="message" className="mb-2 block text-xs font-medium text-white/90">
                  {t.contactPage.form.message} *
                </label>
                <textarea
                  id="message"
                  required
                  rows={5}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder={t.contactPage.form.messagePlaceholder}
                  className="w-full rounded-sm border border-white/12 bg-[#080B12] px-4 py-3 text-sm text-white placeholder:text-ink-muted focus:border-accent-secondary focus:outline-none"
                />
              </div>

              {/* Status Alerts */}
              {state === 'success' && (
                <div className="flex items-start gap-3 rounded-sm border border-emerald-500/35 bg-emerald-500/10 p-4 text-sm text-emerald-200">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
                  <div>
                    <p className="font-semibold">{t.contactPage.form.successTitle}</p>
                    <p className="mt-1 text-xs opacity-90">{feedback}</p>
                  </div>
                </div>
              )}

              {state === 'unconfigured' && (
                <div className="flex items-start gap-3 rounded-sm border border-amber-400/35 bg-amber-400/10 p-4 text-sm text-amber-200">
                  <Info className="mt-0.5 h-4 w-4 shrink-0" />
                  <div>
                    <p className="font-semibold">{t.contactPage.form.unconfiguredTitle}</p>
                    <p className="mt-1 text-xs leading-relaxed opacity-90">
                      {t.contactPage.form.unconfiguredBody}
                    </p>
                  </div>
                </div>
              )}

              {state === 'error' && (
                <div className="flex items-start gap-3 rounded-sm border border-red-400/35 bg-red-400/10 p-4 text-sm text-red-200">
                  <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
                  <div>
                    <p className="font-semibold">{t.contactPage.form.errorTitle}</p>
                    <p className="mt-1 text-xs opacity-90">{feedback}</p>
                  </div>
                </div>
              )}

              <button
                type="submit"
                disabled={state === 'loading'}
                className="inline-flex w-full items-center justify-center gap-2 rounded-sm bg-accent-primary px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-blue-500 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
              >
                {state === 'loading' ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    <span>{t.contactPage.form.sending}</span>
                  </>
                ) : (
                  <>
                    <Send className="h-4 w-4" />
                    <span>{t.contactPage.form.submit}</span>
                  </>
                )}
              </button>
            </form>
          </Reveal>

          {/* Info & Verified Socials */}
          <Reveal delay={0.1} className="space-y-6 lg:col-span-5">
            <div className="editorial-card rounded-sm p-6 sm:p-8">
              <h2 className="font-mono text-[11px] tracking-[0.22em] text-accent-secondary uppercase">
                {t.contactPage.infoTitle}
              </h2>
              <div className="mt-6 space-y-5">
                {t.contactPage.infoItems.map((item) => (
                  <div key={item.label} className="border-b border-white/[0.07] pb-4 last:border-0 last:pb-0">
                    <span className="block font-mono text-[10px] tracking-[0.16em] text-ink-muted uppercase">
                      {item.label}
                    </span>
                    <span
                      dir={item.value.includes('.') && !item.value.includes(' ') ? 'ltr' : undefined}
                      className="mt-1 inline-block text-sm font-medium text-white"
                    >
                      {item.value}
                    </span>
                  </div>
                ))}
                {SITE_CONFIG.email && (
                  <div className="border-t border-white/[0.07] pt-4">
                    <span className="block font-mono text-[10px] tracking-[0.16em] text-ink-muted uppercase">
                      Email
                    </span>
                    <a
                      href={`mailto:${SITE_CONFIG.email}`}
                      dir="ltr"
                      className="mt-1 inline-block text-sm font-medium text-accent-secondary hover:text-white"
                    >
                      {SITE_CONFIG.email}
                    </a>
                  </div>
                )}
              </div>
            </div>

            {socials.length > 0 && (
              <div className="editorial-card rounded-sm p-6 sm:p-8">
                <h2 className="font-mono text-[11px] tracking-[0.22em] text-accent-secondary uppercase">
                  {t.contactPage.socialTitle}
                </h2>
                <div className="mt-5 flex flex-wrap gap-2.5">
                  {socials.map((s) => (
                    <a
                      key={s.key}
                      href={s.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-sm border border-white/12 bg-[#080B12] px-4 py-2 text-xs font-medium text-white transition-colors hover:border-accent-secondary/60 hover:text-accent-secondary"
                    >
                      <span>{s.label}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  ))}
                </div>
              </div>
            )}
          </Reveal>
        </div>
      </div>
    </div>
  );
}
