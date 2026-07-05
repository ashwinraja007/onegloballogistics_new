import React from 'react';
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { CheckCircle } from 'lucide-react';

interface Feature {
  title: string;
  description: string;
}

interface ServicePageTemplateProps {
  heroTitle: string;
  heroDesc: string;
  heroImage: string;
  mainTitle?: string;
  mainDesc1?: string;
  mainDesc2?: string;
  features?: Feature[];
  ctaTitle?: string;
  ctaDesc?: string;
  children?: React.ReactNode;
}

const ServicePageTemplate: React.FC<ServicePageTemplateProps> = ({
  heroTitle,
  heroDesc,
  heroImage,
  mainTitle,
  mainDesc1,
  mainDesc2,
  features = [],
  ctaTitle,
  ctaDesc,
  children,
}) => {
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
                  className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
                  {heroTitle}
                </motion.h1>
                <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.1 }}
                  className="text-lg text-white/80 mb-6">
                  {heroDesc}
                </motion.p>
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

        {/* Main Content */}
        {(mainTitle || mainDesc1 || mainDesc2) && (
          <section className="py-12 md:py-16 bg-white">
            <div className="container mx-auto px-4 max-w-4xl">
              {mainTitle && (
                <div className="text-center mb-8">
                  <h2 className="text-2xl md:text-3xl font-bold text-brand-navy mb-3">{mainTitle}</h2>
                  <div className="w-20 h-1 bg-brand-gold mx-auto" />
                </div>
              )}
              {mainDesc1 && <p className="text-gray-700 leading-relaxed mb-4 text-justify">{mainDesc1}</p>}
              {mainDesc2 && <p className="text-gray-700 leading-relaxed text-justify">{mainDesc2}</p>}
            </div>
          </section>
        )}

        {/* Features */}
        {features.length > 0 && (
          <section className="py-12 bg-gray-50">
            <div className="container mx-auto px-4">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {features.map((f, idx) => (
                  <motion.div key={idx}
                    initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: idx * 0.08 }} viewport={{ once: true }}
                    className="bg-white rounded-xl p-6 shadow-sm border hover:shadow-md transition-shadow">
                    <div className="flex items-start gap-3">
                      <CheckCircle className="h-5 w-5 text-brand-gold mt-0.5 shrink-0" />
                      <div>
                        <h3 className="font-semibold text-brand-navy mb-2">{f.title}</h3>
                        <p className="text-gray-600 text-sm leading-relaxed">{f.description}</p>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Extra children (custom content per page) */}
        {children}

        {/* CTA */}
        {(ctaTitle || ctaDesc) && (
          <section className="py-12 bg-gradient-to-r from-brand-navy to-blue-800">
            <div className="container mx-auto px-4 text-center">
              {ctaTitle && <h3 className="text-2xl md:text-3xl font-bold text-white mb-3">{ctaTitle}</h3>}
              {ctaDesc && <p className="text-white/70 mb-6 max-w-xl mx-auto">{ctaDesc}</p>}
              <Link to="/contact" className="inline-flex items-center gap-2 bg-brand-gold hover:bg-amber-400 text-brand-navy font-semibold px-8 py-3 rounded-full shadow-lg transition-all">
                Contact Us
              </Link>
            </div>
          </section>
        )}
      </main>

      <Footer />
    </div>
  );
};

export default ServicePageTemplate;
