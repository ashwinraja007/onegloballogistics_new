import React from "react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import AboutUs1 from "@/components/home/AboutUs1";
import { VisionMission } from "@/components/about/VisionMission";
import { motion } from "framer-motion";
import { useQuery } from "@tanstack/react-query";
import { getSiteContent, SiteContent, defaultContent } from "@/pages/api";

const About = () => {
  const { data: siteContent } = useQuery<SiteContent>({
    queryKey: ["siteContent"],
    queryFn: getSiteContent,
  });

  const content = siteContent?.about ?? defaultContent.about;

  return (
    <div className="flex min-h-screen flex-col bg-gray-50">
      <Header />

      <main className="flex-grow">
        {/* Hero Section */}
        <section className="relative overflow-hidden bg-gradient-to-r from-gray-900 to-brand-navy text-white py-20 md:py-28 px-6">
          <div className="absolute inset-0 bg-gradient-to-r from-gray-900 to-brand-navy opacity-90" />
          <div className="relative z-10 max-w-5xl mx-auto text-center">
            <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
              <h1 className="text-4xl md:text-6xl font-bold mb-4 text-slate-50">
                {content.hero.title}
              </h1>
              <div className="w-20 h-1 bg-brand-gold mx-auto mb-6"></div>
              <p className="text-white/90 max-w-3xl mx-auto text-lg md:text-xl leading-relaxed">
                {content.hero.description}
              </p>
            </motion.div>
          </div>
        </section>

        {/* About Us Section — reads API data internally */}
        <AboutUs1 />

        {/* Vision & Mission Section — reads API data internally */}
        <VisionMission />
      </main>

      <Footer />
    </div>
  );
};

export default About;
