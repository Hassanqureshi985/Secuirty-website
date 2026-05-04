import { useState, useEffect } from 'react';
import { 
  Routes, 
  Route, 
  Link, 
  useNavigate, 
  useLocation,
  useParams,
  Navigate
} from 'react-router-dom';
import { 
  Shield, 
  Clock, 
  MapPin, 
  Phone, 
  Mail, 
  ChevronRight, 
  Menu, 
  X, 
  ShieldAlert as Guard, 
  CheckCircle2, 
  Eye, 
  Users, 
  LifeBuoy,
  Quote,
  ChevronDown,
  Star,
  Award,
  ShieldCheck,
  Target
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

type Page = '/' | '/about-us' | '/security-services' | '/contact-us' | '/services/armed-guarding' | '/services/unarmed-security' | '/services/digital-surveillance' | '/services/security-equipment' | '/services/executive-protection' | '/services/security-training';

const WHATSAPP_NUMBER = "923009266031";

const handleWhatsApp = (serviceTitle?: string) => {
  const message = serviceTitle 
    ? `I'm interested in your ${serviceTitle} services. Please provide a quotation.`
    : "I'm interested in your security services. Please provide a quotation.";
  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`, '_blank');
};

const testimonials = [
  {
    name: "Ahmed Raza",
    company: "China Guangxi Corp",
    content: "QAS has been our security partner for over 5 years. Their guards are professional, disciplined, and always alert.",
    rating: 5
  },
  {
    name: "Sarah Khan",
    company: "Sunway Lagoon",
    content: "Exceptional service! Their digital surveillance team is top-notch and provides real-time monitoring that we can trust.",
    rating: 5
  },
  {
    name: "Zubair Ahmed",
    company: "Master Jee Collegiate",
    content: "The level of professionalism displayed by the QAS team is unmatched in Pakistan. Highly recommended for corporate security.",
    rating: 5
  }
];

const teamMembers = [
  {
    name: "Imran Alam",
    role: "Founder & Managing Director",
    image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=400",
    description: "Visionary leader with over 15 years of experience in the security industry."
  },
  {
    name: "Col. (R) Faisal Shah",
    role: "Operations Director",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=400",
    description: "Expert in tactical deployment and personnel management."
  },
  {
    name: "Maria Malik",
    role: "HR & Compliance Manager",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=400",
    description: "Ensuring all operations meet international security standards."
  }
];

const servicesDetails: Record<string, { title: string; description: string; features: string[]; image: string }> = {
  'armed-guarding': {
    title: "Armed Guarding",
    description: "Elite armed security personnel recruited from ex-service backgrounds (Army, Navy, Air Force) and trained civilians. Our armed guards are equipped with licensed firearms and undergo rigorous tactical training.",
    features: ["Ex-Military Personnel", "Advanced Firearm Training", "Tactical Deployment", "Emergency Response Team"],
    image: "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&q=80&w=800"
  },
  'unarmed-security': {
    title: "Un-Armed Guarding",
    description: "Professional security presence for corporate offices, residential areas, and public events. Our unarmed guards focus on access control, surveillance, and providing a safe environment.",
    features: ["Access Control", "Surveillance Monitoring", "Crowd Management", "First Aid Trained"],
    image: "https://images.unsplash.com/photo-1621434311025-4a6c42978007?auto=format&fit=crop&q=80&w=800"
  },
  'digital-surveillance': {
    title: "Digital Monitoring",
    description: "State-of-the-art CCTV surveillance and remote monitoring services. We use high-definition cameras and AI-integrated systems to ensure 24/7 coverage of your premises.",
    features: ["24/7 Live Monitoring", "AI Object Detection", "Cloud Storage", "Remote Access"],
    image: "https://images.unsplash.com/photo-1557597774-9d2739f85a94?auto=format&fit=crop&q=80&w=800"
  },
  'security-equipment': {
    title: "Security Equipment",
    description: "Provision of specialized security gear including metal detectors, walk-through gates, and tactical equipment. We supply and maintain high-quality security hardware.",
    features: ["Metal Detectors", "Walk-through Gates", "Body Scanners", "Tactical Gear"],
    image: "https://images.unsplash.com/photo-1614064641938-3bbee52942c7?auto=format&fit=crop&q=80&w=800"
  },
  'executive-protection': {
    title: "Bodyguard Protection",
    description: "Civilian close protection for high-profile individuals, executives, and celebrities. Our bodyguards are trained in defensive driving, threat assessment, and discreet protection.",
    features: ["Close Protection", "Defensive Driving", "Threat Assessment", "Discreet Security"],
    image: "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&q=80&w=800"
  },
  'security-training': {
    title: "Training Services",
    description: "Comprehensive training programs for security personnel. Our courses cover weapon handling, first aid, law of self-defense, and advanced surveillance techniques.",
    features: ["Weapon Handling", "First Aid & CPR", "Legal Compliance", "Tactical Training"],
    image: "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&q=80&w=800"
  }
};

export default function App() {
  const navigate = useNavigate();
  const location = useLocation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);

  // Scroll to top and set title when path changes
  useEffect(() => {
    window.scrollTo(0, 0);
    
    // Update Document Title based on path
    const path = location.pathname;
    let title = 'Quick Action Security Services | QAS';
    if (path === '/about-us') title = 'About Us | Quick Action Security';
    if (path === '/security-services') title = 'Security Services | Quick Action Security';
    if (path === '/contact-us') title = 'Contact Us | Quick Action Security';
    if (path.startsWith('/services/')) {
      const serviceId = path.split('/').pop();
      const service = servicesDetails[serviceId || ''];
      if (service) title = `${service.title} | Quick Action Security`;
    }
    document.title = title;
  }, [location.pathname]);

  const navItems: { label: string; id: Page; num: string; subItems?: { label: string; id: Page }[] }[] = [
    { label: 'Home', id: '/', num: '01' },
    { label: 'About', id: '/about-us', num: '02' },
    { 
      label: 'Services', 
      id: '/security-services', 
      num: '03',
      subItems: [
        { label: 'Armed Guarding', id: '/services/armed-guarding' },
        { label: 'Un-Armed Guarding', id: '/services/unarmed-security' },
        { label: 'Digital Monitoring', id: '/services/digital-surveillance' },
        { label: 'Security Equipment', id: '/services/security-equipment' },
        { label: 'Bodyguard Protection', id: '/services/executive-protection' },
        { label: 'Training Services', id: '/services/security-training' },
      ]
    },
    { label: 'Contact', id: '/contact-us', num: '04' },
  ];

  return (
    <div className="min-h-screen flex flex-col selection:bg-rose-600 selection:text-white bg-[#080808] overflow-x-hidden">
      {/* Background Decor */}
      <div className="fixed inset-0 pointer-events-none opacity-[0.03] overflow-hidden z-0 select-none">
        <span className="absolute bottom-0 left-0 text-[35vw] font-black leading-none uppercase translate-y-24 -translate-x-12 whitespace-nowrap">
          TACTICAL
        </span>
      </div>

      {/* Navbar */}
      <nav className="relative z-50 p-8 md:p-12">
        <div className="container mx-auto flex items-center justify-between">
          <div 
            className="flex items-center gap-4 cursor-pointer group z-20 flex-shrink-0"
            onClick={() => setCurrentPage('home')}
          >
            <div className="h-12 w-12 bg-white/10 flex items-center justify-center border border-white/20 relative overflow-hidden">
               <img 
                 src="https://picsum.photos/seed/security-logo/200/200" 
                 alt="Logo" 
                 className="w-full h-full object-contain p-1"
                 referrerPolicy="no-referrer"
               />
            </div>
            <div className="text-2xl font-black tracking-tighter uppercase whitespace-nowrap hidden sm:block">
              QAS<span className="text-rose-600">PVT</span>
            </div>
          </div>

          <div className="hidden md:flex flex-1 justify-center items-center gap-12 z-20 px-8">
            <div className="flex items-center gap-12">
              {navItems.map((item) => (
                <div 
                  key={item.id} 
                  className="relative group"
                  onMouseEnter={() => item.subItems && setActiveDropdown(item.id)}
                  onMouseLeave={() => setActiveDropdown(null)}
                >
                  <button 
                    onClick={() => navigate(item.id)}
                    className={`text-[10px] font-black uppercase tracking-[0.3em] flex items-center gap-1 transition-colors ${
                      location.pathname === item.id ? 'text-rose-600' : 'text-white/50 hover:text-white'
                    }`}
                  >
                    {item.label}
                    {item.subItems && <ChevronDown size={10} />}
                  </button>

                  {item.subItems && (
                    <AnimatePresence>
                      {activeDropdown === item.id && (
                        <motion.div
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 10 }}
                          className="absolute top-full left-1/2 -translate-x-1/2 mt-4 w-64 bg-[#080808] border border-white/10 p-4 grid gap-2 z-50 shadow-2xl shadow-black"
                        >
                          {item.subItems.map((sub) => (
                            <button
                              key={sub.id}
                              onClick={() => {
                                navigate(sub.id);
                                setActiveDropdown(null);
                              }}
                              className={`text-[10px] font-black uppercase tracking-widest text-left p-2 hover:bg-rose-600 transition-colors ${
                                location.pathname === sub.id ? 'bg-rose-600 text-white' : 'text-gray-400'
                              }`}
                            >
                              {sub.label}
                            </button>
                          ))}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  )}
                </div>
              ))}
            </div>
          </div>

          <div className="hidden md:flex z-20 flex-shrink-0">
            <button 
              onClick={() => navigate('/contact-us')}
              className="bg-rose-600 text-white px-6 py-2 text-[10px] font-black uppercase tracking-tighter hover:bg-rose-500 transition-colors"
            >
              Emergency: 911
            </button>
          </div>

          <button 
            className="md:hidden p-2 text-white z-20"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={32} /> : <Menu size={32} />}
          </button>
        </div>

        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              initial={{ opacity: 0, x: '100%' }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: '100%' }}
              className="fixed inset-0 bg-[#080808] z-40 flex flex-col p-12 justify-center gap-8 md:hidden"
            >
              {navItems.map((item) => (
                <div key={item.id} className="flex flex-col gap-4">
                  <button
                    onClick={() => {
                      if (!item.subItems) {
                        navigate(item.id);
                        setIsMenuOpen(false);
                      } else {
                        setActiveDropdown(activeDropdown === item.id ? null : item.id);
                      }
                    }}
                    className={`text-left text-5xl font-black uppercase tracking-tighter flex items-center justify-between ${
                      location.pathname === item.id ? 'text-rose-600' : 'text-white'
                    }`}
                  >
                    <span className="flex items-center">
                      <span className="text-sm mr-4 text-rose-600 font-bold">{item.num}</span>
                      {item.label}
                    </span>
                    {item.subItems && <ChevronDown size={32} className={`transition-transform ${activeDropdown === item.id ? 'rotate-180' : ''}`} />}
                  </button>
                  
                  {item.subItems && activeDropdown === item.id && (
                    <div className="flex flex-col gap-4 pl-8 border-l border-rose-600/30">
                      {item.subItems.map((sub) => (
                        <button
                          key={sub.id}
                          onClick={() => {
                            navigate(sub.id);
                            setIsMenuOpen(false);
                            setActiveDropdown(null);
                          }}
                          className={`text-[10px] font-black uppercase tracking-widest whitespace-nowrap block w-full text-left transition-colors ${
                            location.pathname === sub.id ? 'text-rose-600' : 'text-white/50 hover:text-white'
                          }`}
                        >
                          {sub.label}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      <main className="flex-grow z-10">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about-us" element={<About />} />
          <Route path="/security-services" element={<Services />} />
          <Route path="/contact-us" element={<Contact />} />
          <Route path="/services/:id" element={<ServiceDetailWrapper />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>

      <footer className="relative z-10 border-t border-white/10 p-12 mt-24">
        <div className="container mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="col-span-1 md:col-span-2">
             <div className="text-4xl font-black tracking-tighter uppercase mb-6">
              QAS<span className="text-rose-600">PVT</span>
            </div>
            <p className="text-sm text-gray-400 max-w-sm font-light leading-relaxed">
              Quick Action Security Services (Pvt) Ltd. Leading security agency in Pakistan. Providing elite guards, surveillance, and tactical protection since 2010.
            </p>
          </div>
          
          <div className="flex flex-col gap-2">
            <span className="text-[10px] text-rose-600 font-black uppercase tracking-widest">Navigation</span>
            {navItems.map(item => (
              <button 
                key={item.id} 
                onClick={() => navigate(item.id)} 
                className="text-sm font-bold text-left hover:text-rose-600 transition-colors"
              >
                {item.num} {item.label}
              </button>
            ))}
          </div>

          <div className="flex flex-col gap-6 items-start md:items-end md:text-right">
            <div className="flex flex-col">
              <span className="text-[10px] text-rose-600 font-black uppercase tracking-widest">Intake</span>
              <span className="text-sm font-bold">imranalam7@hotmail.com</span>
            </div>
            <div className="flex flex-col">
              <span className="text-4xl font-black text-white/5 whitespace-nowrap">SECP ID: 0074562</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

function ServiceDetailWrapper() {
  const { id } = useParams();
  return <ServiceDetail id={id || ''} />;
}

function Home() {
  const navigate = useNavigate();
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="pb-24"
    >
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center overflow-hidden pt-32 pb-20">
        {/* Background Overlay */}
        <div className="absolute inset-0 z-0">
          <img 
            src="/hero_guards_professional.png" 
            className="w-full h-full object-cover opacity-30 grayscale scale-105 hover:scale-100 transition-transform duration-[20s] ease-linear"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#080808] via-[#080808]/90 to-transparent"></div>
        </div>

        <div className="container mx-auto px-8 relative z-10">
          <div className="grid grid-cols-12 gap-8 items-center">
            <div className="col-span-12 lg:col-span-8">
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
              >
                <span className="text-[10px] font-black uppercase tracking-[0.5em] text-rose-600 mb-6 block">Elite Protection Agency</span>
                <h1 className="text-6xl md:text-[100px] font-black leading-[0.9] mb-8">
                  Security Services <br /> 
                  <span className="bold-outline">Provider You</span> <br />
                  Can Trust
                </h1>
                <p className="text-xl md:text-2xl text-gray-400 font-light max-w-2xl leading-relaxed mb-12">
                  At Quick Action Security, we deliver reliable and trained security guard services 
                  designed to protect your home, family, and business across Pakistan.
                </p>
                <div className="flex flex-wrap gap-6">
                  <button 
                    onClick={() => navigate('/contact-us')}
                    className="bg-[#D4AF37] text-black px-12 py-6 text-lg font-black uppercase tracking-tighter hover:bg-yellow-500 transition-all shadow-2xl shadow-yellow-600/20"
                  >
                    Hire Security Now
                  </button>
                  <button 
                    onClick={() => handleWhatsApp()}
                    className="border border-white/20 text-white px-12 py-6 text-lg font-black uppercase tracking-tighter hover:bg-white hover:text-black transition-all"
                  >
                    Contact via WhatsApp
                  </button>
                </div>
              </motion.div>
            </div>
            
            {/* Hero Stats */}
            <div className="hidden lg:col-span-4 lg:flex flex-col gap-12 border-l border-white/10 pl-12">
              <div className="space-y-2">
                <div className="text-4xl font-black text-rose-600">1000+</div>
                <p className="text-[10px] font-black uppercase tracking-widest text-gray-500">Guards Deployed</p>
              </div>
              <div className="space-y-2">
                <div className="text-4xl font-black text-rose-600">14+</div>
                <p className="text-[10px] font-black uppercase tracking-widest text-gray-500">Years Experience</p>
              </div>
              <div className="space-y-2">
                <div className="text-4xl font-black text-rose-600">24/7</div>
                <p className="text-[10px] font-black uppercase tracking-widest text-gray-500">Operational Support</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="container mx-auto px-8">
        <div className="grid grid-cols-12 gap-8 mt-24">
          <div className="col-span-12 lg:col-span-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-12 mt-12 border-t border-white/5">
              <div className="flex flex-col">
                <span className="text-[10px] text-rose-600 font-black uppercase tracking-widest">Headquarters</span>
                <span className="text-sm font-bold uppercase">Malir Cant Road, Karachi</span>
              </div>
              <div className="flex flex-col">
                <span className="text-[10px] text-rose-600 font-black uppercase tracking-widest">Contact Person</span>
                <span className="text-sm font-bold uppercase">Imran Alam (MD)</span>
              </div>
            </div>
          </div>
          
          <div className="col-span-12 lg:col-span-4 flex flex-col justify-end gap-12">
             <div className="border-b border-white/10 pb-8">
              <h3 className="text-xs font-black text-rose-600 uppercase tracking-widest mb-4">02 Major Clients</h3>
              <p className="text-sm leading-relaxed text-gray-300 font-light italic">
                "Trusted by China Gurangxi Corp, Master Jee Collegiate, Chapal Builders, Sunway Lagoon, and many more leaders."
              </p>
            </div>
          </div>
        </div>
      </div>

      <Achievements />
      <WhyUs />
      <Testimonials />
    </motion.div>
  );
}

function Achievements() {
  const stats = [
    { label: "Satisfied Clients", value: "1400+", icon: <Users size={24} /> },
    { label: "Trained Guards", value: "182+", icon: <Shield size={24} /> },
    { label: "Active Projects", value: "285+", icon: <Target size={24} /> },
    { label: "Awards Winning", value: "27+", icon: <Award size={24} /> }
  ];

  return (
    <section className="py-24 my-12 relative overflow-hidden">
      {/* Subtle Background Accent */}
      <div className="absolute inset-0 bg-white/[0.02] -skew-y-3 translate-y-12"></div>
      
      <div className="container mx-auto px-8 relative z-10">
        <div className="bg-rose-600/10 border border-rose-600/20 p-12 md:p-20">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-12 md:gap-8">
            {stats.map((stat, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="flex flex-col items-center text-center space-y-6"
              >
                <div className="w-16 h-16 bg-rose-600 flex items-center justify-center text-white rotate-45 group hover:rotate-0 transition-transform duration-500 shadow-lg shadow-rose-600/20">
                  <div className="-rotate-45 group-hover:rotate-0 transition-transform duration-500">
                    {stat.icon}
                  </div>
                </div>
                <div className="space-y-1">
                  <div className="text-4xl md:text-6xl font-black text-white">{stat.value}</div>
                  <div className="text-[10px] font-black uppercase tracking-[0.3em] text-rose-600">{stat.label}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function WhyUs() {
  const points = [
    { title: "Military Precision", desc: "Rigorous training programs led by ex-service personnel ensure the highest standards of discipline." },
    { title: "Local Expertise", desc: "Trusted protection across DHA, Bahria Town, and all major sectors of Lahore and Karachi." },
    { title: "24/7 Support", desc: "Our dedicated command center provides real-time monitoring and emergency response around the clock." }
  ];

  return (
    <section className="py-24">
      <div className="container mx-auto px-8 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          <div>
            <span className="text-[10px] text-rose-600 font-black uppercase tracking-[0.3em] mb-4 block">Proven Reliability</span>
            <h2 className="text-6xl md:text-7xl font-black mb-8">
              Why Choose <br />
              <span className="bold-outline">Quick Action</span> Security?
            </h2>
            <p className="text-xl text-gray-400 font-light mb-12 leading-relaxed">
              We combine experience, reliability, and personalized care to protect what matters most to you. 
              Our trusted guards serve all major areas with unwavering professionalism.
            </p>
            <div className="space-y-8">
              {points.map((point, i) => (
                <div key={i} className="flex gap-6 items-start group">
                  <div className="mt-1 w-12 h-12 border border-white/10 flex items-center justify-center text-rose-600 group-hover:bg-rose-600 group-hover:text-white transition-colors">
                    <CheckCircle2 size={24} />
                  </div>
                  <div>
                    <h4 className="text-lg font-black uppercase mb-2">{point.title}</h4>
                    <p className="text-sm text-gray-500 font-light leading-relaxed">{point.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="relative">
            <div className="aspect-[4/5] overflow-hidden border border-white/10 group">
              <img 
                src="/why_us_guards.png" 
                className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-1000 scale-105 group-hover:scale-100"
              />
            </div>
            <div className="absolute -bottom-8 -right-8 bg-rose-600 p-10 hidden md:block shadow-2xl shadow-rose-600/20">
              <ShieldCheck size={48} className="text-white mb-4" />
              <div className="text-2xl font-black text-white">Licensed & <br />Bonded</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Testimonials() {
  return (
    <section className="py-24 border-t border-white/5 mt-24">
      <div className="flex flex-col mb-16">
        <span className="text-[10px] text-rose-600 font-black uppercase tracking-[0.3em] mb-4">Client Feedback</span>
        <h2 className="text-6xl md:text-8xl font-black">Trusted <br /><span className="bold-outline">Voices</span></h2>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {testimonials.map((t, i) => (
          <div key={i} className="bg-white/5 p-8 border border-white/10 relative group">
            <Quote className="absolute top-8 right-8 text-rose-600/20 group-hover:text-rose-600 transition-colors" size={48} />
            <div className="flex gap-1 mb-6">
              {[...Array(t.rating)].map((_, i) => (
                <Star key={i} size={12} className="fill-rose-600 text-rose-600" />
              ))}
            </div>
            <p className="text-lg font-light text-gray-300 mb-8 italic">"{t.content}"</p>
            <div>
              <p className="font-black uppercase tracking-tight">{t.name}</p>
              <p className="text-[10px] text-rose-600 font-black uppercase tracking-widest">{t.company}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function About() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="container mx-auto px-8 pt-12 pb-24"
    >
      <div className="grid grid-cols-12 gap-12 md:gap-24">
        <div className="col-span-12 lg:col-span-7">
          <h1 className="text-7xl md:text-9xl font-black leading-none mb-12">
            Licensed <br />
            <span className="text-rose-600">to Operate</span>
          </h1>
          <p className="text-2xl text-gray-300 font-light leading-relaxed max-w-2xl">
            Quick Action Security Services (Pvt) Ltd (QASS) is formally registered with 
            <span className="text-white font-bold italic ml-2 underline decoration-rose-600">SECP, FBR, EOBI, SESSI, and APSAA.</span>
          </p>
          <div className="grid grid-cols-1 gap-8 mt-16">
             <div className="service-card border-l-4 border-rose-600 bg-white/5 p-12">
               <h4 className="text-rose-600 text-xs font-black uppercase mb-6 tracking-[0.3em]">Our Strategic Aim</h4>
               <p className="text-xl text-gray-300 font-light leading-relaxed max-w-3xl">
                 To set the benchmark for security excellence in Pakistan by providing highly trained, disciplined, and technologically equipped personnel. We aim to protect not just physical assets, but the peace of mind of our clients, ensuring that every deployment—whether for a high-profile corporate event or a sensitive industrial site—is executed with military-grade precision and unwavering dedication.
               </p>
             </div>
             <div className="service-card border-l-4 border-rose-600 bg-white/5 p-12">
               <h4 className="text-rose-600 text-xs font-black uppercase mb-6 tracking-[0.3em]">Our Future Vision</h4>
               <p className="text-xl text-gray-300 font-light leading-relaxed max-w-3xl">
                 To evolve into a comprehensive security ecosystem that integrates elite guarding with advanced AI-driven digital surveillance. We envision a future where QAS is synonymous with absolute safety across all sectors of society, offering flexible, scalable protection that adapts seamlessly to the dynamic security landscape of our region while maintaining the highest standards of international compliance.
               </p>
             </div>
          </div>

          <div className="mt-16 p-12 border border-white/10 bg-white/5 relative overflow-hidden">
            <div className="absolute top-0 right-0 p-8 text-8xl font-black text-white/5 uppercase select-none">Scale</div>
            <h3 className="text-3xl font-black uppercase mb-8 flex items-center gap-4">
              <ShieldCheck className="text-rose-600" size={32} />
              Bespoke Service Flexibility
            </h3>
            <p className="text-xl text-gray-400 font-light leading-relaxed mb-12 max-w-4xl">
              Our security services are fully customizable to meet your specific operational timelines. We specialize in providing high-caliber personnel for every scenario—from <span className="text-white font-bold italic">one-day event bouncers</span> to <span className="text-white font-bold italic">long-term regional deployments</span>.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center p-8 bg-[#0a0a0a] border border-white/5 group hover:border-rose-600/30 transition-all">
                <div className="text-rose-600 text-3xl font-black mb-2">1 DAY</div>
                <div className="text-xs uppercase text-gray-500 font-black tracking-widest">Single Events & Occasions</div>
              </div>
              <div className="text-center p-8 bg-[#0a0a0a] border border-white/5 group hover:border-rose-600/30 transition-all">
                <div className="text-rose-600 text-3xl font-black mb-2">MONTHLY</div>
                <div className="text-xs uppercase text-gray-500 font-black tracking-widest">Operational Support</div>
              </div>
              <div className="text-center p-8 bg-[#0a0a0a] border border-white/5 group hover:border-rose-600/30 transition-all">
                <div className="text-rose-600 text-3xl font-black mb-2">YEARLY</div>
                <div className="text-xs uppercase text-gray-500 font-black tracking-widest">Full Security Contracts</div>
              </div>
            </div>
          </div>


          <div className="mt-12 text-sm text-gray-500 font-light uppercase tracking-widest leading-loose">
            Major Clients: China Gurangxi Corporation • Sunway Lagoon • Mastery Jee Collegiate • MASTER JEE • MASTERS JEE • Fatima Dental • Master Builders • Master J • Mast Jee • Fatima Hospital
          </div>

        </div>
        <div className="col-span-12 lg:col-span-5 flex flex-col justify-end">
           <div className="aspect-[4/5] bg-white/5 border border-white/10 relative overflow-hidden group">
              <img 
                src="https://images.unsplash.com/photo-1541888941259-7b9d9218d49a?auto=format&fit=crop&q=80&w=1200" 
                alt="Security team"
                className="w-full h-full object-cover grayscale opacity-50 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-700"
                referrerPolicy="no-referrer"
              />
              <div className="absolute top-8 left-8 text-6xl font-black text-rose-600/20 group-hover:scale-110 transition-transform">02</div>
           </div>
           <div className="grid grid-cols-3 gap-4 mt-8">
              <div className="text-center p-4 border border-white/5">
                <div className="text-2xl font-black">2010</div>
                <div className="text-[8px] font-black uppercase text-gray-500 tracking-[0.2em]">Established</div>
              </div>
              <div className="text-center p-4 border border-white/5">
                <div className="text-2xl font-black">PVT</div>
                <div className="text-[8px] font-black uppercase text-gray-500 tracking-[0.2em]">Limited</div>
              </div>
              <div className="text-center p-4 border border-white/5">
                <div className="text-2xl font-black">APSAA</div>
                <div className="text-[8px] font-black uppercase text-gray-500 tracking-[0.2em]">Member</div>
              </div>
           </div>
        </div>
      </div>

      <Team />
    </motion.div>
  );
}

function Team() {
  return (
    <section className="mt-32">
      <div className="flex flex-col mb-16">
        <span className="text-[10px] text-rose-600 font-black uppercase tracking-[0.3em] mb-4">Leadership</span>
        <h2 className="text-6xl md:text-8xl font-black">Founder & <br /><span className="bold-outline">Partners</span></h2>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {teamMembers.map((member, i) => (
          <div key={i} className="group relative overflow-hidden bg-white/5 border border-white/10">
            <div className="aspect-[4/5] overflow-hidden">
              <img 
                src={member.image} 
                alt={member.name}
                className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
              />
            </div>
            <div className="p-8 relative z-10">
              <div className="absolute top-0 left-8 w-12 h-1 bg-rose-600 -translate-y-1/2"></div>
              <h3 className="text-2xl font-black uppercase mb-1">{member.name}</h3>
              <p className="text-rose-600 text-xs font-black uppercase tracking-widest mb-4">{member.role}</p>
              <p className="text-sm text-gray-400 font-light leading-relaxed opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                {member.description}
              </p>
            </div>
            <div className="absolute top-4 right-4 text-4xl font-black text-white/5 group-hover:text-rose-600/10 transition-colors">
              {String(i + 1).padStart(2, '0')}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function Services() {
  const navigate = useNavigate();
  const servicesList = [
    { title: "Armed Guarding", id: "armed-guarding", category: "Ex-Army / Ex-Service / Civilian" },
    { title: "Un-Armed Guarding", id: "unarmed-security", category: "Standard Security Presence" },
    { title: "Digital Monitoring", id: "digital-surveillance", category: "Video Digital Surveillance (CCTV)" },
    { title: "Security Equipment", id: "security-equipment", category: "Provision of Specialized Gear" },
    { title: "Bodyguard Protection", id: "executive-protection", category: "Civilian Close Protection" },
    { title: "Training Services", id: "security-training", category: "Weapons, First Aid, Law Courses" }
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="container mx-auto px-8 pt-12 pb-24"
    >
      <div className="grid grid-cols-12 gap-12">
        <div className="col-span-12 lg:col-span-5">
           <h1 className="text-8xl md:text-[120px] font-black leading-[0.8] mb-8">
            Provision <br /><span className="bold-outline">Offered</span>
           </h1>
           <p className="text-xl text-gray-400 font-light mb-12">
            Professional security solutions encompassing personnel, technology, and specialized training programs.
           </p>
           
           <div className="service-card mb-8">
              <h4 className="text-rose-600 text-xs font-black uppercase mb-4 tracking-widest">Guards Benefits</h4>
              <ul className="text-sm space-y-2 text-gray-400 uppercase font-black tracking-widest">
                <li className="flex items-center gap-2">Medical Coverage</li>
                <li className="flex items-center gap-2">EOBI / SESSI Registered</li>
                <li className="flex items-center gap-2">On-Site Accommodation</li>
                <li className="flex items-center gap-2">Transportation Provided</li>
              </ul>
           </div>
        </div>
        
        <div className="col-span-12 lg:col-span-7 grid grid-cols-1 md:grid-cols-2 gap-6">
           {servicesList.map((service, i) => (
             <div key={i} className="service-card group flex flex-col justify-between items-start cursor-pointer border border-white/5 hover:border-rose-600/50 transition-all p-8 bg-white/5" onClick={() => navigate(`/services/${service.id}`)}>
               <div className="w-full flex justify-between items-start mb-8">
                 <div className="text-3xl font-black text-white/5 group-hover:text-rose-600/20 transition-colors">{String(i + 1).padStart(2, '0')}</div>
                 <ChevronRight className="text-rose-600 opacity-0 group-hover:opacity-100 transition-all transform translate-x-[-10px] group-hover:translate-x-0" />
               </div>
               <div className="mb-8">
                  <h3 className="text-xl font-black uppercase mb-2">{service.title}</h3>
                  <p className="text-xs text-gray-500 leading-relaxed font-black uppercase tracking-tighter italic">{service.category}</p>
               </div>
               <button 
                onClick={(e) => {
                  e.stopPropagation();
                  handleWhatsApp(service.title);
                }}
                className="w-full py-4 border border-rose-600/30 text-rose-600 text-[10px] font-black uppercase tracking-widest hover:bg-rose-600 hover:text-white transition-all"
               >
                 Get Quotation
               </button>
             </div>
           ))}
        </div>

      </div>
    </motion.div>
  );
}

function ServiceDetail({ id }: { id: string }) {
  const navigate = useNavigate();
  const service = servicesDetails[id];
  if (!service) return null;

  return (
    <motion.div
      initial={{ opacity: 0, x: 50 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -50 }}
      className="container mx-auto px-8 pt-12 pb-24"
    >
      <button 
        onClick={() => navigate('/security-services')}
        className="flex items-center gap-2 text-rose-600 font-black uppercase text-[10px] tracking-widest mb-12 hover:gap-4 transition-all"
      >
        <ChevronRight className="rotate-180" size={16} /> Back to Services
      </button>

      <div className="grid grid-cols-12 gap-12 lg:gap-24">
        <div className="col-span-12 lg:col-span-7">
          <h1 className="text-7xl md:text-9xl font-black leading-none mb-8 uppercase">
            {service.title.split(' ')[0]} <br />
            <span className="bold-outline">{service.title.split(' ').slice(1).join(' ')}</span>
          </h1>
          <p className="text-2xl text-gray-400 font-light leading-relaxed mb-12">
            {service.description}
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {service.features.map((feature, i) => (
              <div key={i} className="flex items-center gap-4 bg-white/5 p-6 border border-white/10 group hover:border-rose-600/50 transition-colors">
                <div className="h-10 w-10 bg-rose-600/10 flex items-center justify-center text-rose-600">
                  <ShieldCheck size={20} />
                </div>
                <span className="font-black uppercase text-sm tracking-tight">{feature}</span>
              </div>
            ))}
          </div>
          
          <button 
            onClick={() => handleWhatsApp(service.title)}
            className="mt-16 bg-rose-600 text-white px-12 py-6 text-xl font-black uppercase tracking-tighter hover:bg-rose-500 transition-colors shadow-2xl shadow-rose-600/20"
          >
            Request Quote for {service.title}
          </button>
        </div>

        <div className="col-span-12 lg:col-span-5">
          <div className="aspect-[3/4] bg-white/5 border border-white/10 relative overflow-hidden group">
            <img 
              src={service.image} 
              alt={service.title}
              className="w-full h-full object-cover grayscale opacity-50 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#080808] to-transparent opacity-60"></div>
            <div className="absolute bottom-8 left-8">
              <Award className="text-rose-600 mb-4" size={48} />
              <p className="text-xs font-black uppercase tracking-[0.3em] text-rose-600">Certified Excellence</p>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

function Contact() {
  const [formData, setFormData] = useState({
    company: '',
    contactPerson: '',
    region: 'Sindh (Karachi/Hyderabad)',
    requirement: ''
  });
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('submitting');
    try {
      const response = await fetch('http://localhost:5000/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      if (response.ok) {
        setStatus('success');
        setFormData({ company: '', contactPerson: '', region: 'Sindh (Karachi/Hyderabad)', requirement: '' });
      } else {
        setStatus('error');
      }
    } catch (err) {
      setStatus('error');
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="container mx-auto px-8 pt-12 pb-24"
    >
      <div className="grid grid-cols-12 gap-12 lg:gap-24">
        <div className="col-span-12 lg:col-span-6 space-y-16">
          <div>
            <h1 className="text-7xl md:text-9xl font-black leading-none mb-8">
              Executive <br /> <span className="bold-outline">Intake</span>
            </h1>
            <p className="text-2xl text-gray-400 font-light">Connect with our head office for regional deployment across Sindh and Punjab.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div className="flex flex-col gap-2">
              <span className="text-[10px] text-rose-600 font-black uppercase tracking-widest">Karachi HQ</span>
              <span className="text-xs font-bold uppercase leading-relaxed">Meazzanine Floor Shalimar Pride, Malir Cant Road, Model Colony, Karachi</span>
            </div>
            <div className="flex flex-col gap-2">
              <span className="text-[10px] text-rose-600 font-black uppercase tracking-widest">Lahore Office</span>
              <span className="text-xs font-bold uppercase leading-relaxed">Madina Tower, Muslim Town Mor, Ferozpur Road, Lahore</span>
            </div>
            <div className="flex flex-col gap-2">
              <span className="text-[10px] text-rose-600 font-black uppercase tracking-widest">Direct Line</span>
              <span className="text-sm font-bold tracking-tighter">0300-9266031 • 0332-8266031</span>
            </div>
            <div className="flex flex-col gap-2">
              <span className="text-[10px] text-rose-600 font-black uppercase tracking-widest">Email MD</span>
              <span className="text-sm font-bold underline decoration-rose-600 underline-offset-4 tracking-tighter">imranalam7@hotmail.com</span>
            </div>
          </div>
          
          <div className="bg-white/5 border border-white/10 p-6 font-mono text-[10px] text-rose-600/60 uppercase">
             [HEAD OFFICE: MALIR CANT ROAD]<br />
             [NTN: 3667982-8]<br />
             [ESTABLISHED: 2010]
          </div>
        </div>

        <div className="col-span-12 lg:col-span-6 bg-white/5 border border-white/10 p-12 relative">
           {status === 'success' ? (
             <motion.div 
               initial={{ opacity: 0, scale: 0.9 }}
               animate={{ opacity: 1, scale: 1 }}
               className="h-full flex flex-col items-center justify-center text-center space-y-6"
             >
               <div className="w-20 h-20 bg-rose-600 rounded-full flex items-center justify-center">
                 <CheckCircle2 size={40} className="text-white" />
               </div>
               <h2 className="text-4xl font-black uppercase">Submission Received</h2>
               <p className="text-gray-400 max-w-xs">Your enquiry has been logged. Our operations team will contact you shortly.</p>
               <button 
                onClick={() => setStatus('idle')}
                className="text-rose-600 text-xs font-black uppercase tracking-widest underline"
               >
                 Send another enquiry
               </button>
             </motion.div>
           ) : (
             <form className="space-y-8 relative z-10" onSubmit={handleSubmit}>
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-widest text-rose-600">Company / Entity</label>
                  <input 
                    type="text" 
                    required
                    value={formData.company}
                    onChange={(e) => setFormData({...formData, company: e.target.value})}
                    placeholder="Official Name of Registered Business"
                    className="w-full bg-transparent border-b border-white/20 px-0 py-4 font-bold focus:outline-none focus:border-rose-600 transition-colors uppercase tracking-tight"
                  />
                </div>
                
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-widest text-rose-600">Point of Contact</label>
                  <input 
                    type="text" 
                    required
                    value={formData.contactPerson}
                    onChange={(e) => setFormData({...formData, contactPerson: e.target.value})}
                    placeholder="Full Name"
                    className="w-full bg-transparent border-b border-white/20 px-0 py-4 font-bold focus:outline-none focus:border-rose-600 transition-colors"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-widest text-rose-600">Region</label>
                  <select 
                    value={formData.region}
                    onChange={(e) => setFormData({...formData, region: e.target.value})}
                    className="w-full bg-transparent border-b border-white/20 px-0 py-4 font-bold focus:outline-none focus:border-rose-600 transition-colors appearance-none uppercase text-white"
                  >
                    <option className="bg-[#080808]" value="Sindh (Karachi/Hyderabad)">Sindh (Karachi/Hyderabad)</option>
                    <option className="bg-[#080808]" value="Punjab (Lahore)">Punjab (Lahore)</option>
                    <option className="bg-[#080808]" value="Other Jurisdictions">Other Jurisdictions</option>
                  </select>
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-widest text-rose-600">Requirement Overview</label>
                  <textarea 
                    rows={3}
                    required
                    value={formData.requirement}
                    onChange={(e) => setFormData({...formData, requirement: e.target.value})}
                    placeholder="Armed Guards, Surveillance, or Training Services..."
                    className="w-full bg-transparent border-b border-white/20 px-0 py-4 font-bold focus:outline-none focus:border-rose-600 transition-colors resize-none uppercase"
                  ></textarea>
                </div>

                <button 
                  type="submit"
                  disabled={status === 'submitting'}
                  className="bg-rose-600 w-full py-6 text-xl font-black uppercase tracking-tighter hover:bg-rose-500 transition-all mt-8 disabled:opacity-50"
                >
                  {status === 'submitting' ? 'Processing...' : 'Request Rate Quotation'}
                </button>
                
                <div className="text-center">
                  <span className="text-[10px] text-gray-500 uppercase font-black tracking-widest">Or</span>
                  <button 
                    type="button"
                    onClick={() => handleWhatsApp()}
                    className="flex items-center justify-center gap-2 w-full text-rose-600 text-[10px] font-black uppercase tracking-widest mt-4 hover:text-white transition-colors"
                  >
                    Contact via WhatsApp
                  </button>
                </div>
             </form>
           )}
           {/* Form Decor */}
           <div className="absolute bottom-0 right-0 p-4 text-[80px] font-black text-white/5 select-none pointer-events-none uppercase">MD</div>
        </div>
      </div>
    </motion.div>
  );
}
