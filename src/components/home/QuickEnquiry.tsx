import { motion } from "framer-motion";
import { MapPin, Phone, Mail, Globe, ArrowRight } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { getSiteContent, SiteContent } from "@/pages/api";

const fadeUp = {
  hidden: { opacity: 0, y: 18 },
  show: (i = 0) => ({ opacity: 1, y: 0, transition: { duration: 0.5, delay: 0.08 * i } }),
};

const QuickEnquiry = () => {
  const { data: siteContent } = useQuery<SiteContent>({
    queryKey: ["siteContent"],
    queryFn: getSiteContent,
  });

  const c = siteContent?.home?.quickEnquiry;
  const title = c?.title ?? "We're here to help";
  const description = c?.description ?? "";
  const address = c?.address ?? "";
  const phone = c?.phone ?? "";
  const email = c?.email ?? "";
  const website = c?.website ?? "";
  const linkedin = c?.linkedin ?? "";
  const linkedinLabel = c?.linkedinLabel ?? "";

  return (
    <section className="relative overflow-hidden py-16 md:py-20 bg-gradient-to-b from-white via-slate-50 to-slate-100">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(11,23,57,0.06),transparent_55%)]" />
      <div className="pointer-events-none absolute inset-x-0 -top-10 h-28 bg-gradient-to-b from-brand-navy/10 to-transparent" />

      <div className="container mx-auto max-w-5xl px-4">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.4 }}
          className="text-center mb-10 md:mb-12"
        >
          <span className="inline-flex items-center gap-2 rounded-full bg-brand-navy/10 px-4 py-1.5 text-[13px] font-medium text-black">
            Contact Us
          </span>
          <h2 className="mt-4 text-3xl md:text-4xl font-bold tracking-tight text-[#0B1739]">{title}</h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm md:text-base text-slate-600">{description}</p>
        </motion.div>

        <motion.div
          variants={fadeUp}
          custom={1}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
          className="relative overflow-hidden rounded-3xl border border-slate-200/70 bg-white/80 backdrop-blur-sm shadow-[0_18px_60px_rgba(2,6,23,0.07)]"
        >
          <div className="h-2 w-full bg-gradient-to-r from-gray-900 via-brand-navy to-gray-900" />
          <div className="grid grid-cols-1 md:grid-cols-2">
            {/* Left */}
            <div className="p-6 md:p-8 lg:p-10 space-y-6">
              {address && (
                <motion.div variants={fadeUp} custom={2} className="flex items-start gap-3">
                  <span className="rounded-2xl bg-[#0B1739]/10 p-2 text-[#0B1739]"><MapPin className="h-5 w-5" /></span>
                  <div>
                    <h3 className="text-[15px] font-semibold text-[#0B1739]">Address</h3>
                    <p className="mt-1 text-sm leading-relaxed text-slate-700">{address}</p>
                  </div>
                </motion.div>
              )}
              {phone && (
                <motion.div variants={fadeUp} custom={3} className="flex items-start gap-3">
                  <span className="rounded-2xl bg-[#0B1739]/10 p-2 text-[#0B1739]"><Phone className="h-5 w-5" /></span>
                  <div>
                    <h3 className="text-[15px] font-semibold text-[#0B1739]">Phone</h3>
                    <a href={`tel:${phone}`} className="mt-1 inline-flex items-center gap-2 text-sm font-medium text-[#0B1739] hover:underline">
                      {phone} <ArrowRight className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </motion.div>
              )}
              {email && (
                <motion.div variants={fadeUp} custom={4} className="flex items-start gap-3">
                  <span className="rounded-2xl bg-[#0B1739]/10 p-2 text-[#0B1739]"><Mail className="h-5 w-5" /></span>
                  <div>
                    <h3 className="text-[15px] font-semibold text-[#0B1739]">Email</h3>
                    <a href={`mailto:${email}`} className="mt-1 inline-flex items-center gap-2 text-sm font-medium text-[#0B1739] hover:underline">
                      {email} <ArrowRight className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </motion.div>
              )}
              {website && (
                <motion.div variants={fadeUp} custom={5} className="flex items-start gap-3">
                  <span className="rounded-2xl bg-[#0B1739]/10 p-2 text-[#0B1739]"><Globe className="h-5 w-5" /></span>
                  <div>
                    <h3 className="text-[15px] font-semibold text-[#0B1739]">Website</h3>
                    <a href={`https://${website}`} target="_blank" rel="noreferrer" className="mt-1 inline-flex items-center gap-2 text-sm font-medium text-[#0B1739] hover:underline">
                      {website} <ArrowRight className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </motion.div>
              )}
            </div>

            {/* Right */}
            <div className="relative overflow-hidden rounded-t-[2rem] md:rounded-t-none md:rounded-l-[2rem] bg-gradient-to-b from-brand-navy/95 to-brand-navy">
              <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-white/10 blur-2xl" />
              <div className="absolute -left-10 -bottom-10 h-48 w-48 rounded-full bg-white/10 blur-2xl" />
              <div className="relative z-10 p-6 md:p-8 lg:p-10 text-white">
                <h3 className="text-xl text-white/80 font-semibold">Connect with us</h3>
                <p className="mt-2 text-sm text-white/80">Follow our updates and reach the team directly via social.</p>
                {linkedin && (
                  <div className="mt-6 grid grid-cols-1 gap-3">
                    <a
                      href={linkedin}
                      target="_blank"
                      rel="noreferrer"
                      className="group inline-flex items-center justify-between rounded-xl bg-white/10 px-4 py-3 text-sm font-medium ring-1 ring-white/15 backdrop-blur hover:bg-white/15 transition"
                    >
                      <span>LinkedIn</span>
                      <span className="opacity-70 group-hover:opacity-100 transition">→ {linkedinLabel}</span>
                    </a>
                  </div>
                )}
                {email && (
                  <a
                    href={`mailto:${email}?subject=Enquiry%20from%20Website&body=Hi%20One%20Global%20Team%2C%0A%0AI%27d%20like%20to%20know%20more%20about...`}
                    className="mt-8 inline-flex items-center gap-2 rounded-full bg-white px-5 py-2 text-sm font-semibold text-brand-navy shadow-sm transition hover:shadow-md"
                  >
                    Email us directly <ArrowRight className="h-4 w-4" />
                  </a>
                )}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default QuickEnquiry;
