
import React, { useState, useEffect, useRef } from 'react';
import { 
  Stethoscope, 
  Calendar, 
  MapPin, 
  Phone, 
  Clock, 
  ShieldCheck, 
  Star, 
  ChevronRight, 
  Sparkles,
  RefreshCcw,
  CheckCircle2,
  Menu,
  X,
  Quote,
  ArrowRight,
  Heart,
  Users
} from 'lucide-react';
import { ThemeColor, ClinicData } from './types';
import { generateClinicContent } from './services/geminiService';

const App: React.FC = () => {
  const [theme, setTheme] = useState<ThemeColor>(ThemeColor.BLUE);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  const [showNotification, setShowNotification] = useState(true);
  
  const bookingRef = useRef<HTMLElement>(null);
  const servicesRef = useRef<HTMLElement>(null);
  const testimonialsRef = useRef<HTMLElement>(null);
  const aboutRef = useRef<HTMLElement>(null);

  const [clinic, setClinic] = useState<ClinicData>({
    name: "Zenith Dental Care",
    tagline: "Experience the Future of Gentle Dentistry",
    location: "Downtown Medical Center, New York",
    phone: "+1 (555) 0123-4567",
    about: "We combine cutting-edge technology with a compassionate approach to provide you with the highest standard of oral care. Our team is dedicated to making every visit comfortable and anxiety-free.",
    services: [
      "Digital Smile Design",
      "Painless Laser Therapy",
      "Invisible Orthodontics",
      "Sedation Dentistry"
    ],
    theme: ThemeColor.BLUE
  });

  const [dynamicServices, setDynamicServices] = useState([
    { title: "General Dentistry", description: "Comprehensive checkups, cleanings, and preventative care for the whole family." },
    { title: "Cosmetic Design", description: "Veneers, whitening, and smile makeovers using advanced 3D scanning technology." },
    { title: "Invisible Ortho", description: "Straighten your teeth discreetly with modern clear aligners and painless tracking." },
    { title: "Oral Surgery", description: "Expert surgical care for implants and extractions with sedation options available." }
  ]);

  const testimonials = [
    { name: "Sarah Jenkins", role: "Business Executive", text: "The most comfortable dental experience I've ever had. The laser technology truly is painless!", stars: 5 },
    { name: "Michael Chen", role: "Software Engineer", text: "I was nervous about my implants, but the team here made me feel totally at ease. Highly recommended.", stars: 5 },
    { name: "Emily Rodriguez", role: "Teacher", text: "Finally a dentist that actually listens. My smile makeover looks incredibly natural. Thank you!", stars: 5 }
  ];

  const handleAIRebrand = async () => {
    setIsGenerating(true);
    try {
      const data = await generateClinicContent(clinic.name, clinic.location);
      setClinic(prev => ({
        ...prev,
        tagline: data.tagline,
        about: data.about
      }));
      setDynamicServices(data.services);
    } catch (error) {
      console.error("AI Generation failed", error);
    } finally {
      setIsGenerating(false);
    }
  };

  const scrollTo = (ref: React.RefObject<HTMLElement>) => {
    ref.current?.scrollIntoView({ behavior: 'smooth' });
    setIsMenuOpen(false);
  };

  const themeClasses = {
    [ThemeColor.BLUE]: {
      primary: "bg-sky-500",
      text: "text-sky-600",
      light: "bg-sky-50",
      border: "border-sky-100",
      gradient: "from-sky-50 to-white",
      hover: "hover:bg-sky-600",
      btn: "bg-sky-600 text-white"
    },
    [ThemeColor.MINT]: {
      primary: "bg-emerald-500",
      text: "text-emerald-600",
      light: "bg-emerald-50",
      border: "border-emerald-100",
      gradient: "from-emerald-50 to-white",
      hover: "hover:bg-emerald-600",
      btn: "bg-emerald-600 text-white"
    }
  };

  const currentTheme = themeClasses[theme];

  return (
    <div className="min-h-screen transition-colors duration-500 overflow-x-hidden">
      {/* News Flash Bar */}
      {showNotification && (
        <div className={`${currentTheme.primary} text-white py-2 px-4 sticky top-0 z-50 flex justify-between items-center text-sm font-medium animate-in fade-in slide-in-from-top duration-300`}>
          <div className="flex-1 text-center">
            🎉 New Patient Special: 50% Off Professional Whitening for the month of August!
          </div>
          <button onClick={() => setShowNotification(false)} className="hover:opacity-75">
            <X size={16} />
          </button>
        </div>
      )}

      {/* Navbar */}
      <nav className="bg-white/80 backdrop-blur-md sticky top-0 z-40 border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-2 group cursor-pointer" onClick={() => window.scrollTo({top: 0, behavior: 'smooth'})}>
            <div className={`p-2 rounded-2xl ${currentTheme.primary} text-white transition-transform group-hover:scale-110`}>
              <Stethoscope size={24} />
            </div>
            <span className="text-xl font-bold tracking-tight">{clinic.name}</span>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            <button onClick={() => scrollTo(servicesRef)} className="text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors">Services</button>
            <button onClick={() => scrollTo(testimonialsRef)} className="text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors">Testimonials</button>
            <button onClick={() => scrollTo(aboutRef)} className="text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors">About Us</button>
            <div className="flex gap-2 bg-gray-100 p-1 rounded-full">
               <button 
                onClick={() => setTheme(ThemeColor.BLUE)} 
                className={`w-6 h-6 rounded-full bg-sky-500 border-2 ${theme === ThemeColor.BLUE ? 'border-white ring-2 ring-sky-300' : 'border-transparent'}`}
               />
               <button 
                onClick={() => setTheme(ThemeColor.MINT)} 
                className={`w-6 h-6 rounded-full bg-emerald-500 border-2 ${theme === ThemeColor.MINT ? 'border-white ring-2 ring-emerald-300' : 'border-transparent'}`}
               />
            </div>
            <button 
              onClick={() => scrollTo(bookingRef)}
              className={`${currentTheme.btn} px-6 py-3 rounded-2xl font-semibold text-sm shadow-lg shadow-sky-200 transition-all hover:-translate-y-1 active:scale-95`}>
              Book Appointment
            </button>
          </div>

          <button className="md:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden fixed inset-0 z-40 bg-white p-6 space-y-6 pt-24 animate-in slide-in-from-right duration-300">
           <button onClick={() => scrollTo(servicesRef)} className="block w-full text-left text-xl font-semibold">Services</button>
           <button onClick={() => scrollTo(testimonialsRef)} className="block w-full text-left text-xl font-semibold">Testimonials</button>
           <button onClick={() => scrollTo(aboutRef)} className="block w-full text-left text-xl font-semibold">About Us</button>
           <button 
            onClick={() => scrollTo(bookingRef)}
            className={`${currentTheme.btn} w-full py-4 rounded-2xl font-bold`}>
              Book Now
           </button>
        </div>
      )}

      {/* Hero Section */}
      <header className={`relative py-20 px-6 bg-gradient-to-br ${currentTheme.gradient}`}>
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-8">
            <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-full ${currentTheme.light} ${currentTheme.text} font-semibold text-xs tracking-wider uppercase`}>
              <Sparkles size={14} />
              Welcome to the New Standard of Care
            </div>
            <h1 className="text-5xl lg:text-7xl font-extrabold tracking-tight leading-[1.1]">
              {clinic.tagline.split(' ').map((word, i) => (
                <span key={i} className={i > 3 ? currentTheme.text : ''}>
                  {word}{' '}
                </span>
              ))}
            </h1>
            <p className="text-lg text-slate-600 leading-relaxed max-w-xl">
              {clinic.about}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <button 
                onClick={() => scrollTo(bookingRef)}
                className={`${currentTheme.btn} px-8 py-4 rounded-3xl font-bold text-lg flex items-center justify-center gap-2 shadow-xl hover:shadow-2xl transition-all`}>
                <Calendar size={20} />
                Request Appointment
              </button>
              <button 
                onClick={() => scrollTo(servicesRef)}
                className="px-8 py-4 rounded-3xl font-bold text-lg border-2 border-slate-200 hover:bg-slate-50 transition-colors flex items-center justify-center gap-2">
                <Phone size={20} />
                View Services
              </button>
            </div>
            
            {/* Quick Stats */}
            <div className="flex gap-12 pt-8 border-t border-gray-200">
              <div>
                <div className="text-3xl font-bold">15k+</div>
                <div className="text-sm text-slate-500">Happy Patients</div>
              </div>
              <div>
                <div className="text-3xl font-bold">25+</div>
                <div className="text-sm text-slate-500">Expert Staff</div>
              </div>
              <div>
                <div className="text-3xl font-bold">4.9/5</div>
                <div className="text-sm text-slate-500">Patient Rating</div>
              </div>
            </div>
          </div>

          <div className="relative group">
            <div className={`absolute -inset-4 ${currentTheme.primary} opacity-10 blur-3xl rounded-full group-hover:opacity-20 transition-opacity animate-pulse`}></div>
            <div className="relative rounded-[2.5rem] overflow-hidden shadow-2xl rotate-1">
              <img 
                src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&q=80&w=2070" 
                alt="Modern Clinic" 
                className="w-full h-[500px] object-cover transition-transform duration-700 group-hover:scale-105" 
              />
              <div className="absolute bottom-6 left-6 right-6 p-6 soft-glass rounded-3xl flex items-center gap-4">
                <div className={`w-12 h-12 rounded-2xl ${currentTheme.primary} flex items-center justify-center text-white`}>
                  <ShieldCheck />
                </div>
                <div>
                  <h4 className="font-bold">Insurance Approved</h4>
                  <p className="text-sm text-slate-600">We accept 95% of PPO plans</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* About Us Section */}
      <section ref={aboutRef} className="py-24 px-6 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-20 items-center">
          <div className="relative">
            <div className="grid grid-cols-2 gap-4">
              <img 
                src="https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&q=80&w=1000" 
                className="rounded-3xl h-64 w-full object-cover shadow-lg translate-y-8" 
                alt="Clinic Interior" 
              />
              <img 
                src="https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&q=80&w=1000" 
                className="rounded-3xl h-64 w-full object-cover shadow-lg" 
                alt="Dentist working" 
              />
            </div>
            <div className={`absolute -bottom-6 -left-6 p-8 rounded-3xl bg-slate-900 text-white shadow-2xl max-w-xs animate-in zoom-in duration-700`}>
              <div className="flex items-center gap-4 mb-4">
                <div className="p-3 bg-sky-500 rounded-2xl">
                  <Users size={24} />
                </div>
                <h4 className="font-bold">Our Philosophy</h4>
              </div>
              <p className="text-sm text-slate-400">We treat every patient like family, focusing on long-term wellness rather than just quick fixes.</p>
            </div>
          </div>
          
          <div className="space-y-6">
            <h2 className="text-4xl font-bold tracking-tight">Redefining Your <br/><span className={currentTheme.text}>Dental Experience</span></h2>
            <p className="text-slate-600 text-lg leading-relaxed">
              Founded on the belief that oral health is a gateway to overall wellness, Zenith Dental has spent a decade perfecting the art of "Patient-First" care. We don't just fix teeth; we rebuild confidence.
            </p>
            <div className="space-y-4">
              {[
                { icon: <Heart className="text-red-400" />, title: "Compassionate Care", desc: "Gentle techniques for even the most nervous patients." },
                { icon: <Sparkles className="text-amber-400" />, title: "Precision Tech", desc: "Digital diagnostics for unmatched accuracy." },
                { icon: <CheckCircle2 className="text-emerald-400" />, title: "Transparent Pricing", desc: "No hidden fees, no surprise costs. Ever." }
              ].map((item, i) => (
                <div key={i} className="flex gap-4 p-4 rounded-2xl border border-gray-100 hover:border-sky-100 transition-colors">
                  <div className="mt-1">{item.icon}</div>
                  <div>
                    <h4 className="font-bold text-slate-800">{item.title}</h4>
                    <p className="text-sm text-slate-500">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section ref={servicesRef} className="py-24 px-6 bg-slate-50">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
            <div className="space-y-4">
              <h2 className="text-4xl font-bold tracking-tight">Advanced Oral Solutions</h2>
              <p className="text-slate-500 max-w-lg">Tailored treatments using the latest bio-compatible materials and non-invasive techniques.</p>
            </div>
            <button className={`${currentTheme.text} font-bold flex items-center gap-1 hover:gap-2 transition-all`}>
              See all services <ChevronRight size={20} />
            </button>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {dynamicServices.map((service, idx) => (
              <div 
                key={idx} 
                className={`group p-8 rounded-[2rem] border ${currentTheme.border} bg-white hover:shadow-2xl hover:shadow-sky-100 transition-all duration-300 hover:-translate-y-2`}
              >
                <div className={`w-14 h-14 rounded-2xl ${currentTheme.light} ${currentTheme.text} flex items-center justify-center mb-6 transition-colors group-hover:bg-opacity-50`}>
                  {idx === 0 && <Sparkles size={28} />}
                  {idx === 1 && <Clock size={28} />}
                  {idx === 2 && <Star size={28} />}
                  {idx === 3 && <ShieldCheck size={28} />}
                </div>
                <h3 className="text-xl font-bold mb-3">{service.title}</h3>
                <p className="text-slate-500 leading-relaxed text-sm">
                  {service.description}
                </p>
                <button className={`mt-6 flex items-center gap-2 text-xs font-bold uppercase tracking-widest ${currentTheme.text} opacity-0 group-hover:opacity-100 transition-opacity`}>
                  Learn More <ArrowRight size={14} />
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section ref={testimonialsRef} className="py-24 px-6 bg-white overflow-hidden relative">
        <div className={`absolute left-0 top-1/2 -translate-y-1/2 w-64 h-64 ${currentTheme.primary} opacity-5 blur-[100px] rounded-full`}></div>
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center space-y-4 mb-20">
            <h2 className="text-4xl font-bold">What Our Patients Say</h2>
            <p className="text-slate-500">Real stories from real smiles we've helped transform.</p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {testimonials.map((t, i) => (
              <div key={i} className="p-10 rounded-[2.5rem] bg-gray-50 border border-gray-100 relative group transition-all hover:bg-white hover:shadow-xl">
                <div className={`absolute -top-5 left-10 w-12 h-12 ${currentTheme.primary} text-white rounded-2xl flex items-center justify-center shadow-lg`}>
                  <Quote size={20} />
                </div>
                <div className="flex gap-1 mb-6">
                  {[...Array(t.stars)].map((_, s) => (
                    <Star key={s} size={16} className="fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <p className="text-slate-600 italic leading-relaxed mb-8">"{t.text}"</p>
                <div className="flex items-center gap-4 border-t border-gray-200 pt-6">
                  <div className={`w-12 h-12 rounded-full ${currentTheme.light} flex items-center justify-center text-xl font-bold ${currentTheme.text}`}>
                    {t.name.charAt(0)}
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-800">{t.name}</h4>
                    <p className="text-xs text-slate-400 uppercase tracking-widest">{t.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* AI Content Generation Feature */}
      <section className="py-20 px-6 bg-slate-900 text-white overflow-hidden relative">
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-sky-500/10 rounded-full blur-[120px] -mr-96 -mt-96"></div>
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-6">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 text-sky-400 font-bold text-xs uppercase">
                <RefreshCcw size={14} className={isGenerating ? 'animate-spin' : ''} />
                Smart Template System
              </div>
              <h2 className="text-4xl lg:text-5xl font-bold leading-tight">
                Instantly Personalize Your Clinic Profile with AI
              </h2>
              <p className="text-slate-400 text-lg">
                Enter your clinic details and let our Gemini-powered engine generate unique, SEO-optimized content. No more duplicate penalty from Google.
              </p>
              
              <div className="space-y-4 pt-4">
                <div className="flex flex-col gap-4">
                  <input 
                    type="text" 
                    placeholder="Clinic Name..." 
                    value={clinic.name}
                    onChange={(e) => setClinic({...clinic, name: e.target.value})}
                    className="bg-white/5 border border-white/10 p-4 rounded-2xl focus:outline-none focus:ring-2 focus:ring-sky-500 transition-all"
                  />
                  <input 
                    type="text" 
                    placeholder="Location..." 
                    value={clinic.location}
                    onChange={(e) => setClinic({...clinic, location: e.target.value})}
                    className="bg-white/5 border border-white/10 p-4 rounded-2xl focus:outline-none focus:ring-2 focus:ring-sky-500 transition-all"
                  />
                </div>
                <button 
                  onClick={handleAIRebrand}
                  disabled={isGenerating}
                  className="w-full bg-sky-500 hover:bg-sky-400 disabled:opacity-50 py-4 rounded-2xl font-bold flex items-center justify-center gap-3 transition-all"
                >
                  {isGenerating ? (
                    <>
                      <RefreshCcw className="animate-spin" />
                      Rebranding Clinic...
                    </>
                  ) : (
                    <>
                      <RefreshCcw />
                      Personalize with Gemini AI
                    </>
                  )}
                </button>
              </div>
            </div>
            
            <div className="bg-white/5 border border-white/10 rounded-[2.5rem] p-8 space-y-6">
              <div className="flex items-center gap-4 border-b border-white/10 pb-6">
                <div className="w-12 h-12 bg-sky-500 rounded-xl flex items-center justify-center">
                  <CheckCircle2 />
                </div>
                <div>
                  <div className="text-sm text-slate-400">Content Quality Score</div>
                  <div className="text-xl font-bold">98% SEO Optimized</div>
                </div>
              </div>
              <div className="space-y-4">
                <div className="p-4 bg-white/5 rounded-xl border border-white/5">
                  <div className="text-xs uppercase text-sky-400 font-bold mb-1">Generated About Us</div>
                  <div className="text-sm italic text-slate-300">"{clinic.about}"</div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                   {dynamicServices.slice(0, 4).map((s, i) => (
                      <div key={i} className="p-3 bg-white/5 rounded-xl border border-white/5 text-xs text-slate-400">
                        • {s.title}
                      </div>
                   ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Appointment Form */}
      <section ref={bookingRef} className="py-24 px-6 bg-slate-50">
        <div className="max-w-4xl mx-auto bg-white rounded-[3rem] p-10 lg:p-16 shadow-2xl shadow-gray-200 border border-gray-100">
          <div className="text-center space-y-4 mb-12">
            <h2 className="text-4xl font-bold tracking-tight">Book Your Visit Now</h2>
            <p className="text-slate-500">Fill out the form below and our care team will contact you within 30 minutes.</p>
          </div>

          <form className="grid sm:grid-cols-2 gap-6" onSubmit={(e) => e.preventDefault()}>
            <div className="space-y-2">
              <label className="text-sm font-bold text-slate-700 ml-1">Full Name</label>
              <input type="text" placeholder="John Doe" className="w-full bg-gray-50 border border-gray-100 p-4 rounded-2xl focus:outline-none focus:ring-2 ring-sky-100 transition-all" />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-bold text-slate-700 ml-1">Phone Number</label>
              <input type="tel" placeholder="+1 (555) 000-0000" className="w-full bg-gray-50 border border-gray-100 p-4 rounded-2xl focus:outline-none focus:ring-2 ring-sky-100 transition-all" />
            </div>
            <div className="sm:col-span-2 space-y-2">
              <label className="text-sm font-bold text-slate-700 ml-1">Service Interested In</label>
              <select className="w-full bg-gray-50 border border-gray-100 p-4 rounded-2xl focus:outline-none focus:ring-2 ring-sky-100 transition-all appearance-none">
                <option>Select a Service</option>
                {dynamicServices.map((s, i) => <option key={i}>{s.title}</option>)}
              </select>
            </div>
            <div className="sm:col-span-2 space-y-2">
              <label className="text-sm font-bold text-slate-700 ml-1">Preferred Date</label>
              <input type="date" className="w-full bg-gray-50 border border-gray-100 p-4 rounded-2xl focus:outline-none focus:ring-2 ring-sky-100 transition-all" />
            </div>
            <div className="sm:col-span-2 pt-4">
              <button 
                type="submit"
                className={`${currentTheme.btn} w-full py-5 rounded-3xl font-bold text-lg shadow-xl hover:scale-[1.02] transition-all`}>
                Book My Free Consultation
              </button>
            </div>
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-100 pt-20 pb-12 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
            <div className="space-y-6">
              <div className="flex items-center gap-2">
                <div className={`p-2 rounded-xl ${currentTheme.primary} text-white`}>
                  <Stethoscope size={20} />
                </div>
                <span className="text-xl font-bold">{clinic.name}</span>
              </div>
              <p className="text-slate-500 text-sm leading-relaxed">
                Elevating the dental experience through innovation and empathy. We care for your smile like it's our own.
              </p>
            </div>

            <div className="space-y-6">
              <h4 className="font-bold">Contact</h4>
              <div className="space-y-4">
                <div className="flex items-start gap-3 text-sm text-slate-500">
                  <MapPin size={18} className={currentTheme.text} />
                  {clinic.location}
                </div>
                <div className="flex items-center gap-3 text-sm text-slate-500">
                  <Phone size={18} className={currentTheme.text} />
                  {clinic.phone}
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <h4 className="font-bold">Hours</h4>
              <div className="space-y-2 text-sm text-slate-500">
                <div className="flex justify-between">
                  <span>Mon - Fri</span>
                  <span className="font-semibold text-slate-800">9:00 AM - 6:00 PM</span>
                </div>
                <div className="flex justify-between">
                  <span>Saturday</span>
                  <span className="font-semibold text-slate-800">10:00 AM - 4:00 PM</span>
                </div>
                <div className="flex justify-between">
                  <span>Sunday</span>
                  <span className="text-red-400">Closed</span>
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <h4 className="font-bold">Newsletter</h4>
              <p className="text-sm text-slate-500">Get oral health tips and exclusive offers.</p>
              <div className="flex gap-2">
                <input type="email" placeholder="Email..." className="bg-gray-100 p-3 rounded-xl flex-1 text-sm outline-none focus:ring-1 ring-sky-300" />
                <button className={`p-3 rounded-xl ${currentTheme.primary} text-white`}>
                  <ChevronRight size={18} />
                </button>
              </div>
            </div>
          </div>

          <div className="pt-8 border-t border-gray-100 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-xs text-slate-400">
              © {new Date().getFullYear()} {clinic.name}. All rights reserved. Built with ZenAI.
            </p>
            <div className="flex gap-6 text-xs text-slate-400">
              <button onClick={() => scrollTo(aboutRef)} className="hover:text-slate-600">About Us</button>
              <button onClick={() => scrollTo(servicesRef)} className="hover:text-slate-600">Services</button>
              <button onClick={() => scrollTo(testimonialsRef)} className="hover:text-slate-600">Testimonials</button>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
