import { useState, useEffect } from "react";
import { Link } from "wouter";
import { motion } from "framer-motion";
import {
  HardHat,
  Download,
  ChevronDown,
  CheckCircle2,
  Truck,
  Package,
  Building2,
  Wrench,
  Camera,
  ShieldAlert,
  Menu,
  X,
  MapPin,
  Phone,
  Mail,
  ArrowRight,
  Linkedin,
  Twitter,
  Facebook,
  Instagram,
  Users
} from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { useToast } from "@/hooks/use-toast";

const contactSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  phone: z.string().min(8, "Valid phone number required"),
  email: z.string().email("Valid email required"),
  message: z.string().min(10, "Message must be at least 10 characters"),
});

export default function Home() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const form = useForm<z.infer<typeof contactSchema>>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: "",
      phone: "",
      email: "",
      message: "",
    },
  });

  function onSubmit(data: z.infer<typeof contactSchema>) {
    toast({
      title: "Message Sent Successfully",
      description: "Thank you for contacting Multi Support. We will get back to you shortly.",
    });
    form.reset();
  }

  const navLinks = [
    { name: "Home", href: "#home" },
    { name: "About", href: "#about" },
    { name: "Services", href: "#services" },
    { name: "Projects", href: "#projects" },
    { name: "Industries", href: "#industries" },
    { name: "Contact", href: "#contact" },
  ];

  const scrollTo = (id: string) => {
    const element = document.getElementById(id.replace("#", ""));
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
    setIsMobileMenuOpen(false);
  };

  const fadeInUp = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  return (
    <div className="min-h-[100dvh] bg-background text-foreground selection:bg-primary selection:text-primary-foreground font-sans">
      {/* Navbar */}
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b border-transparent ${
          isScrolled ? "bg-background/95 backdrop-blur-md border-border/50 shadow-sm py-4" : "bg-transparent py-6"
        }`}
      >
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <div className="flex items-center cursor-pointer" onClick={() => scrollTo("#home")}>
              <div className="bg-white rounded-md px-2 py-1">
                <img src="/company-logo.png" alt="Multi Support Logo" className="h-9 w-auto object-contain" style={{ maxWidth: "180px" }} />
              </div>
            </div>

            {/* Desktop Nav */}
            <div className="hidden lg:flex items-center gap-8">
              <div className="flex gap-6">
                {navLinks.map((link) => (
                  <button
                    key={link.name}
                    onClick={() => scrollTo(link.href)}
                    className="text-sm font-medium text-foreground/80 hover:text-primary transition-colors"
                  >
                    {link.name}
                  </button>
                ))}
              </div>
              <Button className="gap-2 bg-primary text-primary-foreground hover:bg-primary/90" size="sm">
                <Download className="h-4 w-4" />
                Company Profile
              </Button>
            </div>

            {/* Mobile Menu Toggle */}
            <button
              className="lg:hidden text-foreground p-2"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Nav Dropdown */}
        {isMobileMenuOpen && (
          <div className="lg:hidden absolute top-full left-0 right-0 bg-background border-b border-border shadow-lg p-4 flex flex-col gap-4">
            {navLinks.map((link) => (
              <button
                key={link.name}
                onClick={() => scrollTo(link.href)}
                className="text-left text-lg font-medium p-2 hover:text-primary transition-colors"
              >
                {link.name}
              </button>
            ))}
            <Button className="gap-2 w-full mt-2" size="sm">
              <Download className="h-4 w-4" />
              Company Profile
            </Button>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section id="home" className="relative min-h-[100dvh] flex items-center justify-center pt-20 overflow-hidden">
        {/* Photo Grid Background */}
        <div className="absolute inset-0 z-0 grid grid-cols-3 grid-rows-3 gap-1 opacity-40">
          {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((i) => (
            <div
              key={i}
              className="w-full h-full bg-cover bg-center"
              style={{ backgroundImage: `url('/images/worker_${i}.jpg')` }}
            />
          ))}
        </div>
        {/* Navy Overlay */}
        <div className="absolute inset-0 z-10 bg-background/85" />

        <div className="container relative z-20 mx-auto px-4 md:px-6 flex flex-col items-center text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="max-w-4xl mx-auto"
          >
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-extrabold tracking-tighter leading-[1.1] mb-6">
              <span className="block text-white">Reliable Transport &</span>
              <span className="block text-primary mt-2">Contracting Solutions</span>
            </h1>
            <p className="text-lg md:text-2xl text-foreground/70 mb-10 max-w-2xl mx-auto font-light leading-relaxed">
              Multi Support General Contracting Company — Quality | Safety | Reliability. Serving Al Jubail and the Gulf region. <span className="text-primary font-medium">Together We Thrive.</span>
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button size="lg" className="h-14 px-8 text-base bg-primary text-primary-foreground hover:bg-primary/90 w-full sm:w-auto" onClick={() => scrollTo("#contact")}>
                Contact Us
              </Button>
              <Button size="lg" variant="outline" className="h-14 px-8 text-base border-primary/50 hover:bg-primary/10 w-full sm:w-auto" onClick={() => scrollTo("#projects")}>
                View Projects
              </Button>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 1 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 cursor-pointer"
          onClick={() => scrollTo("#about")}
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
          >
            <ChevronDown className="h-8 w-8 text-primary opacity-70" />
          </motion.div>
        </motion.div>
      </section>

      {/* Stats Bar */}
      <div className="bg-card border-y border-border py-8 md:py-12 relative z-30">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 divide-x-0 md:divide-x divide-border/50">
            {[
              { number: "15+", label: "Years Experience" },
              { number: "500+", label: "Projects Completed" },
              { number: "200+", label: "Professional Staff" },
              { number: "24/7", label: "Client Support" },
            ].map((stat, i) => (
              <div key={i} className="flex flex-col items-center justify-center text-center">
                <span className="text-4xl md:text-5xl font-bold text-primary mb-2">{stat.number}</span>
                <span className="text-sm md:text-base text-muted-foreground font-medium uppercase tracking-wider">{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* About Section */}
      <section id="about" className="py-24 md:py-32 bg-background relative">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={fadeInUp}
              className="space-y-6"
            >
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium mb-2">
                <HardHat className="h-4 w-4" /> About Multi Support
              </div>
              <h2 className="text-3xl md:text-5xl font-bold leading-tight">
                Building the Present, <br className="hidden md:block"/> Constructing the Future
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Multi Support General Contracting Company is a trusted partner for the region's most demanding industrial, commercial, and civil projects. Based in Al Jubail, Saudi Arabia, we serve the oil & gas, construction, and manufacturing sectors with an unwavering commitment to Quality, Safety, and Reliability.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Whether moving heavy equipment, constructing state-of-the-art facilities, or installing enterprise-grade CCTV systems, our specialized teams deliver results that exceed expectations — together we thrive.
              </p>
              
              <div className="grid sm:grid-cols-2 gap-4 pt-6">
                {[
                  "Quality | Safety | Reliability",
                  "VAT Registered — 314562192100003",
                  "CR No. 7053368804",
                  "Chamber of Commerce Member"
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <CheckCircle2 className="h-6 w-6 text-primary shrink-0" />
                    <span className="font-medium">{item}</span>
                  </div>
                ))}
              </div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative"
            >
              <div className="aspect-[4/3] rounded-xl overflow-hidden relative bg-white flex items-center justify-center p-4 shadow-2xl">
                <img 
                  src="/company-logo.png" 
                  alt="Multi Support General Contracting Company" 
                  className="w-full h-full object-contain"
                />
                <div className="absolute inset-0 border-2 border-primary/20 rounded-xl m-4 pointer-events-none" />
              </div>
              
              {/* Decorative elements */}
              <div className="absolute -bottom-6 -left-6 w-48 h-48 bg-primary/10 rounded-full blur-3xl -z-10" />
              <div className="absolute -top-6 -right-6 w-48 h-48 bg-primary/5 rounded-full blur-3xl -z-10" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-24 md:py-32 bg-card relative border-y border-border">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
            className="text-center max-w-3xl mx-auto mb-16"
          >
            <h2 className="text-3xl md:text-5xl font-bold mb-6">Comprehensive Industrial Services</h2>
            <p className="text-lg text-muted-foreground">
              End-to-end solutions designed for the unique challenges of the Gulf's heavy industries and infrastructure development.
            </p>
          </motion.div>

          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {[
              { title: "Land Transport", icon: Truck, desc: "Heavy machinery and bulk material transport across the GCC with modern fleet tracking." },
              { title: "Logistics Solutions", icon: Package, desc: "End-to-end supply chain management, warehousing, and material handling." },
              { title: "Civil & Structural Work", icon: Building2, desc: "Construction of industrial facilities, foundations, and infrastructural concrete works." },
              { title: "Mechanical & Electrical", icon: Wrench, desc: "Industrial installation, piping, cabling, and heavy equipment commissioning." },
              { title: "CCTV Installation", icon: Camera, desc: "Enterprise-grade security systems for oil fields, refineries, and remote sites." },
              { title: "HSE Compliance", icon: ShieldAlert, desc: "Dedicated health, safety, and environmental oversight for complex industrial sites." },
            ].map((service, i) => (
              <motion.div key={i} variants={fadeInUp}>
                <div className="bg-background border border-border rounded-xl p-8 h-full hover:border-primary/50 transition-all duration-300 group hover:-translate-y-1">
                  <div className="h-14 w-14 rounded-lg bg-card border border-border flex items-center justify-center mb-6 group-hover:bg-primary/10 transition-colors">
                    <service.icon className="h-7 w-7 text-primary" />
                  </div>
                  <h3 className="text-xl font-bold mb-3">{service.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{service.desc}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Why Choose Us (Light/Alternate bg feel, but we are in dark mode, so using muted) */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { title: "Fast Delivery", desc: "Optimized routing and execution.", icon: ArrowRight },
              { title: "Trusted & Secure", desc: "Fully insured and compliant.", icon: ShieldAlert },
              { title: "24/7 Support", desc: "Always available dispatch.", icon: Phone },
              { title: "Professional Team", desc: "Highly trained personnel.", icon: Users },
            ].map((feature, i) => (
              <div key={i} className="flex flex-col items-center text-center p-6 rounded-lg bg-card/50 border border-border/50">
                <feature.icon className="h-8 w-8 text-primary mb-4" />
                <h4 className="text-lg font-bold mb-2">{feature.title}</h4>
                <p className="text-sm text-muted-foreground">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-24 md:py-32 bg-background">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
            className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16"
          >
            <div className="max-w-2xl">
              <h2 className="text-3xl md:text-5xl font-bold mb-6">Featured Projects</h2>
              <p className="text-lg text-muted-foreground">
                A showcase of our capabilities across the Kingdom. From mega-infrastructure to critical energy sector support.
              </p>
            </div>
            <Button variant="outline" className="hidden md:flex">View All Projects</Button>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              { img: "project_3.jpg", title: "Industrial Facility Logistics", subtitle: "Riyadh, 2023" },
              { img: "project_2.jpg", title: "Highway Infrastructure", subtitle: "Eastern Province, 2022" },
              { img: "project_1.jpg", title: "Oil Field CCTV Network", subtitle: "Dhahran, 2024" },
            ].map((project, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.2, duration: 0.6 }}
                className="group relative aspect-[4/5] overflow-hidden rounded-xl bg-card"
              >
                <img 
                  src={`/images/${project.img}`} 
                  alt={project.title} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/20 to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />
                <div className="absolute inset-0 p-8 flex flex-col justify-end translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                  <span className="text-primary font-medium text-sm mb-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-100">{project.subtitle}</span>
                  <h3 className="text-2xl font-bold text-white">{project.title}</h3>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Industries Section */}
      <section id="industries" className="py-24 bg-card border-y border-border">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-12">Industries We Serve</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {[
              "Oil & Gas",
              "Construction",
              "Retail & FMCG",
              "Chemicals",
              "Automotive",
              "Electronics"
            ].map((industry, i) => (
              <div key={i} className="bg-background border border-border rounded-lg p-6 flex flex-col items-center justify-center gap-4 hover:border-primary/50 transition-colors">
                <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold text-xl">
                  {i + 1}
                </div>
                <span className="font-semibold text-sm md:text-base">{industry}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Clients Section */}
      <section className="py-20 bg-background overflow-hidden">
        <div className="container mx-auto px-4 md:px-6 text-center mb-10">
          <h2 className="text-2xl font-bold text-muted-foreground uppercase tracking-widest">Our Trusted Clients</h2>
        </div>
        <div className="relative w-full flex overflow-x-hidden">
          <div className="animate-marquee whitespace-nowrap flex items-center gap-12 md:gap-24 px-12">
            {[...Array(2)].map((_, arrayIndex) => (
              <div key={arrayIndex} className="flex items-center gap-12 md:gap-24">
                {["SABIC", "Aramco", "NEOM", "STC", "ACWA Power", "Dar Al Arkan"].map((client, i) => (
                  <div key={i} className="text-2xl md:text-4xl font-black text-muted-foreground/40 hover:text-muted-foreground transition-colors select-none tracking-tighter">
                    {client}
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 md:py-32 bg-card relative">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid lg:grid-cols-2 gap-16">
            <motion.div 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeInUp}
            >
              <h2 className="text-3xl md:text-5xl font-bold mb-6">Get in Touch with Multi Support</h2>
              <p className="text-lg text-muted-foreground mb-10">
                Reach out to our team for inquiries, quotes, or support. We operate 24/7 to keep your projects moving.
              </p>

              <div className="space-y-8 mb-12">
                <div className="flex items-start gap-4">
                  <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center text-primary shrink-0">
                    <MapPin className="h-6 w-6" />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg mb-1">Head Office</h4>
                    <p className="text-muted-foreground">Behind Hilton Garden King Faisal Ibn Abd Aziz,<br/>Near Jubail City Center, Al Jubail 35514<br/>Saudi Arabia</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center text-primary shrink-0">
                    <Phone className="h-6 w-6" />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg mb-1">Phone</h4>
                    <p className="text-muted-foreground">+966 13 XXX XXXX<br/>24/7 Dispatch Available</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center text-primary shrink-0">
                    <Mail className="h-6 w-6" />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg mb-1">Email</h4>
                    <p className="text-muted-foreground">info@multisupport-sa.com<br/>sales@multisupport-sa.com</p>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="bg-background rounded-2xl p-8 border border-border shadow-lg"
            >
              <h3 className="text-2xl font-bold mb-6">Send us a message</h3>
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <FormField
                      control={form.control}
                      name="name"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Full Name</FormLabel>
                          <FormControl>
                            <Input placeholder="John Doe" {...field} className="bg-card" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="phone"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Phone Number</FormLabel>
                          <FormControl>
                            <Input placeholder="+966 5X XXX XXXX" {...field} className="bg-card" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                  <FormField
                    control={form.control}
                    name="email"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Email Address</FormLabel>
                        <FormControl>
                          <Input placeholder="john@company.com" {...field} className="bg-card" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="message"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Message</FormLabel>
                        <FormControl>
                          <Textarea 
                            placeholder="Tell us about your project requirements..." 
                            className="min-h-[120px] bg-card" 
                            {...field} 
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <Button type="submit" size="lg" className="w-full bg-primary text-primary-foreground hover:bg-primary/90 text-base h-12">
                    Send Message
                  </Button>
                </form>
              </Form>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-background border-t border-border pt-16 pb-8">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
            <div className="md:col-span-2">
              <div className="mb-6">
                <div className="bg-white rounded-lg px-4 py-2 inline-block">
                  <img src="/company-logo.png" alt="Multi Support" className="h-16 w-auto object-contain" />
                </div>
              </div>
              <p className="text-muted-foreground max-w-sm mb-6">
                Multi Support General Contracting Company — delivering Quality, Safety, and Reliability across Al Jubail and the Gulf region. Together We Thrive.
              </p>
              <div className="flex gap-4">
                <a href="#" className="h-10 w-10 rounded-full bg-card flex items-center justify-center text-muted-foreground hover:text-primary hover:bg-primary/10 transition-colors">
                  <Linkedin className="h-5 w-5" />
                </a>
                <a href="#" className="h-10 w-10 rounded-full bg-card flex items-center justify-center text-muted-foreground hover:text-primary hover:bg-primary/10 transition-colors">
                  <Twitter className="h-5 w-5" />
                </a>
                <a href="#" className="h-10 w-10 rounded-full bg-card flex items-center justify-center text-muted-foreground hover:text-primary hover:bg-primary/10 transition-colors">
                  <Facebook className="h-5 w-5" />
                </a>
                <a href="#" className="h-10 w-10 rounded-full bg-card flex items-center justify-center text-muted-foreground hover:text-primary hover:bg-primary/10 transition-colors">
                  <Instagram className="h-5 w-5" />
                </a>
              </div>
            </div>
            
            <div>
              <h4 className="font-bold text-lg mb-6 text-foreground">Quick Links</h4>
              <ul className="space-y-3">
                {navLinks.map((link) => (
                  <li key={link.name}>
                    <button 
                      onClick={() => scrollTo(link.href)}
                      className="text-muted-foreground hover:text-primary transition-colors text-sm"
                    >
                      {link.name}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="font-bold text-lg mb-6 text-foreground">Services</h4>
              <ul className="space-y-3">
                {["Land Transport", "Logistics", "Civil Works", "Mechanical", "CCTV Systems"].map((service) => (
                  <li key={service}>
                    <a href="#services" className="text-muted-foreground hover:text-primary transition-colors text-sm">
                      {service}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="border-t border-border pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-muted-foreground">
            <p>© {new Date().getFullYear()} Multi Support General Contracting Company. All rights reserved. CR: 7053368804</p>
            <div className="flex gap-6">
              <a href="#" className="hover:text-primary transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-primary transition-colors">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
