import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const services = [
  {
    id: "manpower",
    title: "Manpower Supply",
    desc: `With the fast changing global scenario, companies are increasingly feeling the need for optimal utilization of all resources. At Multi Support General Contracting Company, whether we provide leaders, managers or front-line employees, we have the experience, expertise and depth of knowledge to find you the best talent. Our consultants come with varied domain and industry expertise and are focused on hiring the right people for your organization.`,
    img: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=800&q=80",
    imageLeft: true,
    gray: false,
    subcards: null,
  },
  {
    id: "equipment",
    title: "Equipment Rental Services",
    desc: `Multi Support's equipment division excels at providing specialist services essential to the efficient operation of heavy process oriented industries. Our equipment division represents some of the world class leading Engineering equipment manufacturers like Hitachi, Kobelco, Liebherr, Grove, Tadano, Terex, Caterpillar, JCB etc. In partnership with these principals, our equipment division provides the following products and services:`,
    img: "https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=800&q=80",
    imageLeft: false,
    gray: true,
    subcards: [
      { title: "Heavy Lifting Equipment", desc: "Flatbed trailer and low beds, Mobile Cranes, Crawler Cranes, and Rough Terrain Cranes." },
      { title: "Earth Moving Equipment", desc: "Excavator, Wheel Loader, Dozers, Backhoe, Bobcat, Grader, and Roller Compactor." },
      { title: "Light Equipment", desc: "Power Generators, Welding Machines, Towerlights, Air Compressors, Forklifts, Manlifts, Scissor Lifts, Tele Handlers, etc." },
      { title: "Transportation Equipment", desc: "Dump Trucks, Pickups, Dyna, Buses, and Trailers, etc." },
    ],
  },
  {
    id: "supplies",
    title: "Equipment Supplies",
    desc: `We provide a wide range of equipment supplies including earthmoving, power generators, material handling, rough terrain forklifts, and more. Our fleet is equipped to meet diverse industrial needs with high-quality machinery and accessories, ensuring your projects run efficiently from start to finish.`,
    img: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80",
    imageLeft: false,
    gray: false,
    subcards: null,
  },
  {
    id: "scaffolding",
    title: "Scaffolding Services",
    desc: `We offer complete industrial scaffolding services. We have the industry's largest pool of skilled scaffold builders and project managers as well as rental industrial scaffolding assets. All ready to be deployed as per your request and requirement. As a leading scaffolding contractor, we pride ourselves on prompt, high standard scaffolding work with a highly skilled and experienced team.`,
    img: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=800&q=80",
    imageLeft: true,
    gray: true,
    subcards: null,
  },
  {
    id: "electrical",
    title: "Electrical Works",
    desc: `Multi Support General Contracting Company has successfully delivered numerous electrical projects across the Kingdom for both the private sector and the government, such as airports, hospitals & clinics, religious buildings, heritage sites, universities and governmental buildings. We are well equipped to undertake large scale projects which include not only indoor works, but also heavy external infrastructure. With a very strong team of experienced engineers and technicians, we offer professional expertise in the first, second and third fix installations, testing and commissioning services and maintenance of electrical systems of various voltage levels.`,
    img: "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=800&q=80",
    imageLeft: false,
    gray: false,
    subcards: null,
  },
  {
    id: "civil",
    title: "Civil Construction",
    desc: `Our mission is to develop general construction bids where turnkey solutions are required by the client. These construction activities include the Supply and Installation of Waterproofing, Air conditioning, Ducting, General Contracting, Housing Construction, Building Maintenance, Infrastructure Works, Mechanical Maintenance and other General Maintenance Works. These include Excavation, Grading, Cutting and filling, Back filling, Masonry, Demolition and Buildup, Structural Steel, External Facade, General Welding and Pipe working, Fire Protection and Alarm systems, concrete repair and injection, Air-conditioning Climate control systems and other Civil, Electrical and Mechanical Works.`,
    img: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=800&q=80",
    imageLeft: true,
    gray: true,
    subcards: null,
  },
];

export default function Services() {
  return (
    <div className="min-h-screen font-sans" style={{ fontFamily: "'Inter', sans-serif" }}>
      <Navbar />

      {/* ── HERO BANNER ────────────────────────────────────────────── */}
      <section className="relative overflow-hidden" style={{ paddingTop: "96px" }}>
        <div className="relative" style={{ minHeight: "280px" }}>
          <img
            src="https://images.unsplash.com/photo-1487958449943-2429e8be8625?w=1400&q=80"
            alt="Services"
            className="w-full object-cover"
            style={{ height: "280px" }}
          />
          <div className="absolute inset-0" style={{ backgroundColor: "rgba(13,34,68,0.78)" }} />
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

      {/* ── SERVICE SECTIONS ───────────────────────────────────────── */}
      {services.map((svc) => (
        <section
          key={svc.id}
          className="py-14 md:py-20"
          style={{ backgroundColor: svc.gray ? "#F0F0F0" : "white" }}
        >
          <div className="max-w-6xl mx-auto px-4 md:px-8">
            <div className={`flex flex-col ${svc.imageLeft ? "md:flex-row" : "md:flex-row-reverse"} gap-12 items-center`}>
              {/* Image */}
              <motion.div
                initial={{ opacity: 0, x: svc.imageLeft ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="md:w-5/12 w-full shrink-0"
              >
                <div className="relative overflow-hidden rounded-2xl shadow-md">
                  <img
                    src={svc.img}
                    alt={svc.title}
                    className="w-full h-72 object-cover"
                  />
                  {/* Diagonal navy corner */}
                  <div
                    className="absolute bottom-0 left-0 w-16 h-16"
                    style={{
                      background: "#0D2244",
                      clipPath: "polygon(0 0, 0 100%, 100% 100%)",
                    }}
                  />
                </div>
              </motion.div>

              {/* Text */}
              <motion.div
                initial={{ opacity: 0, x: svc.imageLeft ? 30 : -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="flex-1"
              >
                <h2
                  className="text-2xl md:text-3xl font-bold mb-4"
                  style={{ color: "#0D2244" }}
                >
                  {svc.title}
                </h2>
                <p className="text-gray-600 leading-relaxed text-sm md:text-base mb-6">
                  {svc.desc}
                </p>

                {/* Sub-cards for Equipment Rental */}
                {svc.subcards && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-4">
                    {svc.subcards.map((card, i) => (
                      <div
                        key={card.title}
                        className="rounded-xl p-4 shadow-sm"
                        style={{
                          backgroundColor: i % 2 === 0 ? "#E0F0FA" : "#D0EDF7",
                          border: "none",
                        }}
                      >
                        <h5 className="font-bold text-sm mb-1" style={{ color: "#0D2244" }}>
                          {card.title}
                        </h5>
                        <p className="text-gray-600 text-xs leading-relaxed">{card.desc}</p>
                      </div>
                    ))}
                  </div>
                )}
              </motion.div>
            </div>
          </div>
        </section>
      ))}

      <Footer />
    </div>
  );
}
