import { Link, useLocation, useNavigate } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { useState, useEffect } from "react";
import CountrySelector from "../common/CountrySelector";
import { useQuery } from "@tanstack/react-query";
import { getSiteContent, SiteContent } from "@/pages/api";
import defaultLogo from '/ogl-logo.png';
import defaultGroupLogo from '/group.png';
import singaporeLogo from '/Singapore.png';

export const Header = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState<boolean>(false);
  const [scrolled, setScrolled] = useState<boolean>(false);

  const { data: siteContent } = useQuery<SiteContent>({
    queryKey: ["siteContent"],
    queryFn: getSiteContent,
  });

  const h = siteContent?.header;
  const logo = h?.logo || defaultLogo;
  const logo2 = h?.logo2 || defaultGroupLogo;
  const logo2Url = h?.logo2Url ?? "https://www.1ge.sg/";
  const ctaLabel = h?.ctaLabel ?? "Get A Quote";
  const ctaLink = h?.ctaLink ?? "/contact";
  const defaultNavLinks = [
    { label: "Home", path: "/" },
    { label: "About Us", path: "/about" },
    { label: "Services", path: "/services" },
    { label: "Careers", path: "/careers" },
    { label: "Global Presence", path: "/global-presence" },
  ];
  const navLinks = Array.isArray(h?.navLinks) && h.navLinks.length > 0 ? h.navLinks : defaultNavLinks;

  const isHomePage = location.pathname === "/" || location.pathname === "/sg";
  const isTransparent = isHomePage && !scrolled;

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (path: string) => {
    setIsMobileMenuOpen(false);
    navigate(path);
  };

  const handleLogoClick = () => {
    navigate("/");
    window.scrollTo(0, 0);
  };

  const textColor = isTransparent ? "text-white" : "text-gray-800";

  return (
    <header
      className="fixed top-0 left-0 right-0 w-full z-50 transition-all duration-300 py-2"
      style={{
        backgroundColor: isTransparent ? "transparent" : "#ffffff",
        boxShadow: isTransparent ? "none" : "0 4px 12px rgba(15,23,42,0.12)"
      }}
    >
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center">

          {/* LOGOS */}
          <div className="flex items-center gap-3">
            <img
              src={logo}
              onClick={handleLogoClick}
              className="h-11 md:h-10 lg:h-14 w-auto cursor-pointer object-contain"
              alt="One Global Logistics"
            />
            {logo2 && (
              <a href={logo2Url} target="_blank" rel="noopener noreferrer">
                <img
                  src={isTransparent ? singaporeLogo : logo2}
                  className="h-8 md:h-10 lg:h-9 xl:h-[40px] object-contain"
                  alt="Partner Logo"
                />
              </a>
            )}
          </div>

          {/* Mobile menu toggle */}
          <button
            className={`md:hidden p-1 ${textColor}`}
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={26} /> : <Menu size={26} />}
          </button>

          {/* Desktop nav */}
          <nav className="hidden md:flex gap-4 lg:gap-5 xl:gap-6 items-center">
            {navLinks.map((link, idx) => (
              <button
                key={idx}
                onClick={() => handleNavClick(link.path)}
                className={`${textColor} font-medium hover:text-brand-gold whitespace-nowrap text-[11px] md:text-[12px] lg:text-[14px]`}
              >
                {link.label}
              </button>
            ))}

            <div className="scale-[0.9] lg:scale-[1]">
              <CountrySelector />
            </div>

            <button
              onClick={() => handleNavClick(ctaLink)}
              className={`hidden xl:inline-flex items-center justify-center px-5 py-2 font-medium rounded-xl text-[14px] ${
                isTransparent
                  ? "bg-white/20 border border-white text-white"
                  : "bg-slate-900 text-white hover:bg-slate-800"
              }`}
            >
              {ctaLabel}
            </button>
          </nav>
        </div>

        {/* Mobile nav */}
        <div className={`${isMobileMenuOpen ? "max-h-screen opacity-100" : "max-h-0 opacity-0"} overflow-hidden transition-all duration-300 md:hidden`}>
          <nav className={`flex flex-col gap-4 mt-4 rounded-b-xl px-4 py-4 ${isTransparent ? "bg-black/60 text-white" : "bg-white text-gray-800"}`}>
            {navLinks.map((link, idx) => (
              <button key={idx} onClick={() => handleNavClick(link.path)} className="text-left text-base">
                {link.label}
              </button>
            ))}
            <CountrySelector />
          </nav>
        </div>
      </div>
    </header>
  );
};
