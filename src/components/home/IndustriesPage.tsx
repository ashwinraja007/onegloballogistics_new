import React from "react";
import { motion } from "framer-motion";
import { Flame, ShoppingCart, Package, Car, Stethoscope, Building2, Star } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { getSiteContent, SiteContent } from "@/pages/api";

const iconMap: Record<string, React.ElementType> = {
  "Oil & Gas": Flame,
  "Retail & E-commerce": ShoppingCart,
  "FMCG": Package,
  "Automotive": Car,
  "Healthcare & Pharma": Stethoscope,
  "Construction": Building2,
};

const container = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.08 } },
};
const item = { hidden: { opacity: 0, y: 18 }, visible: { opacity: 1, y: 0 } };

const IndustriesPage = () => {
  const { data: siteContent } = useQuery<SiteContent>({
    queryKey: ["siteContent"],
    queryFn: getSiteContent,
  });

  const content = siteContent?.home?.industries;
  const title = content?.title ?? "Industries We Serve";
  const subtitle = content?.subtitle ?? "";
  const industries = content?.items ?? [];

  return (
    <div className="flex flex-col bg-[#F8F9FB]">
      <main className="flex-grow pt-0">
        <section className="relative overflow-hidden bg-gradient-to-r from-gray-900 to-brand-navy text-white py-8 md:py-10">
          <div className="absolute inset-0 bg-gradient-to-r from-gray-900 to-brand-navy opacity-90" />
          <div className="relative z-10 container mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="text-center max-w-3xl mx-auto"
            >
              <h1 className="text-2xl md:text-4xl font-bold mb-2 text-slate-50">{title}</h1>
              <div className="w-16 h-1 bg-white mx-auto mb-4" />
              <p className="text-white/90 text-base md:text-lg">{subtitle}</p>
            </motion.div>
          </div>
        </section>

        <section className="pt-8 md:pt-10 pb-6 md:pb-8 bg-gradient-to-r from-gray-900 to-brand-navy">
          <div className="container mx-auto px-4">
            <motion.div
              variants={container}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8"
            >
              {industries.map((ind, idx) => {
                const Icon = iconMap[ind.title] ?? Star;
                return (
                  <motion.div
                    key={idx}
                    variants={item}
                    whileHover={{ y: -6 }}
                    whileTap={{ scale: 0.985 }}
                    transition={{ type: "spring", stiffness: 220, damping: 20 }}
                    className="group flex flex-col items-center justify-center text-center rounded-xl border border-gray-200 bg-white hover:bg-gradient-to-b hover:from-white hover:to-[#E8F2FF] shadow-md hover:shadow-xl p-6 sm:p-8 transition-all duration-300"
                  >
                    <div className="flex items-center justify-center w-14 h-14 mb-3 rounded-2xl bg-[#E8F2FF] text-[#0B1739] shadow-inner">
                      <Icon className="w-6 h-6" />
                    </div>
                    <h3 className="text-[#0B1739] font-semibold text-base sm:text-lg">{ind.title}</h3>
                  </motion.div>
                );
              })}
            </motion.div>
          </div>
        </section>
      </main>
    </div>
  );
};

export default IndustriesPage;
