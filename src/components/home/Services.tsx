import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { AspectRatio } from "@/components/ui/aspect-ratio";
import { useQuery } from "@tanstack/react-query";
import { getSiteContent, SiteContent } from "@/pages/api";

type ServiceItem = {
  title: string;
  image: string;
  points: string[];
  link: string;
};

const ServiceCard = ({ image, title, points, link }: ServiceItem) => (
  <motion.div
    whileHover={{ y: -4 }}
    whileTap={{ scale: 0.985 }}
    transition={{ type: "spring", stiffness: 220, damping: 20 }}
    className="group relative flex flex-col overflow-hidden rounded-xl border border-gray-200 bg-white shadow-md hover:shadow-xl transition-all duration-300"
  >
    <div className="relative">
      <AspectRatio ratio={16 / 9}>
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          loading="lazy"
        />
      </AspectRatio>
      <div className="absolute top-3 left-3 flex items-center gap-1 backdrop-blur-sm py-1 shadow-sm">
        <img src="/ogl-logo.png" alt="One Global Logo" className="h-4 w-auto" />
      </div>
    </div>
    <div className="flex flex-col flex-grow p-5 text-[#0B1739]">
      <h3 className="text-base font-semibold mb-2">{title}</h3>
      <ul className="text-sm text-gray-600 list-disc pl-5 space-y-1 leading-snug">
        {points.map((pt, idx) => <li key={idx}>{pt}</li>)}
      </ul>
      <div className="mt-4">
        <Link
          to={link}
          className="inline-block rounded-full px-4 py-2 text-sm font-medium text-white bg-[#0B1739] hover:bg-[#13225a] transition-colors duration-200 shadow"
        >
          Learn More →
        </Link>
      </div>
    </div>
  </motion.div>
);

const container = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.08 } },
};
const item = { hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } };

export const Services = () => {
  const { data: siteContent } = useQuery<SiteContent>({
    queryKey: ["siteContent"],
    queryFn: getSiteContent,
  });

  const content = siteContent?.home?.services;
  const title = content?.title ?? "Core Services";
  const subtitle = content?.subtitle ?? "";
  const services: ServiceItem[] = content?.items ?? [];

  return (
    <motion.section
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.1 }}
      variants={container}
      className="bg-[#F8F9FB] py-20"
    >
      <div className="max-w-6xl mx-auto px-4">
        <motion.div variants={item} className="text-center mb-10">
          <h2 className="text-3xl font-bold text-[#0B1739]">{title}</h2>
          <div className="w-24 h-1 bg-[#0B1739] mx-auto mt-3 mb-4"></div>
          <p className="text-sm md:text-base text-gray-600">{subtitle}</p>
        </motion.div>

        <motion.div
          variants={container}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 justify-items-center"
        >
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              variants={item}
              transition={{ duration: 0.5, delay: index * 0.05 }}
              className="w-full sm:w-[95%] lg:w-[95%]"
            >
              <ServiceCard {...service} />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </motion.section>
  );
};

export default Services;
