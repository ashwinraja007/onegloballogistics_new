import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Plane, Ship, Truck, Warehouse, Package, Boxes, Building2 } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { getSiteContent, SiteContent } from "@/pages/api";

// Icon map keyed by title keywords
const getIcon = (title: string) => {
  const t = title.toLowerCase();
  if (t.includes("air")) return <Plane className="w-5 h-5" />;
  if (t.includes("sea") || t.includes("ocean")) return <Ship className="w-5 h-5" />;
  if (t.includes("road") || t.includes("transport")) return <Truck className="w-5 h-5" />;
  if (t.includes("custom")) return <Package className="w-5 h-5" />;
  if (t.includes("warehouse")) return <Warehouse className="w-5 h-5" />;
  if (t.includes("3pl")) return <Building2 className="w-5 h-5" />;
  return <Boxes className="w-5 h-5" />;
};

const ServiceCard = ({ title, image, points, link }: { title: string; image?: string; points?: string[]; link?: string }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.5 }} viewport={{ once: true }}
    className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 group grid grid-cols-1 md:grid-cols-2"
  >
    <div className="w-full h-48 md:h-64">
      <img src={image || "/placeholder.jpg"} alt={title}
        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        onError={(e) => { (e.target as HTMLImageElement).src = "/about.jpg"; }} />
    </div>
    <div className="p-6 flex flex-col justify-center">
      <div className="bg-white p-2 rounded-full inline-block mb-2 w-fit shadow-sm border border-gray-100">
        {getIcon(title)}
      </div>
      <h3 className="text-xl font-semibold text-brand-navy mb-3">{title}</h3>
      {points && points.length > 0 && (
        <ul className="text-gray-600 text-sm mb-4 list-disc pl-5 space-y-1">
          {points.map((pt, idx) => <li key={idx}>{pt}</li>)}
        </ul>
      )}
      {link && (
        <Link to={link} className="mt-auto inline-block px-5 py-2 text-sm font-medium text-white bg-brand-navy rounded-full shadow hover:bg-brand-gold transition-all duration-300 w-fit">
          Learn More →
        </Link>
      )}
    </div>
  </motion.div>
);

const Services = () => {
  const { data: siteContent } = useQuery<SiteContent>({
    queryKey: ["siteContent"],
    queryFn: getSiteContent,
  });

  const hero = siteContent?.services?.hero;
  const heroTitle = hero?.title ?? "Our Logistics Services";
  const heroDesc = hero?.description ?? "From air and ocean freight to specialized transportation and 3PL solutions, we offer end-to-end logistics expertise.";
  const heroImage = hero?.image ?? "/lovable-uploads/gp.jpg";
  const items = siteContent?.services?.items ?? [];

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-grow pt-16 md:pt-20">
        {/* Hero */}
        <section className="bg-gradient-to-r from-gray-900 to-brand-navy text-white relative overflow-hidden">
          <div className="absolute inset-0 z-0">
            <img src={heroImage} alt="Services" className="w-full h-full object-cover opacity-20" />
            <div className="absolute inset-0 bg-gradient-to-r from-gray-900 to-brand-navy opacity-90" />
          </div>
          <div className="container mx-auto px-4 py-8 md:py-12 relative z-10">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}
              className="text-center max-w-3xl mx-auto">
              <h1 className="text-2xl md:text-4xl font-bold mb-2 text-slate-50">{heroTitle}</h1>
              <div className="w-16 h-1 bg-white mx-auto mb-4"></div>
              <p className="text-base md:text-lg text-white/90 mb-4">{heroDesc}</p>
            </motion.div>
          </div>
        </section>

        {/* Services List */}
        <section className="py-12">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {items.map((service, idx) => (
                <ServiceCard key={idx} title={service.title} image={service.image} points={service.points} link={service.link} />
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Services;
