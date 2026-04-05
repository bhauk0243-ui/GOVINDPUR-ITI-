import { motion } from "motion/react";
import { MapPin, Clock, Zap, Settings, Flame, Facebook, Globe, Mail, Send, CheckCircle2, ArrowRight } from "lucide-react";

// --- Components ---

const Navbar = () => (
  <header className="fixed top-0 w-full z-50 glass-header border-b border-outline-variant/10">
    <nav className="max-w-7xl mx-auto px-6 md:px-8 flex justify-between items-center h-20">
      <div className="text-xl font-bold tracking-tighter text-primary font-headline">
        Govindpur ITI
      </div>
      <div className="hidden md:flex items-center gap-8 font-headline font-semibold tracking-tight">
        <a href="#" className="text-primary border-b-2 border-tertiary pb-1">Courses</a>
        <a href="#" className="text-on-surface-variant hover:text-tertiary transition-colors">Admission</a>
        <a href="#" className="text-on-surface-variant hover:text-tertiary transition-colors">Fees</a>
        <a href="#" className="text-on-surface-variant hover:text-tertiary transition-colors">About Us</a>
      </div>
      <button className="bg-primary text-white px-6 py-2.5 rounded-xl font-semibold asymmetric-gradient hover:shadow-lg transition-all">
        Apply Now
      </button>
    </nav>
  </header>
);

const Hero = () => (
  <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden">
    <div className="max-w-7xl mx-auto px-6 md:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
      <motion.div 
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6 }}
        className="lg:col-span-7"
      >
        <span className="inline-block px-4 py-1.5 rounded-full bg-tertiary-fixed text-on-tertiary-fixed text-xs font-bold tracking-widest uppercase mb-6">
          Industrial Excellence
        </span>
        <h1 className="text-5xl md:text-7xl font-headline font-extrabold tracking-tight text-on-surface mb-6 leading-[1.1]">
          Architecting the <span className="text-primary italic">Industrial</span> Future
        </h1>
        <p className="text-lg md:text-xl text-on-surface-variant max-w-xl mb-10 leading-relaxed">
          Jharkhand's premier hub for technical training. Empowering the youth of Dhanbad with precision-engineered skills and modern industrial mastery.
        </p>
        <div className="flex flex-wrap gap-4">
          <button className="bg-primary text-white px-8 py-4 rounded-xl font-bold text-lg asymmetric-gradient hover:shadow-2xl transition-all">
            Explore Trades
          </button>
          <button className="bg-surface-container-high text-on-surface px-8 py-4 rounded-xl font-bold text-lg hover:bg-surface-container-highest transition-all">
            Campus Tour
          </button>
        </div>
      </motion.div>
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="lg:col-span-5 relative"
      >
        <div className="aspect-[4/5] rounded-[2rem] overflow-hidden shadow-2xl relative z-10">
          <img 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuAP_eGV8wXI9HOnhQjfPx4xXHcPOi2QipmGGiArlz7IQbDmZbV08ztZMQcMjZtpn_7z0cD51rZgkgNzfjTOJCm6c8s1AJfLsifZZxmHwJOTNDidSjP4MbFFyUYIycE0XCF__YnD0K1TXngJpFX_vPFF5pm84o8xtznE61h4Nr3va26ZfHUEOxeDHu4HtGXWYMzfFrTQbwC-vV9PIEcDwObR5T_A-7agGD098af6QmoJb3NitfX68jKuKmTWiLJ3cmEIGjgZGHF2dBs" 
            alt="Industrial Workshop"
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </div>
        <div className="absolute -bottom-10 -right-10 w-64 h-64 bg-tertiary/10 rounded-full blur-3xl" />
      </motion.div>
    </div>
  </section>
);

const About = () => (
  <section className="py-24 bg-surface-container-low">
    <div className="max-w-7xl mx-auto px-6 md:px-8">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
        <div>
          <div className="bg-tertiary w-12 h-2 mb-8" />
          <h2 className="text-4xl font-headline font-bold text-on-surface mb-8">Crafting Skills in the Heart of Dhanbad</h2>
          <div className="space-y-6 text-on-surface-variant leading-relaxed text-lg">
            <p>Founded with a vision to bridge the gap between education and industry, Govindpur ITI stands as a beacon of technical excellence in Jharkhand. Our mission is to transform students into industry-ready professionals.</p>
            <p>Located in the industrial hub of Govindpur, our institute leverages its geographic advantage to provide students with direct exposure to real-world industrial environments and placement opportunities.</p>
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div className="bg-surface-container-lowest p-8 rounded-2xl shadow-sm">
            <MapPin className="w-10 h-10 text-primary mb-4" />
            <h3 className="font-headline font-bold text-xl mb-2">Location</h3>
            <p className="text-on-surface-variant text-sm">Govindpur, Dhanbad<br />Jharkhand, 828109</p>
          </div>
          <div className="bg-surface-container-lowest p-8 rounded-2xl shadow-sm sm:mt-12">
            <Clock className="w-10 h-10 text-tertiary mb-4" />
            <h3 className="font-headline font-bold text-xl mb-2">Operating Hours</h3>
            <p className="text-on-surface-variant text-sm">Mon - Sat<br />08:00 AM - 04:00 PM</p>
          </div>
        </div>
      </div>
    </div>
  </section>
);

const Facilities = () => (
  <section className="py-24">
    <div className="max-w-7xl mx-auto px-6 md:px-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-4">
        <div>
          <div className="bg-primary w-12 h-2 mb-6" />
          <h2 className="text-4xl font-headline font-bold text-on-surface">World-Class Facilities</h2>
        </div>
        <p className="text-on-surface-variant max-w-md">Precision tools and modern learning environments designed to simulate actual industrial floors.</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 md:grid-rows-2 gap-6 h-auto md:h-[600px]">
        <div className="md:col-span-2 md:row-span-1 relative group overflow-hidden rounded-2xl">
          <img 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuA7ofjNtGXOJvDVsCXGxvSY649CG6tg0uNyOOMw0kedHquJ0ah6hZvarkia6ZUhmCM-PEHqaJcrxHnr9MsDp9suCLpXBIroMy8WdienoZVI5wxxNKsCuI9-ganAA1RboBsG7UQL5vHrg7h5n-kXAoOPbdebU3XGJ1tamP8pUcF59PxjeddPzmOGMpvq2eWE1hu-MKlHIYG4gGh8m85KqB8wc2qDC7QHxMQ-PrdQdzKKBDdA5d2bFVFyuIWjaRxtRk3ASXP2CP0PM2c" 
            alt="Workshops"
            className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent p-8 flex flex-col justify-end">
            <h3 className="text-white font-headline font-bold text-2xl">Advanced Workshops</h3>
            <p className="text-white/80 text-sm">Dedicated bays for Electrician, Fitter, and Welder trades.</p>
          </div>
        </div>
        <div className="md:col-span-1 md:row-span-2 relative group overflow-hidden rounded-2xl">
          <img 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuDLxdJ28S9qMEuzaDPs61kevgzl5Zq5Jh0LrshvYSbMvkplc1HMTL7Fv7m8crM5AAQsQ80G_8vvD8cqtpprT1GXwB-8NXtyYRf3-u7QT9oELCsBCUgz3-EhLiBVKJFVQLT0-EyslT37DWhoOjCcm9LYoj-ORN5v-CeLWm93QEED2seI2TWbCXo02-2ZfWL2JeWyLhRzOjorwpvrbkYV0-6gR6wp4PZKBLMuqFGxSFrDC16oRuCQ9jYkbO-0dURSRjX__H0LyadCojM" 
            alt="Library"
            className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent p-8 flex flex-col justify-end">
            <h3 className="text-white font-headline font-bold text-2xl">Technical Library</h3>
            <p className="text-white/80 text-sm">Access to over 5,000 technical journals and manuals.</p>
          </div>
        </div>
        <div className="md:col-span-2 md:row-span-1 relative group overflow-hidden rounded-2xl">
          <img 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuDs0QeRC2rh6_iP7k9x_jrYetyYqqXaSCD1dOylY2ODnnO8-OdwCcuMDp2FfFQCLaDxJjA6tC1Ki6QfoTp_APUhR3spnhGvJjiD3_ZoEJJITvdVvWQo3F8Co7hIsmKdzO0XmEUFFkzevRX0ReoyOy5Ht602zh-8zt-TsdEx_nJ-fIeatA261KnC485rwn-_PSDLZy5WGaHFK7EBxF5aNCiOYRUI7ZkZGDqdQeDMLVlqum9JZH5mPSB3WCZXOowC0gBE-mmwSOIkEaw" 
            alt="Placements"
            className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/40 to-transparent p-8 flex flex-col justify-end">
            <h3 className="text-white font-headline font-bold text-2xl">Career Placements</h3>
            <p className="text-white/80 text-sm">Strategic partnerships with leading industrial giants for campus hiring.</p>
          </div>
        </div>
      </div>
    </div>
  </section>
);

const Fees = () => (
  <section className="py-24 bg-surface-container-low">
    <div className="max-w-7xl mx-auto px-6 md:px-8">
      <div className="text-center mb-16">
        <h2 className="text-4xl font-headline font-bold text-on-surface mb-4">Transparent Fee Structure</h2>
        <p className="text-on-surface-variant max-w-2xl mx-auto">Investment in your future should be clear and accessible. Below is the annual breakdown for our primary industrial trades.</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {[
          {
            title: "Electrician",
            duration: "2 YEAR COURSE",
            price: "18,000",
            icon: Zap,
            color: "primary",
            badgeClass: "bg-secondary-fixed text-on-secondary-fixed-variant",
            features: ["Practical Lab Access", "Industry Certification", "Uniform & Tool Kit"]
          },
          {
            title: "Fitter",
            duration: "2 YEAR COURSE",
            price: "16,500",
            icon: Settings,
            color: "tertiary",
            badgeClass: "bg-tertiary-fixed text-on-tertiary-fixed",
            features: ["Heavy Machine Training", "Blueprint Reading", "Workshop Practical"]
          },
          {
            title: "Welder",
            duration: "1 YEAR COURSE",
            price: "12,000",
            icon: Flame,
            color: "primary",
            badgeClass: "bg-primary-fixed text-on-primary-fixed-variant",
            features: ["ARC/MIG Specialization", "Safety Gear Provided", "Certification Course"]
          }
        ].map((trade, idx) => (
          <div key={idx} className={`bg-surface-container-lowest p-8 rounded-2xl border-t-4 shadow-sm hover:shadow-xl transition-shadow ${trade.color === 'primary' ? 'border-primary' : 'border-tertiary'}`}>
            <div className="flex justify-between items-start mb-6">
              <div>
                <h3 className="font-headline font-bold text-xl text-on-surface">{trade.title}</h3>
                <span className={`inline-block px-3 py-1 ${trade.badgeClass} text-[10px] font-bold rounded-full mt-2 tracking-widest uppercase`}>
                  {trade.duration}
                </span>
              </div>
              <trade.icon className={`w-8 h-8 ${trade.color === 'primary' ? 'text-primary' : 'text-tertiary'}`} />
            </div>
            <div className="mb-8">
              <span className="text-4xl font-bold text-on-surface">₹{trade.price}</span>
              <span className="text-on-surface-variant text-sm">/ Annual</span>
            </div>
            <ul className="space-y-4 mb-10">
              {trade.features.map((feature, fIdx) => (
                <li key={fIdx} className="flex items-center gap-3 text-sm text-on-surface-variant">
                  <CheckCircle2 className={`w-4 h-4 ${trade.color === 'primary' ? 'text-primary' : 'text-tertiary'}`} />
                  {feature}
                </li>
              ))}
            </ul>
            <button className={`w-full py-3 border-2 rounded-xl font-bold transition-all ${trade.color === 'primary' ? 'border-primary text-primary hover:bg-primary hover:text-white' : 'border-tertiary text-tertiary hover:bg-tertiary hover:text-white'}`}>
              Download Brochure
            </button>
          </div>
        ))}
      </div>
    </div>
  </section>
);

const CTA = () => (
  <section className="py-20 bg-primary overflow-hidden relative asymmetric-gradient">
    <div className="absolute inset-0 opacity-10 pointer-events-none">
      <div className="grid grid-cols-12 h-full">
        {[...Array(12)].map((_, i) => (
          <div key={i} className="border-r border-white/20 h-full" />
        ))}
      </div>
    </div>
    <div className="max-w-7xl mx-auto px-6 md:px-8 relative z-10 text-center">
      <h2 className="text-4xl md:text-5xl font-headline font-extrabold text-white mb-8">Ready to Build Your Career?</h2>
      <p className="text-white/80 text-xl max-w-2xl mx-auto mb-10">
        Admissions for the 2024 academic session are now open. Secure your seat in Jharkhand's most trusted industrial training center.
      </p>
      <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
        <button className="bg-tertiary-fixed text-on-tertiary-fixed px-10 py-5 rounded-xl font-bold text-xl hover:shadow-2xl transition-all">
          Apply for Admission
        </button>
        <button className="border-2 border-white/30 text-white px-10 py-5 rounded-xl font-bold text-xl hover:bg-white/10 transition-all">
          Download Form
        </button>
      </div>
    </div>
  </section>
);

const Footer = () => (
  <footer className="bg-surface-container-low border-t border-outline-variant/20">
    <div className="max-w-7xl mx-auto px-6 md:px-8 py-16 grid grid-cols-1 md:grid-cols-3 gap-12">
      <div className="space-y-6">
        <div className="text-2xl font-bold tracking-tighter text-primary font-headline">Govindpur ITI</div>
        <p className="text-on-surface-variant text-sm leading-relaxed">
          Empowering Jharkhand's youth through world-class technical vocational education. Shaping the artisans of tomorrow.
        </p>
        <div className="flex items-center gap-4">
          <Facebook className="w-5 h-5 text-on-surface-variant hover:text-primary cursor-pointer transition-colors" />
          <Globe className="w-5 h-5 text-on-surface-variant hover:text-primary cursor-pointer transition-colors" />
          <Mail className="w-5 h-5 text-on-surface-variant hover:text-primary cursor-pointer transition-colors" />
        </div>
      </div>
      <div>
        <h4 className="font-headline font-bold text-on-surface mb-8">Quick Links</h4>
        <ul className="space-y-4 text-sm">
          {["Courses", "Admission", "Fees", "About Us", "Privacy Policy"].map((link, idx) => (
            <li key={idx}>
              <a href="#" className="text-on-surface-variant hover:text-primary transition-colors underline underline-offset-4 decoration-outline-variant/30">
                {link}
              </a>
            </li>
          ))}
        </ul>
      </div>
      <div>
        <h4 className="font-headline font-bold text-on-surface mb-8">Newsletter</h4>
        <p className="text-on-surface-variant text-sm mb-6">Stay updated with latest industrial news and campus events.</p>
        <div className="flex gap-2">
          <input 
            type="email" 
            placeholder="Email address" 
            className="flex-1 bg-surface-container-lowest border-none rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-primary"
          />
          <button className="bg-primary text-white p-3 rounded-xl hover:shadow-lg transition-all">
            <Send className="w-5 h-5" />
          </button>
        </div>
        <p className="mt-8 text-xs text-on-surface-variant/60">
          © 2024 Industrial Training Institute Govindpur. Dhanbad, Jharkhand.<br />
          Hours: 8:00 AM - 4:00 PM
        </p>
      </div>
    </div>
  </footer>
);

export default function App() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Facilities />
        <Fees />
        <CTA />
      </main>
      <Footer />
    </div>
  );
}
