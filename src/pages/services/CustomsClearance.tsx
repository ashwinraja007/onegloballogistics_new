import React from 'react';
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { motion } from 'framer-motion';
import { FileCheck, ShieldCheck, Lightbulb, Globe } from "lucide-react";
import { Link } from 'react-router-dom';
import { useQuery } from "@tanstack/react-query";
import { getSiteContent, SiteContent } from '@/pages/api';

const featureIcons = [FileCheck, ShieldCheck, Lightbulb];
const featureColors = [
  'bg-gradient-to-br from-blue-500 to-blue-600',
  'bg-gradient-to-br from-green-500 to-green-600',
  'bg-gradient-to-br from-amber-500 to-amber-600',
];

const CustomsClearance = () => {
  const { data: siteContent } = useQuery<SiteContent>({ queryKey: ["siteContent"], queryFn: getSiteContent });
  const c = siteContent?.customsClearance;

  const heroTitle = c?.hero?.title ?? "Customs Clearance Services";
  const heroDesc = c?.hero?.description ?? "Expert solutions for seamless border crossings";
  const heroImage = c?.hero?.image ?? "/lovable-uploads/cc.jpg";
  const mainTitle = c?.main?.title ?? "Seamless Customs Clearance Solutions";
  const desc1 = c?.main?.description1 ?? "";
  const desc2 = c?.main?.description2 ?? "";
  const features = c?.features ?? [];
  const importSvc = c?.additionalServices?.import;
  const exportSvc = c?.additionalServices?.export;
  const ctaTitle = c?.cta?.title ?? "Need Customs Clearance Services?";
  const ctaDesc = c?.cta?.description ?? "Contact our customs experts today for seamless border crossings.";

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-grow pt-24">
        {/* Hero */}
        <section className="relative bg-gradient-to-br from-brand-navy to-blue-900 text-white py-16 md:py-20 overflow-hidden">
          <div className="absolute inset-0">
            <img src={heroImage} alt={heroTitle} className="w-full h-full object-cover opacity-20" />
            <div className="absolute inset-0 bg-gradient-to-r from-brand-navy/90 to-blue-900/80" />
          </div>
          <div className="container mx-auto px-4 relative z-10">
            <div className="flex flex-col md:flex-row items-center gap-8">
              <div className="md:w-1/2">
                <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}
                  className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">{heroTitle}</motion.h1>
                <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.1 }}
                  className="text-lg text-white/80 mb-6">{heroDesc}</motion.p>
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.2 }}>
                  <Link to="/contact" className="inline-flex px-6 py-3 bg-brand-gold hover:bg-amber-400 text-brand-navy font-semibold rounded-lg shadow-md transition-all">
                    Get a Quote
                  </Link>
                </motion.div>
              </div>
              <div className="md:w-1/2">
                <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.6 }}
                  className="rounded-2xl overflow-hidden shadow-2xl aspect-video">
                  <img src={heroImage} alt={heroTitle} className="w-full h-full object-cover" />
                </motion.div>
              </div>
            </div>
          </div>
        </section>

        {/* Main */}
        <section className="py-12 md:py-16 bg-white">
          <div className="container mx-auto px-4 max-w-4xl">
            <div className="text-center mb-8">
              <h2 className="text-2xl md:text-3xl font-bold text-brand-navy mb-3">{mainTitle}</h2>
              <div className="w-20 h-1 bg-brand-gold mx-auto" />
            </div>
            {desc1 && <p className="text-gray-700 leading-relaxed mb-4 text-justify">{desc1}</p>}
            {desc2 && <p className="text-gray-700 leading-relaxed text-justify">{desc2}</p>}
          </div>
        </section>

        {/* Features */}
        {features.length > 0 && (
          <section className="py-12 bg-gray-50">
            <div className="container mx-auto px-4">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {features.map((feature, index) => {
                  const Icon = featureIcons[index] ?? FileCheck;
                  return (
                    <motion.div key={index}
                      initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5, delay: index * 0.1 }} viewport={{ once: true }}
                      className="bg-white rounded-lg overflow-hidden shadow-md border border-gray-100">
                      <div className={`h-48 flex items-center justify-center ${featureColors[index] ?? featureColors[0]}`}>
                        <Icon className="h-16 w-16 text-white" />
                      </div>
                      <div className="p-6">
                        <h3 className="text-xl font-semibold mb-3 text-gray-800">{feature.title}</h3>
                        <p className="text-gray-600 text-justify">{feature.description}</p>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </section>
        )}

        {/* Import / Export */}
        {(importSvc || exportSvc) && (
          <section className="py-12 bg-white">
            <div className="container mx-auto px-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
                {importSvc && (
                  <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} transition={{ duration: 0.5 }} viewport={{ once: true }}
                    className="bg-white rounded-lg p-6 shadow-md border border-gray-100">
                    <h3 className="text-xl font-semibold mb-4 text-gray-800 flex items-center gap-2">
                      <Globe className="h-5 w-5 text-brand-gold" />{importSvc.title}
                    </h3>
                    {importSvc.description && <p className="text-gray-600 mb-4">{importSvc.description}</p>}
                    <ul className="list-disc list-inside text-gray-600 space-y-2">
                      {(importSvc.items ?? []).map((item, i) => <li key={i}>{item}</li>)}
                    </ul>
                  </motion.div>
                )}
                {exportSvc && (
                  <motion.div initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} transition={{ duration: 0.5 }} viewport={{ once: true }}
                    className="bg-white rounded-lg p-6 shadow-md border border-gray-100">
                    <h3 className="text-xl font-semibold mb-4 text-gray-800 flex items-center gap-2">
                      <Globe className="h-5 w-5 text-brand-gold" />{exportSvc.title}
                    </h3>
                    {exportSvc.description && <p className="text-gray-600 mb-4">{exportSvc.description}</p>}
                    <ul className="list-disc list-inside text-gray-600 space-y-2">
                      {(exportSvc.items ?? []).map((item, i) => <li key={i}>{item}</li>)}
                    </ul>
                  </motion.div>
                )}
              </div>
            </div>
          </section>
        )}

        {/* CTA */}
        <section className="py-12 bg-gradient-to-r from-brand-navy to-blue-800">
          <div className="container mx-auto px-4 text-center">
            <h3 className="text-2xl md:text-3xl font-bold text-white mb-3">{ctaTitle}</h3>
            <p className="text-white/70 mb-6 max-w-xl mx-auto">{ctaDesc}</p>
            <Link to="/contact" className="inline-flex items-center gap-2 bg-brand-gold hover:bg-amber-400 text-brand-navy font-semibold px-8 py-3 rounded-full shadow-lg transition-all">
              Contact Us
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default CustomsClearance;
