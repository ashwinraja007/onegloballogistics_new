import { useQuery } from "@tanstack/react-query";
import { getSiteContent, SiteContent } from "@/pages/api";
import ServicePageTemplate from "@/components/ServicePageTemplate";

const ThreePL = () => {
  const { data: siteContent } = useQuery<SiteContent>({ queryKey: ["siteContent"], queryFn: getSiteContent });
  const s = siteContent?.threePL;

  return (
    <ServicePageTemplate
      heroTitle={s?.hero?.title ?? "Third Party Logistics (3PL)"}
      heroDesc={s?.hero?.description ?? "End-to-end supply chain solutions that let you focus on your core business."}
      heroImage={s?.hero?.image ?? "/3pl.png"}
      mainTitle={s?.main?.title}
      mainDesc1={s?.main?.description1}
      mainDesc2={s?.main?.description2}
      features={s?.features ?? []}
      ctaTitle={s?.cta?.title}
      ctaDesc={s?.cta?.description}
    />
  );
};

export default ThreePL;
