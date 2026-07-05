import React, { useState, useRef, useEffect } from "react";
import { ChevronDown, Globe } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { ScrollArea } from "@/components/ui/scroll-area";
import { motion } from "framer-motion";
import { useQuery } from "@tanstack/react-query";
import { getSiteContent, SiteContent } from "@/pages/api";

interface CountryData {
  country: string;
  company: string;
  website: string;
  flag: string;
  priority: number;
}

const CountrySelector: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [selected, setSelected] = useState<CountryData | null>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const { data: siteContent } = useQuery<SiteContent>({
    queryKey: ["siteContent"],
    queryFn: getSiteContent,
  });

  const rawItems: CountryData[] = siteContent?.home?.countrySelector?.items ?? [];

  const sortedCountries = [...rawItems].sort((a, b) => {
    if (a.country === "AUSTRALIA") return -1;
    if (b.country === "AUSTRALIA") return 1;
    return a.priority - b.priority;
  });

  useEffect(() => {
    if (sortedCountries.length && !selected) {
      const aus = sortedCountries.find(c => c.country === "AUSTRALIA") ?? sortedCountries[0];
      setSelected(aus);
    }
  }, [sortedCountries.length]);

  const handleSelect = (country: CountryData) => {
    setSelected(country);
    setIsOpen(false);
    setTimeout(() => {
      if (country.website) window.open(country.website, "_blank", "noopener,noreferrer");
    }, 100);
  };

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  if (sortedCountries.length === 0) return null;

  return (
    <div ref={dropdownRef} className="relative z-50">
      <DropdownMenu open={isOpen} onOpenChange={setIsOpen}>
        <DropdownMenuTrigger asChild>
          <Button
            variant="outline"
            className="bg-[#003366] text-white px-4 py-2 rounded-full flex items-center gap-2 hover:bg-white hover:text-[#003366] transition border-0"
            aria-label="Switch country or region"
          >
            <Globe className="w-4 h-4" />
            <span className="flex items-center gap-1 text-sm">
              Switch Country <ChevronDown className="h-3 w-3 ml-1" />
            </span>
          </Button>
        </DropdownMenuTrigger>

        <DropdownMenuContent
          align="center"
          className="w-[280px] border border-amber-100 bg-white p-2 rounded-lg shadow-xl max-h-[90vh]"
          onPointerDownOutside={(e) => e.preventDefault()}
        >
          <ScrollArea className="h-[calc(100vh-120px)] w-full pr-2 overflow-y-auto">
            <div className="grid grid-cols-1 gap-1 p-1">
              {sortedCountries.map((country) => (
                <DropdownMenuItem
                  key={country.country}
                  onSelect={(e) => {
                    e.preventDefault();
                    handleSelect(country);
                  }}
                  className="cursor-pointer hover:bg-amber-50 p-2 rounded-md flex items-center gap-2 transition-colors"
                >
                  <motion.div whileHover={{ scale: 1.03 }} className="flex items-center w-full">
                    <div className="flex-shrink-0">
                      {country.flag ? (
                        <img
                          src={country.flag}
                          alt={`${country.country} flag`}
                          className="w-6 h-6 rounded-sm shadow-sm object-cover"
                          onError={(e) => {
                            (e.target as HTMLImageElement).style.display = 'none';
                          }}
                        />
                      ) : (
                        <div className="w-6 h-6 bg-gray-200 rounded-sm flex items-center justify-center">
                          <Globe className="w-4 h-4 text-gray-400" />
                        </div>
                      )}
                    </div>
                    <div className="ml-3 flex-1">
                      <div className="font-medium text-sm">{country.country}</div>
                      <div className="text-xs text-gray-500">{country.company || "—"}</div>
                    </div>
                  </motion.div>
                </DropdownMenuItem>
              ))}
            </div>
          </ScrollArea>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
};

export default CountrySelector;
