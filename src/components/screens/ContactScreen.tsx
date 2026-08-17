import React, { useState, useEffect } from 'react';
import { 
  Mail, 
  Send, 
  MessageSquare, 
  Check, 
  Copy, 
  ExternalLink, 
  Clock, 
  MapPin, 
  Sparkles,
  ShieldCheck
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { PERSONAL_INFO } from '../../data/portfolioData';
import { EMAILJS_CONFIG, getEmailJsMissingKeys, sendEmailJs } from '../../lib/email';

const isValidPhoneNumber = (value: string) => {
  const digitsOnly = value.replace(/\D/g, '');
  return digitsOnly.length === 10;
};

export const ContactScreen: React.FC = () => {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [currentTime, setCurrentTime] = useState<string>('');
  const [phoneError, setPhoneError] = useState('');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    serviceType: 'Frontend Development',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Update Mumbai Time
  useEffect(() => {
    const updateTime = () => {
      const options: Intl.DateTimeFormatOptions = {
        timeZone: 'Asia/Kolkata',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: true
      };
      setCurrentTime(new Intl.DateTimeFormat('en-US', options).format(new Date()));
    };

    updateTime();
    const timer = setInterval(updateTime, 1000);
    return () => clearInterval(timer);
  }, []);

  const handleCopyEmail = (e: React.MouseEvent) => {
    e.preventDefault();
    navigator.clipboard.writeText(PERSONAL_INFO.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.phone || !formData.message) return;

    if (!isValidPhoneNumber(formData.phone)) {
      setPhoneError('Please enter a valid 10-digit mobile number.');
      return;
    }

    setPhoneError('');

    const missingKeys = getEmailJsMissingKeys();

    if (missingKeys.length > 0) {
      alert('EmailJS is temporarily unavailable. Please email me directly at sawantmangesh3@gmail.com');
      return;
    }

    setIsSubmitting(true);

    try {
      await sendEmailJs(EMAILJS_CONFIG.contactTemplateId, {
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        service: formData.serviceType,
        message: formData.message,
        reply_to: formData.email,
        to_email: PERSONAL_INFO.email,
      });

      if (EMAILJS_CONFIG.autoReplyTemplateId) {
        await sendEmailJs(EMAILJS_CONFIG.autoReplyTemplateId, {
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          service: formData.serviceType,
          message: formData.message,
          to_email: formData.email,
        });
      }

      setSubmitted(true);
      confetti({
        particleCount: 80,
        spread: 60,
        origin: { y: 0.7 },
        colors: ['#ccff00', '#ffffff', '#22c55e']
      });
    } catch (error) {
      console.error('EmailJS send failed:', error);
      alert('Failed to send message. Please email me directly at sawantmangesh3@gmail.com');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="flex flex-col gap-8 pb-20 w-full max-w-7xl mx-auto px-4 lg:px-8 pt-6 lg:pt-12 text-slate-100">
      <div className="grid grid-cols-1 lg:grid-cols-[1.05fr_1.2fr] gap-6 lg:gap-8 items-start">
        <div className="rounded-2xl border border-[#1d2a3a] bg-[#0c1117] p-5 lg:p-6 shadow-[0_12px_30px_rgba(2,6,23,0.28)]">
          <div className="inline-flex items-center px-2.5 py-1 rounded-full border border-[#21324a] bg-[#0f1722] text-[10px] font-mono font-semibold uppercase tracking-[0.18em] text-[#ccff00]">
            Contact
          </div>

          <h1 className="mt-4 text-2xl lg:text-3xl font-extrabold tracking-tight text-white leading-tight">
            Let's Talk About Your Project
          </h1>

          <p className="mt-3 text-sm leading-relaxed text-slate-300">
            Have a business idea, need a new website, or want to get more customers online? Tell me what you're looking for and I'll get back to you.
          </p>

          <div className="mt-5 space-y-3">
            <button
              onClick={handleCopyEmail}
              className="w-full rounded-xl border border-[#1d2a3a] bg-[#0f1721] px-4 py-3 text-left transition-colors hover:border-[#ccff00]/50 hover:bg-[#101a25] cursor-pointer"
            >
              <div className="flex items-center justify-between gap-3">
                <span className="text-[11px] font-mono uppercase tracking-[0.14em] text-slate-500">Email</span>
                {copiedEmail ? (
                  <span className="text-[10px] font-mono text-[#ccff00] font-bold">Copied</span>
                ) : (
                  <Copy className="w-3.5 h-3.5 text-slate-400" />
                )}
              </div>
              <p className="mt-2 text-sm font-medium text-white break-all">{PERSONAL_INFO.email}</p>
            </button>

            <a
              href={PERSONAL_INFO.socials.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="block rounded-xl border border-[#1d2a3a] bg-[#0f1721] px-4 py-3 transition-colors hover:border-[#ccff00]/50 hover:bg-[#101a25]"
            >
              <div className="flex items-center justify-between gap-3">
                <span className="text-[11px] font-mono uppercase tracking-[0.14em] text-slate-500">WhatsApp</span>
                <ExternalLink className="w-3.5 h-3.5 text-slate-400" />
              </div>
              <p className="mt-2 text-sm font-medium text-white">Quick response</p>
            </a>

            <div className="rounded-xl border border-[#1d2a3a] bg-[#0f1721] px-4 py-3">
              <div className="flex items-center justify-between gap-3">
                <span className="text-[11px] font-mono uppercase tracking-[0.14em] text-slate-500">Location</span>
                <MapPin className="w-3.5 h-3.5 text-[#ccff00]" />
              </div>
              <p className="mt-2 text-sm font-medium text-white">Mumbai, India</p>
            </div>
          </div>

        </div>

        <div className="rounded-2xl border border-[#1d2a3a] bg-[#0c1117] p-5 lg:p-6 shadow-[0_12px_30px_rgba(2,6,23,0.28)]">
          <div className="flex items-center justify-between gap-3 pb-4 border-b border-[#1a2432]">
            <div>
              <h2 className="text-xl font-extrabold tracking-tight text-white">
                Tell Me About Your Project
              </h2>
              <p className="mt-1 text-sm text-slate-300">
                Share a few details and I'll get back to you.
              </p>
            </div>
            <span className="rounded-full border border-[#21324a] bg-[#0f1722] px-2.5 py-1 text-[10px] font-mono uppercase tracking-[0.16em] text-[#ccff00]">
              Fast reply
            </span>
          </div>

          {submitted ? (
            <div className="py-8 flex flex-col items-center justify-center text-center gap-3">
              <div className="w-12 h-12 rounded-full bg-[#152714] border border-[#234b22] text-[#ccff00] flex items-center justify-center">
                <Check className="w-6 h-6 stroke-[3]" />
              </div>
              <h3 className="text-lg font-bold text-white">
                Message Transmitted!
              </h3>
              <p className="text-slate-300 text-xs max-w-xs leading-relaxed">
                Thank you for reaching out, {formData.name}. I've received your project inquiry and will reply to <strong className="text-white">{formData.email}</strong> shortly.
              </p>
              <button
                onClick={() => {
                  setSubmitted(false);
                  setFormData({
                    name: '',
                    email: '',
                    phone: '',
                    serviceType: 'Frontend Development',
                    message: ''
                  });
                }}
                className="mt-2 text-xs text-[#ccff00] underline font-mono cursor-pointer"
              >
                Send another message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="mt-5 flex flex-col gap-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="flex flex-col gap-2">
                  <label htmlFor="contact-name" className="text-xs font-mono font-medium text-slate-300">
                    Your Name / Company *
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Your name"
                    className="w-full h-11 px-3.5 rounded-lg bg-[#111720] border border-[#222d3e] text-white text-sm placeholder:text-slate-500 focus:outline-none focus:border-[#ccff00] transition-colors"
                  />
                </div>

                <div className="flex flex-col gap-2">
                  <label htmlFor="contact-phone" className="text-xs font-mono font-medium text-slate-300">
                    Contact Number *
                  </label>
                  <input
                    id="contact-phone"
                    type="tel"
                    required
                    value={formData.phone}
                    onChange={(e) => {
                      const sanitized = e.target.value.replace(/[^\d+()\-\s]/g, '');
                      const digitsOnly = sanitized.replace(/\D/g, '');
                      const limited = digitsOnly.slice(0, 10);
                      const formatted = limited.length > 0 ? limited.replace(/(\d{5})(\d{5})/, '$1 $2') : '';

                      setFormData({ ...formData, phone: formatted });

                      if (formatted && !isValidPhoneNumber(formatted)) {
                        setPhoneError('Please enter a valid 10-digit mobile number.');
                      } else {
                        setPhoneError('');
                      }
                    }}
                    placeholder="9876543210"
                    maxLength={11}
                    aria-invalid={Boolean(phoneError)}
                    className="w-full h-11 px-3.5 rounded-lg bg-[#111720] border border-[#222d3e] text-white text-sm placeholder:text-slate-500 focus:outline-none focus:border-[#ccff00] transition-colors"
                  />
                  {phoneError && (
                    <span className="text-[10px] font-mono text-red-400">{phoneError}</span>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="flex flex-col gap-2">
                  <label htmlFor="contact-email" className="text-xs font-mono font-medium text-slate-300">
                    Your Email Address *
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="you@example.com"
                    className="w-full h-11 px-3.5 rounded-lg bg-[#111720] border border-[#222d3e] text-white text-sm placeholder:text-slate-500 focus:outline-none focus:border-[#ccff00] transition-colors"
                  />
                </div>

                <div className="flex flex-col gap-2">
                  <label htmlFor="contact-service" className="text-xs font-mono font-medium text-slate-300">
                    Service Required
                  </label>
                  <select
                    id="contact-service"
                    value={formData.serviceType}
                    onChange={(e) => setFormData({ ...formData, serviceType: e.target.value })}
                    className="w-full h-11 px-3.5 rounded-lg bg-[#111720] border border-[#222d3e] text-white text-sm focus:outline-none focus:border-[#ccff00] transition-colors"
                  >
                    <option value="Frontend Development">Custom Frontend Development</option>
                    <option value="Figma to Code">Figma to Pixel-Perfect UI</option>
                    <option value="Facebook & Instagram Ads Management">Facebook & Instagram Ads Management</option>
                    <option value="Google Ads ">Google Ads </option>
                  </select>
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <label htmlFor="contact-message" className="text-xs font-mono font-medium text-slate-300">
                  Project Overview & Requirements *
                </label>
                <textarea
                  id="contact-message"
                  required
                  rows={5}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Tell me briefly about your business, website requirements, goals or budget..."
                  className="w-full px-3.5 py-3 rounded-lg bg-[#111720] border border-[#222d3e] text-white text-sm placeholder:text-slate-500 focus:outline-none focus:border-[#ccff00] transition-colors resize-none"
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                id="contact-submit-btn"
                className="mt-1 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#ccff00] px-5 py-3.5 text-sm font-extrabold uppercase tracking-[0.12em] text-black transition-opacity hover:opacity-90 disabled:opacity-60"
              >
                {isSubmitting ? (
                  <span>SENDING INQUIRY...</span>
                ) : (
                  <>
                    <span>Send Enquiry</span>
                    <Send className="w-4 h-4" />
                  </>
                )}
              </button>
            </form>
          )}
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-center gap-3 text-[11px] font-mono text-slate-400 text-center">
        <span className="flex items-center gap-1.5">
          <ShieldCheck className="w-3.5 h-3.5 text-[#ccff00]" />
          <span>NDA Protected</span>
        </span>
        <span className="text-slate-600">•</span>
        <span>Direct Developer Contact</span>
        <span className="text-slate-600">•</span>
        <span>15+ Yrs Experience</span>
      </div>
    </div>
  );
};
