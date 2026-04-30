import { motion, useScroll, useTransform, AnimatePresence } from "motion/react";
import { ChevronRight, Menu, MapPin, Phone, ArrowUpRight, MousePointer2 } from "lucide-react";
import Inventory from "./components/Inventory";
import { useState } from "react";

const navLinks = [
  { name: "Home", href: "#home" },
  { name: "Fleet", type: "page" },
  { name: "About", href: "#about" },
  { name: "Contact", href: "#contact" },
  { name: "FAQ", href: "#faq" },
  { name: "Blog", href: "#" },
];

const faqItems = [
  { q: "Where can you deliver in Austin and surrounding areas?", a: "We deliver anywhere in North Austin. From high-rises and hotels to event venues, curbside drop-offs, and private homes, we make it effortless. Whether it's a tech campus, residential community, or retail destination, we bring the vehicle directly to you." },
  { q: "Can I book last-minute?", a: "Austin moves fast and so do we. While we recommend booking ahead, our concierge team specialized in accelerated booking can often have you behind the wheel in under 90 minutes." },
  { q: "Is insurance required?", a: "Yes, all rentals require proof of full coverage insurance. We also offer supplemental protection options for peace of mind during your Austin excursion." },
  { q: "Do you offer hourly rentals for events?", a: "We primarily focus on daily and weekly rentals to ensure our fleet remains in peak condition, but we offer custom packages for events and production. Contact our concierge for a bespoke quote." },
  { q: "What are the age requirements?", a: "Drivers must be 21+ for luxury models and 25+ for our elite exotic collection, along with a valid driver's license and clean record." },
];

const specs = [
  { val: "25+", label: "Elite Fleet" },
  { val: "1000+", label: "Booked Trips" },
  { val: "AUSTIN", label: "Coverage" },
  { val: "5-STARS", label: "Google Rating" },
];

export default function App() {
  const [showInventory, setShowInventory] = useState(false);
  const [activeFaq, setActiveFaq] = useState<number | null>(null);
  const { scrollYProgress } = useScroll();
  const heroOpacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);
  const heroScale = useTransform(scrollYProgress, [0, 0.2], [1, 0.98]);

  return (
    <div className="relative bg-black font-sans selection:bg-accent selection:text-black overflow-x-hidden" id="home">
      {/* Background HUD Layers */}
      <div className="fixed inset-0 z-0 bg-grid-scan opacity-20 pointer-events-none" />
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="absolute top-0 left-0 w-full h-px bg-linear-to-r from-transparent via-accent/20 to-transparent" />
        <div className="absolute bottom-0 left-0 w-full h-px bg-linear-to-r from-transparent via-accent/20 to-transparent" />
        <div className="absolute top-1/2 left-0 w-full h-[1px] bg-white opacity-[0.02]" />
      </div>

      {/* Floating HUD Navigation */}
      <nav className="fixed top-8 left-1/2 -translate-x-1/2 z-100 flex items-center gap-2 px-2 py-2 bg-black/40 backdrop-blur-xl border border-white/10 rounded-full pointer-events-auto">
        <div className="flex items-center gap-3 px-6 py-2 border-r border-white/10">
          <img 
            src="https://static.wixstatic.com/media/5090d3_f70111a025c94494949f2bb9eaa78ef3~mv2.png/v1/crop/x_0,y_25,w_931,h_641/fill/w_212,h_146,fp_0.50_0.50,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/1.png" 
            alt="Caliber Luxury Rentals" 
            className="h-8 w-auto"
          />
          <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-white hidden md:block">Caliber Luxe</span>
        </div>
        <div className="flex items-center gap-1 md:gap-4 px-2">
          {navLinks.map((link, i) => (
            <motion.a
              key={link.name}
              href={link.href}
              onClick={(e) => {
                if (link.type === "page") {
                  e.preventDefault();
                  setShowInventory(true);
                }
              }}
              className="px-4 py-2 text-[9px] uppercase tracking-widest font-bold text-white/50 hover:text-white transition-colors cursor-pointer rounded-full hover:bg-white/5"
            >
              {link.name}
            </motion.a>
          ))}
        </div>
        <button 
          onClick={() => setShowInventory(true)}
          className="ml-2 bg-accent text-black px-6 py-2 rounded-full text-[9px] font-bold uppercase tracking-widest hover:bg-accent/80 transition-colors shadow-[0_0_20px_rgba(197,164,126,0.3)]"
        >
          Reserve
        </button>
      </nav>

      {/* HERO SECTION: CENTERED LAYOUT */}
      <motion.section 
        style={{ opacity: heroOpacity, scale: heroScale }}
        className="relative z-10 min-h-screen flex flex-col justify-center items-center px-6 pt-32 pb-20 overflow-hidden"
      >
        <div className="max-w-[1200px] w-full text-center flex flex-col items-center">
          {/* Badge */}
          <motion.div 
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="flex items-center gap-3 mb-12 bg-white/5 px-6 py-2 rounded-full border border-white/10"
          >
            <MapPin size={12} className="text-accent" />
            <span className="text-[10px] font-black uppercase tracking-[0.3em] text-white">Rated #1 for Exotic Rentals in Austin on TripAdvisor</span>
          </motion.div>

          {/* Heading */}
          <motion.div
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            <h1 className="text-5xl md:text-8xl lg:text-[110px] font-bold leading-[0.9] uppercase tracking-tight mb-8">
              The Ultimate Exotic <br/> 
              <span className="text-accent underline decoration-white/10 underline-offset-8">Driving Experience</span>
            </h1>
            <p className="text-lg md:text-2xl text-white/60 max-w-3xl mx-auto leading-relaxed mb-12 font-serif italic text-balance px-4">
              We rent the world's most exclusive cars, each hand-selected and meticulously maintained in-house by our expert technicians.
            </p>
          </motion.div>

          {/* CTA Buttons */}
          <motion.div 
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="flex flex-col sm:flex-row gap-6 mb-12"
          >
            <button 
              onClick={() => window.location.href = "tel:5129981047"}
              className="px-12 py-5 bg-accent text-black text-xs font-black uppercase tracking-[0.3em] rounded-sm hover:scale-105 transition-transform hud-glow"
            >
              Call Us Now
            </button>
            <button 
              onClick={() => setShowInventory(true)}
              className="px-12 py-5 border-2 border-accent text-accent text-xs font-black uppercase tracking-[0.3em] rounded-sm hover:bg-accent hover:text-black transition-all"
            >
              Pick a Location
            </button>
          </motion.div>

          <p className="text-[11px] font-black uppercase tracking-[0.4em] text-accent mb-20">We beat competitors' prices!</p>

          {/* Location Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4 w-full max-w-[1400px]">
            {[
              { name: "North Austin", img: "https://static.wixstatic.com/media/5090d3_14fbc9264fed4103a0ef95cad8a4cd66~mv2.jpg/v1/fill/w_1286,h_1004,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/_DSC2939.jpg" },
              { name: "Downtown", img: "https://static.wixstatic.com/media/5090d3_06dc2345dd30400ab87636966e2cd0c6~mv2.jpg/v1/fill/w_1264,h_842,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/_DSC1382.jpg" },
              { name: "The Domain", img: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&q=80&w=400" },
              { name: "Tech Ridge", img: "https://images.unsplash.com/photo-1560179707-f14e90ef3623?auto=format&fit=crop&q=80&w=400" },
              { name: "Round Rock", img: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&q=80&w=400" },
              { name: "Cedar Park", img: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=400" },
            ].map((loc, i) => (
              <div key={i} className="group cursor-pointer">
                <div className="aspect-video overflow-hidden rounded-sm mb-3">
                  <img src={loc.img} className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-110 transition-all duration-500" />
                </div>
                <p className="text-[10px] font-bold uppercase tracking-widest text-white/50 group-hover:text-accent group-hover:translate-x-1 transition-all">{loc.name}</p>
              </div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* THE CALIBER EXPERIENCE */}
      <section className="relative z-20 py-40 border-t border-white/5 bg-black">
        <div className="max-w-[1400px] mx-auto px-6">
          <div className="flex flex-col lg:flex-row justify-between items-start gap-12 mb-20 pb-12 border-b border-white/5">
            <h2 className="text-5xl md:text-8xl font-black uppercase tracking-tighter leading-none shrink-0">
              The Caliber <br/> Experience
            </h2>
            <p className="text-white/40 text-lg md:text-xl font-serif italic max-w-xl lg:text-right">
              We design every detail to make your experience unforgettable. From easy booking to flexible pickup to a fleet that turns heads.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.5fr] gap-12">
            <div className="space-y-4">
              {[
                { title: "Top-Tier Fleet", desc: "Choose from a handpicked lineup of Lamborghinis, Ferraris, McLarens, Rolls-Royces, and more." },
                { title: "Instant Booking", desc: "Our real-time booking system lets you lock in your ride in seconds, no security deposit required." },
                { title: "Pickup & Dropoff", desc: "Whether you're in Downtown or Domain, we deliver and retrieve your vehicle where you need it." },
                { title: "Fully Insured", desc: "Drive with peace of mind knowing your rental includes full insurance coverage and roadside support." },
                { title: "Flexible Timeframes", desc: "Book by the hour, by the day, or for the weekend — with packages tailored to your perfect experience." },
              ].map((item, i) => (
                <div key={i} className="p-8 border border-white/5 bg-white/[0.01] hover:bg-white/[0.03] transition-colors cursor-default group">
                  <h3 className="text-lg font-bold uppercase mb-2 group-hover:text-accent transition-colors">{item.title}</h3>
                  <p className="text-xs text-white/30 leading-relaxed max-w-sm">{item.desc}</p>
                </div>
              ))}
            </div>

            <div className="relative rounded-sm overflow-hidden corner-bracket min-h-[600px]">
              <img 
                src="https://static.wixstatic.com/media/5090d3_e199fd5dd41e4d529d301ff15c852669~mv2.jpg/v1/fill/w_2048,h_770,fp_0.50_0.34,q_85,enc_avif,quality_auto/_DSC1791.jpg" 
                className="w-full h-full object-cover" 
              />
              <div className="absolute inset-0 bg-linear-to-t from-black/60 to-transparent" />
            </div>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="relative z-20 py-40 border-t border-white/5 bg-luxury-grey">
        <div className="max-w-[1400px] mx-auto px-6">
          <div className="text-center mb-24">
            <h2 className="text-5xl md:text-8xl font-black uppercase tracking-tighter mb-8">How it Works</h2>
            <p className="text-white/40 text-lg md:text-xl font-serif italic">Whether it's your first rental or your tenth — booking is fast, intuitive, and stress-free.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                step: "1. BOOKING",
                desc: "Reserve your dream car online or by phone in just minutes.",
                items: ["Pick your date and time", "Provide driver information", "Choose protection options", "Pay deposit or full amount"]
              },
              {
                step: "2. INSURANCE",
                desc: "Submit proof of coverage or choose our international protection.",
                items: ["Call your insurance company", "Request your declarations pages", "Send to concierge@caliberz.com", "Add optional damage waivers"]
              },
              {
                step: "3. PICKUP",
                desc: "Arrive 15 minutes early for a quick walkthrough and waiver.",
                items: ["Inspect vehicle condition", "Sign rental agreement", "1-on-1 driving tutorial", "Sign check-out form"]
              },
              {
                step: "4. RETURN",
                desc: "Drop off the car for a quick damage check and final receipt.",
                items: ["Refuel & clear vehicle", "Inspect vehicle condition", "Receive your final receipt", "Snap & tag @CaliberLuxe"]
              }
            ].map((item, i) => (
              <div key={i} className="flex flex-col">
                <div className="text-center mb-8 px-4">
                  <h3 className="text-xl font-black mb-4 uppercase">{item.step}</h3>
                  <p className="text-sm text-white/40 leading-relaxed mb-8">{item.desc}</p>
                </div>
                <div className="bg-black/40 p-8 border border-white/10 rounded-sm flex-1">
                  <ul className="space-y-4">
                    {item.items.map((li, j) => (
                      <li key={j} className="flex items-start gap-3">
                        <div className="w-1 h-1 rounded-full bg-accent mt-1.5 shrink-0" />
                        <span className="text-[11px] font-bold uppercase tracking-widest text-white/60">{li}</span>
                      </li>
                    ))}
                  </ul>
                  {/* Decorative Card Image/Graphic Placeholder */}
                  <div className="mt-12 h-32 bg-white/[0.02] border border-dashed border-white/10 rounded flex items-center justify-center">
                    <span className="text-[8px] font-mono text-white/10 tracking-[0.5em] uppercase">SYSTEM_READY_0{i+1}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SERVICES: BENTO DATA GRID */}
      <section id="services" className="relative z-20 py-40 bg-black px-10 md:px-16">
        <div className="max-w-[1400px] mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-end gap-12 mb-24">
            <div className="max-w-2xl">
              <span className="text-[10px] font-bold uppercase tracking-[0.8em] text-accent mb-6 block">Concierge Protocols</span>
              <h2 className="text-6xl md:text-8xl font-serif font-bold tracking-tighter uppercase leading-[0.85]">Bespoke <br/> <span className="text-outline">Assistance.</span></h2>
            </div>
            <div className="flex flex-col items-end text-right">
              <p className="text-white/40 text-sm leading-relaxed max-w-xs mb-8 uppercase tracking-widest font-mono">
                White-glove logistics / 24-7 Client service / Seamless delivery
              </p>
              <div className="flex gap-2">
                {[1, 2, 3].map(i => <div key={i} className="w-1.5 h-1.5 bg-accent" />)}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-4 auto-rows-[300px] md:auto-rows-[400px]">
            {/* Featured Bento Item */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="md:col-span-8 group relative bg-luxury-grey rounded-sm overflow-hidden border border-white/5 corner-bracket"
            >
              <img src="https://static.wixstatic.com/media/5090d3_06dc2345dd30400ab87636966e2cd0c6~mv2.jpg/v1/fill/w_1264,h_842,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/_DSC1382.jpg" className="w-full h-full object-cover opacity-40 group-hover:scale-105 transition-editorial grayscale group-hover:grayscale-0" referrerPolicy="no-referrer" />
              <div className="absolute inset-0 bg-linear-to-t from-black/80 via-transparent h-full" />
              <div className="absolute bottom-12 left-12">
                <span className="text-[10px] font-bold text-accent mb-4 block uppercase tracking-widest font-mono">MOD_LUXE_PRO</span>
                <h3 className="text-4xl font-bold mb-4 uppercase">Streamlined Booking</h3>
                <p className="text-white/40 text-sm max-w-xs uppercase tracking-widest leading-loose">Reserve online in minutes. No hidden fees. No guesswork. Just premium service.</p>
              </div>
              <div className="absolute top-12 right-12 text-3xl font-bold text-white/10 group-hover:text-accent/40 transition-colors">01</div>
            </motion.div>

            {/* Square Bento Item */}
            <motion.div 
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              className="md:col-span-4 group bg-accent p-12 rounded-sm flex flex-col justify-between hover:bg-accent/90 transition-colors cursor-pointer"
            >
              <div className="text-black">
                <span className="text-[10px] font-bold text-black/50 mb-4 block uppercase tracking-widest font-mono">MOD_ROM_PKG</span>
                <h3 className="text-4xl font-bold mb-6 uppercase">Fleet Versatility</h3>
              </div>
              <div className="flex flex-col gap-6">
                <p className="text-black/70 text-xs uppercase tracking-[0.2em] leading-relaxed">From business meetings to weekend getaways, we deliver the right vehicle for the right Austin moment.</p>
                <ArrowUpRight size={48} className="text-black/20 group-hover:text-black transition-all transform group-hover:translate-x-2 group-hover:-translate-y-2" />
              </div>
            </motion.div>

            {/* Small Bento Item */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="md:col-span-4 bg-luxury-grey p-10 border border-white/5 hover:border-accent/40 transition-colors"
            >
              <div className="flex flex-col h-full justify-between">
                <div className="w-12 h-12 bg-white/5 flex items-center justify-center rounded-sm">
                  <Phone size={20} className="text-accent" />
                </div>
                <div>
                  <h4 className="text-lg font-bold mb-2 uppercase">Austin Concierge</h4>
                  <p className="text-white/30 text-[10px] uppercase tracking-widest leading-relaxed">We deliver anywhere in North Austin—from high-rises to tech campuses.</p>
                </div>
              </div>
            </motion.div>

            {/* Horizontal Bento Item */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="md:col-span-8 group relative bg-luxury-grey rounded-sm overflow-hidden border border-white/5 flex items-center p-12"
            >
              <div className="flex flex-col md:flex-row gap-12 items-center w-full">
                <div className="w-24 h-24 border border-accent/40 flex items-center justify-center rounded-full hud-glow shrink-0">
                  <div className="w-16 h-16 border border-white/10 rounded-full animate-pulse" />
                </div>
                <div className="flex-1">
                  <h3 className="text-3xl font-bold mb-4 uppercase">Austin Exotic Rental</h3>
                  <p className="text-white/40 text-sm uppercase tracking-widest leading-loose">Skip the runaround. Speak directly with our concierge team or reserve online in under 90 seconds.</p>
                </div>
                <button className="px-8 py-4 bg-white/5 border border-white/10 text-[10px] font-bold uppercase tracking-widest hover:bg-accent hover:text-black transition-colors shrink-0">Inquire</button>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ABOUT: INDUSTRIAL STYLE */}
      <section id="about" className="relative z-20 py-48 bg-black">
        <div className="max-w-[1400px] mx-auto px-10 md:px-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-32 items-center">
            <div className="order-2 lg:order-1">
              <div className="flex items-center gap-6 mb-12">
                <div className="w-20 h-[1px] bg-accent" />
                <span className="text-[10px] font-bold uppercase tracking-[0.8em] text-accent">Core Protocol</span>
              </div>
              <h2 className="text-7xl md:text-9xl font-serif font-bold tracking-tighter uppercase leading-[0.85] mb-12">Total <br/> <span className="text-outline">Assurance.</span></h2>
              <div className="space-y-8 text-white/50 text-xl leading-relaxed font-light font-mono">
                <p>
                  &gt; CALIBER LUXURY RENTALS IS AUSTIN'S PREMIER OPERATOR.<br/>
                  &gt; WE OWN WHAT WE RENT. NO BROKERS. NO EXCUSES.
                </p>
                <p className="text-base text-white/30 uppercase tracking-widest leading-loose">
                  Our fleet is sharp, reliable, and ready when you are. We serve clients who expect quality and consistency, whether it’s for business, special events, or the pure joy of the drive across the Texas Hill Country.
                </p>
              </div>
              <div className="mt-16 grid grid-cols-2 gap-12 border-t border-white/5 pt-16">
                <div>
                  <p className="text-5xl font-bold mb-2">04</p>
                  <p className="text-[9px] uppercase tracking-[0.4em] text-accent font-bold">Primary Hubs</p>
                </div>
                <div>
                  <p className="text-5xl font-bold mb-2">100%</p>
                  <p className="text-[9px] uppercase tracking-[0.4em] text-accent font-bold">Execution</p>
                </div>
              </div>
            </div>
            
            <div className="order-1 lg:order-2 relative aspect-3/4 bg-white/[0.02] border border-white/10 flex items-center justify-center p-12 corner-bracket">
              <div className="absolute inset-0 opacity-10 blur-3xl bg-accent/20" />
              <img 
                src="https://static.wixstatic.com/media/5dbb0e_34e1cc51fb4e40ccb27fd994448198c0~mv2.jpg/v1/fill/w_662,h_686,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/IMG_8752%202.jpg" 
                className="w-full h-full object-cover border border-white/5 grayscale group-hover:grayscale-0 transition-all duration-1000"
                referrerPolicy="no-referrer"
              />
              {/* Technical Overlay */}
              <div className="absolute top-1/2 left-0 w-full h-px bg-accent/40" />
              <div className="absolute top-0 left-1/2 w-px h-full bg-accent/40" />
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER: TECHNICAL DARK */}
      <footer id="contact" className="relative z-20 bg-luxury-black border-t border-white/5 px-10 pt-40 pb-20 md:px-16">
        <div className="max-w-[1400px] mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-20 mb-32">
          <div className="col-span-1 lg:col-span-1">
            <div className="flex items-center gap-4 mb-12">
              <img 
                src="https://static.wixstatic.com/media/5090d3_f70111a025c94494949f2bb9eaa78ef3~mv2.png/v1/crop/x_0,y_25,w_931,h_641/fill/w_212,h_146,fp_0.50_0.50,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/1.png" 
                alt="Caliber Luxury Rentals" 
                className="h-12 w-auto"
              />
              <div>
                <span className="text-xl font-bold tracking-tighter text-white uppercase leading-none block">Caliber Luxury</span>
                <span className="text-[10px] tracking-[0.4em] text-accent font-bold uppercase mt-1">Austin Registry</span>
              </div>
            </div>
            <div className="flex flex-col gap-4 text-[9px] font-mono uppercase tracking-[0.2em] text-white/30">
              <p>REGION: AUSTIN_NORTH_TX</p>
              <p>CONTACT: 512-998-1047</p>
              <p>STATUS: OPERATIONAL_24_7</p>
            </div>
          </div>

          <div>
            <h4 className="text-[10px] font-bold uppercase tracking-[0.6em] mb-12 text-accent">The Collection</h4>
            <div className="flex flex-col gap-8 text-[11px] font-bold uppercase tracking-[0.3em] text-white/50">
              {["Master Registry", "Concierge Hub", "Client Portal", "Private Inquiry"].map(label => (
                <a key={label} href="#" className="hover:text-accent transition-colors w-fit">{label}</a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-[10px] font-bold uppercase tracking-[0.6em] mb-12 text-accent">Connect</h4>
            <div className="flex flex-col gap-8 text-[11px] font-bold uppercase tracking-[0.3em] text-white/50">
              {["Instagram", "WhatsApp", "LinkedIn", "YouTube"].map(label => (
                <a key={label} href="#" className="hover:text-accent transition-colors w-fit">{label}</a>
              ))}
            </div>
          </div>

          <div className="relative p-12 bg-white/[0.02] border border-white/10 corner-bracket overflow-hidden group">
            <div className="absolute inset-0 bg-accent/5 translate-y-full group-hover:translate-y-0 transition-transform duration-500" />
            <h4 className="relative text-[10px] font-black uppercase tracking-[0.4em] mb-8 text-white">Join our community</h4>
            <div className="relative mb-6">
              <input 
                type="email" 
                placeholder="EMAIL ADDRESS" 
                className="w-full bg-transparent border-b border-white/20 pb-2 text-[10px] font-bold focus:outline-none focus:border-accent transition-colors placeholder:text-white/20"
              />
            </div>
            <button className="relative w-full py-4 bg-accent text-black text-[10px] font-black uppercase tracking-[0.3em] hover:bg-white hover:text-black transition-all hud-glow">
              Stay Updated
            </button>
          </div>
        </div>

        <div className="max-w-[1400px] mx-auto border-t border-white/5 pt-10 flex justify-between items-center">
          <p className="text-[9px] font-mono tracking-[0.4em] text-white/10 uppercase">© 2025 CALIBER_LUXURY_OPERATIONS // DESIGNED BY REY STRATEGIES.</p>
          <div className="hidden md:flex gap-10">
            {["Terms", "Privacy", "System"].map(link => (
              <a key={link} href="#" className="text-[9px] font-mono tracking-[0.4em] text-white/10 hover:text-accent transition-colors uppercase">{link}</a>
            ))}
          </div>
        </div>
      </footer>

      {/* Grid Lines Global Overlay */}
      <div className="fixed inset-0 z-10 pointer-events-none border-x border-white opacity-[0.03] mx-auto max-w-[1400px]" />

      {/* Fleet Overlay Component */}
      <AnimatePresence>
        {showInventory && (
          <Inventory onClose={() => setShowInventory(false)} />
        )}
      </AnimatePresence>
    </div>
  );
}



