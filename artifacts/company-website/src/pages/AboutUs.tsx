import { motion } from "framer-motion";
import { CheckCircle2, Users, ClipboardList, Wrench, ExternalLink } from "lucide-react";
import { useLocation } from "wouter";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function AboutUs() {
  const [, setLocation] = useLocation();

  const navigate = (href: string) => {
    setLocation(href);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="min-h-screen font-sans" style={{ fontFamily: "'Inter', sans-serif" }}>
      <Navbar />

      {/* ── COMPANY INTRO ──────────────────────────────────────────── */}
      <section className="bg-white pt-28 pb-16">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <img
              src="/ms-logo-transparent.png"
              alt="Multi Support General Contracting Company"
              className="h-36 w-auto mx-auto mb-8 object-contain"
            />
            <p className="text-gray-700 text-base md:text-lg leading-relaxed">
              <span className="font-bold">Multi Support General Contracting Company</span> is a trusted name in the
              construction and contracting industry, recognized for delivering reliable, cost-effective, and sustainable
              construction solutions across various sectors. Based in Al Jubail, Saudi Arabia, we serve the oil &amp; gas,
              construction, and industrial sectors with an unwavering commitment to Quality, Safety, and Reliability.
            </p>
          </motion.div>
        </div>
      </section>

      {/* ── OUR MISSION ────────────────────────────────────────────── */}
      <section style={{ backgroundColor: "#F0F0F0" }} className="py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Left: Mission Text */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-2xl md:text-3xl font-bold mb-5" style={{ color: "#0D2244" }}>
                Our Mission
              </h2>
              <p className="text-gray-700 text-base leading-relaxed">
                "To be the industry leader in providing reliable, cost-effective, and sustainable construction and
                contracting solutions while upholding the highest standards of safety, quality, and client satisfaction."
              </p>
            </motion.div>

            {/* Right: Image with diagonal corner */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative"
            >
              <div
                className="relative overflow-hidden"
                style={{ clipPath: "polygon(0 0, 100% 0, 100% 88%, 92% 100%, 0 100%)" }}
              >
                <img
                  src="https://images.unsplash.com/photo-1556761175-4b46a572b786?w=800&q=80"
                  alt="Our Mission"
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

      {/* ── OUR BUSINESS OBJECTIVES ────────────────────────────────── */}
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

      {/* ── OUR COMMITMENTS ────────────────────────────────────────── */}
      <section style={{ backgroundColor: "#D0EDF7" }} className="py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <h2 className="text-2xl md:text-3xl font-bold mb-12" style={{ color: "#0D2244" }}>
            Our Commitments
          </h2>
          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Left */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <p className="text-gray-700 mb-6 leading-relaxed">
                We are committed to achieving our goals by conducting business responsibly and safely:
              </p>
              <div className="rounded-xl p-6 mb-6" style={{ backgroundColor: "#0D2244" }}>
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

            {/* Right: Image */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative"
            >
              <div
                className="relative overflow-hidden"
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

      {/* ── PARTNER CTA BANNER ─────────────────────────────────────── */}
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
              onClick={() => navigate("/contact")}
              className="text-white font-semibold px-6 py-3 rounded hover:opacity-90 transition-opacity text-sm whitespace-nowrap"
            >
              Get in Touch
            </button>
            <button
              onClick={() => navigate("/services")}
              className="text-white font-semibold px-6 py-3 rounded border border-white hover:bg-white hover:text-blue-900 transition-colors text-sm whitespace-nowrap flex items-center gap-1"
            >
              Our Services <ExternalLink className="h-4 w-4" />
            </button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
