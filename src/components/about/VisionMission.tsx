import { Rocket, Target } from "lucide-react";
import { motion } from "framer-motion";
import { useQuery } from "@tanstack/react-query";
import { getSiteContent, SiteContent } from "@/pages/api";

export const VisionMission = () => {
  const { data: siteContent } = useQuery<SiteContent>({
    queryKey: ["siteContent"],
    queryFn: getSiteContent,
  });

  const vm = siteContent?.about?.visionMission;
  const visionTitle = vm?.vision?.title ?? "Our Vision";
  const visionDesc = vm?.vision?.description ?? "To be the preferred global logistics partner through innovation, efficiency, and customer focus.";
  const missionTitle = vm?.mission?.title ?? "Our Mission";
  const missionDesc = vm?.mission?.description ?? "To deliver seamless, cost-effective, and sustainable logistics services, connecting businesses across continents.";

  const cards = [
    { title: visionTitle, description: visionDesc, icon: Rocket },
    { title: missionTitle, description: missionDesc, icon: Target },
  ];

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-6xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="grid gap-8 md:grid-cols-2"
        >
          {cards.map(({ title, description, icon: Icon }) => (
            <div key={title} className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-brand-navy to-brand-navy/80 p-10 text-white shadow-xl">
              <div className="flex items-start gap-4">
                <span className="rounded-xl bg-white/20 p-4">
                  <Icon className="h-8 w-8" />
                </span>
                <div>
                  <h3 className="text-2xl font-semibold text-slate-50">{title}</h3>
                  <p className="mt-3 text-base leading-relaxed text-white/90">{description}</p>
                </div>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default VisionMission;
