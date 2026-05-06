/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion, useScroll, useSpring, useTransform } from "motion/react";
import { 
  ArrowRight, 
  BarChart3, 
  Globe, 
  MessageSquare, 
  Monitor, 
  Rocket, 
  Search, 
  TrendingUp, 
  Users, 
  Zap,
  ChevronRight,
  Plus,
  Mail,
  Phone,
  Instagram,
  Linkedin,
  Twitter,
  ExternalLink
} from "lucide-react";
import { useState, useEffect, useRef } from "react";

// --- Components ---

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.nav 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
        isScrolled ? "py-4 bg-dark/80 backdrop-blur-md border-b border-white/10" : "py-8 bg-transparent"
      }`}
    >
      <div className="container mx-auto px-6 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-primary flex items-center justify-center font-display font-bold text-xl">F</div>
          <span className="font-display font-medium text-xl tracking-tighter hidden sm:block">FUNNEL<span className="text-primary italic">MEDIA</span></span>
        </div>
        
        <div className="hidden md:flex gap-8 items-center font-display text-sm tracking-widest uppercase">
          {['Services', 'About', 'Contact'].map((item) => (
            <a key={item} href={`#${item.toLowerCase()}`} className="hover:text-primary transition-colors cursor-pointer">
              {item}
            </a>
          ))}
          <button className="px-6 py-2 bg-white text-dark font-bold hover:bg-primary transition-all duration-300">
            GET A QUOTE
          </button>
        </div>
      </div>
    </motion.nav>
  );
};

const Hero = () => {
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 500], [0, 200]);
  const y2 = useTransform(scrollY, [0, 500], [0, -150]);
  const rotate = useTransform(scrollY, [0, 500], [0, 45]);

  return (
    <section className="relative min-h-screen pt-32 pb-20 overflow-hidden flex items-center">
      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <span className="font-mono text-primary mb-4 block tracking-widest overflow-hidden">
              <motion.span
                initial={{ y: "100%" }}
                animate={{ y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="inline-block"
              >
                // TOP DIGITAL MARKETING AGENCY
              </motion.span>
            </span>
            <h1 className="text-6xl md:text-8xl lg:text-[10rem] leading-[0.85] mb-8 font-bold">
              RISE <span className="text-primary italic">TRAFFIC</span><br />
              <span className="text-stroke">INCREASE</span> CLIENTS
            </h1>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="flex flex-col md:flex-row gap-12 mt-12 items-start md:items-center"
          >
            <p className="text-lg md:text-xl text-white/60 max-w-md font-sans uppercase leading-relaxed tracking-wider">
              We help you bring cash flow to your business through high-performance strategies and guaranteed results.
            </p>
            
            <div className="group relative">
              <button className="w-24 h-24 rounded-full border border-white/20 flex items-center justify-center hover:bg-primary hover:border-primary transition-all duration-500 overflow-hidden">
                <ArrowRight className="w-8 h-8 group-hover:translate-x-12 transition-transform duration-500" />
                <ArrowRight className="w-8 h-8 absolute -translate-x-12 group-hover:translate-x-0 transition-transform duration-500" />
              </button>
              <div className="absolute top-1/2 left-full ml-4 -translate-y-1/2 whitespace-nowrap font-display text-sm tracking-widest opacity-0 group-hover:opacity-100 transition-opacity">
                VIEW OUR WORK
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Decorative Floating Elements */}
      <motion.div 
        style={{ y: y1 }}
        className="absolute top-[20%] right-[10%] opacity-20 hidden lg:block"
      >
        <div className="w-64 h-64 border border-white/10 rounded-full flex items-center justify-center">
          <div className="w-48 h-48 border border-white/10 rounded-full animate-spin-slow">
             <div className="w-4 h-4 bg-primary rounded-full absolute -top-2 left-1/2 -translate-x-1/2" />
          </div>
        </div>
      </motion.div>

      <motion.div 
        style={{ y: y2, rotate }}
        className="absolute bottom-[10%] left-[5%] opacity-10 hidden xl:block"
      >
        <h2 className="text-[20rem] font-bold text-stroke select-none">FLOW</h2>
      </motion.div>
      
      {/* Background patterns */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_20%_30%,rgba(255,62,0,0.05)_0%,transparent_50%)]" />
        <div className="absolute top-1/2 left-1/2 w-[800px] h-[800px] border border-white/[0.03] rounded-full -translate-x-1/2 -translate-y-1/2" />
        <div className="absolute top-1/4 left-1/3 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[120px] animate-drift" />
      </div>
    </section>
  );
};

const ServicesGrid = () => {
  const services = [
    { title: "Influencer Marketing", icon: <Users />, desc: "Performance-driven collaborations that scale your brand." },
    { title: "SEO Strategy", icon: <Search />, desc: "Rank high and drive organic traffic that actually converts." },
    { title: "Lead Gen PPC", icon: <TrendingUp />, desc: "High-ROI ads designed to bring in qualified cash flow." },
    { title: "Content Design", icon: <Monitor />, desc: "Graphic services for ambitious brands that want to stand out." },
    { title: "YouTube Growth", icon: <Rocket />, desc: "Full-stack YouTube marketing to dominate the video landscape." },
    { title: "App Marketing", icon: <Globe />, desc: "Mobile app marketing made quick and effective for ASO." }
  ];

  return (
    <section id="services" className="py-32 bg-surface">
      <div className="container mx-auto px-6">
        <div className="flex justify-between items-end mb-20">
          <div>
            <span className="font-mono text-primary mb-4 block">// OUR EXPERTISE</span>
            <h2 className="text-5xl md:text-7xl font-bold">CORE SOLUTIONS</h2>
          </div>
          <div className="hidden md:block max-w-sm text-white/40 font-mono text-xs text-right">
            WE PROVIDE END-TO-END DIGITAL GROWTH SOLUTIONS FOR MODERN ENTERPRISES SEEKING MEASURABLE IMPACT.
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border border-white/10">
          {services.map((s, i) => (
            <motion.div 
              key={i}
              whileHover={{ backgroundColor: "rgba(255, 62, 0, 1)", color: "#000" }}
              transition={{ duration: 0.3 }}
              className="p-12 border border-white/10 min-h-[400px] flex flex-col justify-between group cursor-pointer"
            >
              <div className="w-12 h-12 flex items-center justify-center mb-12 border border-current opacity-30 group-hover:opacity-100 transition-opacity">
                {s.icon}
              </div>
              
              <div>
                <h3 className="text-3xl font-bold mb-4">{s.title}</h3>
                <p className="text-white/40 group-hover:text-black/80 transition-colors uppercase font-mono text-xs tracking-wider leading-relaxed">
                  {s.desc}
                </p>
              </div>

              <div className="mt-12 flex justify-end">
                <Plus className="w-8 h-8 opacity-20 group-hover:opacity-100 transition-opacity" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const ScrollBanner = () => {
  return (
    <div className="py-12 border-y border-white/10 overflow-hidden bg-white text-dark">
      <motion.div 
        animate={{ x: [0, -1000] }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        className="whitespace-nowrap flex gap-12 font-display font-bold text-4xl uppercase tracking-tighter"
      >
        {[...Array(10)].map((_, i) => (
          <div key={i} className="flex items-center gap-12">
            <span>Guaranteed Results</span>
            <div className="w-4 h-4 bg-primary rotate-45" />
            <span>Increase ROI</span>
            <div className="w-4 h-4 bg-primary rotate-45" />
            <span>Scale Influence</span>
            <div className="w-4 h-4 bg-primary rotate-45" />
          </div>
        ))}
      </motion.div>
    </div>
  );
};

const Mission = () => {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const x = useTransform(scrollYProgress, [0, 1], [100, -100]);

  return (
    <section ref={containerRef} className="py-40 relative overflow-hidden">
      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <motion.p 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-4xl md:text-6xl font-display leading-[1.1] mb-20 italic font-light"
          >
            "We don't just run ads. We architect digital funnels that turn curious strangers into loyal customers."
          </motion.p>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-12">
            {[
              { val: "200+", label: "Clients Served" },
              { val: "10X", label: "Average ROI" },
              { val: "15M+", label: "Ad Spend Managed" },
              { val: "100%", label: "Result Focused" }
            ].map((stat, i) => (
              <div key={stat.label} className="flex flex-col items-center">
                <span className="text-4xl md:text-6xl font-display font-bold text-primary mb-2">{stat.val}</span>
                <span className="text-xs font-mono uppercase tracking-widest text-white/40">{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
      
      <motion.div 
        style={{ x }}
        className="absolute top-1/2 left-0 -translate-y-1/2 pointer-events-none opacity-[0.02] flex gap-20 whitespace-nowrap"
      >
        <span className="text-[40rem] font-bold">STRATEGY</span>
        <span className="text-[40rem] font-bold">PERFORMANCE</span>
      </motion.div>
    </section>
  );
};

const ContactSection = () => {
  return (
    <section id="contact" className="py-32 bg-white text-dark">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
          <div>
            <span className="font-mono text-primary mb-4 block">// READY TO SCALE?</span>
            <h2 className="text-6xl md:text-8xl font-bold mb-12">DROP US A LINE.</h2>
            
            <div className="space-y-12 mt-20">
              <div className="flex items-start gap-6 group cursor-pointer">
                <div className="w-12 h-12 bg-dark text-white flex items-center justify-center group-hover:bg-primary transition-colors">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs font-mono uppercase text-dark/40 mb-1">Email us</p>
                  <p className="text-2xl font-display font-bold">hello@funnelmedia.in</p>
                </div>
              </div>

              <div className="flex items-start gap-6 group cursor-pointer">
                <div className="w-12 h-12 bg-dark text-white flex items-center justify-center group-hover:bg-primary transition-colors">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs font-mono uppercase text-dark/40 mb-1">Call us</p>
                  <p className="text-2xl font-display font-bold">+91 80769 55201</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-dark p-12 text-white">
            <form className="space-y-8">
              <div className="border-b border-white/20 py-4 focus-within:border-primary transition-colors">
                <label className="text-[10px] uppercase font-mono text-white/40 block mb-2">Full Name</label>
                <input type="text" placeholder="John Doe" className="bg-transparent w-full outline-none font-display text-xl" />
              </div>
              <div className="border-b border-white/20 py-4 focus-within:border-primary transition-colors">
                <label className="text-[10px] uppercase font-mono text-white/40 block mb-2">Email Address</label>
                <input type="email" placeholder="john@example.com" className="bg-transparent w-full outline-none font-display text-xl" />
              </div>
              <div className="border-b border-white/20 py-4 focus-within:border-primary transition-colors">
                <label className="text-[10px] uppercase font-mono text-white/40 block mb-2">Message</label>
                <textarea rows={4} placeholder="What do you want to achieve?" className="bg-transparent w-full outline-none font-display text-xl resize-none" />
              </div>
              <button className="w-full py-6 bg-primary text-white font-bold tracking-widest uppercase hover:bg-white hover:text-dark transition-all duration-500">
                Send Inquiry
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="py-20 border-t border-white/10 px-6">
      <div className="container mx-auto">
        <div className="flex flex-col md:flex-row justify-between gap-12 mb-20 items-start md:items-end">
          <div>
            <div className="flex items-center gap-2 mb-8">
              <div className="w-12 h-12 bg-primary flex items-center justify-center font-display font-bold text-2xl">F</div>
              <span className="font-display font-bold text-2xl tracking-tighter">FUNNELMEDIA</span>
            </div>
            <p className="max-w-xs text-white/40 text-xs font-mono uppercase leading-loose">
              BEST DIGITAL MARKETING COMPANY IN GURGAON. WE SCALE BUSINESSES THROUGH DATA-DRIVEN CREATIVITY.
            </p>
          </div>

          <div className="flex gap-12">
            {[Instagram, Twitter, Linkedin].map((Icon, i) => (
              <a key={i} href="#" className="w-12 h-12 border border-white/10 rounded-full flex items-center justify-center hover:bg-white hover:text-dark transition-all">
                <Icon className="w-5 h-5" />
              </a>
            ))}
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between pt-12 border-t border-white/5 font-mono text-[10px] uppercase tracking-widest text-white/20">
          <p>© 2026 FUNNEL MEDIA PVT LTD. ALL RIGHTS RESERVED.</p>
          <div className="flex gap-8 mt-4 md:mt-0">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

const ScrollProgress = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <motion.div
      className="fixed top-0 left-0 right-0 h-1 bg-primary origin-left z-[60]"
      style={{ scaleX }}
    />
  );
};

// --- Custom Cursor ---
const Cursor = () => {
  const [position, setPosition] = useState({ x: -100, y: -100 });
  const [isPointer, setIsPointer] = useState(false);

  useEffect(() => {
    const onMouseMove = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY });
      const target = e.target as HTMLElement;
      setIsPointer(window.getComputedStyle(target).cursor === 'pointer');
    };
    window.addEventListener("mousemove", onMouseMove);
    return () => window.removeEventListener("mousemove", onMouseMove);
  }, []);

  return (
    <motion.div 
      className="fixed top-0 left-0 w-8 h-8 rounded-full border border-primary pointer-events-none z-[100] mix-blend-difference hidden md:block"
      animate={{ 
        x: position.x - 16, 
        y: position.y - 16,
        scale: isPointer ? 2.5 : 1,
        backgroundColor: isPointer ? "rgba(255, 62, 0, 0.4)" : "transparent"
      }}
      transition={{ type: "spring", damping: 25, stiffness: 250, mass: 0.5 }}
    />
  );
};

export default function App() {
  return (
    <div className="relative cursor-none overflow-x-hidden">
      <ScrollProgress />
      <Cursor />
      <Navbar />
      
      <main>
        <Hero />
        <ScrollBanner />
        <ServicesGrid />
        <Mission />
        <ContactSection />
      </main>

      <Footer />
    </div>
  );
}

