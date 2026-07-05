import React from 'react';
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { motion } from 'framer-motion';
import { Users, TrendingUp, Heart, Globe, Award, Target } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { getSiteContent, SiteContent } from "@/pages/api";

const benefits = [
  { icon: <Users className="h-6 w-6 text-brand-gold" />, title: "Collaborative Culture", description: "Work with passionate professionals in a supportive environment that values teamwork and innovation." },
  { icon: <TrendingUp className="h-6 w-6 text-brand-gold" />, title: "Career Growth", description: "Advance your career with continuous learning opportunities and clear progression paths." },
  { icon: <Heart className="h-6 w-6 text-brand-gold" />, title: "Work-Life Balance", description: "Enjoy flexible working arrangements and comprehensive benefits that support your well-being." },
  { icon: <Globe className="h-6 w-6 text-brand-gold" />, title: "Global Opportunities", description: "Be part of an international network with opportunities to work across different markets." },
  { icon: <Award className="h-6 w-6 text-brand-gold" />, title: "Recognition", description: "Your contributions are valued and recognized through various reward and recognition programs." },
  { icon: <Target className="h-6 w-6 text-brand-gold" />, title: "Meaningful Impact", description: "Make a real difference in global trade and logistics, connecting businesses worldwide." },
];

const Careers = () => {
  const { data: siteContent } = useQuery<SiteContent>({
    queryKey: ["siteContent"],
    queryFn: getSiteContent,
  });

  const hero = siteContent?.careers?.hero;
  const cta = siteContent?.careers?.cta;
  const heroTitle = hero?.title ?? "Join Our Global Team";
  const heroDesc = hero?.description ?? "Be part of a world-class logistics company that is shaping the future of global trade.";
  const ctaTitle = cta?.title ?? "Ready to Start Your Journey?";
  const ctaDesc = cta?.description ?? "Send your resume to careers@onegloballogistics.co and we'll be in touch.";

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-grow pt-20">
        {/* Hero */}
        <section className="bg-brand-navy text-white py-16">
          <div className="container mx-auto px-4">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}
              className="text-center max-w-3xl mx-auto">
              <h1 className="text-4xl md:text-5xl font-bold mb-6 text-neutral-50">{heroTitle}</h1>
              <p className="text-xl mb-8 text-blue-100">{heroDesc}</p>
            </motion.div>
          </div>
        </section>

        {/* Benefits */}
        <section className="py-16 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-brand-navy mb-4">Why Join Us</h2>
              <div className="w-24 h-1 bg-brand-gold mx-auto mb-6"></div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {benefits.map((benefit, idx) => (
                <motion.div key={idx} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: idx * 0.07 }} viewport={{ once: true }}
                  className="bg-white rounded-xl p-6 shadow-sm border hover:shadow-md transition-shadow">
                  <div className="mb-3">{benefit.icon}</div>
                  <h3 className="text-lg font-semibold text-brand-navy mb-2">{benefit.title}</h3>
                  <p className="text-gray-600 text-sm">{benefit.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Open Positions */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }} viewport={{ once: true }} className="text-center mb-12">
              <h2 className="text-3xl font-bold text-brand-navy mb-4">Current Opportunities</h2>
              <div className="w-24 h-1 bg-brand-gold mx-auto mb-6"></div>
              <p className="text-gray-600 max-w-2xl mx-auto">
                Explore exciting career opportunities across our various departments and locations.
              </p>
            </motion.div>
            <div className="text-center text-gray-500 text-xl font-medium">Career opportunities coming soon. Stay tuned!</div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-12 bg-brand-navy">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">{ctaTitle}</h2>
            <p className="text-white/70 mb-6">{ctaDesc}</p>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Careers;
