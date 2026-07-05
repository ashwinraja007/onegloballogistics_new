import React, { useState } from 'react';
import { Link } from "react-router-dom";
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { motion } from 'framer-motion';
import { Lock, ChevronRight, Calendar, ArrowRight, ShieldCheck } from 'lucide-react';
import { useQuery } from "@tanstack/react-query";
import { getSiteContent, SiteContent } from "@/pages/api";

const PrivacyPolicyPage: React.FC = () => {
  const [activeSection, setActiveSection] = useState<number | null>(null);

  const { data: siteContent } = useQuery<SiteContent>({
    queryKey: ["siteContent"],
    queryFn: getSiteContent,
  });

  const content = siteContent?.privacy;
  const heroTitle = content?.hero?.title ?? "Privacy Policy";
  const heroSubtitle = content?.hero?.subtitle ?? "We are committed to protecting your privacy and ensuring transparent data practices.";
  const lastUpdated = content?.hero?.lastUpdated ?? "June 20, 2025";
  const intro = content?.intro ?? "";
  const sections: { title: string; content: string }[] = content?.sections ?? [];

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      {/* Hero Banner */}
      <div className="relative bg-gradient-to-br from-[#0a1f44] via-brand-navy to-[#1e3a6e] pt-24 pb-16 overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 right-10 w-72 h-72 rounded-full bg-brand-gold blur-3xl" />
          <div className="absolute bottom-0 left-0 w-80 h-80 rounded-full bg-blue-300 blur-3xl" />
        </div>
        <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-brand-gold/20 backdrop-blur mb-6">
              <Lock className="h-8 w-8 text-brand-gold" />
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">{heroTitle}</h1>
            <p className="text-white/70 text-lg max-w-2xl mx-auto mb-6">{heroSubtitle}</p>
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur rounded-full px-4 py-2 text-white/80 text-sm">
              <Calendar className="h-4 w-4" />
              Last updated: {lastUpdated}
            </div>
          </motion.div>
        </div>
      </div>

      <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 -mt-6">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">

          {/* Sidebar TOC */}
          <div className="lg:col-span-1">
            <div className="sticky top-24">
              <div className="bg-white rounded-2xl shadow-sm border p-4">
                <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">Contents</h3>
                <nav className="space-y-1">
                  {sections.map((section, i) => (
                    <button
                      key={i}
                      onClick={() => {
                        setActiveSection(i);
                        const el = document.getElementById(`section-${i}`);
                        if (el) {
                          const top = el.getBoundingClientRect().top + window.scrollY - 96;
                          window.scrollTo({ top, behavior: 'smooth' });
                        }
                      }}
                      className={`w-full text-left text-xs py-1.5 px-2 rounded-lg transition-colors flex items-center gap-1.5 ${
                        activeSection === i ? 'bg-brand-navy text-white' : 'text-gray-600 hover:bg-gray-100'
                      }`}
                    >
                      <ChevronRight className="h-3 w-3 shrink-0" />
                      <span className="truncate">{section.title}</span>
                    </button>
                  ))}
                </nav>
              </div>

              {/* Trust badge */}
              <div className="mt-4 bg-green-50 rounded-2xl border border-green-100 p-4">
                <div className="flex items-center gap-2 text-green-700 mb-2">
                  <ShieldCheck className="h-4 w-4" />
                  <span className="text-xs font-semibold">Your data is safe</span>
                </div>
                <p className="text-xs text-green-600">We never sell your personal information to third parties.</p>
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3 space-y-4">
            {/* Intro card */}
            {intro && (
              <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
                className="bg-amber-50 border border-amber-100 rounded-2xl p-6">
                <div className="flex items-start gap-3">
                  <ShieldCheck className="h-5 w-5 text-amber-600 mt-0.5 shrink-0" />
                  <p className="text-gray-700 text-sm leading-relaxed">{intro}</p>
                </div>
              </motion.div>
            )}

            {/* Sections */}
            {sections.map((section, index) => (
              <motion.div
                key={index}
                id={`section-${index}`}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.04 }}
                viewport={{ once: true }}
                className="bg-white rounded-2xl shadow-sm border overflow-hidden"
                onViewportEnter={() => setActiveSection(index)}
              >
                <div className="flex items-center gap-3 px-6 py-4 border-b bg-gradient-to-r from-gray-50 to-white">
                  <div className="w-7 h-7 rounded-lg bg-brand-gold text-white text-xs font-bold flex items-center justify-center shrink-0">
                    {index + 1}
                  </div>
                  <h2 className="text-base font-semibold text-gray-900">{section.title}</h2>
                </div>
                <div className="px-6 py-5">
                  <p className="text-gray-600 text-sm leading-relaxed whitespace-pre-line">{section.content}</p>
                </div>
              </motion.div>
            ))}

            {/* CTA */}
            <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
              className="bg-gradient-to-r from-[#0a1f44] to-brand-navy rounded-2xl p-6 text-white flex flex-col sm:flex-row items-center justify-between gap-4">
              <div>
                <h3 className="font-semibold text-lg mb-1">Questions about your privacy?</h3>
                <p className="text-white/70 text-sm">Reach out — we'll be happy to help.</p>
              </div>
              <Link to="/contact"
                className="inline-flex items-center gap-2 bg-brand-gold text-white font-semibold px-5 py-2.5 rounded-full hover:shadow-lg transition-shadow shrink-0">
                Contact Us <ArrowRight className="h-4 w-4" />
              </Link>
            </motion.div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default PrivacyPolicyPage;
