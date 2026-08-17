import React, { useState, useEffect } from 'react';
import { X, Rocket, Check, Sparkles, Clock, Calendar, DollarSign } from 'lucide-react';
import confetti from 'canvas-confetti';
import { Service } from '../types';
import { PERSONAL_INFO } from '../data/portfolioData';
import { EMAILJS_CONFIG, getEmailJsMissingKeys, sendEmailJs } from '../lib/email';

interface StartProjectModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialService?: Service | null;
}

const isValidPhoneNumber = (value: string) => {
  const digitsOnly = value.replace(/\D/g, '');
  return digitsOnly.length === 10;
};

export const StartProjectModal: React.FC<StartProjectModalProps> = ({
  isOpen,
  onClose,
  initialService
}) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [phoneError, setPhoneError] = useState('');
  const [selectedServices, setSelectedServices] = useState<string[]>([]);
  const [message, setMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (initialService) {
      setSelectedServices([initialService.title]);
    }
  }, [initialService]);

  if (!isOpen) return null;

  const toggleService = (srv: string) => {
    if (selectedServices.includes(srv)) {
      setSelectedServices(selectedServices.filter((s) => s !== srv));
    } else {
      setSelectedServices([...selectedServices, srv]);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email) return;

    if (!isValidPhoneNumber(phone)) {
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
      await sendEmailJs(EMAILJS_CONFIG.projectTemplateId, {
        name,
        email,
        phone,
        service: selectedServices.join(', ') || 'General inquiry',
        message,
        reply_to: email,
        to_email: PERSONAL_INFO.email,
      });

      if (EMAILJS_CONFIG.autoReplyTemplateId) {
        await sendEmailJs(EMAILJS_CONFIG.autoReplyTemplateId, {
          name,
          email,
          phone,
          service: selectedServices.join(', ') || 'General inquiry',
          message,
          to_email: email,
        });
      }

      setSubmitted(true);
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#ccff00', '#ffffff', '#38bdf8']
      });
    } catch (error) {
      console.error('EmailJS project send failed:', error);
      alert('Failed to send project brief. Please email me directly at sawantmangesh3@gmail.com');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setSubmitted(false);
    setName('');
    setEmail('');
    setPhone('');
    setMessage('');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-200">
      <div className="relative w-full max-w-lg max-h-[90vh] overflow-y-auto rounded-2xl bg-[#0b1016] border border-[#1e2a3b] shadow-2xl p-6 text-slate-100 flex flex-col gap-5">
        {/* Close Button */}
        <button
          id="close-start-project-modal"
          onClick={onClose}
          className="absolute top-5 right-5 w-8 h-8 rounded-full bg-[#141b24] hover:bg-[#202b3a] text-slate-400 hover:text-white flex items-center justify-center transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        {submitted ? (
          <div className="py-10 flex flex-col items-center justify-center text-center gap-4">
            <div className="w-16 h-16 rounded-full bg-[#152914] border border-[#234e22] text-[#ccff00] flex items-center justify-center">
              <Check className="w-8 h-8 stroke-[3]" />
            </div>
            <h3 className="text-2xl font-extrabold text-white">
              Project Brief Received!
            </h3>
            <p className="text-slate-300 text-sm max-w-sm leading-relaxed">
              Thank you, <strong className="text-white">{name}</strong>! I'll review your project requirements and email you back at <strong className="text-[#ccff00]">{email}</strong> within a few hours.
            </p>
            <button
              onClick={handleReset}
              className="mt-4 px-6 py-2.5 rounded-lg bg-[#ccff00] text-black font-extrabold text-xs uppercase tracking-wider cursor-pointer"
            >
              Done & Close
            </button>
          </div>
        ) : (
          <>
            <div>
              <div className="flex items-center gap-2 text-xs font-mono text-[#ccff00] font-bold uppercase tracking-wider">
                <Rocket className="w-4 h-4" />
                <span>Start A New Project</span>
              </div>
              <h2 className="text-2xl font-extrabold text-white tracking-tight mt-1">
                Let's discuss your scope
              </h2>
              <p className="text-slate-300 text-xs mt-1">
                Tell me about your product requirements and desired timeline.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              {/* Name & Email */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="flex flex-col gap-1">
                  <label className="text-xs font-mono text-slate-300">Name *</label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your Name"
                    className="px-3 py-2 rounded-lg bg-[#111720] border border-[#202c3d] text-white text-xs focus:outline-none focus:border-[#ccff00]"
                  />
                </div>
                <div className="flex flex-col gap-1">
                  <label className="text-xs font-mono text-slate-300">Email *</label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@company.com"
                    className="px-3 py-2 rounded-lg bg-[#111720] border border-[#202c3d] text-white text-xs focus:outline-none focus:border-[#ccff00]"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-1">
                <label className="text-xs font-mono text-slate-300">Contact Number *</label>
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => {
                    const sanitized = e.target.value.replace(/[^\d+()\-\s]/g, '');
                    const digitsOnly = sanitized.replace(/\D/g, '');
                    const limited = digitsOnly.slice(0, 10);
                    const formatted = limited.length > 0 ? limited.replace(/(\d{5})(\d{5})/, '$1 $2') : '';

                    setPhone(formatted);

                    if (formatted && !isValidPhoneNumber(formatted)) {
                      setPhoneError('Please enter a valid 10-digit mobile number.');
                    } else {
                      setPhoneError('');
                    }
                  }}
                  placeholder="9876543210"
                  maxLength={11}
                  aria-invalid={Boolean(phoneError)}
                  className="px-3 py-2 rounded-lg bg-[#111720] border border-[#202c3d] text-white text-xs focus:outline-none focus:border-[#ccff00]"
                />
                {phoneError && (
                  <span className="text-[10px] font-mono text-red-400">{phoneError}</span>
                )}
              </div>

              {/* Service Types */}
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-mono text-slate-300">Service Needed</label>
                <select
                  value={selectedServices[0] || ''}
                  onChange={(e) => setSelectedServices(e.target.value ? [e.target.value] : [])}
                  className="px-3 py-2 rounded-lg bg-[#111720] border border-[#202c3d] text-white text-xs focus:outline-none focus:border-[#ccff00]"
                >
                  <option value="">Select a service</option>
                  <option value="Custom Frontend (React/Next)">Custom Frontend (React/Next)</option>
                  <option value="Figma to Pixel-Perfect Code">Figma to Pixel-Perfect Code</option>
                  <option value="Performance Optimization">Performance Optimization</option>
                  <option value="Design System / Tokens">Design System / Tokens</option>
                  <option value="API & State Integration">API & State Integration</option>
                </select>
              </div>

              {/* Message */}
              <div className="flex flex-col gap-1">
                <label className="text-xs font-mono text-slate-300">Project Details</label>
                <textarea
                  rows={3}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share links to Figma, specifications, or main objectives..."
                  className="px-3 py-2 rounded-lg bg-[#111720] border border-[#202c3d] text-white text-xs focus:outline-none focus:border-[#ccff00] resize-none"
                />
              </div>

              {/* Submit */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full mt-2 py-3.5 px-6 rounded-lg bg-[#ccff00] hover:bg-[#b8e600] active:scale-[0.99] text-black font-extrabold text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-all cursor-pointer shadow-[0_0_20px_-6px_rgba(204,255,0,0.3)] disabled:opacity-50"
              >
                {isSubmitting ? (
                  <span>TRANSMITTING...</span>
                ) : (
                  <>
                    <span>SUBMIT PROJECT BRIEF</span>
                    <Rocket className="w-4 h-4" />
                  </>
                )}
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
};
