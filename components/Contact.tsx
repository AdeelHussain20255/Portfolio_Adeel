'use client';

import { useState, useRef } from 'react';

import KineticSection from './KineticSection';
import AnimatedText from './AnimatedText';
import MagneticButton from './MagneticButton';

export default function Contact() {
  const [state, setState] = useState<{ success: boolean; message?: string; error?: string } | null>(null);
  const [isPending, setIsPending] = useState(false);

  const [formValues, setFormValues] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  });

  const [focusedInput, setFocusedInput] = useState<string | null>(null);
  const formRef = useRef<HTMLFormElement>(null);

  const handleFocus = (name: string) => setFocusedInput(name);
  const handleBlur = () => {
    setFocusedInput(null);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormValues((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsPending(true);
    setState(null);
    
    const formData = new FormData(e.currentTarget);
    formData.append('access_key', process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY || '0d51ef70-91b1-4734-adea-e18cb1c8d297');
    
    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        body: formData
      });
      const result = await response.json();
      if (result.success) {
        setState({ success: true, message: 'Message sent successfully!' });
        if (formRef.current) formRef.current.reset();
        setFormValues({ name: '', email: '', phone: '', message: '' });
      } else {
        setState({ success: false, error: result.message || 'Failed to send message.' });
      }
    } catch (err) {
      setState({ success: false, error: 'Something went wrong. Please try again.' });
    } finally {
      setIsPending(false);
    }
  };

  const labelClass = (field: keyof typeof formValues) =>
    `absolute left-4 transition-all duration-300 pointer-events-none font-mono text-xs origin-left ${
      focusedInput === field || formValues[field]
        ? 'top-2.5 text-accent -translate-y-1 scale-85'
        : 'top-1/2 -translate-y-1/2 text-text-muted'
    }`;

  return (
    <KineticSection>
      <section
        id="contact"
        className="relative min-h-screen py-24 md:py-36 px-6 md:px-12 max-w-7xl mx-auto flex flex-col justify-center border-t border-surface-light/35 bg-bg/10"
      >
        {/* Section Header */}
        <div className="mb-16 md:mb-24">
          <span className="text-accent font-mono text-xs md:text-sm tracking-[0.3em] uppercase block mb-3">
            05 / Connection
          </span>
          <h2 className="text-4xl md:text-7xl font-display font-bold text-text-main tracking-tight uppercase">
            <AnimatedText text="CONTACT ME" type="letters" />
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Contact Information */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-10">
            <div className="flex flex-col gap-6">
              <h3 className="text-2xl md:text-3xl font-display font-bold text-text-main">
                Let&apos;s make something amazing together.
              </h3>
              <p className="text-sm md:text-base text-text-muted leading-relaxed max-w-md">
                Have a question, a project proposal, or just want to talk AI? Shoot me a message
                and I&apos;ll get back to you as soon as possible.
              </p>
            </div>

            {/* Direct Details */}
            <div className="flex flex-col gap-6 font-mono text-sm">
              <div className="flex flex-col gap-1">
                <span className="text-text-muted text-xs uppercase tracking-wider">Location</span>
                <span className="text-text-main">Karachi, Pakistan</span>
              </div>
              <div className="flex flex-col gap-1">
                <span className="text-text-muted text-xs uppercase tracking-wider">Email</span>
                <a
                  href="mailto:adeelhussain20255@gmail.com"
                  className="text-text-main hover:text-accent transition-colors duration-200"
                >
                  adeelhussain20255@gmail.com
                </a>
              </div>
              <div className="flex flex-col gap-1">
                <span className="text-text-muted text-xs uppercase tracking-wider">Phone</span>
                <a
                  href="tel:+923174730741"
                  className="text-text-main hover:text-accent transition-colors duration-200"
                >
                  +92 317 4730741
                </a>
              </div>
              <div className="flex flex-col gap-1">
                <span className="text-text-muted text-xs uppercase tracking-wider">Socials</span>
                <div className="flex gap-4">
                  <a
                    href="https://github.com/AdeelHussain20255"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-text-main hover:text-accent transition-colors duration-200"
                  >
                    GitHub
                  </a>
                  <a
                    href="https://www.facebook.com/profile.php?id=100068665982886"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-text-main hover:text-accent transition-colors duration-200"
                  >
                    Facebook
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Form Side */}
          <div className="lg:col-span-7">
            <form
              ref={formRef}
              onSubmit={handleSubmit}
              className="flex flex-col gap-6 bg-surface/50 border border-surface-light p-6 md:p-10 rounded-2xl backdrop-blur-sm shadow-[0_4px_30px_rgba(0,0,0,0.4)]"
            >
              {/* Name Input */}
              <div className="relative border border-surface-light hover:border-surface-light/80 focus-within:border-accent! rounded-lg pt-6 pb-2 px-4 transition-all duration-300">
                <label className={labelClass('name')}>Name *</label>
                <input
                  type="text"
                  name="name"
                  required
                  value={formValues.name}
                  onChange={handleChange}
                  onFocus={() => handleFocus('name')}
                  onBlur={handleBlur}
                  className="w-full bg-transparent border-none outline-none text-text-main text-sm font-sans focus:ring-0 p-0"
                />
              </div>

              {/* Email Input */}
              <div className="relative border border-surface-light hover:border-surface-light/80 focus-within:border-accent! rounded-lg pt-6 pb-2 px-4 transition-all duration-300">
                <label className={labelClass('email')}>Email Address *</label>
                <input
                  type="email"
                  name="email"
                  required
                  value={formValues.email}
                  onChange={handleChange}
                  onFocus={() => handleFocus('email')}
                  onBlur={handleBlur}
                  className="w-full bg-transparent border-none outline-none text-text-main text-sm font-sans focus:ring-0 p-0"
                />
              </div>

              {/* Phone Input */}
              <div className="relative border border-surface-light hover:border-surface-light/80 focus-within:border-accent! rounded-lg pt-6 pb-2 px-4 transition-all duration-300">
                <label className={labelClass('phone')}>Phone Number</label>
                <input
                  type="tel"
                  name="phone"
                  value={formValues.phone}
                  onChange={handleChange}
                  onFocus={() => handleFocus('phone')}
                  onBlur={handleBlur}
                  className="w-full bg-transparent border-none outline-none text-text-main text-sm font-sans focus:ring-0 p-0"
                />
              </div>

              {/* Message Input */}
              <div className="relative border border-surface-light hover:border-surface-light/80 focus-within:border-accent! rounded-lg pt-6 pb-2 px-4 transition-all duration-300">
                <label
                  className={`absolute left-4 transition-all duration-300 pointer-events-none font-mono text-xs origin-left ${
                    focusedInput === 'message' || formValues.message
                      ? 'top-2.5 text-accent -translate-y-1 scale-85'
                      : 'top-4 text-text-muted'
                  }`}
                >
                  Message *
                </label>
                <textarea
                  name="message"
                  required
                  rows={4}
                  value={formValues.message}
                  onChange={handleChange}
                  onFocus={() => handleFocus('message')}
                  onBlur={handleBlur}
                  className="w-full bg-transparent border-none outline-none text-text-main text-sm font-sans focus:ring-0 p-0 resize-none pt-1"
                />
              </div>

              {/* Submit Button & Response States */}
              <div className="flex flex-col gap-4 items-start mt-2">
                <MagneticButton>
                  <button
                    type="submit"
                    disabled={isPending}
                    className="px-8 py-3 bg-accent hover:bg-accent/90 disabled:bg-surface-light text-text-main font-semibold tracking-wider uppercase rounded-full transition-all duration-300 shadow-[0_0_20px_rgba(247,78,9,0.2)] disabled:shadow-none border border-accent/20 cursor-pointer"
                  >
                    {isPending ? 'Sending...' : 'Send Message'}
                  </button>
                </MagneticButton>

                {state?.success && (
                  <p className="text-emerald-500 font-mono text-xs">{state.message}</p>
                )}
                {state && !state.success && (
                  <p className="text-red-500 font-mono text-xs">{state.error}</p>
                )}
              </div>
            </form>
          </div>
        </div>
      </section>
    </KineticSection>
  );
}
