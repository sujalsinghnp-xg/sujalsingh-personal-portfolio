import { Github, Linkedin, Mail, MessageCircle, Heart } from 'lucide-react';

const socialLinks = [
  { icon: Github, href: 'https://github.com/sujalsinghnp-xg', label: 'GitHub' },
  { icon: Linkedin, href: 'https://linkedin.com/in/sujal-singh2066', label: 'LinkedIn' },
  { icon: MessageCircle, href: 'https://wa.me/9779712058675', label: 'WhatsApp' },
  { icon: Mail, href: 'mailto:sujalsingh.doe2066@gmail.com', label: 'Email' },
];

export default function Footer() {
  return (
    <footer className="bg-[#1d1d1d] border-t border-white/5 py-16 px-6 lg:px-12">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="text-center md:text-left">
            <h3 className="font-display text-2xl font-bold tracking-tighter text-[#fcfcfc]">
              SS<span className="text-[#ff4b1f]">.</span>
            </h3>
            <p className="font-mono-label text-xs text-[#fcfcfc]/50 mt-2">
              Building the future through AI, software, and innovation.
            </p>
            <p className="font-mono-label text-xs text-[#ff4b1f]/70 mt-1 uppercase tracking-wider">
              Learn. Build. Innovate.
            </p>
          </div>

          <div className="flex items-center gap-4">
            {socialLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-[#fcfcfc]/60 hover:text-[#ff4b1f] hover:border-[#ff4b1f]/30 transition-all"
                aria-label={link.label}
              >
                <link.icon size={18} />
              </a>
            ))}
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="font-mono-label text-xs text-[#fcfcfc]/40">
            &copy; {new Date().getFullYear()} Sujal Singh. All Rights Reserved.
          </p>
          <p className="font-mono-label text-xs text-[#fcfcfc]/40 flex items-center gap-1">
            Made with <Heart size={12} className="text-[#ff4b1f]" /> and curiosity
          </p>
        </div>
      </div>
    </footer>
  );
}
