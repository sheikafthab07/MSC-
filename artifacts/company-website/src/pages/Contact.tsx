import { useState } from "react";
import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Building2, MapPin, Globe, Phone, Mail, MessageCircle } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const schema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Please enter a valid email"),
  serviceType: z.enum(["Manpower Supply", "Equipment Rental", "Equipment Supplies", "Scaffolding Services", "Electrical Works", "Civil Construction"], {
    required_error: "Please select a service type",
  }),
  message: z.string().min(10, "Message must be at least 10 characters"),
});

type FormData = z.infer<typeof schema>;

const serviceTypes = [
  "Manpower Supply",
  "Equipment Rental",
  "Equipment Supplies",
  "Scaffolding Services",
  "Electrical Works",
  "Civil Construction",
];

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
    reset,
  } = useForm<FormData>({
    resolver: zodResolver(schema),
  });

  const watchedService = watch("serviceType");

  const onSubmit = (data: FormData) => {
    const phone = "966133581426";
    const msg = `Hello, I'd like to inquire about your services.%0A%0AName: ${encodeURIComponent(data.name)}%0AEmail: ${encodeURIComponent(data.email)}%0AService Type: ${encodeURIComponent(data.serviceType)}%0A%0AMessage: ${encodeURIComponent(data.message)}`;
    window.open(`https://wa.me/${phone}?text=${msg}`, "_blank");
    setSubmitted(true);
    reset();
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <div className="min-h-screen font-sans" style={{ fontFamily: "'Inter', sans-serif" }}>
      <Navbar />

      {/* ── HERO BANNER ────────────────────────────────────────────── */}
      <section className="relative overflow-hidden" style={{ paddingTop: "96px" }}>
        <div className="relative" style={{ minHeight: "280px" }}>
          <img
            src="https://images.unsplash.com/photo-1600880292089-90a7e086ee0c?w=1400&q=80"
            alt="Contact Us"
            className="w-full object-cover"
            style={{ height: "280px" }}
          />
          <div className="absolute inset-0" style={{ backgroundColor: "rgba(13,34,68,0.80)" }} />
          {/* Diagonal cut bottom-left */}
          <div
            className="absolute bottom-0 left-0"
            style={{
              width: "120px",
              height: "60px",
              background: "white",
              clipPath: "polygon(0 0, 0 100%, 100% 100%)",
            }}
          />
        </div>
      </section>

      {/* ── LOCATION & CONTACT INFO ────────────────────────────────── */}
      <section className="bg-white py-16 md:py-20">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-2xl md:text-3xl font-bold mb-10" style={{ color: "#0D2244" }}>
              Our Location &amp; Contact Information
            </h2>

            <div className="text-left max-w-xl mx-auto space-y-4 mb-8">
              {/* CR */}
              <div className="flex items-start gap-3">
                <Building2 className="h-5 w-5 mt-0.5 shrink-0" style={{ color: "#7BC242" }} />
                <span className="text-gray-700 text-sm">CR: 7053368804 | VAT: 314562192100003</span>
              </div>
              {/* Address */}
              <div className="flex items-start gap-3">
                <MapPin className="h-5 w-5 mt-0.5 shrink-0" style={{ color: "#7BC242" }} />
                <span className="text-gray-700 text-sm">
                  Al Jubail 35514,<br />Kingdom of Saudi Arabia
                </span>
              </div>
              {/* Country */}
              <div className="flex items-start gap-3">
                <Globe className="h-5 w-5 mt-0.5 shrink-0" style={{ color: "#7BC242" }} />
                <span className="text-gray-700 text-sm">Kingdom of Saudi Arabia</span>
              </div>

              {/* Divider */}
              <div className="border-t border-gray-200 my-4" />

              {/* Phone */}
              <div className="flex items-center gap-3">
                <Phone className="h-5 w-5 shrink-0" style={{ color: "#7BC242" }} />
                <a
                  href="tel:+0133581426"
                  className="font-medium text-sm hover:underline"
                  style={{ color: "#0D2244" }}
                >
                  +013 3581426
                </a>
              </div>
            </div>

            {/* Email section */}
            <div className="border-t border-gray-200 pt-8">
              <div className="flex items-center justify-center gap-2 mb-2">
                <Mail className="h-5 w-5" style={{ color: "#7BC242" }} />
                <h4 className="font-bold text-base" style={{ color: "#0D2244" }}>
                  Contact us by email
                </h4>
              </div>
              <p className="text-gray-600 text-sm">
                If you wish to write us an email instead please use{" "}
                <a
                  href="mailto:info@multisupport.sa"
                  className="font-semibold hover:underline"
                  style={{ color: "#7BC242" }}
                >
                  info@multisupport.sa
                </a>
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── GOOGLE MAP ─────────────────────────────────────────────── */}
      <section className="border-t border-gray-200">
        <div style={{ height: "400px" }}>
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3054.956381032057!2d49.64368057544256!3d27.003030776593445!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m2!1m1!2zMjfCsDAwJzEwLjkiTiA0OcKwMzgnNDYuNSJF!5e1!3m2!1sen!2sin!4v1760428021380!5m2!1sen!2sin"
            width="100%"
            height="100%"
            style={{ border: 0, display: "block" }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Multi Support Location"
          />
        </div>
      </section>

      {/* ── CONTACT FORM ───────────────────────────────────────────── */}
      <section style={{ backgroundColor: "#F0F0F0" }} className="py-16 md:py-20">
        <div className="max-w-2xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-2xl md:text-3xl font-bold text-center mb-2" style={{ color: "#0D2244" }}>
              Get in Touch
            </h2>
            <p className="text-center text-gray-500 text-sm mb-10">
              Fill in the form below and we'll connect with you via WhatsApp.
            </p>

            {submitted && (
              <div
                className="mb-6 rounded-xl p-4 text-white text-center font-semibold text-sm"
                style={{ backgroundColor: "#7BC242" }}
              >
                Your message has been sent via WhatsApp! We'll get back to you shortly.
              </div>
            )}

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-5 bg-white rounded-2xl p-8 shadow-sm">
              {/* Name */}
              <div>
                <label className="block text-sm font-semibold mb-1" style={{ color: "#0D2244" }}>
                  Full Name
                </label>
                <input
                  {...register("name")}
                  className="w-full border border-gray-200 rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:border-transparent"
                  style={{ "--tw-ring-color": "#7BC242" } as React.CSSProperties}
                  placeholder="Your full name"
                />
                {errors.name && (
                  <p className="text-red-500 text-xs mt-1">{errors.name.message}</p>
                )}
              </div>

              {/* Email */}
              <div>
                <label className="block text-sm font-semibold mb-1" style={{ color: "#0D2244" }}>
                  Email Address
                </label>
                <input
                  {...register("email")}
                  type="email"
                  className="w-full border border-gray-200 rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2"
                  placeholder="your@email.com"
                />
                {errors.email && (
                  <p className="text-red-500 text-xs mt-1">{errors.email.message}</p>
                )}
              </div>

              {/* Service Type */}
              <div>
                <label className="block text-sm font-semibold mb-3" style={{ color: "#0D2244" }}>
                  Service Type
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {serviceTypes.map((type) => (
                    <label
                      key={type}
                      className={`flex items-center gap-3 border rounded-lg px-4 py-3 cursor-pointer text-sm transition-colors ${
                        watchedService === type
                          ? "border-green-400 bg-green-50"
                          : "border-gray-200 hover:border-gray-300"
                      }`}
                    >
                      <input
                        {...register("serviceType")}
                        type="radio"
                        value={type}
                        className="accent-green-500"
                      />
                      <span className={watchedService === type ? "font-semibold" : "text-gray-600"}>
                        {type}
                      </span>
                    </label>
                  ))}
                </div>
                {errors.serviceType && (
                  <p className="text-red-500 text-xs mt-1">{errors.serviceType.message}</p>
                )}
              </div>

              {/* Message */}
              <div>
                <label className="block text-sm font-semibold mb-1" style={{ color: "#0D2244" }}>
                  Message
                </label>
                <textarea
                  {...register("message")}
                  rows={4}
                  className="w-full border border-gray-200 rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 resize-none"
                  placeholder="Tell us about your project or inquiry..."
                />
                {errors.message && (
                  <p className="text-red-500 text-xs mt-1">{errors.message.message}</p>
                )}
              </div>

              {/* Submit */}
              <button
                type="submit"
                style={{ backgroundColor: "#25D366" }}
                className="w-full flex items-center justify-center gap-3 text-white font-bold py-4 rounded-xl hover:opacity-90 transition-opacity text-sm"
              >
                <MessageCircle className="h-5 w-5" />
                Send via WhatsApp
              </button>
            </form>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
