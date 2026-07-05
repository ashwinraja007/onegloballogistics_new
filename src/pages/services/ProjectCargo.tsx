import React from 'react';
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { motion } from 'framer-motion';
import { Package, Truck, Shield, Globe, Settings, CheckCircle, Route, Eye, DollarSign, Users } from "lucide-react";
import { Link } from 'react-router-dom';
import { useQuery } from "@tanstack/react-query";
import { getSiteContent, SiteContent } from '@/pages/api';

const characteristicIcons = [Package, Settings, Truck, Shield];
const whyChooseUsIcons = [Route, Shield, Eye, Users, DollarSign];
const benefitIcons = [CheckCircle, Shield, DollarSign, Globe];

const ProjectCargo = () => {
  const { data: siteContent } = useQuery<SiteContent>({ queryKey: ["siteContent"], queryFn: getSiteContent });
  const c = siteContent?.projectCargo;

  const heroTitle = c?.hero?.title ?? "Project Cargo Services";
  const heroDesc = c?.hero?.description ?? "Specialized handling for oversized, heavy-lift, and complex industrial shipments.";
  const heroImage = c?.hero?.image ?? "/projectcargo.png";
  const mainTitle = c?.main?.title;
  const desc1 = c?.main?.description1;
  const desc2 = c?.main?.description2;
  const characteristics = c?.characteristics;
  const whyChooseUs = (c as any)?.whyChooseUs;
  const benefits = (c as any)?.benefits;
  const ctaTitle = c?.cta?.title ?? "Let Us Move Your Project Forward";
  const ctaDesc = c?.cta?.description ?? "";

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
        {(mainTitle || desc1 || desc2) && (
          <section className="py-12 bg-white">
            <div className="container mx-auto px-4 max-w-4xl">
              {mainTitle && (
                <div className="text-center mb-8">
                  <h2 className="text-2xl md:text-3xl font-bold text-brand-navy mb-3">{mainTitle}</h2>
                  <div className="w-20 h-1 bg-brand-gold mx-auto" />
                </div>
              )}
              {desc1 && <p className="text-gray-700 leading-relaxed mb-4 text-justify">{desc1}</p>}
              {desc2 && <p className="text-gray-700 leading-relaxed text-justify">{desc2}</p>}
            </div>
          </section>
        )}

        {/* Key Characteristics */}
        {characteristics?.items?.length > 0 && (
          <section className="py-12 bg-gray-50">
            <div className="container mx-auto px-4 max-w-4xl">
              <div className="text-center mb-8">
                <h2 className="text-2xl md:text-3xl font-bold text-brand-navy mb-3">{characteristics.title}</h2>
                <div className="w-20 h-1 bg-brand-gold mx-auto" />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {characteristics.items.map((item: any, index: number) => {
                  const Icon = characteristicIcons[index] ?? Package;
                  return (
                    <motion.div key={index} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5, delay: index * 0.1 }} viewport={{ once: true }}
                      className="bg-white rounded-lg p-6 shadow-md border border-gray-100">
                      <div className="flex items-center mb-4">
                        <Icon className="h-8 w-8 text-brand-gold mr-3" />
                        <h3 className="text-xl font-semibold text-gray-800">{item.title}</h3>
                      </div>
                      <p className="text-gray-600 text-justify">{item.description}</p>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </section>
        )}

        {/* Why Choose Us */}
        {whyChooseUs?.items?.length > 0 && (
          <section className="py-12 bg-white">
            <div className="container mx-auto px-4 max-w-4xl">
              <div className="text-center mb-8">
                <h2 className="text-2xl md:text-3xl font-bold text-brand-navy mb-3">{whyChooseUs.title}</h2>
                <div className="w-20 h-1 bg-brand-gold mx-auto" />
              </div>
              {whyChooseUs.description && <p className="text-gray-700 mb-8 text-justify">{whyChooseUs.description}</p>}
              <div className="space-y-6">
                {whyChooseUs.items.map((item: any, index: number) => {
                  const Icon = whyChooseUsIcons[index] ?? CheckCircle;
                  return (
                    <motion.div key={index} initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.5, delay: index * 0.1 }} viewport={{ once: true }}
                      className="flex items-start gap-4 p-4 bg-gray-50 rounded-lg">
                      <div className="bg-brand-gold text-brand-navy p-2 rounded-full flex-shrink-0">
                        <Icon className="h-6 w-6" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-gray-800 mb-2">{item.title}</h3>
                        <p className="text-gray-600 text-sm">{item.description}</p>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </section>
        )}

        {/* Benefits */}
        {benefits?.items?.length > 0 && (
          <section className="py-12 bg-gray-50">
            <div className="container mx-auto px-4 max-w-4xl">
              <div className="text-center mb-8">
                <h2 className="text-2xl md:text-3xl font-bold text-brand-navy mb-3">{benefits.title}</h2>
                <div className="w-20 h-1 bg-brand-gold mx-auto" />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {benefits.items.map((benefit: any, index: number) => {
                  const Icon = benefitIcons[index] ?? CheckCircle;
                  return (
                    <motion.div key={index} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5, delay: index * 0.1 }} viewport={{ once: true }}
                      className="bg-white rounded-lg p-6 shadow-md border-l-4 border-brand-gold">
                      <div className="flex items-center mb-3">
                        <div className="bg-green-100 text-green-600 p-2 rounded-full mr-3">
                          <Icon className="h-6 w-6" />
                        </div>
                        <h3 className="font-semibold text-gray-800">{benefit.title}</h3>
                      </div>
                      <p className="text-gray-600 text-sm">{benefit.description}</p>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </section>
        )}

        {/* CTA */}
        <section className="py-12 bg-gradient-to-r from-brand-navy to-blue-800">
          <div className="container mx-auto px-4 text-center">
            <h3 className="text-2xl md:text-3xl font-bold text-white mb-3">{ctaTitle}</h3>
            {ctaDesc && <p className="text-white/70 mb-6 max-w-2xl mx-auto">{ctaDesc}</p>}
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

export default ProjectCargo;
