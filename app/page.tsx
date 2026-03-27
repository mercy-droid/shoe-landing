/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

 "use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Menu, 
  X, 
  ChevronRight, 
  CheckCircle2, 
  Sparkles, 
  ShieldCheck, 
  Clock, 
  Phone, 
  ArrowRight,
  Droplets,
  Wrench,
  ShoppingBag,
  MessageSquare
} from "lucide-react";

// --- Components ---

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "HOME", href: "#home" },
    { name: "ABOUT", href: "#about" },
    { name: "SERVICES", href: "#services" },
    { name: "BLOG", href: "#blog" },
    { name: "CONTACT", href: "#contact" },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 backdrop-blur-xl ${
        isScrolled
          ? "bg-black/55 border-b border-white/10 py-3"
          : "bg-black/35 border-b border-white/0 py-4"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="text-xl md:text-2xl font-extrabold tracking-[0.28em] text-white">
            LUMINA CARE
          </span>
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href} 
              className="text-sm font-medium text-white/70 hover:text-white transition-colors"
            >
              {link.name}
            </a>
          ))}
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden text-white/90" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
          {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 right-0 bg-black/70 backdrop-blur-xl shadow-xl border-t border-white/10 p-6 flex flex-col gap-4 md:hidden"
          >
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href} 
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-lg font-medium text-white/80 hover:text-white"
              >
                {link.name}
              </a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => (
  <section
    id="home"
    className="relative pt-24 pb-16 md:pb-24 min-h-[86vh] overflow-hidden bg-white"
  >
    {/* Blurred shoe backdrop */}
    <div className="absolute inset-0 pointer-events-none">
      <img
        src="https://picsum.photos/seed/lumina-care-shoes-dark/1600/900"
        alt="Backdrop"
        className="absolute right-[-12%] top-[-10%] w-[900px] h-[900px] object-cover blur-3xl scale-110 opacity-25"
        referrerPolicy="no-referrer"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-orange-50/60 via-white to-white" />
      <div className="absolute inset-0 bg-[radial-gradient(closest-side,rgba(249,115,22,0.18),transparent)] opacity-70" />
    </div>

    <div className="relative max-w-7xl mx-auto px-6 h-full">
      <div className="h-full grid lg:grid-cols-2 items-start gap-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="w-full max-w-xl"
        >
          <p className="text-slate-500 text-xs font-semibold tracking-[0.28em]">
            PREMIUM RESTORATION STUDIO
          </p>

          <h1 className="mt-6 text-slate-900 text-5xl md:text-7xl font-extrabold leading-[1.02] tracking-tighter">
            Bring Your Sneakers &
            <br />
            <span className="font-serif italic font-extrabold text-slate-900">
              Luxury Bags Back to Life
            </span>
          </h1>

          <p className="mt-6 text-slate-600 text-lg md:text-xl leading-relaxed max-w-xl">
            Expert cleaning, restoration, and repair for high-value fashion items. We treat every piece with the precision it deserves.
          </p>

          <div className="mt-10 flex flex-col sm:flex-row gap-4">
            <a
              href="#contact"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-2xl font-bold text-lg bg-orange-600 text-white border border-orange-600/50 hover:bg-orange-700 transition-all active:scale-[0.99]"
            >
              Request a Service <ChevronRight size={20} />
            </a>
            <a
              href="#pricing"
              className="inline-flex items-center justify-center px-8 py-4 rounded-2xl font-bold text-lg bg-white text-slate-900 border border-slate-200 hover:bg-slate-50 transition-all active:scale-[0.99]"
            >
              View Price List
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.08 }}
          className="w-full"
        >
          <div className="relative rounded-[2.5rem] overflow-hidden border border-slate-200/70 shadow-[0_20px_60px_-25px_rgba(0,0,0,0.35)]">
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
            <img
              src="https://picsum.photos/seed/lumina-care-hero-card/900/760"
              alt="Sneakers preview"
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
            <div className="absolute right-5 top-5 px-3 py-1 rounded-full bg-white/80 backdrop-blur-sm border border-white/60 text-xs font-bold tracking-widest text-orange-700">
              VERIFIED RESTORATION
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  </section>
);

const AboutUs = () => (
  <section id="about" className="py-24 bg-slate-50">
    <div className="max-w-7xl mx-auto px-6">
      <div className="grid md:grid-cols-2 gap-16 items-center">
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-4 pt-12">
            <div className="rounded-3xl overflow-hidden shadow-lg aspect-[4/5]">
              <img src="https://picsum.photos/seed/solefresh-about-1/600/800" alt="Shoe care" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
            </div>
            <div className="bg-orange-600 rounded-3xl p-8 text-white">
              <p className="text-4xl font-bold mb-1">5+</p>
              <p className="text-orange-100 text-sm font-medium">Years of Expertise</p>
            </div>
          </div>
          <div className="space-y-4">
            <div className="bg-white rounded-3xl p-8 shadow-sm border border-slate-100">
              <p className="text-4xl font-bold text-slate-900 mb-1">15k</p>
              <p className="text-slate-500 text-sm font-medium">Shoes Restored</p>
            </div>
            <div className="rounded-3xl overflow-hidden shadow-lg aspect-[4/5]">
              <img src="https://picsum.photos/seed/solefresh-about-2/600/800" alt="Sneakers" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
            </div>
          </div>
        </div>

        <div>
          <span className="text-orange-600 font-bold text-sm tracking-[0.2em] mb-4 block">Our Story</span>
          <h2 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-6 leading-tight">
            Reviving Your Footwear with Passion & Precision
          </h2>
          <p className="text-lg text-slate-600 mb-8 leading-relaxed">
            Founded by sneaker enthusiasts, Lumia Care was born out of a simple need: professional care for the shoes we love. We combine traditional techniques with modern technology to deliver results that exceed expectations.
          </p>
          
          <div className="space-y-4 mb-10">
            {[
              "Eco-friendly cleaning solutions",
              "Expert restoration for luxury brands",
              "100% Satisfaction guarantee",
              "Convenient pickup & delivery"
            ].map((item) => (
              <div key={item} className="flex items-center gap-3">
                <div className="w-6 h-6 bg-orange-100 text-orange-600 rounded-full flex items-center justify-center flex-shrink-0">
                  <CheckCircle2 size={14} />
                </div>
                <span className="font-semibold text-slate-700">{item}</span>
              </div>
            ))}
          </div>

          <button className="text-orange-600 font-bold flex items-center gap-2 hover:gap-3 transition-all group">
            Learn more about our process <ArrowRight size={20} />
          </button>
        </div>
      </div>
    </div>
  </section>
);

const Services = () => {
  const services = [
    {
      title: "Shoe Cleaning",
      desc: "Deep cleaning for all materials including suede, leather, and mesh. Removes dirt, stains, and odors.",
      icon: <Droplets className="text-orange-600" size={32} />,
      color: "bg-orange-50"
    },
    {
      title: "Shoe Restoration",
      desc: "Repainting, sole un-yellowing, and structural repairs to bring your old favorites back to life.",
      icon: <Wrench className="text-orange-700" size={32} />,
      color: "bg-orange-50"
    },
    {
      title: "Bag Cleaning & Repair",
      desc: "Specialized care for luxury handbags and backpacks. Leather conditioning and hardware polishing.",
      icon: <ShoppingBag className="text-orange-700" size={32} />,
      color: "bg-orange-50"
    }
  ];

  return (
    <section id="services" className="py-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="max-w-2xl mb-16">
          <span className="text-orange-600 font-bold text-sm tracking-[0.2em] mb-4 block">What We Do</span>
          <h2 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-6">Premium Care Services</h2>
          <p className="text-slate-600">From basic refreshes to complete restorations, we offer a range of services tailored to your needs.</p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {services.map((service, idx) => (
            <motion.div 
              key={idx}
              whileHover={{ y: -10 }}
              className={`bg-white p-10 rounded-[2rem] border border-slate-200/60 shadow-[0_20px_40px_-15px_rgba(0,0,0,0.05)] hover:shadow-[0_26px_60px_-20px_rgba(0,0,0,0.06)] transition-all duration-300 ${idx === 2 ? "md:col-span-2" : ""}`}
            >
              <div className={`w-16 h-16 ${service.color} rounded-2xl flex items-center justify-center mb-8`}>
                {service.icon}
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-4">{service.title}</h3>
              <p className="text-slate-600 leading-relaxed mb-8">{service.desc}</p>
              <button className="text-slate-900 font-bold flex items-center gap-2 group active:scale-[0.98] transition-transform">
                Service Details <ChevronRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const BeforeAfter = () => {
  const cases = [
    {
      title: "Luxury Suede Refresh",
      before: "https://picsum.photos/seed/solefresh-before-1/600/600",
      after: "https://picsum.photos/seed/solefresh-after-1/600/600",
    },
    {
      title: "Sole Un-yellowing",
      before: "https://picsum.photos/seed/solefresh-before-2/600/600",
      after: "https://picsum.photos/seed/solefresh-after-2/600/600",
    }
  ];

  return (
    <section id="before-after" className="py-24 bg-slate-900 text-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="max-w-2xl">
            <span className="text-orange-400 font-bold text-sm tracking-[0.2em] mb-4 block">Results</span>
            <h2 className="text-4xl md:text-5xl font-extrabold mb-6">Real Transformations</h2>
            <p className="text-slate-400 text-lg">Don&apos;t just take our word for it. See the magic of our restoration process in action.</p>
          </div>
          <button className="bg-orange-600 text-white px-8 py-4 rounded-2xl font-bold hover:bg-orange-700 transition-all">
            View Gallery
          </button>
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          {cases.map((item, idx) => (
            <div key={idx} className="space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <div className="relative group">
                  <div className="absolute top-4 left-4 bg-black/50 backdrop-blur-md text-white text-[10px] font-bold px-2 py-1 rounded tracking-widest z-10">Before</div>
                  <div className="rounded-3xl overflow-hidden aspect-square">
                    <img src={item.before} alt="Before" className="w-full h-full object-cover grayscale-[0.5]" referrerPolicy="no-referrer" />
                  </div>
                </div>
                <div className="relative group">
                  <div className="absolute top-4 left-4 bg-orange-600 text-white text-[10px] font-bold px-2 py-1 rounded tracking-widest z-10">After</div>
                  <div className="rounded-3xl overflow-hidden aspect-square shadow-[0_0_40px_rgba(249,115,22,0.2)]">
                    <img src={item.after} alt="After" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                  </div>
                </div>
              </div>
              <h3 className="text-xl font-bold text-center">{item.title}</h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Pricing = () => {
  const plans = [
    {
      name: "Standard Clean",
      price: "$25",
      features: ["Surface cleaning", "Midsole cleaning", "Lace cleaning", "Deodorizing"],
      recommended: false
    },
    {
      name: "Deep Clean",
      price: "$45",
      features: ["Standard Clean features", "Undersole cleaning", "Deep stain removal", "Conditioning", "Express 48h"],
      recommended: true
    },
    {
      name: "Full Restore",
      price: "$85",
      features: ["Deep Clean features", "Repainting", "Sole un-yellowing", "Minor repairs", "Premium packaging"],
      recommended: false
    }
  ];

  return (
    <section id="pricing" className="py-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-orange-600 font-bold text-sm tracking-[0.2em] mb-4 block">Pricing</span>
          <h2 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-6">Simple, Transparent Rates</h2>
          <p className="text-slate-600">Choose the level of care your shoes need. No hidden fees, just pure freshness.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {plans.map((plan, idx) => (
            <div 
              key={idx} 
              className={`relative p-10 rounded-[2.5rem] border ${plan.recommended ? "border-orange-600 bg-orange-50/30 shadow-2xl shadow-orange-100" : "border-slate-100 bg-white shadow-sm"} transition-all`}
            >
              {plan.recommended && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-orange-600 text-white text-[10px] font-bold px-4 py-1.5 rounded-full tracking-widest">
                  Most Popular
                </div>
              )}
              <h3 className="text-xl font-bold text-slate-900 mb-2">{plan.name}</h3>
              <div className="flex items-baseline gap-1 mb-8">
                <span className="text-4xl font-extrabold text-slate-900">{plan.price}</span>
                <span className="text-slate-500 font-medium">/ pair</span>
              </div>
              <ul className="space-y-4 mb-10">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-center gap-3 text-slate-600 font-medium">
                    <CheckCircle2 size={18} className="text-orange-600 flex-shrink-0" />
                    {f}
                  </li>
                ))}
              </ul>
              <button className={`w-full py-4 rounded-2xl font-bold transition-all ${plan.recommended ? "bg-orange-600 text-white hover:bg-orange-700 shadow-lg shadow-orange-200" : "bg-slate-900 text-white hover:bg-slate-800"}`}>
                Select Plan
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Blog = () => {
  const posts = [
    {
      title: "How to Keep Your White Sneakers White",
      desc: "Essential tips and tricks for maintaining that factory-fresh look every day.",
      image: "https://picsum.photos/seed/solefresh-blog-1/600/450",
      category: "Maintenance"
    },
    {
      title: "The Ultimate Guide to Suede Care",
      desc: "Suede is delicate. Learn how to clean it without damaging the texture.",
      image: "https://picsum.photos/seed/solefresh-blog-2/600/450",
      category: "Tutorial"
    },
    {
      title: "Why Professional Cleaning Matters",
      desc: "The science behind professional shoe restoration and why DIY can be risky.",
      image: "https://picsum.photos/seed/solefresh-blog-3/600/450",
      category: "Insights"
    }
  ];

  return (
    <section id="blog" className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="max-w-2xl">
          <span className="text-orange-600 font-bold text-sm tracking-[0.2em] mb-4 block">Shoe Care Tips</span>
            <h2 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-6">From Our Blog</h2>
            <p className="text-slate-600 text-lg">Expert advice on how to keep your footwear collection in top condition.</p>
          </div>
        <button className="text-orange-600 font-bold flex items-center gap-2 hover:gap-3 transition-all">
            Read All Articles <ArrowRight size={20} />
          </button>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {posts.map((post, idx) => (
            <motion.div 
              key={idx}
              whileHover={{ y: -5 }}
              className={`bg-white rounded-[2rem] overflow-hidden border border-slate-200/60 shadow-[0_20px_40px_-15px_rgba(0,0,0,0.05)] group cursor-pointer ${idx === 2 ? "md:col-span-2" : ""}`}
            >
              <div className="h-56 overflow-hidden">
                <img src={post.image} alt={post.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" referrerPolicy="no-referrer" />
              </div>
              <div className="p-8">
                <span className="text-orange-600 text-[10px] font-bold tracking-widest mb-3 block">{post.category}</span>
                <h3 className="text-xl font-bold text-slate-900 mb-3 group-hover:text-orange-600 transition-colors">{post.title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed mb-6">{post.desc}</p>
                <div className="flex items-center gap-2 text-slate-900 font-bold text-sm">
                  Read More <ChevronRight size={16} />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Contact = () => (
  <section id="contact" className="py-24">
    <div className="max-w-7xl mx-auto px-6">
      <div className="bg-orange-600 rounded-[3rem] p-8 md:p-16 text-white grid md:grid-cols-2 gap-16 items-center shadow-2xl shadow-orange-200">
        <div>
          <h2 className="text-4xl md:text-5xl font-extrabold mb-6 leading-tight">Ready to Refresh Your Collection?</h2>
          <p className="text-orange-100 text-lg mb-10">Fill out the form and we&apos;ll get back to you within 2 hours. We&apos;re ready to bring your shoes back to life.</p>
          
          <div className="space-y-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center">
                <Phone size={24} />
              </div>
              <div>
                <p className="text-orange-200 text-xs font-bold tracking-wider">Call Us Directly</p>
                <p className="text-xl font-bold">+1 (312) 847-1928</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center">
                <MessageSquare size={24} />
              </div>
              <div>
                <p className="text-orange-200 text-xs font-bold tracking-wider">Chat with us</p>
                <p className="text-xl font-bold">Available on Zalo & WhatsApp</p>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-[2rem] p-8 md:p-10 text-slate-900 shadow-xl">
          <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
            <div>
              <label className="block text-sm font-bold text-slate-700 mb-2">Full Name</label>
              <input type="text" placeholder="Minh Nguyen" className="w-full px-5 py-4 bg-slate-50 border border-slate-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 transition-all" />
            </div>
            <div>
              <label className="block text-sm font-bold text-slate-700 mb-2">Phone Number</label>
              <input type="tel" placeholder="+1 (415) 555-0198" className="w-full px-5 py-4 bg-slate-50 border border-slate-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 transition-all" />
            </div>
            <div>
              <label className="block text-sm font-bold text-slate-700 mb-2">Service Type</label>
              <select className="w-full px-5 py-4 bg-slate-50 border border-slate-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 transition-all appearance-none">
                <option>Shoe Cleaning</option>
                <option>Shoe Restoration</option>
                <option>Bag Cleaning</option>
                <option>Other</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-bold text-slate-700 mb-2">Note (Optional)</label>
              <textarea placeholder="Tell us about your shoes..." className="w-full px-5 py-4 bg-slate-50 border border-slate-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 transition-all h-24 resize-none"></textarea>
            </div>
            <button className="w-full bg-orange-600 text-white py-5 rounded-2xl font-bold text-lg hover:bg-orange-700 active:scale-[0.99] transition-all shadow-lg shadow-orange-100">
              Request a Call
            </button>
            <p className="text-center text-slate-400 text-xs font-medium">
              We will contact you via Zalo within 2 hours.
            </p>
          </form>
        </div>
      </div>
    </div>
  </section>
);

const Footer = () => (
  <footer className="bg-slate-50 pt-24 pb-12 border-t border-slate-100">
    <div className="max-w-7xl mx-auto px-6">
      <div className="grid md:grid-cols-4 gap-12 mb-16">
        <div className="col-span-1 md:col-span-1">
          <div className="flex items-center gap-2 mb-6">
            <div className="w-8 h-8 bg-orange-600 rounded-lg flex items-center justify-center text-white">
              <Sparkles size={18} />
            </div>
            <span className="text-xl font-bold tracking-tight text-slate-900">Lumia Care</span>
          </div>
          <p className="text-slate-500 text-sm leading-relaxed mb-8">
            The premium destination for shoe cleaning and restoration. We bring life back to your favorite footwear.
          </p>
          <div className="flex gap-4">
            {[Phone, MessageSquare, X].map((Icon, i) => (
              <a key={i} href="#" className="w-10 h-10 bg-white border border-slate-100 rounded-xl flex items-center justify-center text-slate-400 hover:text-orange-600 hover:border-orange-100 transition-all shadow-sm">
                <Icon size={20} />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h4 className="font-bold text-slate-900 mb-6 tracking-widest text-xs">Quick Links</h4>
          <ul className="space-y-4">
            {["Home", "Services", "Pricing", "Before & After", "Blog", "About Us"].map((link) => (
              <li key={link}>
                <a href="#" className="text-slate-500 hover:text-orange-600 text-sm transition-colors">{link}</a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="font-bold text-slate-900 mb-6 tracking-widest text-xs">Policies</h4>
          <ul className="space-y-4">
            {["Warranty Policy", "Terms of Service", "Privacy Policy", "Refund Policy", "Shipping Info"].map((link) => (
              <li key={link}>
                <a href="#" className="text-slate-500 hover:text-orange-600 text-sm transition-colors">{link}</a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="font-bold text-slate-900 mb-6 tracking-widest text-xs">Contact Info</h4>
          <ul className="space-y-4">
            <li className="flex items-start gap-3">
              <div className="text-orange-600 mt-1"><CheckCircle2 size={16} /></div>
              <span className="text-slate-500 text-sm">123 Fresh Street, Sneaker City, SC 12345</span>
            </li>
            <li className="flex items-start gap-3">
              <div className="text-orange-600 mt-1"><Phone size={16} /></div>
              <span className="text-slate-500 text-sm">+1 (312) 847-1928</span>
            </li>
            <li className="flex items-start gap-3">
              <div className="text-orange-600 mt-1"><ShieldCheck size={16} /></div>
              <span className="text-slate-500 text-sm">support@solefresh.com</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="pt-8 border-t border-slate-200 flex flex-col md:flex-row justify-between items-center gap-4">
        <p className="text-slate-400 text-xs">© 2026 Lumia Care Premium Shoe Care. All rights reserved.</p>
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2 text-slate-400 text-xs">
            <ShieldCheck size={14} className="text-orange-600" />
            Secure Payment
          </div>
          <div className="flex items-center gap-2 text-slate-400 text-xs">
            <Clock size={14} className="text-orange-600" />
            24/7 Support
          </div>
        </div>
      </div>
    </div>
  </footer>
);

// --- Main App ---

export default function App() {
  return (
    <div className="min-h-screen bg-white font-sans selection:bg-orange-100 selection:text-orange-900 scroll-smooth">
      <Navbar />
      
      <main>
        <Hero />
        
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <AboutUs />
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <Services />
        </motion.div>

        <BeforeAfter />

        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <Pricing />
        </motion.div>

        <Blog />

        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <Contact />
        </motion.div>
      </main>

      <Footer />
    </div>
  );
}