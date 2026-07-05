
const API_BASE = '/api';
const TOKEN_KEY = 'adminToken';

export const login = async (email: string, password: string): Promise<{ success: boolean; error?: string }> => {
  try {
    const res = await fetch(`${API_BASE}/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
    });
    const data = await res.json();
    if (!res.ok) return { success: false, error: data.error || 'Login failed' };
    localStorage.setItem(TOKEN_KEY, data.token);
    return { success: true };
  } catch {
    return { success: false, error: 'Network error. Please try again.' };
  }
};

export const logout = () => localStorage.removeItem(TOKEN_KEY);

export const isLoggedIn = (): boolean => !!localStorage.getItem(TOKEN_KEY);

export const getAuthHeaders = (): Record<string, string> => {
  const token = localStorage.getItem(TOKEN_KEY);
  return token ? { Authorization: `Bearer ${token}` } : {};
};

const defaultContent = {
  home: {
    seo: {
      title: "One Global Logistics | Global Freight & NVOCC Solutions",
      description: "One Global Logistics delivers reliable global freight forwarding, NVOCC, and supply chain solutions for businesses worldwide.",
      keywords: "One Global Logistics, global logistics, freight forwarding, NVOCC, supply chain, shipping services",
    },
    heroSlider: {
      slides: [
        { src: "/h1.jpg", text: "Cost effective and top quality LCL & FCL services" },
        { src: "/h2.jpg", text: "Top-notch warehousing services for all your shipments" },
        { src: "/h3.jpg", text: "Get the best LCL & FCL services at unbeatable prices" },
        { src: "/h4.png", text: "Get the best logistics service at very competitive prices" },
        { src: "/15.png", text: "Cost effective and top quality LCL & FCL services" },
        { src: "/13.png", text: "Top-notch warehousing services for all your shipments" },
        { src: "/12.png", text: "Get the best LCL & FCL services at unbeatable prices" },
        { src: "/14.png", text: "Get the best logistics service at very competitive prices" },
      ],
      intervalMs: 5000,
    },
    hero: {
      title: "Global Logistics Solutions",
      subtitle: "Connecting the World, Delivering Excellence",
      description: "One Global Logistics delivers reliable global freight forwarding, NVOCC, and supply chain solutions for businesses worldwide.",
      ctaText: "Get a Quote",
      ctaLink: "/contact",
    },
    aboutUs: {
      title: "About Us",
      description: "One Global Logistics LLC is a multinational logistics company headquartered in the UAE, offering end-to-end supply chain solutions across air, sea, and land. With a strong presence in many countries and a dedicated team of logistics professionals, we ensure reliability, speed, and transparency in every shipment.",
      image: "/about.jpg",
      buttonText: "Learn More",
      buttonLink: "/about",
    },
    whyChooseUs: {
      title: "Why Choose Us",
      subtitle: "We deliver world-class logistics excellence through innovation, expertise, and a customer-first approach.",
      items: [
        { title: "Global Network" },
        { title: "24/7 Customer Support" },
        { title: "Integrated Tracking Systems" },
        { title: "Experienced Operations Team" },
        { title: "Cost-Effective Solutions" },
      ],
    },
    services: {
      title: "Core Services",
      subtitle: "Comprehensive logistics solutions built for speed, reliability, and control.",
      items: [
        { title: "Air Freight", image: "/aircargo2.png", link: "/services/air-freight", points: ["Express & deferred services", "Airport-to-airport & door-to-door", "Dangerous goods & temperature-sensitive cargo"] },
        { title: "Sea Freight", image: "/oceanf.png", link: "/services/sea-freight", points: ["FCL / LCL shipping", "Breakbulk and Ro-Ro solutions", "Global consolidation services"] },
        { title: "Road Freight", image: "/CARGO.png", link: "/services/road-freight", points: ["GCC distribution", "Cross-border trucking", "Last-mile delivery"] },
        { title: "Customs Clearance & Documentation", image: "/lovable-uploads/cc.jpg", link: "/services/customs-clearance", points: ["Import/export documentation", "Free zone & mainland clearance", "Compliance support"] },
        { title: "Warehousing & Distribution", image: "/warhouseh1.png", link: "/services/warehousing", points: ["Bonded & non-bonded facilities", "Inventory management", "Value-added services"] },
        { title: "Project Logistics", image: "/h4.png", link: "/services/project-logistics", points: ["Planning & Coordination", "Operations & Management", "Compliance & Support"] },
        { title: "3PL (Third-Party Logistics)", image: "/abstract-glowing-blurry-global-delivery-scheme-hol-2025-10-15-01-51-06-utc.jpg", link: "/services/3pl", points: ["Integrated logistics and supply chain outsourcing", "Scalable warehousing, distribution, and transportation management", "Technology-driven visibility and real-time tracking"] },
      ],
    },
    industries: {
      title: "Industries We Serve",
      subtitle: "Tailored logistics & infrastructure for high-performance operations across key sectors.",
      items: [
        { title: "Oil & Gas" },
        { title: "Retail & E-commerce" },
        { title: "FMCG" },
        { title: "Automotive" },
        { title: "Healthcare & Pharma" },
        { title: "Construction" },
      ],
    },
    globalPresenceSection: {
      title: "Global Presence",
      description: "Our logistics network spans across continents, enabling seamless global shipping solutions.",
      countries: ["UAE", "Qatar", "India", "China", "Germany", "USA", "South Africa", "Singapore", "Malaysia"],
      ctaText: "Explore Our Global Network",
      ctaLink: "/global-presence",
    },
    portalLinks: {
      items: [
        { title: "Customer Portal", url: "" },
        { title: "Partner Portal", url: "" },
        { title: "Tracking", url: "" },
        { title: "Sailing Schedule", url: "" },
        { title: "Online Quote", url: "/contact" },
      ],
    },
    quickEnquiry: {
      title: "We're here to help",
      description: "Reach our team for enquiries, partnerships, or support. We usually respond within one business day.",
      address: "One Global Logistics LLC, Office #509, Al Nazar Plaza, Oud Metha, Dubai, UAE.",
      phone: "+971 0563440073",
      email: "info@onegloballogistics.co",
      website: "www.onegloballogistics.co",
      linkedin: "https://www.linkedin.com/company/one-glogal-logistics-llc/",
      linkedinLabel: "onegloballogistics",
    },
    memberships: {
      title: "Our Memberships & Certifications",
      subtitle: "Globally recognized and trusted",
    },
    countrySelector: {
      items: [
        { country: "SINGAPORE", company: "GC", website: "https://www.globalconsol.com/", flag: "/sg.svg", priority: 1 },
        { country: "MALAYSIA", company: "OECL", website: "https://www.oecl.sg/malaysia/home", flag: "/my.svg", priority: 2 },
        { country: "INDONESIA", company: "OECL", website: "https://www.oecl.sg/indonesia/home", flag: "/id.svg", priority: 3 },
        { country: "THAILAND", company: "OECL", website: "https://www.oecl.sg/thailand/home", flag: "/th.svg", priority: 4 },
        { country: "MYANMAR", company: "GC", website: "https://www.globalconsol.com", flag: "/mm.svg", priority: 5 },
        { country: "AUSTRALIA", company: "GGL", website: "https://www.gglaustralia.com/", flag: "/au.svg", priority: 6 },
        { country: "INDIA", company: "GGL", website: "https://www.gglindia.com/", flag: "/in.svg", priority: 7 },
        { country: "BANGLADESH", company: "GC", website: "https://www.globalconsol.com/bangladesh/home", flag: "/bd.svg", priority: 8 },
        { country: "SRI LANKA", company: "GC", website: "https://www.globalconsol.com/sri-lanka/home", flag: "/lk.svg", priority: 9 },
        { country: "PAKISTAN", company: "GC", website: "https://www.globalconsol.com/pakistan/home", flag: "/pk.svg", priority: 10 },
        { country: "QATAR", company: "ONE GLOBAL", website: "https://oneglobalqatar.com/", flag: "/qa.svg", priority: 11 },
        { country: "SAUDI ARABIA", company: "Amass", website: "https://www.amassmiddleeast.com/", flag: "/sa.svg", priority: 12 },
        { country: "USA", company: "GGL", website: "https://gglusa.us/", flag: "/us.svg", priority: 13 },
        { country: "UK", company: "GGL", website: "https://www.ggl.sg/uk", flag: "/gb.svg", priority: 14 },
      ],
    },
  },
  about: {
    seo: {
      title: "About Us | One Global Logistics",
      description: "Learn about One Global Logistics, our mission, values, and commitment to delivering efficient worldwide logistics services.",
      keywords: "about One Global Logistics, logistics company profile, global freight experts, logistics mission",
    },
    hero: {
      title: "About Our Company",
      description: "We are redefining global logistics through our commitment to innovation, reliability, and seamless connectivity across the world.",
    },
    aboutSection: {
      title: "Your Trusted Partner in Global Logistics",
      subtitle: "Connecting Continents, Delivering Excellence",
      description: "With a legacy of excellence and a future-focused vision, One Global Logistics is your dedicated partner for navigating the complexities of international trade. We blend deep industry expertise with cutting-edge technology to deliver customized, efficient, and reliable logistics solutions that empower your business to thrive on a global scale.",
    },
    visionMission: {
      vision: {
        title: "Our Vision",
        description: "To be the world's most trusted and innovative logistics partner, empowering global trade and connecting businesses to new opportunities with seamless, sustainable, and technology-driven solutions.",
      },
      mission: {
        title: "Our Mission",
        description: "To deliver exceptional logistics services by combining our global network with local expertise, fostering a culture of reliability, and investing in technology that provides transparency and efficiency for our clients.",
      },
    },
  },
  services: {
    seo: {
      title: "Our Services | One Global Logistics",
      description: "Explore the full range of logistics services offered by One Global Logistics including air freight, ocean freight, customs clearance, and more.",
      keywords: "logistics services, freight forwarding, customs clearance, warehousing, transportation",
    },
    hero: {
      title: "Our Services",
      description: "Comprehensive logistics solutions tailored to your business needs.",
      image: "/lovable-uploads/airfreight.jpg",
    },
    items: [
      { title: "Air Freight", image: "/aircargo2.png", link: "/services/air-freight", points: ["Express & deferred services", "Airport-to-airport & door-to-door", "Dangerous goods & temperature-sensitive cargo"] },
      { title: "Sea Freight", image: "/oceanf.png", link: "/services/sea-freight", points: ["FCL / LCL shipping", "Breakbulk and Ro-Ro solutions", "Global consolidation services"] },
      { title: "Road Freight", image: "/CARGO.png", link: "/services/road-freight", points: ["GCC distribution", "Cross-border trucking", "Last-mile delivery"] },
      { title: "Customs Clearance & Documentation", image: "/lovable-uploads/cc.jpg", link: "/services/customs-clearance", points: ["Import/export documentation", "Free zone & mainland clearance", "Compliance support"] },
      { title: "Warehousing & Distribution", image: "/warhouseh1.png", link: "/services/warehousing", points: ["Bonded & non-bonded facilities", "Inventory management", "Value-added services"] },
      { title: "Project Logistics", image: "/projectcargo.png", link: "/services/project-logistics", points: ["Planning & Coordination", "Operations & Management", "Compliance & Support"] },
      { title: "3PL (Third-Party Logistics)", image: "/3pl.png", link: "/services/3pl", points: ["Integrated logistics and supply chain outsourcing", "Scalable warehousing, distribution, and transportation management", "Technology-driven visibility and real-time tracking"] },
    ],
  },
  contact: {
    seo: {
      title: "Contact Us | One Global Logistics",
      description: "Get in touch with One Global Logistics for shipment inquiries, logistics support, and tailored freight solutions.",
      keywords: "contact One Global Logistics, logistics inquiry, freight support, shipping contact",
    },
    hero: {
      title: "Get in Touch",
      description: "We're here to help and answer any questions you might have.",
    },
    info: {
      address: "One Global Logistics LLC, Office #509, Al Nazar Plaza, Oud Metha, Dubai, UAE.",
      email: "info@onegloballogistics.co",
      phone: "+971 0563440073",
      hours: "Monday - Friday: 9:00 AM - 6:00 PM",
      website: "www.onegloballogistics.co",
      linkedin: "https://www.linkedin.com/company/one-glogal-logistics-llc/",
    },
  },
  careers: {
    seo: {
      title: "Careers | One Global Logistics",
      description: "Join the One Global Logistics team. Explore career opportunities in freight forwarding and global logistics.",
      keywords: "careers, jobs, One Global Logistics, logistics jobs, freight forwarding careers",
    },
    hero: {
      title: "Join Our Team",
      description: "Be part of a world-class logistics company that is shaping the future of global trade.",
    },
    cta: {
      title: "Ready to Start Your Journey?",
      description: "Send your resume to careers@onegloballogistics.co and we'll be in touch.",
    },
  },
  globalPresence: {
    seo: {
      title: "Global Presence | One Global Logistics",
      description: "One Global Logistics operates across multiple countries. Discover our worldwide office network.",
      keywords: "global presence, worldwide offices, international logistics, One Global Logistics locations",
    },
    hero: {
      title: "Our Global Presence",
      description: "With offices and partners strategically located around the world, we ensure seamless logistics solutions wherever you need them.",
    },
    mapEmbedUrl: "https://www.google.com/maps/d/embed?mid=1CGPTRpMsSQAva-KitDXZTYiMv1mHnDA&ehbc=2E312F&noprof=1",
    countries: [
      {
        code: "in",
        name: "India",
        lat: 19.00745,
        lng: 73.03271,
        cities: [
          { name: "Mumbai", lat: 19.00745, lng: 73.03271, address: "407, mayuresh planet, plot no - 42 & 43, sector-15, cbd belapur, navi mumbai, maharashtra, 400614", phone: "+91 2245174102, +91 2245174109", email: "info.india@ggl.sg" },
          { name: "Delhi", lat: 28.53837, lng: 77.29022, address: "JA 511, DLF Tower A, Jasola District Centre, New Delhi, 110025", phone: "+91 9999022030", email: "info.india@ggl.sg" },
          { name: "Chennai", lat: 13.0827, lng: 80.2707, address: "Old No G1, New G3, KAIZEN 2nd & 3rd Floor Plot No, 565Q, G Block, Annanagar East, Chennai, Tamil Nadu 600102", phone: "+91 9123523496", email: "info.india@ggl.sg" },
          { name: "Bangalore", lat: 12.9716, lng: 77.5946, address: "No 2M-216, First Floor, 2nd Main, East Of NGEF Layout, Kasturinagar, Bangalore-560043", phone: "+91 9986949743", email: "info.india@ggl.sg" },
          { name: "Kolkata", lat: 22.5726, lng: 88.3639, address: "Room No - 29, 4th Floor, 6, Jawaharlal Nehru Rd, Siddha Esplanade, Kolkata, West Bengal 700013", phone: "+91 6290921534", email: "info.india@ggl.sg" },
        ],
      },
      {
        code: "sg",
        name: "Singapore",
        lat: 1.3521,
        lng: 103.8198,
        cities: [
          { name: "Singapore", lat: 1.3521, lng: 103.8198, address: "Blk 511 Kampong Bahru Road, #03-01 Keppel Distripark, Singapore - 099447", phone: "+65 69084188", email: "info.sg@globalconsol.com" },
        ],
      },
      {
        code: "my",
        name: "Malaysia",
        lat: 1.4842,
        lng: 103.7629,
        cities: [
          { name: "Pasir Gudang", lat: 1.4842, lng: 103.7629, address: "Unit 20-03A, Level 20 Menara Zurich, 15 Jalan Dato Abdullah Tahir, 80300 Johor Bahru", phone: "+603-3319 2778", email: "info@oecl.sg" },
          { name: "Port Klang", lat: 2.9982, lng: 101.3831, address: "MTBBT 2, 3A-5, Jalan Batu Nilam 16, The Landmark, Bandar Bukit Tinggi 2, 41200, Klang, Selangor", phone: "+603-3319 2778", email: "info@oecl.sg" },
        ],
      },
      {
        code: "id",
        name: "Indonesia",
        lat: -6.2088,
        lng: 106.8456,
        cities: [
          { name: "Jakarta", lat: -6.2088, lng: 106.8456, address: "408, Lina Building, JL.HR Rasuna Said kav B7, Jakarta", phone: "+62 21 529 20292", email: "logistics.jkt@oecl.sg" },
          { name: "Surabaya", lat: -7.2575, lng: 112.7521, address: "Japfa Indoland Center, Japfa Tower 1, Lantai 4/401-A JL Jend, Basuki Rahmat 129-137, Surabaya 60271", phone: "+62 21 529 20292", email: "logistics.jkt@oecl.sg" },
        ],
      },
      {
        code: "th",
        name: "Thailand",
        lat: 13.72957,
        lng: 100.53095,
        cities: [
          { name: "Bangkok", lat: 13.72957, lng: 100.53095, address: "109 CCT Building, 3rd Floor, Rm.3, Surawong Road, Suriyawongse, Bangrak, Bangkok 10500", phone: "+662-634-3240", email: "info@oecl.sg" },
        ],
      },
      {
        code: "lk",
        name: "Sri Lanka",
        lat: 6.9271,
        lng: 79.8612,
        cities: [
          { name: "Colombo", lat: 6.9271, lng: 79.8612, address: "Ceylinco House, 9th Floor, No. 69, Janadhipathi Mawatha, Colombo 01, Sri Lanka", phone: "+94 114477499", email: "info.cmb@globalconsol.com" },
        ],
      },
      {
        code: "bd",
        name: "Bangladesh",
        lat: 23.8103,
        lng: 90.4125,
        cities: [
          { name: "Dhaka", lat: 23.8103, lng: 90.4125, address: "ID #9-N (New), 9-M(Old-N), 9th floor, Tower 1, Police Plaza Concord No.2, Road # 144, Gulshan Model Town, Dhaka 1215", phone: "+880 1716 620989", email: "info@globalconsol.com" },
        ],
      },
      {
        code: "pk",
        name: "Pakistan",
        lat: 24.8608,
        lng: 67.0097,
        cities: [
          { name: "Karachi", lat: 24.8608, lng: 67.0097, address: "Suite No. 507 & 508, 5th Floor Fortune Center, Block-6, P.E.C.H.S, Shahrah-e-Faisal, Karachi", phone: "+92 21 34542881", email: "info.pk@ggl.sg" },
          { name: "Lahore", lat: 31.5204, lng: 74.3487, address: "Office # 301, 3rd Floor, Gulberg Arcade Main Market, Gulberg 2, Lahore", phone: "+92 42-35782306", email: "info.pk@globalconsol.com" },
        ],
      },
      {
        code: "qa",
        name: "Qatar",
        lat: 25.276987,
        lng: 51.520008,
        cities: [
          { name: "Doha", lat: 25.276987, lng: 51.520008, address: "Office no: 48, 2nd Floor, Al matar Centre, Old Airport Road Doha", phone: "0974 33622555", email: "" },
        ],
      },
      {
        code: "sa",
        name: "Saudi Arabia",
        lat: 26.4207,
        lng: 50.0888,
        cities: [
          { name: "Dammam", lat: 26.4207, lng: 50.0888, address: "Building No.2817, Secondary No9403, King Faisal Road, Al Tubebayshi Dist, Dammam, KSA 32233", phone: "+966 13 343 0003", email: "" },
          { name: "Riyadh", lat: 24.7136, lng: 46.6753, address: "Room No. T18, Rail Business Centre, Bldg No. 3823, Omar Aimukhtar St, Thulaim, Riyadh 11332", phone: "+966 11295 0020", email: "" },
          { name: "Jeddah", lat: 21.4858, lng: 39.1925, address: "Al-Madinah Al-Munawarah Road, Al Sharafeyah, Jeddah 4542-22234, Kingdom of Saudi Arabia", phone: "+966 12 578 0874", email: "" },
        ],
      },
      {
        code: "us",
        name: "United States",
        lat: 41.8622,
        lng: -87.7209,
        cities: [
          { name: "Chicago", lat: 41.8622, lng: -87.7209, address: "939 W. North Avenue, Suite 750, Chicago, IL 60642", phone: "+1 847 254 7320", email: "info@gglusa.us" },
          { name: "New York / NJ", lat: 40.5330, lng: -74.3481, address: "New Jersey Branch, 33 Wood Avenue South Suite 600, Iselin, NJ 08830", phone: "+1 732 456 6780", email: "info@gglusa.us" },
          { name: "Los Angeles", lat: 33.8636, lng: -118.2200, address: "2250 South Central Avenue Compton, CA 90220", phone: "+1 310 928 3903", email: "info@gglusa.us" },
        ],
      },
      {
        code: "gb",
        name: "United Kingdom",
        lat: 51.52168,
        lng: -0.14367,
        cities: [
          { name: "London", lat: 51.52168, lng: -0.14367, address: "167-169 Great Portland Street 5th Floor, London W1W 5PF, United Kingdom", phone: "+44 (0) 203 393 9508", email: "" },
        ],
      },
      {
        code: "au",
        name: "Australia",
        lat: -37.7064,
        lng: 144.8503,
        cities: [
          { name: "Melbourne", lat: -37.7064, lng: 144.8503, address: "Suite 5, 7-9 Mallet Road, Tullamarine, Victoria, 3043", phone: "+61 432254969", email: "info@gglaustralia.com" },
        ],
      },
    ],
  },
  airFreight: {
    seo: {
      title: "Air Freight Services | One Global Logistics",
      description: "Fast and reliable air freight solutions for time-sensitive cargo. Global air freight forwarding services.",
      keywords: "air freight, air cargo, express air shipping, international air freight",
    },
    hero: {
      title: "Air Freight Services",
      description: "Fast, reliable air cargo solutions for time-sensitive shipments worldwide.",
      image: "/lovable-uploads/airfreight.jpg",
    },
    main: {
      title: "Global Air Freight Solutions",
      description1: "When speed is critical, our air freight services deliver. We provide comprehensive air cargo solutions connecting major hubs worldwide with competitive rates and reliable transit times.",
      description2: "Our partnerships with leading airlines ensure your cargo gets priority handling, whether it's standard cargo, express shipments, or special goods requiring temperature control or hazmat handling.",
    },
    features: [
      { title: "Express Air Freight", description: "Priority shipments delivered within 24-48 hours to major global destinations." },
      { title: "Charter Services", description: "Dedicated aircraft for oversized or urgent cargo that can't wait." },
      { title: "Door-to-Door Delivery", description: "Full pickup and delivery service from origin to final destination." },
    ],
    cta: {
      title: "Need Air Freight Services?",
      description: "Contact us today for competitive rates and fast transit times.",
    },
  },
  oceanFreight: {
    seo: {
      title: "Ocean Freight Services | One Global Logistics",
      description: "Cost-effective ocean freight solutions including FCL, LCL, and NVOCC services.",
      keywords: "ocean freight, sea freight, FCL, LCL, NVOCC, container shipping",
    },
    hero: {
      title: "Ocean Freight Services",
      description: "Cost-effective sea freight solutions for bulk and containerized cargo worldwide.",
      image: "/lovable-uploads/ocean.jpg",
    },
    main: {
      title: "Comprehensive Ocean Freight Solutions",
      description1: "Our ocean freight services cover everything from Full Container Loads (FCL) to Less than Container Load (LCL) consolidations, providing flexible and cost-effective solutions for your cargo needs.",
      description2: "As a licensed NVOCC, we have direct contracts with major ocean carriers, ensuring competitive pricing and reliable space allocation for your shipments.",
    },
    features: [
      { title: "FCL Services", description: "Dedicated containers for large volume shipments with direct port-to-port service." },
      { title: "LCL Consolidation", description: "Share container space for smaller shipments, reducing costs without compromising service." },
      { title: "NVOCC Services", description: "Non-Vessel Operating Common Carrier services with our own bills of lading." },
    ],
    cta: {
      title: "Need Ocean Freight Services?",
      description: "Get competitive rates for your sea freight shipments today.",
    },
  },
  customsClearance: {
    seo: {
      title: "Customs Clearance Services | One Global Logistics",
      description: "Expert solutions for seamless border crossings and efficient customs clearance for your shipments.",
      keywords: "customs clearance, import clearance, export clearance, regulatory compliance, logistics",
    },
    hero: {
      title: "Customs Clearance Services",
      description: "Expert solutions for seamless border crossings",
      image: "/lovable-uploads/cc.jpg",
    },
    main: {
      title: "Seamless Customs Clearance Solutions",
      description1: "Navigating the complexities of global trade is simplified with our expert customs clearance services. We ensure your shipments move smoothly across borders, handling all aspects of the process from accurate documentation and tariff classification to regulatory compliance and specialized cargo handling.",
      description2: "Our experienced team stays abreast of evolving regulations, leverages advanced technology for expedited clearance, and maintains strong relationships with customs authorities worldwide.",
    },
    features: [
      { title: "Documentation Expertise", description: "Our team ensures all your customs documentation is accurate, complete, and submitted correctly, preventing delays and ensuring compliance with international regulations." },
      { title: "Regulatory Compliance", description: "Stay compliant with constantly evolving international trade regulations. We keep up-to-date with changes to ensure your shipments meet all legal requirements." },
      { title: "Expert Consultation", description: "Our customs experts provide guidance on duty and tax implications, helping you make informed decisions and optimize your international shipping strategy." },
    ],
    additionalServices: {
      import: {
        title: "Import Clearance",
        description: "Our import clearance services streamline the process of bringing goods into the country, ensuring compliance with local regulations and minimizing delays.",
        items: ["Duty and tax calculation", "Entry preparation and filing", "Tariff classification", "Customs examination support"],
      },
      export: {
        title: "Export Clearance",
        description: "Our export clearance services ensure your goods leave the country efficiently, with all necessary documentation and compliance requirements met.",
        items: ["Export documentation preparation", "License and permit management", "Security filing and compliance", "Electronic export information filing"],
      },
    },
    cta: {
      title: "Need Customs Clearance Services?",
      description: "Contact our customs experts today for seamless border crossings.",
    },
  },
  warehousing: {
    seo: {
      title: "Warehousing & Distribution | One Global Logistics",
      description: "Strategic warehousing and distribution solutions to optimize your supply chain.",
      keywords: "warehousing, distribution, 3PL, storage, supply chain, logistics",
    },
    hero: {
      title: "Warehousing & Distribution",
      description: "Strategic storage and distribution solutions to streamline your supply chain.",
      image: "/lovable-uploads/warehouse.jpg",
    },
    main: {
      title: "Advanced Warehousing Solutions",
      description1: "Our state-of-the-art warehouse facilities are strategically located to optimize your distribution network. We offer flexible storage solutions, inventory management, and value-added services.",
      description2: "With real-time inventory visibility and advanced warehouse management systems, we ensure your goods are stored safely and distributed efficiently.",
    },
    features: [
      { title: "Inventory Management", description: "Real-time stock tracking and reporting for complete visibility." },
      { title: "Pick & Pack", description: "Efficient order fulfillment with quality control at every step." },
      { title: "Cross-Docking", description: "Rapid transfer of goods with minimal storage time." },
    ],
    cta: {
      title: "Need Warehousing Services?",
      description: "Contact us to discuss your storage and distribution requirements.",
    },
  },
  transportation: {
    seo: {
      title: "Transportation Services | One Global Logistics",
      description: "Reliable road, rail, and multimodal transportation solutions for your cargo.",
      keywords: "transportation, trucking, road freight, rail freight, multimodal, logistics",
    },
    hero: {
      title: "Transportation Services",
      description: "Reliable and efficient ground transportation solutions across borders.",
      image: "/lovable-uploads/transport.jpg",
    },
    main: {
      title: "Comprehensive Transportation Solutions",
      description1: "Our transportation services cover road, rail, and multimodal solutions to connect your cargo from origin to destination efficiently and cost-effectively.",
      description2: "With a fleet of modern vehicles and strategic partnerships with trusted carriers, we ensure your goods arrive safely and on schedule.",
    },
    features: [
      { title: "Road Freight", description: "Full truck load and LTL services with nationwide coverage." },
      { title: "Rail Freight", description: "Cost-effective rail solutions for long-distance and heavy cargo." },
      { title: "Multimodal Transport", description: "Integrated solutions combining road, rail, sea, and air." },
    ],
    cta: {
      title: "Need Transportation Services?",
      description: "Get in touch for competitive transport rates and reliable service.",
    },
  },
  projectCargo: {
    seo: {
      title: "Project Cargo Services | One Global Logistics",
      description: "Specialized logistics for large, heavy, and complex project cargo. We manage oversized and heavy-lift shipments with precision.",
      keywords: "project cargo, heavy lift, oversized cargo, multimodal transport, logistics solutions",
    },
    hero: {
      title: "Project Cargo Services",
      description: "Specialized handling for oversized, heavy-lift, and complex industrial shipments.",
      image: "/projectcargo.png",
    },
    main: {
      title: "Expert Project Cargo Management",
      description1: "We specialize in managing project cargo—the transportation of large, heavy, high-value, or complex pieces of equipment and materials essential to major infrastructure, engineering, or industrial projects.",
      description2: "Our expertise ensures that these shipments receive the customized handling, multimodal transport solutions, and precise coordination needed to meet strict timelines and safety standards.",
    },
    characteristics: {
      title: "Key Characteristics of Project Cargo",
      items: [
        { title: "Oversized & Heavy Lift", description: "We handle cargo that exceeds standard shipping dimensions, such as turbines, generators, construction machinery, oil rigs, and windmill components." },
        { title: "Customized Handling", description: "Our services include specialized equipment like cranes, flat racks, heavy-duty trailers, and rigging systems to ensure safe and efficient transport." },
        { title: "Multimodal Transport", description: "We coordinate multiple modes of transport—sea, air, road, and rail—to move cargo from the origin to often remote or underdeveloped project sites." },
        { title: "Regulatory Complexity", description: "We manage permits, route surveys, customs clearance, and coordination with local authorities to navigate the complexities of international logistics." },
      ],
    },
    cta: {
      title: "Let Us Move Your Project Forward",
      description: "From the first mile to the final lift, we are your strategic partner in project cargo and international logistics.",
    },
  },
  threePL: {
    seo: {
      title: "3PL Services | One Global Logistics",
      description: "Third-party logistics (3PL) solutions for end-to-end supply chain management.",
      keywords: "3PL, third party logistics, supply chain management, outsourced logistics",
    },
    hero: {
      title: "Third Party Logistics (3PL)",
      description: "End-to-end supply chain solutions that let you focus on your core business.",
      image: "/3pl.png",
    },
    main: {
      title: "Comprehensive 3PL Services",
      description1: "Our 3PL services provide a complete outsourced logistics solution, handling everything from warehousing and transportation to order fulfillment and reverse logistics.",
      description2: "By partnering with us for your 3PL needs, you gain access to our expertise, infrastructure, and technology without the capital investment.",
    },
    features: [
      { title: "Supply Chain Management", description: "End-to-end visibility and control of your entire supply chain." },
      { title: "Order Fulfillment", description: "Fast, accurate order processing and delivery to your customers." },
      { title: "Reverse Logistics", description: "Efficient returns management and processing." },
    ],
    cta: {
      title: "Ready to Outsource Your Logistics?",
      description: "Discover how our 3PL solutions can transform your supply chain.",
    },
  },
  header: {
    logo: "/ogl-logo.png",
    logo2: "/group.png",
    logo2Url: "https://www.1ge.sg/",
    navLinks: [
      { label: "Home", path: "/" },
      { label: "About Us", path: "/about" },
      { label: "Services", path: "/services" },
      { label: "Careers", path: "/careers" },
      { label: "Global Presence", path: "/global-presence" },
    ],
    ctaLabel: "Get A Quote",
    ctaLink: "/contact",
  },
  footer: {
    logo: "/ogl-logo.png",
    tagline: "One Global Logistics LLC is a multinational logistics company headquartered in the UAE, offering end-to-end supply chain solutions across air, sea, and land.",
    linkedinUrl: "https://www.linkedin.com/company/one-glogal-logistics-llc/",
    address: "One Global Logistics LLC, Office #509, Al Nazar Plaza, Oud Metha, Dubai, UAE.",
    email: "info@onegloballogistics.co",
    phone: "+971 0563440073",
    copyright: "© {year} One Global Logistics. All Rights Reserved.",
    navLinks: [
      { label: "Home", path: "/" },
      { label: "About", path: "/about" },
      { label: "Services", path: "/services" },
      { label: "Contact Us", path: "/contact" },
      { label: "Terms of Use", path: "/terms" },
      { label: "Privacy Policy", path: "/privacy" },
    ],
  },
  terms: {
    seo: {
      title: "Terms of Use | One Global Logistics",
      description: "Read the Terms of Use for the One Global Logistics website.",
      keywords: "terms of use, legal, website terms",
    },
    hero: {
      title: "Terms of Use",
      subtitle: "Please read these terms carefully before using our website and services.",
      lastUpdated: "June 20, 2025",
    },
    intro: "Welcome to One Global Logistics LLC. By accessing or using this website, you agree to be legally bound by these Terms of Use. If you do not accept all the Terms of Use, please refrain from accessing or utilizing the website.",
    sections: [
      { title: "User Eligibility", content: "One Global Logistics provides the Website exclusively to entities and individuals who have reached the legal age of majority and have the legal capacity to enter into binding agreements under applicable law. If you do not meet these criteria, you are not authorized to use the Website." },
      { title: "Scope of Terms", content: "These Terms of Use govern your use of the Website and all related applications, software, and services, collectively referred to as \"Services.\" Specific terms or agreements, known as \"Service Agreements,\" may apply to certain Services or items provided through the Website." },
      { title: "Modifications", content: "One Global Logistics reserves the right to modify these Terms of Use at any time. Your continued use of the Website after any changes signifies your acceptance of such modifications. We may alter, supplement, delete, or update any aspect of the Website without notice." },
      { title: "Privacy Notice", content: "By providing any individual's personal information to One Global Logistics, you affirm that you have obtained all necessary consents for the processing of such personal information as required by the Services. Please refer to our Privacy Policy for detailed information." },
      { title: "License and Ownership", content: "All intellectual property rights related to the Website and its contents are the exclusive property of One Global Logistics, its affiliates, or third parties. You are granted a limited, personal, non-transferable, non-sublicensable, and revocable license to access and use the Website as presented." },
      { title: "Restrictions on Website Use", content: "You must not: conceal the origin of information transmitted through the Website; place false or misleading information on the Website; upload content containing viruses or malicious code; use the Website in a manner that adversely affects its performance; or frame any portion of the Content without express written consent." },
      { title: "Outbound Links", content: "The Website may contain links to third-party websites and resources. These links are provided for your convenience and do not signify our endorsement of their content. We are not responsible for the availability of linked sites or their content and activities." },
      { title: "Termination", content: "One Global Logistics reserves the right to terminate or suspend your use of the Website at its sole discretion, without prior notice or reason. Upon termination, you must immediately cease using the Website and destroy any copies of the Content you have made." },
      { title: "Disclaimer of Warranties", content: "One Global Logistics makes no guarantees regarding the results you may achieve by using the Website or Services. They are provided \"as is\" without warranties of any kind, whether express, implied, statutory, or otherwise, including warranties of merchantability, non-infringement, and fitness for a particular purpose." },
      { title: "Limitation of Liability", content: "To the extent permitted by law, One Global Logistics, its affiliates, licensors, and suppliers are not liable for any incidental, direct, indirect, exemplary, punitive, or consequential damages, lost profits, or damages resulting from lost data or business interruption caused by the use of or inability to use the Website." },
      { title: "Governing Law", content: "These Terms of Use are governed by applicable law, and the competent courts shall have jurisdiction over any disputes arising from or related to these Terms of Use. You agree to use the Website in full compliance with all applicable laws, regulations, and rules." },
      { title: "General", content: "You may not transfer these Terms of Use or any of your rights, interests, or obligations. If any provision is found invalid, the remaining provisions shall remain in full force and effect. No waiver of any term shall be considered a continuing waiver." },
    ],
  },
  privacy: {
    seo: {
      title: "Privacy Policy | One Global Logistics",
      description: "Learn about how One Global Logistics handles and protects your data.",
      keywords: "privacy policy, data protection, user privacy",
    },
    hero: {
      title: "Privacy Policy",
      subtitle: "We are committed to protecting your privacy and ensuring transparent data practices.",
      lastUpdated: "June 20, 2025",
    },
    intro: "Welcome to One Global Logistics LLC. We are committed to protecting your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website and use our services.",
    sections: [
      { title: "Our Commitment to Privacy", content: "At One Global Logistics, we adhere to strict privacy principles by collecting only the essential information necessary for efficient communication. This streamlined approach minimizes the exposure of personal details. Our commitment to minimal data collection reflects our dedication to user privacy and ensures robust security measures. Users have full control over the information they choose to share, and we respect individual privacy preferences." },
      { title: "What Personal Information We Collect", content: "\"Personal Information\" refers to any data related to an identified or identifiable natural person. This includes details that can directly or indirectly identify an individual, such as their name, address, contact information (telephone number, mobile number, email address), identification numbers, location data, online identifiers, and specific characteristics related to their physical, physiological, mental, economic, cultural, or social identity." },
      { title: "What Data Do We Gather and When?", content: "We collect information including: Name — provided voluntarily when you contact us through our website. Email Address — provided when you contact us or subscribe to our services. Phone Number — optionally provided to enable direct communication. Location — may be provided when interacting with our services to offer location-specific assistance. We prioritize minimal data collection to optimize user interactions and facilitate effective communication." },
      { title: "How We Use Your Information", content: "We use collected information to: personalize user experience and tailor services to individual preferences; establish efficient communication channels to respond to inquiries and provide updates; analyze and enhance the functionality and performance of our services; process orders and transactions efficiently; monitor and enhance the security of our website and services; send promotional materials with user consent; comply with legal obligations when required." },
      { title: "How We Share Information with Third Parties", content: "We may share your information with: trusted third-party service providers who perform functions on our behalf (payment processing, shipping, marketing, customer support, IT security); business partners for co-branded products or promotions; legal authorities when required by applicable law; parties involved in corporate transactions such as mergers or acquisitions. We do not sell your personal information to third parties." },
      { title: "Security Measures", content: "We implement comprehensive measures to protect your personal data including: advanced encryption technologies; strict access controls and multi-factor authentication; regular security audits and assessments; robust firewall and intrusion detection systems; data anonymization and minimization practices; regular software updates and security patches; employee training on data protection best practices; comprehensive incident response procedures." },
      { title: "Cookies and Tracking", content: "We use cookies to identify users' login status and recognize repeat visitors. We utilize session cookies (which expire when the browser is closed) and persistent cookies (which remain until deleted). We may also use web beacons in our services and emails to track user engagement. Users can manage or disable cookies through their browser settings, although this may affect certain service functionalities." },
      { title: "Your Rights and Choices", content: "You have various rights regarding your personal information including: the right to access, review, and update your account information; the right to request corrections to inaccurate data; the right to request a copy of your personal data in a portable format; the right to request deletion of your account and associated personal information; the ability to manage cookie preferences through your browser settings; the right to opt out of marketing communications at any time." },
      { title: "Contact Us", content: "If you have any questions about this Privacy Policy or our data practices, please don't hesitate to contact us at info@onegloballogistics.co. We strive to respond to all inquiries promptly and provide you with the assistance you need. You may also write to us at: One Global Logistics LLC, Office #509, Al Nazar Plaza, Oud Metha, Dubai, UAE." },
    ],
  },
};

export type SiteContent = typeof defaultContent;

const deepMerge = (target: any, source: any): any => {
  const output = { ...target };
  for (const key of Object.keys(source)) {
    if (Array.isArray(target[key]) && !Array.isArray(source[key])) {
      output[key] = target[key];
    } else if (source[key] && typeof source[key] === 'object' && !Array.isArray(source[key])) {
      output[key] = deepMerge(target[key] ?? {}, source[key]);
    } else {
      output[key] = source[key];
    }
  }
  return output;
};

export const getSiteContent = async (): Promise<SiteContent> => {
  try {
    const res = await fetch(`${API_BASE}/content`);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    if (data && typeof data === 'object') {
      return deepMerge(defaultContent, data) as SiteContent;
    }
  } catch (err) {
    console.error('Failed to load content from API:', err);
  }
  return defaultContent;
};

export const updateSiteContent = async (content: SiteContent): Promise<{ success: boolean }> => {
  try {
    const res = await fetch(`${API_BASE}/content`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json', ...getAuthHeaders() },
      body: JSON.stringify(content),
    });
    if (res.status === 401) logout();
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return { success: true };
  } catch (err) {
    console.error('Failed to save content:', err);
    return { success: false };
  }
};

export const getPageContent = async <T extends keyof SiteContent>(page: T): Promise<SiteContent[T]> => {
  try {
    const res = await fetch(`${API_BASE}/content/${String(page)}`);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    if (data && typeof data === 'object') {
      return deepMerge(defaultContent[page], data);
    }
  } catch (err) {
    console.error(`Failed to load content for page "${String(page)}":`, err);
  }
  return defaultContent[page];
};

export const updatePageContent = async <T extends keyof SiteContent>(
  page: T,
  content: SiteContent[T]
): Promise<{ success: boolean }> => {
  try {
    const res = await fetch(`${API_BASE}/content/${String(page)}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json', ...getAuthHeaders() },
      body: JSON.stringify(content),
    });
    if (res.status === 401) logout();
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return { success: true };
  } catch (err) {
    console.error(`Failed to save content for page "${String(page)}":`, err);
    return { success: false };
  }
};

export const resetToDefaults = async (): Promise<void> => {
  await updateSiteContent(defaultContent);
};

export { defaultContent };
