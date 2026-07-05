import { motion } from "framer-motion";
import { MapPin, Phone, Mail, ArrowRight, Linkedin } from "lucide-react";
import { Link } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { getSiteContent, SiteContent } from "@/pages/api";

export const Footer = () => {
  const { data: siteContent } = useQuery<SiteContent>({
    queryKey: ["siteContent"],
    queryFn: getSiteContent,
  });

  const f = siteContent?.footer;
  const logo = f?.logo ?? "/ogl-logo.png";
  const tagline = f?.tagline ?? "One Global Logistics LLC is a multinational logistics company headquartered in the UAE, offering end-to-end supply chain solutions across air, sea, and land.";
  const linkedinUrl = f?.linkedinUrl ?? "https://www.linkedin.com/company/one-glogal-logistics-llc/";
  const address = f?.address ?? "One Global Logistics LLC, Office #509, Al Nazar Plaza, Oud Metha, Dubai, UAE.";
  const email = f?.email ?? "info@onegloballogistics.co";
  const phone = f?.phone ?? "+971 0563440073";
  const copyright = (f?.copyright ?? "© {year} One Global Logistics. All Rights Reserved.").replace("{year}", String(new Date().getFullYear()));

  const defaultFooterLinks = [
    { label: "Home", path: "/" },
    { label: "About", path: "/about" },
    { label: "Services", path: "/services" },
    { label: "Contact Us", path: "/contact" },
    { label: "Terms of Use", path: "/terms" },
    { label: "Privacy Policy", path: "/privacy" },
  ];
  const navLinks = Array.isArray(f?.navLinks) && f.navLinks.length > 0 ? f.navLinks : defaultFooterLinks;

  const fadeUp = { hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6 } } };

  return (
    <footer className="pt-16 pb-8 bg-gradient-to-b from-white to-gray-100">
      <div className="container mx-auto px-4">
        <div className="h-1 bg-gradient-to-r from-brand-navy via-brand-gold to-brand-navy rounded-full mb-8" />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Col 1: Logo + tagline */}
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}>
            <div className="mb-4">
              <img src={logo} alt="One Global Logistics" className="h-16 w-auto object-contain" loading="lazy" />
            </div>
            <p className="text-sm text-gray-600 max-w-xs">{tagline}</p>
            <div className="flex space-x-3 mt-4">
              {linkedinUrl && (
                <motion.a href={linkedinUrl} target="_blank" rel="noopener noreferrer"
                  className="bg-brand-navy text-white p-2 rounded-full hover:bg-brand-gold transition"
                  whileHover={{ y: -3, scale: 1.1 }} whileTap={{ scale: 0.95 }}>
                  <Linkedin size={18} />
                </motion.a>
              )}
            </div>
          </motion.div>

          {/* Col 2: Navigation */}
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} transition={{ delay: 0.15 }}>
            <h3 className="font-bold text-lg text-brand-navy mb-4">Navigation</h3>
            <div className="flex flex-col gap-2">
              {navLinks.map((link, i) => (
                <Link key={i} to={link.path}
                  className="text-gray-600 hover:text-brand-gold transition flex items-center gap-2 text-sm">
                  <ArrowRight size={14} className="text-brand-gold shrink-0" />
                  {link.label}
                </Link>
              ))}
            </div>
          </motion.div>

          {/* Col 3: Contact */}
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} transition={{ delay: 0.3 }}>
            <h3 className="font-bold text-lg text-brand-navy mb-4">Contact Us</h3>
            <div className="space-y-3 text-sm text-gray-600">
              {address && (
                <div className="flex items-start gap-2">
                  <MapPin size={16} className="text-brand-gold mt-0.5 shrink-0" />
                  <p>{address}</p>
                </div>
              )}
              {phone && (
                <div className="flex items-center gap-2">
                  <Phone size={16} className="text-brand-gold shrink-0" />
                  <a href={`tel:${phone}`} className="hover:text-brand-gold transition">{phone}</a>
                </div>
              )}
              {email && (
                <div className="flex items-center gap-2">
                  <Mail size={16} className="text-brand-gold shrink-0" />
                  <a href={`mailto:${email}`} className="hover:text-brand-gold transition">{email}</a>
                </div>
              )}
            </div>
          </motion.div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-gray-200 mt-10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-sm text-gray-500">
          <span>{copyright}</span>
          <div className="flex gap-4">
            <Link to="/terms" className="hover:text-brand-gold transition">Terms of Use</Link>
            <Link to="/privacy" className="hover:text-brand-gold transition">Privacy Policy</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
