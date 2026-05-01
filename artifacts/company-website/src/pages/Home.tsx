import { motion } from "framer-motion";
import { ChevronRight } from "lucide-react";
import { useLocation } from "wouter";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

/* ── worker portrait grid images ── */
const workerPhotos = [
  "https://images.unsplash.com/photo-1588516903720-8ceb67f9ef84?w=300&q=70",
  "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&q=70",
  "https://images.unsplash.com/photo-1504257432389-52343af06ae3?w=300&q=70",
  "https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?w=300&q=70",
  "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=300&q=70",
  "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=300&q=70",
  "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=300&q=70",
  "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=300&q=70",
  "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=300&q=70",
  "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=300&q=70",
  "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=300&q=70",
  "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=300&q=70",
  "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=300&q=70",
  "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=300&q=70",
  "https://images.unsplash.com/photo-1568602471122-7832951cc4c5?w=300&q=70",
  "https://images.unsplash.com/photo-1542909168-82c3e7fdeas1?w=300&q=70",
];

const services = [
  {
    title: "Manpower Supply",
    desc: "Leaders, managers, and frontline staff with the skills and expertise your projects demand.",
    img: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=600&q=80",
  },
  {
    title: "Equipment Rental",
    desc: "World-class heavy equipment rentals from brands like Hitachi, Kobelco, Liebherr, Terex, and JCB.",
    img: "https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=600&q=80",
  },
  {
    title: "Electrical Works",
    desc: "Large-scale installations, testing, commissioning, and maintenance for private and government projects.",
    img: "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=600&q=80",
  },
];

const whyChoose = [
  {
    title: "Proven Expertise",
    desc: "Decades of experience across construction, electrical, and industrial projects.",
  },
  {
    title: "Commitment to Safety",
    desc: "Zero harm to people, assets, and the environment is our operational priority.",
  },
  {
    title: "End-to-End Solutions",
    desc: "From manpower to equipment and turnkey projects — we cover it all under one roof.",
  },
];

const clients = [
  { name: "Samsung Engineering", color: "#1428A0" },
  { name: "Hyundai Engineering", color: "#002C5F" },
  { name: "JGC", color: "#E31937" },
  { name: "Nabors", color: "#003366" },
  { name: "SSP", color: "#8B0000" },
];

export default function Home() {
  const [, setLocation] = useLocation();

  return (
    <div className="min-h-screen font-sans" style={{ fontFamily: "'Inter', sans-serif" }}>
      <Navbar />

      {/* ── HERO — worker photo grid ───────────────────────────────── */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-24">
        {/* Photo grid background */}
        <div className="absolute inset-0 grid grid-cols-4 grid-rows-4 gap-0.5">
          {workerPhotos.map((src, i) => (
            <div
              key={i}
              className="bg-cover bg-center"
              style={{ backgroundImage: `url(${src})` }}
            />
          ))}
        </div>

        {/* Dark navy overlay */}
        <div className="absolute inset-0" style={{ backgroundColor: "rgba(13,34,68,0.82)" }} />

        {/* Diamond/house shape light in center — decorative */}
        <div
          className="absolute"
          style={{
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -56%) rotate(45deg)",
            width: "340px",
            height: "340px",
            background: "rgba(255,255,255,0.04)",
            border: "1px solid rgba(255,255,255,0.08)",
          }}
        />

        {/* Content */}
        <div className="relative z-10 text-center px-4 max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-4xl md:text-6xl font-extrabold text-white leading-tight mb-4">
              Reliable &amp; Sustainable<br />
              <span style={{ color: "#7BC242" }}>Construction Solutions</span>
            </h1>
            <p className="text-blue-200 text-base md:text-lg mb-8 max-w-xl mx-auto">
              Delivering excellence in manpower, equipment, civil works, scaffolding, and electrical services.
            </p>
            <button
              onClick={() => {
                setLocation("/contact");
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
              className="border-2 text-white font-semibold px-8 py-3 rounded hover:text-navy transition-colors text-sm"
              style={{ borderColor: "#7BC242", color: "white" }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLButtonElement).style.backgroundColor = "#7BC242";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLButtonElement).style.backgroundColor = "transparent";
              }}
            >
              Request a Consultation
            </button>
          </motion.div>
        </div>

        {/* Bottom-right diagonal white cut */}
        <div
          className="absolute bottom-0 right-0 w-40 h-20"
          style={{
            background: "white",
            clipPath: "polygon(100% 0, 100% 100%, 0 100%)",
          }}
        />
      </section>

      {/* ── OUR CORE SERVICES ─────────────────────────────────────── */}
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
            Our Core Services
          </motion.h2>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.15 } } }}
            className="grid md:grid-cols-3 gap-6 mb-8"
          >
            {services.map((svc) => (
              <motion.div
                key={svc.title}
                variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0, transition: { duration: 0.5 } } }}
                className="border border-gray-200 rounded-lg overflow-hidden hover:shadow-lg transition-shadow"
              >
                {/* Image with diagonal corner */}
                <div className="relative overflow-hidden" style={{ height: "220px" }}>
                  <img
                    src={svc.img}
                    alt={svc.title}
                    className="w-full h-full object-cover"
                  />
                  {/* Navy diagonal bottom-left triangle */}
                  <div
                    className="absolute bottom-0 left-0 w-20 h-12"
                    style={{
                      background: "#0D2244",
                      clipPath: "polygon(0 0, 0 100%, 100% 100%)",
                    }}
                  />
                </div>
                <div className="p-5">
                  <h3 className="font-bold text-base mb-2" style={{ color: "#0D2244" }}>
                    {svc.title}
                  </h3>
                  <p className="text-gray-600 text-sm leading-relaxed">{svc.desc}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* Want to know more */}
          <div className="text-center">
            <button
              onClick={() => {
                setLocation("/services");
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
              className="text-sm text-gray-600 hover:text-blue-800 transition-colors flex items-center gap-1 mx-auto"
            >
              Want to know more?{" "}
              <span style={{ color: "#0D2244" }} className="font-semibold flex items-center gap-0.5">
                Click here <ChevronRight className="h-4 w-4" />
              </span>
            </button>
          </div>
        </div>
      </section>

      {/* ── WHY CHOOSE US ─────────────────────────────────────────── */}
      <section style={{ backgroundColor: "#F0F0F0" }} className="py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-2xl md:text-3xl font-bold text-center mb-12"
            style={{ color: "#0D2244" }}
          >
            Why Choose Multi Support?
          </motion.h2>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.15 } } }}
            className="grid md:grid-cols-3 gap-10"
          >
            {whyChoose.map((item) => (
              <motion.div
                key={item.title}
                variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0, transition: { duration: 0.5 } } }}
              >
                <h3 className="font-bold text-base mb-2" style={{ color: "#0D2244" }}>
                  {item.title}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── TESTIMONIAL ───────────────────────────────────────────── */}
      <section style={{ backgroundColor: "#0D2244" }} className="py-16 md:py-20">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <p className="text-white text-lg md:text-2xl font-medium leading-relaxed mb-6">
              "Multi Support delivered manpower and equipment on time with exceptional quality.
              Their safety-first approach gave us complete confidence throughout the project."
            </p>
            <p className="text-blue-300 text-sm">
              — Infrastructure Client, Senior Project Manager
            </p>
          </motion.div>
        </div>
      </section>

      {/* ── OUR CLIENTS ───────────────────────────────────────────── */}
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
            Our Clients
          </motion.h2>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.1 } } }}
            className="flex flex-wrap items-center justify-center gap-8 md:gap-12"
          >
            {clients.map((client) => (
              <motion.div
                key={client.name}
                variants={{ hidden: { opacity: 0 }, visible: { opacity: 1, transition: { duration: 0.5 } } }}
                className="flex items-center justify-center px-6 py-3 border border-gray-200 rounded-lg hover:shadow-md transition-shadow"
                style={{ minWidth: "150px" }}
              >
                <span className="font-extrabold text-sm md:text-base" style={{ color: client.color }}>
                  {client.name}
                </span>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
