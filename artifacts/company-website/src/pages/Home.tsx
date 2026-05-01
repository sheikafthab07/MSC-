import { useState } from "react";
import { motion } from "framer-motion";
import {
  Download,
  Users,
  ClipboardList,
  Wrench,
  CheckCircle2,
  Menu,
  X,
  Facebook,
  Instagram,
  Twitter,
  Linkedin,
  Youtube,
  ExternalLink,
} from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { useToast } from "@/hooks/use-toast";

const contactSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  phone: z.string().min(8, "Valid phone number required"),
  email: z.string().email("Valid email required"),
  message: z.string().min(10, "Message must be at least 10 characters"),
});

const navLinks = [
  { name: "Home", href: "#home" },
  { name: "About Us", href: "#about" },
  { name: "Services", href: "#services" },
  { name: "Contact", href: "#contact" },
];

export default function Home() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof contactSchema>>({
    resolver: zodResolver(contactSchema),
    defaultValues: { name: "", phone: "", email: "", message: "" },
  });

  function onSubmit() {
    toast({
      title: "Message Sent Successfully",
      description: "Thank you for contacting Multi Support. We will get back to you shortly.",
    });
    form.reset();
  }

  const scrollTo = (href: string) => {
    const id = href.replace("#", "");
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
    setIsMobileMenuOpen(false);
  };

  return (
    <div className="min-h-screen font-sans text-gray-800" style={{ fontFamily: "'Inter', sans-serif" }}>

      {/* ─── NAVBAR ─────────────────────────────────────────────────────── */}
      <nav style={{ backgroundColor: "#0D2244" }} className="fixed top-0 left-0 right-0 z-50 shadow-md">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <div
              className="flex items-center cursor-pointer gap-2"
              onClick={() => scrollTo("#home")}
            >
              <img
                src="/ms-logo.png"
                alt="Multi Support"
                className="h-10 w-auto object-contain bg-white rounded px-1"
              />
            </div>

            {/* Desktop Links */}
            <div className="hidden md:flex items-center gap-8">
              {navLinks.map((link) => (
                <button
                  key={link.name}
                  onClick={() => scrollTo(link.href)}
                  className="text-white text-sm font-medium hover:text-green-400 transition-colors"
                >
                  {link.name}
                </button>
              ))}
            </div>

            {/* Company Profile Button */}
            <div className="hidden md:flex">
              <button
                style={{ backgroundColor: "#7BC242" }}
                className="flex items-center gap-2 text-white text-sm font-semibold px-4 py-2 rounded hover:opacity-90 transition-opacity"
              >
                <Download className="h-4 w-4" />
                Company Profile
              </button>
            </div>

            {/* Mobile Toggle */}
            <button
              className="md:hidden text-white p-2"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div style={{ backgroundColor: "#0D2244" }} className="md:hidden border-t border-blue-800 px-4 py-4 flex flex-col gap-4">
            {navLinks.map((link) => (
              <button
                key={link.name}
                onClick={() => scrollTo(link.href)}
                className="text-left text-white font-medium py-1 hover:text-green-400 transition-colors"
              >
                {link.name}
              </button>
            ))}
            <button
              style={{ backgroundColor: "#7BC242" }}
              className="flex items-center gap-2 text-white text-sm font-semibold px-4 py-2 rounded w-full justify-center"
            >
              <Download className="h-4 w-4" />
              Company Profile
            </button>
          </div>
        )}
      </nav>

      {/* ─── HERO SECTION ────────────────────────────────────────────────── */}
      <section
        id="home"
        style={{ backgroundColor: "#0D2244" }}
        className="relative pt-16 min-h-[420px] flex items-center overflow-hidden"
      >
        {/* Background image on right side */}
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=1200&q=80"
            alt="Construction team"
            className="w-full h-full object-cover object-center opacity-30"
          />
          <div className="absolute inset-0" style={{ background: "linear-gradient(to right, #0D2244 40%, rgba(13,34,68,0.6) 100%)" }} />
        </div>

        {/* Diagonal cut bottom */}
        <div
          className="absolute bottom-0 left-0 right-0 z-10"
          style={{
            height: "60px",
            background: "white",
            clipPath: "polygon(0 100%, 100% 100%, 100% 100%, 0 100%)",
          }}
        />

        <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-8 py-20 md:py-28">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="max-w-xl"
          >
            <h1 className="text-3xl md:text-5xl font-bold text-white leading-tight mb-4">
              Reliable &amp; Sustainable<br />
              <span style={{ color: "#7BC242" }}>Construction Solutions</span>
            </h1>
            <p className="text-blue-200 text-lg mb-8">
              Delivering excellence in manpower, equipment, civil works, and industrial services.
            </p>
            <div className="flex flex-wrap gap-4">
              <button
                style={{ backgroundColor: "#7BC242" }}
                onClick={() => scrollTo("#contact")}
                className="text-white font-semibold px-6 py-3 rounded hover:opacity-90 transition-opacity"
              >
                Get in Touch
              </button>
              <button
                onClick={() => scrollTo("#services")}
                className="text-white font-semibold px-6 py-3 rounded border border-white hover:bg-white hover:text-blue-900 transition-colors"
              >
                Our Services
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ─── COMPANY INTRO ───────────────────────────────────────────────── */}
      <section className="bg-white py-16 md:py-20">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <img
              src="/ms-logo.png"
              alt="Multi Support General Contracting Company"
              className="h-32 w-auto mx-auto mb-8 object-contain"
            />
            <p className="text-gray-700 text-base md:text-lg leading-relaxed">
              <span className="font-bold">Multi Support General Contracting Company</span> is a trusted name in the
              construction and contracting industry, recognized for delivering reliable, cost-effective, and sustainable
              solutions across various sectors. Based in Al Jubail, Saudi Arabia, we serve the oil &amp; gas,
              construction, and industrial sectors with an unwavering commitment to Quality, Safety, and Reliability.
            </p>
          </motion.div>
        </div>
      </section>

      {/* ─── OUR MISSION ─────────────────────────────────────────────────── */}
      <section id="about" style={{ backgroundColor: "#F0F0F0" }} className="py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Left: Mission Text */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-2xl md:text-3xl font-bold mb-4" style={{ color: "#0D2244" }}>
                Our Mission
              </h2>
              <p className="text-gray-700 text-base leading-relaxed">
                "To be the industry leader in providing reliable, cost-effective, and sustainable construction and
                contracting solutions while upholding the highest standards of safety, quality, and client satisfaction."
              </p>
            </motion.div>

            {/* Right: Image with diagonal overlay */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative"
            >
              <div className="relative overflow-hidden rounded-sm" style={{ clipPath: "polygon(0 0, 100% 0, 100% 88%, 92% 100%, 0 100%)" }}>
                <img
                  src="https://images.unsplash.com/photo-1556761175-4b46a572b786?w=800&q=80"
                  alt="Our Mission"
                  className="w-full h-72 object-cover"
                />
              </div>
              {/* Navy triangle corner */}
              <div
                className="absolute bottom-0 right-0 w-24 h-24"
                style={{
                  background: "#0D2244",
                  clipPath: "polygon(100% 0, 100% 100%, 0 100%)",
                }}
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* ─── OUR BUSINESS OBJECTIVES ─────────────────────────────────────── */}
      <section className="bg-white py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-2xl md:text-3xl font-bold text-center mb-12"
            style={{ color: "#0D2244" }}
          >
            Our Business Objectives
          </motion.h2>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.15 } } }}
            className="grid md:grid-cols-3 gap-6"
          >
            {[
              {
                icon: Users,
                title: "People",
                desc: "We hire and retain the best talent, providing continuous training and development opportunities.",
              },
              {
                icon: ClipboardList,
                title: "Procedures",
                desc: "We ensure our team operates with proper guidance, supervision, and structured procedures.",
              },
              {
                icon: Wrench,
                title: "Hardware",
                desc: "We invest in high-quality equipment and maintain operational integrity with a planned, structured approach.",
              },
            ].map((item) => (
              <motion.div
                key={item.title}
                variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0, transition: { duration: 0.5 } } }}
                className="border border-gray-200 rounded-lg p-8 text-center hover:shadow-md transition-shadow"
              >
                <div
                  className="h-16 w-16 rounded-full flex items-center justify-center mx-auto mb-5"
                  style={{ backgroundColor: "#0D2244" }}
                >
                  <item.icon className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-lg font-bold mb-3" style={{ color: "#0D2244" }}>
                  {item.title}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ─── OUR COMMITMENTS ─────────────────────────────────────────────── */}
      <section style={{ backgroundColor: "#D0EDF7" }} className="py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <h2 className="text-2xl md:text-3xl font-bold mb-12" style={{ color: "#0D2244" }}>
            Our Commitments
          </h2>
          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Left: Commitments text */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <p className="text-gray-700 mb-6 leading-relaxed">
                We are committed to achieving our goals by conducting business responsibly and safely:
              </p>
              <div
                className="rounded-xl p-6 mb-6"
                style={{ backgroundColor: "#0D2244" }}
              >
                {[
                  "Without harm to people.",
                  "Without harm to assets.",
                  "Without harm to the environment.",
                ].map((item) => (
                  <div key={item} className="flex items-center gap-3 mb-3 last:mb-0">
                    <CheckCircle2 className="h-5 w-5 shrink-0" style={{ color: "#7BC242" }} />
                    <span className="text-white font-semibold text-sm">{item}</span>
                  </div>
                ))}
              </div>
              <p className="text-gray-700 text-sm leading-relaxed">
                By being passionate and proactive, we prevent unsafe acts and incidents, ensuring we deliver quality
                services that meet and exceed client expectations.
              </p>
            </motion.div>

            {/* Right: Image with diagonal overlay */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative"
            >
              <div
                className="relative overflow-hidden rounded-sm"
                style={{ clipPath: "polygon(0 0, 100% 0, 100% 88%, 92% 100%, 0 100%)" }}
              >
                <img
                  src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=800&q=80"
                  alt="Our Commitments"
                  className="w-full h-72 object-cover"
                />
              </div>
              <div
                className="absolute bottom-0 right-0 w-24 h-24"
                style={{ background: "#0D2244", clipPath: "polygon(100% 0, 100% 100%, 0 100%)" }}
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* ─── PARTNER CTA BANNER ──────────────────────────────────────────── */}
      <section style={{ backgroundColor: "#0D2244" }} className="py-14">
        <div className="max-w-7xl mx-auto px-4 md:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h2 className="text-xl md:text-2xl font-bold text-white mb-2">
              Partner with Multi Support General Contracting Company
            </h2>
            <p className="text-blue-300 text-sm">
              Experience excellence in construction with our commitment to safety, quality, and sustainability.
            </p>
          </div>
          <div className="flex gap-4 shrink-0">
            <button
              style={{ backgroundColor: "#7BC242" }}
              onClick={() => scrollTo("#contact")}
              className="text-white font-semibold px-6 py-3 rounded hover:opacity-90 transition-opacity text-sm whitespace-nowrap"
            >
              Get in Touch
            </button>
            <button
              onClick={() => scrollTo("#services")}
              className="text-white font-semibold px-6 py-3 rounded border border-white hover:bg-white hover:text-blue-900 transition-colors text-sm whitespace-nowrap flex items-center gap-1"
            >
              Our Services <ExternalLink className="h-4 w-4" />
            </button>
          </div>
        </div>
      </section>

      {/* ─── FOOTER ──────────────────────────────────────────────────────── */}
      <footer style={{ backgroundColor: "#111827" }} className="pt-12 pb-6">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-10">
            {/* Logo */}
            <div className="md:col-span-1">
              <img
                src="/ms-logo.png"
                alt="Multi Support"
                className="h-16 w-auto object-contain bg-white rounded px-2 py-1 mb-4"
              />
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="font-semibold mb-4" style={{ color: "#7BC242" }}>Quick links</h4>
              <ul className="space-y-2">
                {[
                  { label: "About us", href: "#about" },
                  { label: "Contact us", href: "#contact" },
                  { label: "Services", href: "#services", badge: true },
                ].map((item) => (
                  <li key={item.label}>
                    <button
                      onClick={() => scrollTo(item.href)}
                      className="text-gray-400 hover:text-white text-sm transition-colors flex items-center gap-2"
                    >
                      {item.label}
                      {item.badge && (
                        <span className="bg-red-500 text-white text-xs px-2 py-0.5 rounded-full">Trending</span>
                      )}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Popular Links */}
            <div>
              <h4 className="font-semibold mb-4" style={{ color: "#7BC242" }}>Popular links</h4>
              <ul className="space-y-2">
                {[
                  { label: "Manpower", href: "#services" },
                  { label: "Get quote", href: "#contact", ext: true },
                  { label: "Company Profile", href: "#", download: true },
                ].map((item) => (
                  <li key={item.label}>
                    <button
                      onClick={() => scrollTo(item.href)}
                      className="text-gray-400 hover:text-white text-sm transition-colors flex items-center gap-1"
                    >
                      {item.label}
                      {item.ext && <ExternalLink className="h-3 w-3" />}
                      {item.download && <Download className="h-3 w-3" />}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Resources */}
            <div>
              <h4 className="font-semibold mb-4" style={{ color: "#7BC242" }}>Resources</h4>
              <ul className="space-y-2">
                {["Help", "Supports"].map((item) => (
                  <li key={item}>
                    <a href="#" className="text-gray-400 hover:text-white text-sm transition-colors flex items-center gap-1">
                      {item} <ExternalLink className="h-3 w-3" />
                    </a>
                  </li>
                ))}
              </ul>
              {/* Social Icons */}
              <div className="flex gap-3 mt-4">
                {[Facebook, Instagram, Twitter, Linkedin, Youtube].map((Icon, i) => (
                  <a key={i} href="#" className="text-gray-400 hover:text-white transition-colors">
                    <Icon className="h-5 w-5" />
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Bottom bar */}
          <div className="border-t border-gray-700 pt-6 flex flex-col md:flex-row items-center justify-between gap-2 text-gray-500 text-xs">
            <span>Copyrights {new Date().getFullYear()} Multi Support General Contracting Company.</span>
            <span>CR: 7053368804 | VAT: 314562192100003</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
