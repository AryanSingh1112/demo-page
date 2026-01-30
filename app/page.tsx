"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { 
  MapPin, 
  Clock, 
  MessageCircle, 
  Star, 
  ShoppingBag, 
  Sparkles, 
  ShieldCheck,
  Phone,
  Navigation,
  CheckCircle2,
  Users,
  Award,
  Globe,
  Instagram,
  Facebook,
  Twitter,
  LucideIcon
} from "lucide-react";

// --- Types ---

interface BenefitCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  delay?: number;
}

interface ServiceItemProps {
  icon: LucideIcon;
  title: string;
  description: string;
  image: string;
  delay: number;
}

interface TestimonialCardProps {
  name: string;
  role: string;
  text: string;
  image: string;
  delay: number;
}

// --- Components ---

const Navbar = () => (
  <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-4 backdrop-blur-md bg-slate-900/40 border-b border-white/5 md:px-12">
    <div className="flex items-center gap-2">
      <div className="w-8 h-8 rounded-lg bg-indigo-500 flex items-center justify-center">
        <ShoppingBag className="text-white w-5 h-5" />
      </div>
      <span className="text-xl font-bold tracking-tight text-white">LUXE<span className="text-amber-300">MALL</span></span>
    </div>
    <div className="hidden md:flex items-center gap-8 text-sm font-medium text-zinc-400">
      <a href="#benefits" className="hover:text-white transition-colors">Benefits</a>
      <a href="#services" className="hover:text-white transition-colors">Services</a>
      <a href="#trust" className="hover:text-white transition-colors">Testimonials</a>
      <a href="#hours" className="hover:text-white transition-colors">Hours</a>
      <a href="#location" className="hover:text-white transition-colors">Location</a>
    </div>
    <button className="px-5 py-2 rounded-full bg-white text-black text-sm font-semibold hover:bg-zinc-200 transition-all active:scale-95 shadow-lg shadow-white/5">
      Book Visit
    </button>
  </nav>
);

const Hero = () => {
  const videoRef = React.useRef<HTMLVideoElement | null>(null);

  React.useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const attemptPlay = () => {
      const playPromise = video.play();
      if (playPromise && typeof playPromise.catch === "function") {
        playPromise.catch(() => {});
      }
    };

    attemptPlay();
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
      <div className="absolute inset-0 z-0">
        <video
          ref={videoRef}
          className="absolute inset-0 h-full w-full object-cover opacity-65 scale-105"
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          poster="https://images.unsplash.com/photo-1567401893414-76b7b1e5a7a5?auto=format&fit=crop&q=80&w=2070"
        >
          <source src="https://storage.googleapis.com/coverr-main/mp4/Mt_Baker.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-linear-to-b from-slate-800/30 via-slate-900/70 to-slate-950" />
        <div className="absolute inset-0 bg-linear-to-tr from-amber-400/12 via-transparent to-transparent" />
        <div className="absolute inset-0 bg-linear-to-r from-indigo-500/10 to-transparent" />
      </div>

    <div className="relative z-10 max-w-7xl mx-auto px-6 text-center">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        <span className="inline-block px-4 py-1.5 rounded-full bg-amber-400/20 border border-amber-300/40 text-amber-200 text-xs font-bold tracking-[0.3em] uppercase mb-6 backdrop-blur-sm">
          Premium Retail Excellence
        </span>
        <h1 className="text-5xl md:text-8xl font-extrabold text-white tracking-tight mb-6 leading-[1.1] drop-shadow-[0_20px_60px_rgba(15,23,42,0.55)]">
          Elegance in Every <br />
          <span className="text-transparent bg-clip-text bg-linear-to-r from-amber-300 via-indigo-300 to-cyan-300">Single Detail.</span>
        </h1>
        <p className="max-w-2xl mx-auto text-zinc-300 text-lg md:text-xl mb-10 leading-relaxed font-medium">
          Discover a world-class shopping destination tailored for the modern lifestyle. Quality brands, exceptional service, and a cinematic atmosphere.
        </p>
        
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <motion.button 
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
            className="w-full sm:w-auto px-8 py-4 rounded-full bg-indigo-600 text-white font-bold flex items-center justify-center gap-2 hover:bg-indigo-500 transition-all shadow-[0_0_30px_rgba(79,70,229,0.5)]"
          >
            <MessageCircle className="w-5 h-5" />
            Contact on WhatsApp
          </motion.button>
          <motion.button 
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
            className="w-full sm:w-auto px-8 py-4 rounded-full bg-white/10 border border-white/20 text-white font-bold flex items-center justify-center gap-2 hover:bg-white/20 transition-all backdrop-blur-md"
          >
            <Navigation className="w-5 h-5" />
            Get Directions
          </motion.button>
        </div>
      </motion.div>
    </div>

    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 1, duration: 1 }}
      className="absolute bottom-10 left-1/2 -translate-x-1/2 hidden md:block"
    >
      <div className="flex flex-col items-center gap-2">
        <span className="text-zinc-400 text-[10px] uppercase tracking-widest font-bold">Scroll to explore</span>
        <div className="w-px h-12 bg-linear-to-b from-indigo-500 to-transparent" />
      </div>
    </motion.div>
    </section>
  );
};

const BenefitCard = ({ icon: Icon, title, description, delay = 0 }: BenefitCardProps) => (
  <motion.div 
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.6, delay }}
    viewport={{ once: true }}
    whileHover={{ y: -10, boxShadow: "0 30px 60px -15px rgba(0,0,0,0.6)", borderColor: "rgba(99, 102, 241, 0.4)" }}
    className="p-8 rounded-[2.5rem] bg-zinc-800/40 border border-white/10 backdrop-blur-sm group transition-all"
  >
    <div className="w-16 h-16 rounded-2xl bg-indigo-500/20 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform border border-indigo-500/20">
      <Icon className="text-indigo-400 w-8 h-8" />
    </div>
    <h3 className="text-2xl font-bold text-white mb-4">{title}</h3>
    <p className="text-zinc-400 leading-relaxed">{description}</p>
  </motion.div>
);

const StoreBenefits = () => (
  <section id="benefits" className="py-32 px-6 bg-slate-900/80 relative overflow-hidden">
    <div className="absolute top-0 right-0 w-125 h-125 bg-amber-400/12 blur-[120px] rounded-full -translate-y-1/2 translate-x-1/2" />
    <div className="max-w-7xl mx-auto relative z-10">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
        <div className="max-w-2xl">
          <span className="text-amber-300 text-xs font-bold tracking-[0.3em] uppercase mb-4 block">Why Choose Us</span>
          <h2 className="text-4xl md:text-6xl font-bold text-white leading-tight">Superior Shopping <br /><span className="text-amber-300">Reimagined.</span></h2>
        </div>
        <p className="text-zinc-400 text-lg md:text-xl max-w-sm">We combine global standards with local warmth to create a truly unique experience.</p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        <BenefitCard 
          icon={CheckCircle2} 
          title="Authenticity" 
          description="Every store in our mall is carefully vetted for quality and brand authenticity."
          delay={0.1}
        />
        <BenefitCard 
          icon={Users} 
          title="Community" 
          description="Regular events and workshops that bring the local community together."
          delay={0.2}
        />
        <BenefitCard 
          icon={Award} 
          title="Excellence" 
          description="Multiple awards for customer service and architectural design."
          delay={0.3}
        />
        <BenefitCard 
          icon={Globe} 
          title="Eco-Friendly" 
          description="Committed to sustainability with solar energy and zero-waste initiatives."
          delay={0.4}
        />
      </div>
    </div>
  </section>
);

const ServiceItem = ({ icon: Icon, title, description, image, delay }: ServiceItemProps) => (
  <motion.div 
    initial={{ opacity: 0, x: -20 }}
    whileInView={{ opacity: 1, x: 0 }}
    transition={{ duration: 0.6, delay }}
    viewport={{ once: true }}
    className="group relative h-112 rounded-[3rem] overflow-hidden border border-white/5"
  >
    <Image 
      src={image}
      alt={title}
      fill
      className="object-cover transition-transform duration-1000 group-hover:scale-110"
    />
    <div className="absolute inset-0 bg-linear-to-t from-zinc-900 via-zinc-900/40 to-transparent" />
    <div className="absolute bottom-0 left-0 right-0 p-10">
      <div className="w-12 h-12 rounded-xl bg-indigo-500/30 backdrop-blur-md flex items-center justify-center mb-4 border border-white/20">
        <Icon className="text-indigo-400 w-6 h-6" />
      </div>
      <h3 className="text-2xl font-bold text-white mb-2">{title}</h3>
      <p className="text-zinc-300 text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-500 leading-relaxed">{description}</p>
    </div>
  </motion.div>
);

const FeaturedServices = () => (
  <section id="services" className="py-32 px-6 bg-slate-900/80 relative">
    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-200 h-200 bg-amber-400/8 blur-[160px] rounded-full pointer-events-none" />
    <div className="max-w-7xl mx-auto">
      <div className="text-center mb-20">
        <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">Bespoke Services</h2>
        <div className="w-20 h-1.5 bg-amber-400 mx-auto rounded-full" />
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <ServiceItem 
          icon={Sparkles}
          title="Personal Styling"
          description="Book a one-on-one session with our expert fashion consultants."
          image="https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&q=80&w=2070"
          delay={0.1}
        />
        <ServiceItem 
          icon={Star}
          title="VIP Valet"
          description="Premium parking and car care while you enjoy your shopping."
          image="https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&q=80&w=2083"
          delay={0.2}
        />
        <ServiceItem 
          icon={ShieldCheck}
          title="Luxury Lounge"
          description="Complimentary refreshments and a quiet space to recharge."
          image="https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&q=80&w=2070"
          delay={0.3}
        />
      </div>
    </div>
  </section>
);

const TestimonialCard = ({ name, role, text, image, delay }: TestimonialCardProps) => (
  <motion.div 
    initial={{ opacity: 0, scale: 0.95 }}
    whileInView={{ opacity: 1, scale: 1 }}
    transition={{ duration: 0.6, delay }}
    viewport={{ once: true }}
    className="p-8 rounded-[2.5rem] bg-zinc-800/60 border border-white/10 relative backdrop-blur-sm"
  >
    <div className="flex gap-1 mb-6">
      {[1,2,3,4,5].map(i => <Star key={i} className="w-4 h-4 fill-indigo-400 text-indigo-400" />)}
    </div>
    <p className="text-zinc-300 mb-8 italic text-lg leading-relaxed">&ldquo;{text}&rdquo;</p>
    <div className="flex items-center gap-4">
      <div className="relative w-14 h-14 rounded-full overflow-hidden border-2 border-indigo-500/20 shadow-lg">
        <Image src={image} alt={name} fill className="object-cover" />
      </div>
      <div>
        <h4 className="text-white font-bold">{name}</h4>
        <p className="text-zinc-500 text-sm font-medium">{role}</p>
      </div>
    </div>
  </motion.div>
);

const CustomerTrust = () => (
  <section id="trust" className="py-32 bg-slate-900/80 border-y border-white/5 relative overflow-hidden">
    <div className="absolute bottom-0 left-0 w-100 h-100 bg-amber-400/6 blur-[100px] rounded-full -translate-x-1/2 translate-y-1/2" />
    <div className="max-w-7xl mx-auto px-6 relative z-10">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-16 mb-24">
        <div className="lg:col-span-1">
          <h2 className="text-4xl font-bold text-white mb-6 leading-tight">Voices of Our <span className="text-amber-300">Visitors.</span></h2>
          <p className="text-zinc-400 mb-8 text-lg">Join thousands of satisfied shoppers who have made LuxeMall their second home.</p>
          <div className="flex items-center gap-6 p-6 rounded-2xl bg-zinc-800/40 border border-white/10 w-fit">
            <div className="text-5xl font-bold text-white">4.9</div>
            <div>
              <div className="flex gap-1 mb-1">
                {[1,2,3,4,5].map(i => <Star key={i} className="w-4 h-4 fill-indigo-400 text-indigo-400" />)}
              </div>
              <p className="text-zinc-500 text-xs font-bold uppercase tracking-widest">Average Rating</p>
            </div>
          </div>
        </div>
        <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-8">
          <TestimonialCard 
            name="Sarah Jenkins"
            role="Fashion Influencer"
            text="The curated selection of brands here is unmatched. It's not just a mall; it's a lifestyle destination that inspires me daily."
            image="https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150&h=150"
            delay={0.1}
          />
          <TestimonialCard 
            name="Marcus Thorne"
            role="Local Business Owner"
            text="I've visited malls across Europe, but the service level at LuxeMall is genuinely world-class. The attention to detail is superb."
            image="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=150&h=150"
            delay={0.2}
          />
        </div>
      </div>

      <div className="pt-24 border-t border-white/10">
        <p className="text-center text-zinc-500 text-xs font-bold uppercase tracking-[0.4em] mb-12">Global Luxury Partners</p>
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-12 items-center justify-items-center opacity-60 grayscale hover:grayscale-0 transition-all duration-500">
          <div className="text-2xl font-black text-white italic tracking-tighter hover:text-indigo-400 transition-colors cursor-default">VOGUE</div>
          <div className="text-2xl font-black text-white hover:text-indigo-400 transition-colors cursor-default">PRADA</div>
          <div className="text-2xl font-black text-white tracking-tighter hover:text-indigo-400 transition-colors cursor-default">GUCCI</div>
          <div className="text-2xl font-black text-white hover:text-indigo-400 transition-colors cursor-default">ROLEX</div>
          <div className="text-2xl font-black text-white italic hover:text-indigo-400 transition-colors cursor-default">CARTIER</div>
          <div className="text-2xl font-black text-white hover:text-indigo-400 transition-colors cursor-default">DIOR</div>
        </div>
      </div>
    </div>
  </section>
);

const OpeningHours = () => (
  <section id="hours" className="py-32 px-6 bg-slate-900/80">
    <div className="max-w-4xl mx-auto">
      <div className="p-12 rounded-[3.5rem] bg-zinc-800/40 border border-white/10 backdrop-blur-md relative overflow-hidden shadow-2xl">
        <div className="absolute top-0 right-0 p-12 opacity-5 pointer-events-none">
          <Clock className="w-80 h-80 text-white" />
        </div>
        
        <h2 className="text-3xl font-bold text-white mb-12 flex items-center gap-4">
          <div className="w-2 h-10 bg-indigo-500 rounded-full shadow-[0_0_15px_rgba(99,102,241,0.5)]" />
          Plan Your Visit
        </h2>

        <div className="space-y-6 relative z-10">
          {[
            { days: "Monday - Thursday", hours: "10:00 AM - 09:00 PM" },
            { days: "Friday - Saturday", hours: "10:00 AM - 11:00 PM", highlight: true },
            { days: "Sunday", hours: "11:00 AM - 08:00 PM" },
            { days: "Public Holidays", hours: "12:00 PM - 06:00 PM" }
          ].map((item, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
              className={`flex flex-col sm:flex-row sm:items-center justify-between p-7 rounded-4xl border transition-all duration-300 ${item.highlight ? 'bg-indigo-600/20 border-indigo-500/40 shadow-[0_0_30px_rgba(99,102,241,0.15)]' : 'bg-white/5 border-white/10 hover:bg-white/10'}`}
            >
              <span className={`text-xl font-bold mb-1 sm:mb-0 ${item.highlight ? 'text-white' : 'text-zinc-300'}`}>{item.days}</span>
              <span className={`text-xl ${item.highlight ? 'text-indigo-400 font-black' : 'text-zinc-500'}`}>{item.hours}</span>
            </motion.div>
          ))}
        </div>

        <div className="mt-12 flex flex-col md:flex-row items-center justify-between gap-8 pt-12 border-t border-white/10">
          <div className="flex items-center gap-5">
            <div className="w-14 h-14 rounded-full bg-green-500/10 flex items-center justify-center border border-green-500/20 shadow-lg shadow-green-500/5">
              <div className="w-3.5 h-3.5 bg-green-500 rounded-full animate-pulse shadow-[0_0_10px_rgba(34,197,94,0.8)]" />
            </div>
            <div>
              <p className="text-white font-bold text-lg">Currently Open</p>
              <p className="text-zinc-400 font-medium">Closes tonight at 09:00 PM</p>
            </div>
          </div>
          <button className="w-full md:w-auto px-10 py-4 rounded-2xl bg-white text-black font-bold hover:bg-zinc-200 transition-all shadow-xl active:scale-95">
            Get Daily Updates
          </button>
        </div>
      </div>
    </div>
  </section>
);

const LocationSection = () => (
  <section id="location" className="relative min-h-200 flex items-center bg-slate-900/80 overflow-hidden">
    {/* Map Background Wrapper */}
    <div className="absolute inset-0 z-0">
      <Image 
        src="https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?auto=format&fit=crop&q=80&w=2070"
        alt="LuxeMall City Location Map"
        fill
        className="object-cover opacity-30 grayscale brightness-50"
      />
      <div className="absolute inset-0 bg-linear-to-r from-zinc-900 via-zinc-900/90 to-transparent" />
      <div className="absolute inset-0 bg-linear-to-t from-zinc-900 via-transparent to-zinc-900" />
      
      {/* Interactive Map Pulse */}
      <div className="absolute top-[40%] right-[30%]">
        <div className="relative">
          <div className="absolute inset-0 w-24 h-24 bg-indigo-500/30 rounded-full animate-ping -translate-x-1/2 -translate-y-1/2" />
          <div className="absolute inset-0 w-12 h-12 bg-indigo-500 rounded-full -translate-x-1/2 -translate-y-1/2 flex items-center justify-center border-4 border-zinc-900 shadow-2xl z-10">
            <ShoppingBag className="text-white w-5 h-5" />
          </div>
        </div>
      </div>
    </div>

    <div className="max-w-7xl mx-auto px-6 relative z-10 w-full">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
          className="max-w-xl"
        >
          <span className="text-amber-300 text-xs font-bold tracking-[0.4em] uppercase mb-6 block">Our Location</span>
          <h2 className="text-5xl md:text-7xl font-extrabold text-white mb-8 leading-[1.1]">At the Heart of the <span className="text-transparent bg-clip-text bg-linear-to-r from-amber-300 via-indigo-300 to-cyan-300">City.</span></h2>
          <p className="text-zinc-300 text-lg md:text-xl mb-12 leading-relaxed font-medium">
            Located in the prestigious Fashion District, LuxeMall is easily accessible by all major transport links and offers 4,500+ premium parking slots.
          </p>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 mb-12">
            <div className="flex gap-5">
              <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center shrink-0 backdrop-blur-sm shadow-xl">
                <MapPin className="text-indigo-400 w-6 h-6" />
              </div>
              <div>
                <h4 className="text-white font-bold mb-2 text-lg">Address</h4>
                <p className="text-zinc-400 text-sm leading-relaxed">123 Luxury Avenue<br />Fashion District, NY 10001</p>
              </div>
            </div>
            <div className="flex gap-5">
              <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center shrink-0 backdrop-blur-sm shadow-xl">
                <Phone className="text-indigo-400 w-6 h-6" />
              </div>
              <div>
                <h4 className="text-white font-bold mb-2 text-lg">Contact</h4>
                <p className="text-zinc-400 text-sm leading-relaxed">+1 (555) 888-9999<br />concierge@luxemall.com</p>
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4">
            <motion.button 
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
              className="px-10 py-5 rounded-full bg-indigo-600 text-white font-bold flex items-center justify-center gap-3 shadow-2xl shadow-indigo-600/30 text-lg transition-all"
            >
              <Navigation className="w-6 h-6" />
              Get Directions
            </motion.button>
            <motion.button 
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
              className="px-10 py-5 rounded-full bg-zinc-800/80 border border-white/10 text-white font-bold text-lg backdrop-blur-md transition-all"
            >
              View Full Map
            </motion.button>
          </div>
        </motion.div>
        
        {/* Visual Map Indicator Box */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
          className="hidden lg:block p-8 rounded-[3rem] bg-zinc-800/30 border border-white/10 backdrop-blur-xl shadow-2xl relative"
        >
          <div className="space-y-6">
            <div className="flex items-center justify-between pb-6 border-b border-white/5">
              <span className="text-white font-bold text-lg">Parking Status</span>
              <span className="px-3 py-1 rounded-full bg-green-500/20 text-green-400 text-[10px] font-black uppercase tracking-widest border border-green-500/20">High Availability</span>
            </div>
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-zinc-400">VIP Level 1</span>
                <span className="text-white font-bold">120 Free</span>
              </div>
              <div className="w-full h-1.5 bg-zinc-700 rounded-full overflow-hidden">
                <div className="w-[30%] h-full bg-indigo-500 rounded-full" />
              </div>
              <div className="flex justify-between items-center">
                <span className="text-zinc-400">Standard Level 2-4</span>
                <span className="text-white font-bold">2,450 Free</span>
              </div>
              <div className="w-full h-1.5 bg-zinc-700 rounded-full overflow-hidden">
                <div className="w-[15%] h-full bg-indigo-500 rounded-full" />
              </div>
            </div>
            <div className="pt-6">
              <p className="text-zinc-500 text-xs leading-relaxed italic">&ldquo;Conveniently located just 5 minutes from the Central Metro Station with climate-controlled walkways.&rdquo;</p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  </section>
);

const Footer = () => (
  <footer className="bg-slate-900/90 pt-32 pb-12 px-6 border-t border-white/5 relative overflow-hidden">
    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-px bg-linear-to-r from-transparent via-amber-400/60 to-transparent" />
    <div className="max-w-7xl mx-auto relative z-10">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-24">
        <div className="lg:col-span-1">
          <div className="flex items-center gap-2 mb-8">
            <div className="w-8 h-8 rounded-lg bg-indigo-500 flex items-center justify-center">
              <ShoppingBag className="text-white w-5 h-5" />
            </div>
            <span className="text-2xl font-bold tracking-tight text-white">LUXE<span className="text-amber-300">MALL</span></span>
          </div>
          <p className="text-zinc-400 mb-8 leading-relaxed font-medium">Redefining the luxury retail experience through innovation, service, and architectural beauty.</p>
          <div className="flex gap-4">
            {[
              { icon: Instagram, label: "Instagram" },
              { icon: Facebook, label: "Facebook" },
              { icon: Twitter, label: "Twitter" }
            ].map((social, i) => (
              <div key={i} aria-label={social.label} className="w-10 h-10 rounded-full bg-zinc-800 border border-white/10 flex items-center justify-center text-zinc-400 hover:text-white hover:bg-indigo-600 hover:border-indigo-500 cursor-pointer transition-all duration-300">
                <social.icon className="w-4 h-4" />
              </div>
            ))}
          </div>
        </div>
        
        <div>
          <h4 className="text-white font-bold mb-8 text-lg">Discovery</h4>
          <ul className="space-y-4 text-zinc-400 font-medium">
            <li><a href="#services" className="hover:text-indigo-400 transition-colors">Personal Shopping</a></li>
            <li><a href="#benefits" className="hover:text-indigo-400 transition-colors">Store Directory</a></li>
            <li><a href="#services" className="hover:text-indigo-400 transition-colors">Dining & Cafes</a></li>
            <li><a href="#benefits" className="hover:text-indigo-400 transition-colors">Entertainment</a></li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-bold mb-8 text-lg">Visitor Info</h4>
          <ul className="space-y-4 text-zinc-400 font-medium">
            <li><a href="#hours" className="hover:text-indigo-400 transition-colors">Parking Policy</a></li>
            <li><a href="#services" className="hover:text-indigo-400 transition-colors">Valet Service</a></li>
            <li><a href="#location" className="hover:text-indigo-400 transition-colors">Accessibility</a></li>
            <li><a href="#services" className="hover:text-indigo-400 transition-colors">Lounge Access</a></li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-bold mb-8 text-lg">Connect</h4>
          <ul className="space-y-4 text-zinc-400 font-medium">
            <li className="flex items-center gap-3"><Phone className="w-4 h-4 text-indigo-400" /> +1 (555) 888-9999</li>
            <li className="flex items-center gap-3"><MessageCircle className="w-4 h-4 text-indigo-400" /> WhatsApp Support</li>
            <li className="flex items-center gap-3 uppercase text-[10px] font-black tracking-widest text-indigo-400 pt-6">Stay ahead of luxury trends</li>
            <form onSubmit={(e) => e.preventDefault()} className="relative mt-2">
              <input type="email" placeholder="Email Address" className="w-full bg-zinc-800/50 border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-indigo-500/50 transition-all" />
              <button type="submit" className="absolute right-2 top-2 bottom-2 px-4 bg-indigo-600 text-white rounded-lg text-xs font-bold hover:bg-indigo-500 transition-all">Join</button>
            </form>
          </ul>
        </div>
      </div>

      <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
        <p className="text-zinc-500 text-sm font-medium">© 2026 LuxeMall Demo. All rights reserved.</p>
        <div className="flex gap-8 text-zinc-500 text-sm font-medium">
          <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          <a href="#" className="hover:text-white transition-colors">Cookie Policy</a>
        </div>
      </div>
    </div>
  </footer>
);

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-950 selection:bg-amber-300 selection:text-slate-950 font-sans text-zinc-200 antialiased overflow-x-hidden">
      {/* Background Layering */}
      <div className="fixed inset-0 z-[-1] bg-slate-950" />
      <div className="fixed inset-0 z-[-1] bg-[radial-gradient(1200px_circle_at_top_left,rgba(251,191,36,0.18),transparent_55%),radial-gradient(900px_circle_at_bottom_right,rgba(59,130,246,0.18),transparent_55%),linear-gradient(180deg,rgba(15,23,42,0.95),rgba(15,23,42,0.9))]" />
      
      <Navbar />
      <Hero />
      <StoreBenefits />
      <FeaturedServices />
      
      {/* Visual Break / Mid-CTA */}
      <section className="py-24 px-6 relative overflow-hidden">
        <div className="absolute top-1/2 left-0 w-full h-px bg-linear-to-r from-transparent via-white/5 to-transparent" />
        <motion.div 
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
          className="max-w-7xl mx-auto h-125 rounded-[4rem] relative overflow-hidden flex items-center justify-center text-center px-6 border border-white/5 shadow-3xl"
        >
          <Image 
            src="https://images.unsplash.com/photo-1555529669-e69e7aa0ba9a?auto=format&fit=crop&q=80&w=2070"
            alt="Promotion and Events"
            fill
            className="object-cover opacity-30"
          />
          <div className="relative z-10 px-6">
            <span className="text-amber-300 text-xs font-black tracking-[0.6em] uppercase mb-6 block">The Landmark</span>
            <h2 className="text-4xl md:text-6xl font-extrabold text-white mb-8 leading-tight">Beyond Shopping. <br />A Cultural Statement.</h2>
            <button className="px-12 py-5 rounded-full bg-white text-black font-bold text-lg hover:bg-zinc-200 transition-all shadow-2xl shadow-white/10 active:scale-95">
              Download Experience Guide
            </button>
          </div>
          <div className="absolute inset-0 bg-linear-to-r from-zinc-900 via-transparent to-zinc-900" />
          <div className="absolute inset-0 bg-linear-to-b from-zinc-900/40 via-transparent to-zinc-900/40" />
        </motion.div>
      </section>

      <CustomerTrust />
      <OpeningHours />
      <LocationSection />
      
      {/* Final Premium CTA */}
      <section className="py-32 px-6 relative">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-200 h-200 bg-indigo-500/10 blur-[150px] rounded-full pointer-events-none" />
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="max-w-6xl mx-auto p-12 md:p-24 rounded-[4rem] bg-linear-to-br from-indigo-600 to-indigo-900 relative overflow-hidden text-center shadow-[0_0_120px_rgba(79,70,229,0.25)] border border-indigo-500/20"
        >
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10 mix-blend-overlay" />
          <div className="relative z-10">
            <h2 className="text-5xl md:text-7xl font-extrabold text-white mb-10 relative leading-[1.1]">Start Your Journey <br />at LuxeMall.</h2>
            <p className="text-indigo-100 mb-14 text-xl md:text-2xl relative opacity-90 max-w-2xl mx-auto font-medium">Experience the intersection of luxury, comfort, and convenience today. Your premium journey awaits.</p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <button className="px-14 py-6 rounded-full bg-white text-indigo-800 font-bold text-xl hover:bg-zinc-100 transition-all shadow-[0_20px_40px_rgba(255,255,255,0.15)] active:scale-95">
                Contact Concierge
              </button>
              <button className="px-14 py-6 rounded-full bg-indigo-950/40 border-2 border-white/20 text-white font-bold text-xl hover:bg-indigo-950/60 transition-all backdrop-blur-md active:scale-95">
                Explore Directory
              </button>
            </div>
          </div>
        </motion.div>
      </section>

      <Footer />
    </main>
  );
}
