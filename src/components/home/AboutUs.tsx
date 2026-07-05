import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { useQuery } from "@tanstack/react-query";
import { getSiteContent, SiteContent } from "@/pages/api";

const AboutUs = () => {
  const { data: siteContent } = useQuery<SiteContent>({
    queryKey: ["siteContent"],
    queryFn: getSiteContent,
  });

  const content = siteContent?.home?.aboutUs;
  const title = content?.title ?? "About Us";
  const description = content?.description ?? "";
  const image = content?.image ?? "/about.jpg";
  const buttonText = content?.buttonText ?? "Learn More";
  const buttonLink = content?.buttonLink ?? "/about";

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
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            viewport={{ once: true }}
            className="order-2 md:order-1"
          >
            <h2 className="text-3xl font-bold text-gray-800 mb-4">{title}</h2>
            <p className="text-gray-600 mb-6 text-base text-justify">{description}</p>
            <Link to={buttonLink}>
              <Button variant="outline" size="sm" className="text-sm rounded-md font-semibold bg-brand-navy text-slate-50">
                {buttonText}
              </Button>
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            viewport={{ once: true }}
            className="order-1 md:order-2 flex justify-center"
          >
            <div className="w-full h-full overflow-hidden rounded-lg shadow-lg">
              <img src={image} alt={title} loading="lazy" className="w-full h-auto object-cover rounded-lg" />
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default AboutUs;
