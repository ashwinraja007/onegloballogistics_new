import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { getSiteContent, SiteContent } from "@/pages/api";

const ensureMetaTag = (name: string) => {
  let tag = document.querySelector(`meta[name=\"${name}\"]`);
  if (!tag) {
    tag = document.createElement("meta");
    tag.setAttribute("name", name);
    document.head.appendChild(tag);
  }
  return tag;
};

export const RouteSEO = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    const fetchAndSetSeo = async () => {
      const siteContent = await getSiteContent();
      let pageKey: keyof SiteContent | null = null;

      if (pathname === "/") {
        pageKey = "home";
      } else {
        const pathSegments = pathname.substring(1).split('/');
        let pathKey: keyof SiteContent | string = pathSegments[0];

        if (pathKey === 'services' && pathSegments.length > 1) {
          pathKey = pathSegments[1];
        }

        if (siteContent[pathKey]) {
          pageKey = pathKey;
        }
      }

      const seoData = pageKey ? siteContent[pageKey]?.seo : null;

      if (seoData) {
        document.title = seoData.title;
        ensureMetaTag("description").setAttribute("content", seoData.description);
        ensureMetaTag("keywords").setAttribute("content", seoData.keywords);
      } else {
        // Fallback for pages not in the CMS or 404
        document.title = "Page Not Found | One Global Logistics";
        ensureMetaTag("description").setAttribute("content", "The page you are looking for could not be found.");
        ensureMetaTag("keywords").setAttribute("content", "404, page not found");
      }
    };

    fetchAndSetSeo();
  }, [pathname]);

  return null;
};
