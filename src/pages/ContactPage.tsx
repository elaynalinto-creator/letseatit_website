import React, { useState } from 'react';
import { CheckCircle2, Clock, Mail, MapPin, Phone } from 'lucide-react';
import { useStore } from '../context/StoreContext';

interface ContactErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

export function ContactPage() {
  const { showToast } = useStore();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('Order question');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<ContactErrors>({});
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const next: ContactErrors = {};
    if (name.trim().length < 2) next.name = 'Please enter your name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (message.trim().length < 10) {
      next.message = 'Please share a brief message (at least 10 characters).';
    }

    if (Object.keys(next).length > 0) {
      setErrors(next);
      return;
    }

    setErrors({});
    setSubmitted(true);
    showToast('Demo message received', 'success');
  };

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 md:py-16">
      <div className="max-w-2xl">
        <p className="text-xs font-medium tracking-wide text-[#C24E1E]">Support</p>
        <h1 className="mt-2 font-display text-4xl font-medium tracking-tight text-[#1F1D1B]">
          Contact Us
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-[#5C5750] sm:text-base">
          Have feedback about a menu, cancellation policy, or this demo storefront? Send us a note
          below. Messages are handled locally in this demo—nothing is emailed externally.
        </p>
      </div>

      <div className="mt-10 grid items-start gap-8 lg:grid-cols-12">
        <div className="space-y-6 lg:col-span-5">
          <div className="rounded-2xl border border-[#E5DFD5] bg-white p-6 space-y-5 text-sm">
            <div className="flex items-start gap-3">
              <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#C24E1E]" aria-hidden="true" />
              <div>
                <p className="font-semibold text-[#1F1D1B]">Email</p>
                <p className="mt-0.5 text-[#5C5750]">hello@letseatit-demo.example</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#C24E1E]" aria-hidden="true" />
              <div>
                <p className="font-semibold text-[#1F1D1B]">Demo Support Line</p>
                <p className="mt-0.5 text-[#5C5750] tabular-nums">+91 80 0000 0000</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#C24E1E]" aria-hidden="true" />
              <div>
                <p className="font-semibold text-[#1F1D1B]">Hours</p>
                <p className="mt-0.5 text-[#5C5750]">Daily, 9:00 AM – 11:00 PM IST</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#C24E1E]" aria-hidden="true" />
              <div>
                <p className="font-semibold text-[#1F1D1B]">Demo Kitchen Studio</p>
                <p className="mt-0.5 text-[#5C5750]">12th Main Road, Indiranagar, Bengaluru 560038</p>
              </div>
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-[#E5DFD5] bg-white p-6 lg:col-span-7">
          {submitted ? (
            <div className="py-8 text-center">
              <CheckCircle2 className="mx-auto h-10 w-10 text-[#2C6B45]" aria-hidden="true" />
              <h2 className="mt-4 font-display text-2xl font-medium text-[#1F1D1B]">
                Thanks for reaching out
              </h2>
              <p className="mx-auto mt-2 max-w-md text-sm text-[#5C5750]">
                Your message regarding <span className="font-medium text-[#1F1D1B]">{subject}</span>{' '}
                was validated and recorded locally (demo mode—no external message was sent).
              </p>
              <button
                type="button"
                onClick={() => {
                  setName('');
                  setEmail('');
                  setMessage('');
                  setSubmitted(false);
                }}
                className="mt-6 rounded-lg border border-[#D4CBBD] bg-white px-5 py-2.5 text-sm font-medium text-[#1F1D1B] hover:bg-[#F2EEE7]"
              >
                Send another message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-name" className="block text-xs font-semibold text-[#1F1D1B]">
                    Your name <span className="text-[#C24E1E]">*</span>
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      setErrors((p) => ({ ...p, name: undefined }));
                    }}
                    placeholder="Priya Menon"
                    className={`mt-1.5 w-full rounded-lg border bg-[#FAF8F4] px-3.5 py-2.5 text-sm text-[#1F1D1B] placeholder:text-[#8E867B] focus:outline-none ${
                      errors.name ? 'border-[#9F3327]' : 'border-[#D4CBBD] focus:border-[#C24E1E]'
                    }`}
                  />
                  {errors.name && <p className="mt-1 text-xs text-[#9F3327]">{errors.name}</p>}
                </div>

                <div>
                  <label htmlFor="contact-email" className="block text-xs font-semibold text-[#1F1D1B]">
                    Email address <span className="text-[#C24E1E]">*</span>
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      setErrors((p) => ({ ...p, email: undefined }));
                    }}
                    placeholder="priya@example.com"
                    className={`mt-1.5 w-full rounded-lg border bg-[#FAF8F4] px-3.5 py-2.5 text-sm text-[#1F1D1B] placeholder:text-[#8E867B] focus:outline-none ${
                      errors.email ? 'border-[#9F3327]' : 'border-[#D4CBBD] focus:border-[#C24E1E]'
                    }`}
                  />
                  {errors.email && <p className="mt-1 text-xs text-[#9F3327]">{errors.email}</p>}
                </div>
              </div>

              <div>
                <label htmlFor="contact-subject" className="block text-xs font-semibold text-[#1F1D1B]">
                  Topic
                </label>
                <select
                  id="contact-subject"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  className="mt-1.5 w-full rounded-lg border border-[#D4CBBD] bg-[#FAF8F4] px-3.5 py-2.5 text-sm text-[#1F1D1B] focus:border-[#C24E1E] focus:outline-none"
                >
                  <option>Order question</option>
                  <option>Cancellation or refund</option>
                  <option>Menu feedback</option>
                  <option>General inquiry</option>
                </select>
              </div>

              <div>
                <label htmlFor="contact-message" className="block text-xs font-semibold text-[#1F1D1B]">
                  Message <span className="text-[#C24E1E]">*</span>
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  value={message}
                  onChange={(e) => {
                    setMessage(e.target.value);
                    setErrors((p) => ({ ...p, message: undefined }));
                  }}
                  placeholder="How can we help?"
                  className={`mt-1.5 w-full rounded-lg border bg-[#FAF8F4] px-3.5 py-2.5 text-sm text-[#1F1D1B] placeholder:text-[#8E867B] focus:outline-none ${
                    errors.message ? 'border-[#9F3327]' : 'border-[#D4CBBD] focus:border-[#C24E1E]'
                  }`}
                />
                {errors.message && <p className="mt-1 text-xs text-[#9F3327]">{errors.message}</p>}
              </div>

              <button
                type="submit"
                className="rounded-xl bg-[#C24E1E] px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-[#A63F15]"
              >
                Send Message
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
