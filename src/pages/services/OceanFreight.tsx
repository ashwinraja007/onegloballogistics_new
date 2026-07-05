import { useQuery } from "@tanstack/react-query";
import { getSiteContent, SiteContent } from "@/pages/api";
import ServicePageTemplate from "@/components/ServicePageTemplate";

const OceanFreight = () => {
  const { data: siteContent } = useQuery<SiteContent>({ queryKey: ["siteContent"], queryFn: getSiteContent });
  const s = siteContent?.oceanFreight;

  return (
    <ServicePageTemplate
      heroTitle={s?.hero?.title ?? "Ocean Freight Services"}
      heroDesc={s?.hero?.description ?? "Cost-effective sea freight solutions for bulk and containerized cargo worldwide."}
      heroImage={s?.hero?.image ?? "/lovable-uploads/ocean.jpg"}
      mainTitle={s?.main?.title}
      mainDesc1={s?.main?.description1}
      mainDesc2={s?.main?.description2}
      features={s?.features ?? []}
      ctaTitle={s?.cta?.title}
      ctaDesc={s?.cta?.description}
    />
  );
};

export default OceanFreight;
