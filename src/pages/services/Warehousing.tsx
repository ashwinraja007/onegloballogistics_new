import { useQuery } from "@tanstack/react-query";
import { getSiteContent, SiteContent } from "@/pages/api";
import ServicePageTemplate from "@/components/ServicePageTemplate";

const Warehousing = () => {
  const { data: siteContent } = useQuery<SiteContent>({ queryKey: ["siteContent"], queryFn: getSiteContent });
  const s = siteContent?.warehousing;

  return (
    <ServicePageTemplate
      heroTitle={s?.hero?.title ?? "Warehousing & Distribution"}
      heroDesc={s?.hero?.description ?? "Strategic storage and distribution solutions to streamline your supply chain."}
      heroImage={s?.hero?.image ?? "/lovable-uploads/warehouse.jpg"}
      mainTitle={s?.main?.title}
      mainDesc1={s?.main?.description1}
      mainDesc2={s?.main?.description2}
      features={s?.features ?? []}
      ctaTitle={s?.cta?.title}
      ctaDesc={s?.cta?.description}
    />
  );
};

export default Warehousing;
