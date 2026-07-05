import { motion } from "framer-motion";
import { useQuery } from "@tanstack/react-query";
import { getSiteContent } from "@/pages/api";
import ImagePickerField from "@/components/admin/ImagePickerField";

const AboutUs1 = () => {
  const { data: siteContent } = useQuery({
    queryKey: ["siteContent"],
    queryFn: getSiteContent,
  });

  const s = siteContent?.about?.aboutSection;
  const title = s?.title ?? "About Us";
  const subtitle = s?.subtitle ?? "Connecting Continents, Delivering Excellence";
  const description = s?.description ?? "One Global Logistics LLC is a multinational logistics company headquartered in the UAE, offering end-to-end supply chain solutions across air, sea, and land. With a strong presence in many countries and a dedicated team of logistics professionals, we ensure reliability, speed, and transparency in every shipment.";
  const image = siteContent?.home?.aboutUs?.image ?? "/about.jpg";

  return (
    <section className="py-12 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center"
        >
          {/* Text Section */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            viewport={{ once: true }}
            className="order-2 md:order-1"
          >
            {subtitle && (
              <p className="text-brand-gold font-semibold text-sm uppercase tracking-wide mb-2">{subtitle}</p>
            )}
            <h2 className="text-3xl font-bold text-gray-800 mb-4">{title}</h2>
            <p className="text-gray-600 mb-6 text-base text-justify">{description}</p>
          </motion.div>

          {/* Image Section */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            viewport={{ once: true }}
            className="order-1 md:order-2 flex justify-center"
          >
            <div className="w-full h-full overflow-hidden rounded-lg shadow-lg">
              <img
                src={image}
                alt="About Us"
                loading="lazy"
                className="w-full h-auto object-cover rounded-lg"
                onError={(e) => { e.target.src = "/about.jpg"; }}
              />
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default AboutUs1;
