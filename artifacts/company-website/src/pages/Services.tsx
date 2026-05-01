import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function Services() {
  return (
    <div className="min-h-screen font-sans" style={{ fontFamily: "'Inter', sans-serif" }}>
      <Navbar />
      <div className="pt-28 pb-20 max-w-7xl mx-auto px-4 md:px-8 text-center">
        <h1 className="text-3xl md:text-4xl font-bold mb-4" style={{ color: "#0D2244" }}>Our Services</h1>
        <p className="text-gray-600">Services page coming soon.</p>
      </div>
      <Footer />
    </div>
  );
}
