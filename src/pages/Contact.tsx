import React, { useState } from 'react';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Globe, Clock, Linkedin, Send } from 'lucide-react';
import { useQuery } from "@tanstack/react-query";
import { getSiteContent, SiteContent } from "@/pages/api";
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { toast } from 'sonner';

const Contact: React.FC = () => {
  const [form, setForm] = useState({ name: '', email: '', phone: '', subject: '', message: '' });
  const [sending, setSending] = useState(false);

  const { data: siteContent } = useQuery<SiteContent>({
    queryKey: ["siteContent"],
    queryFn: getSiteContent,
  });

  const hero = siteContent?.contact?.hero;
  const info = siteContent?.contact?.info;

  const heroTitle = hero?.title ?? "Contact Us";
  const heroDesc = hero?.description ?? "Get in touch with our global logistics experts.";
  const address = info?.address ?? "One Global Logistics LLC, Office #509, Al Nazar Plaza, Oud Metha, Dubai, UAE.";
  const email = info?.email ?? "info@onegloballogistics.co";
  const phone = info?.phone ?? "+971 0563440073";
  const hours = info?.hours ?? "Monday – Friday: 9:00 AM – 6:00 PM (GST)";
  const website = info?.website ?? "www.onegloballogistics.co";
  const linkedin = info?.linkedin ?? "";

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSending(true);
    await new Promise(r => setTimeout(r, 1000));
    setSending(false);
    toast.success("Message sent! We'll get back to you shortly.");
    setForm({ name: '', email: '', phone: '', subject: '', message: '' });
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      {/* Hero */}
      <div className="relative bg-gradient-to-br from-brand-navy via-[#0d2151] to-[#1a3a7a] pt-24 pb-16 overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-1/3 w-64 h-64 rounded-full bg-brand-gold blur-3xl" />
          <div className="absolute bottom-0 right-0 w-80 h-80 rounded-full bg-blue-300 blur-3xl" />
        </div>
        <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-white/10 backdrop-blur mb-6">
              <Mail className="h-8 w-8 text-white" />
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">{heroTitle}</h1>
            <p className="text-white/70 text-lg max-w-2xl mx-auto">{heroDesc}</p>
          </motion.div>
        </div>
      </div>

      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">

          {/* Info panel */}
          <div className="lg:col-span-2 space-y-4">
            {[
              { icon: <MapPin className="h-5 w-5 text-brand-gold" />, label: "Address", value: address },
              { icon: <Phone className="h-5 w-5 text-brand-gold" />, label: "Phone", value: phone },
              { icon: <Mail className="h-5 w-5 text-brand-gold" />, label: "Email", value: email },
              { icon: <Clock className="h-5 w-5 text-brand-gold" />, label: "Office Hours", value: hours },
              { icon: <Globe className="h-5 w-5 text-brand-gold" />, label: "Website", value: website },
            ].map((item, i) => (
              <motion.div key={i} initial={{ opacity: 0, x: -15 }} whileInView={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.07 }} viewport={{ once: true }}
                className="bg-white rounded-2xl shadow-sm border p-4 flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-brand-navy/5 flex items-center justify-center shrink-0">{item.icon}</div>
                <div>
                  <div className="text-xs text-gray-400 font-medium mb-0.5">{item.label}</div>
                  <div className="text-sm text-gray-800">{item.value}</div>
                </div>
              </motion.div>
            ))}

            {linkedin && (
              <a href={linkedin} target="_blank" rel="noopener noreferrer"
                className="flex items-center gap-3 bg-[#0077b5] text-white rounded-2xl p-4 hover:opacity-90 transition">
                <Linkedin className="h-5 w-5" />
                <span className="text-sm font-medium">Connect on LinkedIn</span>
              </a>
            )}
          </div>

          {/* Contact form */}
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            className="lg:col-span-3 bg-white rounded-2xl shadow-sm border p-6 sm:p-8">
            <h2 className="text-xl font-bold text-brand-navy mb-6">Send Us a Message</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-medium text-gray-600 block mb-1">Full Name *</label>
                  <Input value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} placeholder="Your name" required />
                </div>
                <div>
                  <label className="text-xs font-medium text-gray-600 block mb-1">Email *</label>
                  <Input type="email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} placeholder="you@email.com" required />
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-medium text-gray-600 block mb-1">Phone</label>
                  <Input value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} placeholder="+971 ..." />
                </div>
                <div>
                  <label className="text-xs font-medium text-gray-600 block mb-1">Subject</label>
                  <Input value={form.subject} onChange={e => setForm({ ...form, subject: e.target.value })} placeholder="How can we help?" />
                </div>
              </div>
              <div>
                <label className="text-xs font-medium text-gray-600 block mb-1">Message *</label>
                <Textarea value={form.message} onChange={e => setForm({ ...form, message: e.target.value })} placeholder="Tell us more about your needs..." rows={5} required />
              </div>
              <Button type="submit" disabled={sending} className="w-full bg-brand-navy hover:bg-brand-navy/90 text-white rounded-xl h-11">
                {sending ? 'Sending...' : <><Send className="h-4 w-4 mr-2" />Send Message</>}
              </Button>
            </form>
          </motion.div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Contact;
