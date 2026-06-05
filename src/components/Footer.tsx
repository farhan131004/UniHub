"use client";

import {
  Shirt,
  Mail,
  Phone,
  MapPin,
  Twitter,
  Linkedin,
  Instagram,
  Facebook,
  ArrowRight,
} from "lucide-react";

const services = [
  "School Uniforms",
  "College Uniforms",
  "Corporate Uniforms",
  "Hospital Uniforms",
  "Hotel Uniforms",
  "Industrial Workwear",
  "Sports Uniforms",
  "Event Uniforms",
];

const company = [
  { label: "About Us", href: "#" },
  { label: "How It Works", href: "#how-it-works" },
  { label: "Catalogue", href: "#catalogue" },
  { label: "Customization", href: "#" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "FAQ", href: "#faq" },
];

const social = [
  { icon: Twitter, href: "#", label: "Twitter" },
  { icon: Linkedin, href: "#", label: "LinkedIn" },
  { icon: Instagram, href: "#", label: "Instagram" },
  { icon: Facebook, href: "#", label: "Facebook" },
];

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-950 text-slate-300">
      {/* Main footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Column 1: Company */}
          <div className="lg:col-span-1">
            <a href="#" className="flex items-center gap-2.5 mb-5">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-blue-600 to-blue-800 flex items-center justify-center shadow-md">
                <Shirt size={17} className="text-white" />
              </div>
              <span className="font-bold text-xl text-white tracking-tight">
                Uni<span className="text-blue-400">Hub</span>
              </span>
            </a>
            <p className="text-slate-400 text-sm leading-7 mb-6">
              Premium uniform solutions for schools, colleges, corporates,
              hospitals, and hospitality institutions. Quality you can trust,
              delivered at scale.
            </p>
            <div className="flex gap-2.5">
              {social.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  aria-label={s.label}
                  className="w-9 h-9 rounded-lg bg-white/6 hover:bg-blue-600 flex items-center justify-center transition-colors text-slate-400 hover:text-white"
                >
                  <s.icon size={16} />
                </a>
              ))}
            </div>
          </div>

          {/* Column 2: Services */}
          <div>
            <h3 className="font-bold text-white text-sm uppercase tracking-wider mb-5">
              Services
            </h3>
            <ul className="space-y-2.5">
              {services.map((s) => (
                <li key={s}>
                  <a
                    href="#categories"
                    className="text-slate-400 hover:text-white text-sm transition-colors hover:translate-x-1 inline-flex items-center gap-1.5 group"
                  >
                    <span className="w-1 h-1 rounded-full bg-blue-600 group-hover:bg-blue-400 transition-colors" />
                    {s}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Company */}
          <div>
            <h3 className="font-bold text-white text-sm uppercase tracking-wider mb-5">
              Company
            </h3>
            <ul className="space-y-2.5">
              {company.map((c) => (
                <li key={c.label}>
                  <a
                    href={c.href}
                    className="text-slate-400 hover:text-white text-sm transition-colors inline-flex items-center gap-1.5 group"
                  >
                    <span className="w-1 h-1 rounded-full bg-slate-700 group-hover:bg-blue-400 transition-colors" />
                    {c.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact */}
          <div>
            <h3 className="font-bold text-white text-sm uppercase tracking-wider mb-5">
              Contact
            </h3>
            <ul className="space-y-4 mb-7">
              <li className="flex items-start gap-3">
                <Mail size={16} className="text-blue-400 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-slate-400 text-xs uppercase tracking-wide mb-0.5">Email</p>
                  <a
                    href="mailto:hello@unihub.in"
                    className="text-white text-sm hover:text-blue-400 transition-colors"
                  >
                    hello@unihub.in
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Phone size={16} className="text-blue-400 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-slate-400 text-xs uppercase tracking-wide mb-0.5">Phone</p>
                  <a
                    href="tel:+911800000000"
                    className="text-white text-sm hover:text-blue-400 transition-colors"
                  >
                    +91 1800 000 0000
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <MapPin size={16} className="text-blue-400 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-slate-400 text-xs uppercase tracking-wide mb-0.5">Office</p>
                  <p className="text-white text-sm">New Delhi, India</p>
                </div>
              </li>
            </ul>

            {/* Newsletter */}
            <div>
              <p className="text-slate-400 text-xs mb-2.5">
                Get catalogue updates:
              </p>
              <form
                onSubmit={(e) => e.preventDefault()}
                className="flex gap-2"
              >
                <input
                  type="email"
                  placeholder="your@email.com"
                  className="flex-1 px-3 py-2 bg-white/8 border border-white/10 rounded-lg text-white text-xs placeholder-slate-600 focus:outline-none focus:border-blue-500 transition-colors"
                />
                <button
                  type="submit"
                  className="px-3 py-2 bg-blue-600 hover:bg-blue-700 rounded-lg text-white transition-colors flex-shrink-0"
                  aria-label="Subscribe"
                >
                  <ArrowRight size={14} />
                </button>
              </form>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-white/6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-slate-600 text-xs">
            © {currentYear} UniHub. All rights reserved.
          </p>
          <div className="flex gap-6">
            {["Privacy Policy", "Terms of Service", "Cookie Policy"].map(
              (link) => (
                <a
                  key={link}
                  href="#"
                  className="text-slate-600 hover:text-slate-400 text-xs transition-colors"
                >
                  {link}
                </a>
              )
            )}
          </div>
        </div>
      </div>
    </footer>
  );
}
