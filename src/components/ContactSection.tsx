'use client';

import { useState } from 'react';
import { ArrowUpRight, Check, Copy, Mail, MapPin, Phone, Send } from 'lucide-react';

interface ContactSectionProps {
  socials: Record<string, string>;
  availability: string;
  isDark: boolean;
}

export function ContactSection({ socials, availability, isDark }: ContactSectionProps) {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedMessage, setCopiedMessage] = useState(false);
  const [mailHint, setMailHint] = useState(false);
  const [senderName, setSenderName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [inquiryType, setInquiryType] = useState('Full-Time Data Science / AI Role');
  const [message, setMessage] = useState('');

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(socials.Email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      // Fallback if clipboard API is unavailable
    }
  };

  const buildSubject = () =>
    `[${inquiryType}] Inquiry from ${senderName.trim() || 'Recruiter / Hiring Manager'}`;

  const buildBody = () =>
    [
      `Hi Abikrishnan,`,
      ``,
      message.trim() || `I came across your portfolio and would like to connect regarding ${inquiryType}.`,
      ``,
      `---`,
      `Name: ${senderName.trim() || 'Not specified'}`,
      `Reply Email: ${senderEmail.trim() || 'Not specified'}`,
      `Opportunity Type: ${inquiryType}`,
    ].join('\n');

  const mailtoUrl = `mailto:${socials.Email}?subject=${encodeURIComponent(buildSubject())}&body=${encodeURIComponent(buildBody())}`;
  const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
    socials.Email
  )}&su=${encodeURIComponent(buildSubject())}&body=${encodeURIComponent(buildBody())}`;

  const handleCopyInquiry = async () => {
    try {
      await navigator.clipboard.writeText(`To: ${socials.Email}\nSubject: ${buildSubject()}\n\n${buildBody()}`);
      setCopiedMessage(true);
      setTimeout(() => setCopiedMessage(false), 2200);
    } catch {
      // Ignore clipboard permission failure
    }
  };

  const cardClass = isDark
    ? 'bg-slate-900/60 border-slate-800 hover:border-blue-500/40'
    : 'bg-white border-slate-200 hover:border-blue-400 shadow-sm';

  const inputClass = isDark
    ? 'bg-slate-950/70 border-slate-800 text-white placeholder:text-slate-500 focus:border-blue-500'
    : 'bg-slate-50 border-slate-200 text-slate-900 placeholder:text-slate-400 focus:border-blue-500';

  return (
    <section id="contact" className="max-w-[1200px] mx-auto px-6 py-24">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* Left Column */}
        <div className="lg:col-span-5 space-y-5">
          <div className="space-y-2">
            <p className="text-xs text-blue-500 font-semibold uppercase tracking-widest">
              Let&apos;s Connect
            </p>
            <h2 className={`text-3xl md:text-4xl font-extrabold tracking-tight ${isDark ? 'text-white' : 'text-slate-900'}`}>
              Hire or Collaborate
            </h2>
          </div>

          <p className={`text-sm md:text-base leading-relaxed ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
            {availability}. Reach out directly for Data Science, AI/ML Engineering, Agentic AI, or Data Engineering opportunities.
          </p>

          {/* Direct Contact Cards */}
          <div className="space-y-3 pt-2">
            <div className={`border rounded-2xl p-4 flex items-center justify-between gap-3 transition ${cardClass}`}>
              <a href={`mailto:${socials.Email}`} className="min-w-0 flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-blue-500/10 text-blue-500 shrink-0">
                  <Mail className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <div className="text-[11px] font-semibold uppercase tracking-wider text-blue-500">Email</div>
                  <div className={`text-sm font-semibold truncate ${isDark ? 'text-white' : 'text-slate-900'}`}>
                    {socials.Email}
                  </div>
                </div>
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                className={`shrink-0 inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-lg border transition ${
                  isDark
                    ? 'border-slate-700 bg-slate-800 text-slate-200 hover:bg-slate-700'
                    : 'border-slate-200 bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                {copiedEmail ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copiedEmail ? 'Copied!' : 'Copy'}</span>
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <a
                href={socials.LinkedIn}
                target="_blank"
                rel="noopener noreferrer"
                className={`border rounded-2xl p-4 flex items-center justify-between transition ${cardClass}`}
              >
                <div>
                  <div className="text-[11px] font-semibold uppercase tracking-wider text-blue-500">LinkedIn</div>
                  <div className={`text-sm font-semibold ${isDark ? 'text-white' : 'text-slate-900'}`}>
                    Abikrishnan M S
                  </div>
                </div>
                <ArrowUpRight className={`w-4 h-4 ${isDark ? 'text-slate-400' : 'text-slate-500'}`} />
              </a>

              <a
                href={socials.GitHub}
                target="_blank"
                rel="noopener noreferrer"
                className={`border rounded-2xl p-4 flex items-center justify-between transition ${cardClass}`}
              >
                <div>
                  <div className="text-[11px] font-semibold uppercase tracking-wider text-blue-500">GitHub</div>
                  <div className={`text-sm font-semibold ${isDark ? 'text-white' : 'text-slate-900'}`}>
                    @Abikrishnanms
                  </div>
                </div>
                <ArrowUpRight className={`w-4 h-4 ${isDark ? 'text-slate-400' : 'text-slate-500'}`} />
              </a>
            </div>

            <div className={`flex flex-wrap items-center gap-x-5 gap-y-2 pt-2 text-xs ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
              <a href={`tel:${socials.Phone}`} className="inline-flex items-center gap-1.5 hover:text-blue-500 transition">
                <Phone className="w-3.5 h-3.5 text-blue-500" />
                <span>{socials.Phone}</span>
              </a>
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-blue-500" />
                <span>{socials.Location}</span>
              </span>
            </div>
          </div>
        </div>

        {/* Right Column: Quick Inquiry Composer */}
        <div
          className={`lg:col-span-7 border rounded-2xl p-6 md:p-8 space-y-5 ${
            isDark ? 'bg-slate-900/60 border-slate-800' : 'bg-white border-slate-200 shadow-sm'
          }`}
        >
          <div className="space-y-1">
            <h3 className={`text-lg font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>
              Send a Quick Message
            </h3>
            <p className={`text-xs ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
              Compose your message below and send it via your default mail app (best for mobile or configured desktop apps) or directly in Gmail Web (best for desktop browsers).
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label htmlFor="contact-name" className={`text-xs font-medium ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
                Your Name
              </label>
              <input
                id="contact-name"
                type="text"
                value={senderName}
                onChange={(e) => setSenderName(e.target.value)}
                placeholder="Jane Doe / Hiring Team"
                className={`w-full px-3.5 py-2.5 text-sm rounded-xl border outline-none transition ${inputClass}`}
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="contact-email" className={`text-xs font-medium ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
                Your Email
              </label>
              <input
                id="contact-email"
                type="email"
                value={senderEmail}
                onChange={(e) => setSenderEmail(e.target.value)}
                placeholder="recruiter@company.com"
                className={`w-full px-3.5 py-2.5 text-sm rounded-xl border outline-none transition ${inputClass}`}
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label htmlFor="contact-type" className={`text-xs font-medium ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
              Opportunity / Role Type
            </label>
            <select
              id="contact-type"
              value={inquiryType}
              onChange={(e) => setInquiryType(e.target.value)}
              className={`w-full px-3.5 py-2.5 text-sm rounded-xl border outline-none transition ${inputClass}`}
            >
              <option value="Full-Time Data Science / AI Role">Full-Time Data Science / AI Role</option>
              <option value="Agentic AI / GenAI Engineer Role">Agentic AI / GenAI Engineer Role</option>
              <option value="Data Science / ML Internship">Data Science / ML Internship</option>
              <option value="Data Engineering / Analytics Opportunity">Data Engineering / Analytics Opportunity</option>
              <option value="Project Collaboration">Project Collaboration</option>
            </select>
          </div>

          <div className="space-y-1.5">
            <label htmlFor="contact-message" className={`text-xs font-medium ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
              Message
            </label>
            <textarea
              id="contact-message"
              rows={4}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Share details about the role, team, or interview timeline..."
              className={`w-full px-3.5 py-2.5 text-sm rounded-xl border outline-none transition resize-y ${inputClass}`}
            />
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <a
              href={mailtoUrl}
              onClick={() => setMailHint(true)}
              className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold px-5 py-3 rounded-xl transition shadow-sm"
            >
              <Mail className="w-3.5 h-3.5" />
              <span>Open Mail App (Mobile / Default)</span>
            </a>

            <a
              href={gmailUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold px-5 py-3 rounded-xl transition shadow-sm"
            >
              <Send className="w-3.5 h-3.5" />
              <span>Send via Gmail Web (Desktop)</span>
            </a>

            <button
              type="button"
              onClick={handleCopyInquiry}
              className={`inline-flex items-center gap-1.5 text-xs font-semibold px-4 py-3 rounded-xl border transition ${
                isDark
                  ? 'border-slate-700 text-slate-300 hover:bg-slate-800'
                  : 'border-slate-200 text-slate-700 hover:bg-slate-100'
              }`}
            >
              {copiedMessage ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copiedMessage ? 'Message Copied!' : 'Copy Message'}</span>
            </button>
          </div>

          {mailHint && (
            <p className={`text-xs leading-relaxed ${isDark ? 'text-blue-300' : 'text-blue-700'}`}>
              Trying to open your device&apos;s default mail app. If nothing opens on desktop, use{' '}
              <strong>Send via Gmail Web (Desktop)</strong> or <strong>Copy Message</strong>.
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
