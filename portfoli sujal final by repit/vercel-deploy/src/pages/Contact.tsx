import { useState, useEffect, useRef } from 'react';
import { Mail, MessageCircle, Github, Linkedin, Send, MapPin, CheckCircle } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const contactMethods = [
  {
    icon: Mail,
    label: 'Email',
    value: 'sujalsingh.doe2066@gmail.com',
    href: 'mailto:sujalsingh.doe2066@gmail.com',
    color: '#ff4b1f',
  },
  {
    icon: MessageCircle,
    label: 'WhatsApp',
    value: '+977 9712058675',
    href: 'https://wa.me/9779712058675?text=Hi%20Sujal!%20I%20saw%20your%20portfolio%20and%20wanted%20to%20connect.',
    color: '#25D366',
  },
  {
    icon: Github,
    label: 'GitHub',
    value: 'github.com/sujalsinghnp-xg',
    href: 'https://github.com/sujalsinghnp-xg',
    color: '#fcfcfc',
  },
  {
    icon: Linkedin,
    label: 'LinkedIn',
    value: 'linkedin.com/in/sujal-singh2066',
    href: 'https://linkedin.com/in/sujal-singh2066',
    color: '#0A66C2',
  },
  {
    icon: MapPin,
    label: 'Location',
    value: 'Kathmandu, Nepal',
    href: null,
    color: '#ff9068',
  },
];

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: '', email: '', subject: '', message: '' });
    }, 3000);
  };

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.contact-reveal',
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          stagger: 0.1,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 70%',
          },
        }
      );
    });
    return () => ctx.revert();
  }, []);

  return (
    <main ref={sectionRef} className="bg-[#1d1d1d] min-h-screen pt-24">
      <section className="px-6 lg:px-12 py-16 lg:py-24">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="contact-reveal mb-16">
            <span className="font-mono-label text-sm text-[#ff4b1f] uppercase tracking-widest">
              Get In Touch
            </span>
            <h1 className="font-display text-[clamp(2.5rem,6vw,5rem)] font-bold leading-none tracking-tighter text-[#fcfcfc] mt-4">
              LET'S{' '}
              <span className="gradient-text">CONNECT.</span>
            </h1>
            <p className="mt-4 text-[#fcfcfc]/60 max-w-2xl">
              Whether you want to collaborate on an AI project, discuss a SaaS idea, or just say
              hello — I am always excited to connect with fellow builders.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
            {/* Contact Form */}
            <div className="contact-reveal">
              <div className="bg-[#fcfcfc] p-8 lg:p-10">
                <h2 className="font-display text-2xl font-bold text-[#1d1d1d] mb-6">
                  Send a Message
                </h2>

                {submitted ? (
                  <div className="flex flex-col items-center justify-center py-12 text-center">
                    <CheckCircle size={48} className="text-green-500 mb-4" />
                    <h3 className="font-display text-xl font-semibold text-[#1d1d1d]">
                      Message Sent!
                    </h3>
                    <p className="text-[#1d1d1d]/60 mt-2">
                      Thank you for reaching out. I will get back to you soon.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="grid sm:grid-cols-2 gap-5">
                      <div>
                        <label className="font-mono-label text-xs uppercase tracking-wider text-[#1d1d1d]/60 mb-2 block">
                          Name
                        </label>
                        <input
                          type="text"
                          required
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          className="w-full px-4 py-3 bg-[#e4e4e4] border border-[#1d1d1d]/10 text-[#1d1d1d] font-mono-label text-sm placeholder:text-[#1d1d1d]/30 focus:outline-none focus:border-[#ff4b1f] transition-colors"
                          placeholder="Your name"
                        />
                      </div>
                      <div>
                        <label className="font-mono-label text-xs uppercase tracking-wider text-[#1d1d1d]/60 mb-2 block">
                          Email
                        </label>
                        <input
                          type="email"
                          required
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          className="w-full px-4 py-3 bg-[#e4e4e4] border border-[#1d1d1d]/10 text-[#1d1d1d] font-mono-label text-sm placeholder:text-[#1d1d1d]/30 focus:outline-none focus:border-[#ff4b1f] transition-colors"
                          placeholder="your@email.com"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="font-mono-label text-xs uppercase tracking-wider text-[#1d1d1d]/60 mb-2 block">
                        Subject
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.subject}
                        onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                        className="w-full px-4 py-3 bg-[#e4e4e4] border border-[#1d1d1d]/10 text-[#1d1d1d] font-mono-label text-sm placeholder:text-[#1d1d1d]/30 focus:outline-none focus:border-[#ff4b1f] transition-colors"
                        placeholder="What is this about?"
                      />
                    </div>
                    <div>
                      <label className="font-mono-label text-xs uppercase tracking-wider text-[#1d1d1d]/60 mb-2 block">
                        Message
                      </label>
                      <textarea
                        required
                        rows={5}
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        className="w-full px-4 py-3 bg-[#e4e4e4] border border-[#1d1d1d]/10 text-[#1d1d1d] font-mono-label text-sm placeholder:text-[#1d1d1d]/30 focus:outline-none focus:border-[#ff4b1f] transition-colors resize-none"
                        placeholder="Tell me about your project, idea, or just say hi..."
                      />
                    </div>
                    <button
                      type="submit"
                      className="w-full inline-flex items-center justify-center gap-2 px-6 py-4 bg-[#1d1d1d] text-[#fcfcfc] font-mono-label text-sm uppercase tracking-wider hover:bg-[#ff4b1f] transition-colors duration-300"
                    >
                      <Send size={16} />
                      Send Message
                    </button>
                  </form>
                )}
              </div>
            </div>

            {/* Contact Info */}
            <div className="space-y-6">
              <div className="contact-reveal">
                <h2 className="font-display text-2xl font-bold text-[#fcfcfc] mb-6">
                  Direct Contact
                </h2>
                <div className="grid sm:grid-cols-2 gap-4">
                  {contactMethods.map((method) => (
                    <a
                      key={method.label}
                      href={method.href || undefined}
                      target={method.href?.startsWith('http') ? '_blank' : undefined}
                      rel={method.href?.startsWith('http') ? 'noopener noreferrer' : undefined}
                      className={`group flex items-center gap-4 p-4 bg-white/5 border border-white/5 hover:border-white/20 transition-all duration-300 ${!method.href ? 'cursor-default' : ''}`}
                    >
                      <div
                        className="w-10 h-10 flex items-center justify-center"
                        style={{ backgroundColor: `${method.color}15` }}
                      >
                        <method.icon size={18} style={{ color: method.color }} />
                      </div>
                      <div className="min-w-0">
                        <p className="font-mono-label text-[10px] uppercase tracking-wider text-[#fcfcfc]/40">
                          {method.label}
                        </p>
                        <p className="text-sm text-[#fcfcfc]/80 truncate group-hover:text-[#ff4b1f] transition-colors">
                          {method.value}
                        </p>
                      </div>
                    </a>
                  ))}
                </div>
              </div>

              {/* Quick WhatsApp CTA */}
              <div className="contact-reveal p-6 bg-[#25D366]/10 border border-[#25D366]/20">
                <div className="flex items-center gap-3 mb-3">
                  <MessageCircle size={24} className="text-[#25D366]" />
                  <h3 className="font-display text-lg font-semibold text-[#fcfcfc]">
                    Prefer WhatsApp?
                  </h3>
                </div>
                <p className="text-sm text-[#fcfcfc]/60 mb-4">
                  I respond fastest on WhatsApp. Click below to start a conversation directly.
                </p>
                <a
                  href="https://wa.me/9779712058675?text=Hi%20Sujal!%20I%20saw%20your%20portfolio%20and%20wanted%20to%20connect."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-[#25D366] text-white font-mono-label text-sm uppercase tracking-wider hover:bg-[#128C7E] transition-colors"
                >
                  <MessageCircle size={16} />
                  Chat on WhatsApp
                </a>
              </div>

              {/* Availability */}
              <div className="contact-reveal p-6 bg-white/5 border border-white/5">
                <div className="flex items-center gap-3 mb-3">
                  <MapPin size={20} className="text-[#ff4b1f]" />
                  <h3 className="font-display text-lg font-semibold text-[#fcfcfc]">
                    Current Availability
                  </h3>
                </div>
                <p className="text-sm text-[#fcfcfc]/60">
                  I am open to collaboration, freelance projects, and interesting AI/SaaS
                  opportunities. Based in Kathmandu, Nepal. Working remotely worldwide.
                </p>
                <div className="mt-4 flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                  <span className="font-mono-label text-xs text-green-400 uppercase tracking-wider">
                    Open to collaboration
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
