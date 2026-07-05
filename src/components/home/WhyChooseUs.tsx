import React from "react";
import { motion } from "framer-motion";
import { Globe2, Headphones, Radar, Users, DollarSign, Star } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { getSiteContent, SiteContent } from "@/pages/api";

const iconList = [Globe2, Headphones, Radar, Users, DollarSign, Star];

const container = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
};
const item = {
  hidden: { opacity: 0, y: 15 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4 } },
};

const WhyChooseUs = () => {
  const { data: siteContent } = useQuery<SiteContent>({
    queryKey: ["siteContent"],
    queryFn: getSiteContent,
  });

  const content = siteContent?.home?.whyChooseUs;
  const title = content?.title ?? "Why Choose Us";
  const subtitle = content?.subtitle ?? "";
  const items = content?.items ?? [];

  return (
    <section className="bg-[#F8F9FB] pt-12 pb-6 md:pt-16 md:pb-8">
      <div className="max-w-6xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mb-10"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-[#0B1739]">{title}</h2>
          <div className="w-20 h-1 bg-[#0B1739] mx-auto my-4 rounded"></div>
          <p className="text-gray-600 max-w-2xl mx-auto text-sm md:text-base">{subtitle}</p>
        </motion.div>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10"
        >
          {items.map((reason, idx) => {
            const Icon = iconList[idx % iconList.length];
            return (
              <motion.div
                key={idx}
                variants={item}
                whileHover={{ y: -6 }}
                transition={{ type: "spring", stiffness: 250, damping: 20 }}
                className="bg-white rounded-2xl p-6 shadow-md hover:shadow-xl border border-gray-200 text-center transition-all duration-300"
              >
                <div className="flex items-center justify-center w-14 h-14 mx-auto mb-4 rounded-2xl bg-[#E8F2FF] text-[#0B1739] shadow-inner">
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-semibold text-[#0B1739]">{reason.title}</h3>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
