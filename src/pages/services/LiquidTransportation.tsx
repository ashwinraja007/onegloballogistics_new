import { useQuery } from "@tanstack/react-query";
import { getSiteContent, SiteContent } from "@/pages/api";
import ServicePageTemplate from "@/components/ServicePageTemplate";

const LiquidTransportation = () => {
  const { data: siteContent } = useQuery<SiteContent>({ queryKey: ["siteContent"], queryFn: getSiteContent });
  const s = siteContent?.transportation;

  return (
    <ServicePageTemplate
      heroTitle={s?.hero?.title ?? "Liquid Transportation"}
      heroDesc={s?.hero?.description ?? "Safe and efficient transportation of liquid cargo worldwide."}
      heroImage={s?.hero?.image ?? "/lovable-uploads/liquid.jpg"}
      mainTitle={s?.main?.title}
      mainDesc1={s?.main?.description1}
      mainDesc2={s?.main?.description2}
      features={s?.features ?? []}
      ctaTitle={s?.cta?.title}
      ctaDesc={s?.cta?.description}
    />
  );
};

export default LiquidTransportation;
