"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Zap,
  Target,
  TrendingUp,
  BarChart3,
  ArrowRight,
  CheckCircle2,
  Play,
  Sparkles,
  Shield,
  Globe,
  ChevronDown,
  Menu,
  X,
  ExternalLink,
  Mail,
  Twitter,
  Github,
  MessageCircle,
} from "lucide-react";

// ─── Components ─────────────────────────────────────────────────

function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { label: "Features", href: "#features" },
    { label: "How It Works", href: "#how-it-works" },
    { label: "Pricing", href: "#pricing" },
    { label: "Integrations", href: "#integrations" },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-hookmine-black/80 backdrop-blur-xl border-b border-hookmine-border"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <a href="/" className="flex items-center gap-2 group">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-hookmine-primary to-hookmine-secondary flex items-center justify-center">
              <Zap className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold text-white tracking-tight">
              Hook<span className="text-gradient">Mine</span>
            </span>
          </a>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm text-hookmine-text-secondary hover:text-white transition-colors duration-200"
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* CTA Buttons */}
          <div className="hidden md:flex items-center gap-4">
            <a
              href="#waitlist"
              className="text-sm text-hookmine-text-secondary hover:text-white transition-colors"
            >
              Sign In
            </a>
            <a
              href="#waitlist"
              className="px-4 py-2 text-sm font-medium text-hookmine-black bg-hookmine-primary rounded-lg hover:bg-hookmine-primary/90 transition-all duration-200 glow-primary"
            >
              Get Early Access
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2 text-white"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-hookmine-black/95 backdrop-blur-xl border-b border-hookmine-border"
          >
            <div className="px-4 py-6 space-y-4">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="block text-lg text-hookmine-text-secondary hover:text-white transition-colors"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {link.label}
                </a>
              ))}
              <a
                href="#waitlist"
                className="block w-full text-center px-4 py-3 font-medium text-hookmine-black bg-hookmine-primary rounded-lg"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Get Early Access
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}

function HeroSection() {
  const [email, setEmail] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setIsSubmitted(true);
      setTimeout(() => setIsSubmitted(false), 3000);
      setEmail("");
    }
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-gradient-radial opacity-50" />
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-hookmine-primary/10 rounded-full blur-3xl animate-pulse-slow" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-hookmine-secondary/10 rounded-full blur-3xl animate-pulse-slow" style={{ animationDelay: "2s" }} />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-hookmine-card border border-hookmine-border mb-8"
        >
          <Sparkles className="w-4 h-4 text-hookmine-primary" />
          <span className="text-sm text-hookmine-text-secondary">
            Now in Private Beta — Join 2,000+ creators on the waitlist
          </span>
        </motion.div>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-4xl sm:text-5xl md:text-7xl font-bold tracking-tight mb-6"
        >
          Turn Competitor Content
          <br />
          Into Your{" "}
          <span className="text-gradient">Winning Strategy</span>
        </motion.h1>

        {/* Subheadline */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="max-w-2xl mx-auto text-lg sm:text-xl text-hookmine-text-secondary mb-10"
        >
          HookMine analyzes viral patterns, extracts high-performing hooks, and generates
          actionable scripts for TikTok, YouTube, Instagram, and more.
        </motion.p>

        {/* CTA Form */}
        <motion.form
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          onSubmit={handleSubmit}
          className="max-w-md mx-auto mb-12"
        >
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="flex-1 relative">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-hookmine-text-muted" />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                className="w-full pl-10 pr-4 py-3 bg-hookmine-card border border-hookmine-border rounded-lg text-white placeholder:text-hookmine-text-muted focus:outline-none focus:border-hookmine-primary focus:ring-1 focus:ring-hookmine-primary transition-all"
                required
              />
            </div>
            <button
              type="submit"
              disabled={isSubmitted}
              className="px-6 py-3 font-medium text-hookmine-black bg-hookmine-primary rounded-lg hover:bg-hookmine-primary/90 transition-all duration-200 glow-primary flex items-center justify-center gap-2 disabled:opacity-70"
            >
              {isSubmitted ? (
                <>
                  <CheckCircle2 className="w-5 h-5" />
                  Joined!
                </>
              ) : (
                <>
                  Get Early Access
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </div>
          <p className="mt-3 text-xs text-hookmine-text-muted">
            No credit card required. Free during beta period.
          </p>
        </motion.form>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-3xl mx-auto"
        >
          {[
            { value: "10M+", label: "Videos Analyzed" },
            { value: "50K+", label: "Hooks Extracted" },
            { value: "2,000+", label: "Beta Users" },
            { value: "95%", label: "Accuracy Rate" },
          ].map((stat, i) => (
            <div key={i} className="text-center">
              <div className="text-2xl sm:text-3xl font-bold text-gradient">{stat.value}</div>
              <div className="text-sm text-hookmine-text-muted mt-1">{stat.label}</div>
            </div>
          ))}
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <ChevronDown className="w-6 h-6 text-hookmine-text-muted" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

function FeaturesSection() {
  const features = [
    {
      icon: <Target className="w-6 h-6" />,
      title: "Hook Extraction",
      description:
        "AI automatically identifies and extracts the most engaging hooks from any viral video. Understand what makes viewers stop scrolling.",
      color: "from-hookmine-primary to-hookmine-secondary",
    },
    {
      icon: <BarChart3 className="w-6 h-6" />,
      title: "Viral Pattern Analysis",
      description:
        "Deep analysis of content structure, pacing, emotional triggers, and visual cues that drive engagement across platforms.",
      color: "from-hookmine-secondary to-hookmine-accent",
    },
    {
      icon: <Zap className="w-6 h-6" />,
      title: "Script Generation",
      description:
        "Generate platform-optimized scripts in seconds. TikTok shorts, YouTube intros, Instagram Reels — tailored to each format.",
      color: "from-hookmine-accent to-hookmine-warning",
    },
    {
      icon: <TrendingUp className="w-6 h-6" />,
      title: "Trend Forecasting",
      description:
        "Predict emerging trends before they peak. Our AI monitors cross-platform signals to identify breakout content patterns.",
      color: "from-hookmine-success to-hookmine-primary",
    },
    {
      icon: <Shield className="w-6 h-6" />,
      title: "Competitor Tracking",
      description:
        "Monitor your competitors' content performance in real-time. Get alerts when they publish viral content or shift strategy.",
      color: "from-hookmine-primary to-hookmine-success",
    },
    {
      icon: <Globe className="w-6 h-6" />,
      title: "Multi-Platform",
      description:
        "One platform, all networks. TikTok, YouTube, Instagram, X, LinkedIn — unified intelligence across every channel.",
      color: "from-hookmine-secondary to-hookmine-primary",
    },
  ];

  return (
    <section id="features" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block px-3 py-1 text-xs font-medium text-hookmine-primary bg-hookmine-primary/10 rounded-full mb-4">
              Features
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
              Everything You Need to{" "}
              <span className="text-gradient">Go Viral</span>
            </h2>
            <p className="max-w-2xl mx-auto text-lg text-hookmine-text-secondary">
              From analysis to execution, HookMine provides the complete toolkit for content creators
              and marketing teams.
            </p>
          </motion.div>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="group relative p-6 rounded-2xl bg-hookmine-card border border-hookmine-border hover:border-hookmine-primary/50 transition-all duration-300"
            >
              <div
                className={`w-12 h-12 rounded-xl bg-gradient-to-br ${feature.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}
              >
                <div className="text-white">{feature.icon}</div>
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">{feature.title}</h3>
              <p className="text-hookmine-text-secondary leading-relaxed">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function HowItWorksSection() {
  const steps = [
    {
      number: "01",
      title: "Paste Any URL",
      description:
        "Drop a TikTok, YouTube, or Instagram link. Our AI instantly begins analyzing the content structure.",
    },
    {
      number: "02",
      title: "AI Analysis",
      description:
        "Within seconds, HookMine extracts hooks, identifies patterns, and scores engagement factors.",
    },
    {
      number: "03",
      title: "Get Actionable Scripts",
      description:
        "Receive platform-optimized scripts, hook variations, and a complete content strategy brief.",
    },
  ];

  return (
    <section id="how-it-works" className="py-24 relative bg-hookmine-dark/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block px-3 py-1 text-xs font-medium text-hookmine-secondary bg-hookmine-secondary/10 rounded-full mb-4">
              How It Works
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
              From URL to{" "}
              <span className="text-gradient">Viral Script</span>
              <br />
              in 3 Steps
            </h2>
          </motion.div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {steps.map((step, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              className="relative"
            >
              <div className="text-6xl font-bold text-hookmine-border mb-4">{step.number}</div>
              <h3 className="text-2xl font-semibold text-white mb-3">{step.title}</h3>
              <p className="text-hookmine-text-secondary leading-relaxed">{step.description}</p>
              {i < steps.length - 1 && (
                <div className="hidden md:block absolute top-8 right-0 translate-x-1/2">
                  <ArrowRight className="w-6 h-6 text-hookmine-primary" />
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function PricingSection() {
  const plans = [
    {
      name: "Starter",
      price: "$0",
      period: "Free during beta",
      description: "Perfect for individual creators exploring AI-powered content analysis.",
      features: [
        "50 videos/month analysis",
        "TikTok & YouTube support",
        "Basic hook extraction",
        "7-day trend history",
        "Community support",
      ],
      cta: "Join Waitlist",
      popular: false,
    },
    {
      name: "Pro",
      price: "$49",
      period: "/month",
      description: "For serious creators and small teams scaling their content output.",
      features: [
        "500 videos/month analysis",
        "All platforms supported",
        "Advanced hook extraction",
        "30-day trend history",
        "Competitor tracking (5)",
        "Script generation",
        "Priority support",
      ],
      cta: "Join Waitlist",
      popular: true,
    },
    {
      name: "Enterprise",
      price: "Custom",
      period: "",
      description: "For agencies and brands managing multiple accounts and teams.",
      features: [
        "Unlimited video analysis",
        "All platforms + API access",
        "Custom AI model training",
        "Real-time trend alerts",
        "Unlimited competitor tracking",
        "Team collaboration",
        "Dedicated account manager",
        "SLA guarantee",
      ],
      cta: "Contact Sales",
      popular: false,
    },
  ];

  return (
    <section id="pricing" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block px-3 py-1 text-xs font-medium text-hookmine-accent bg-hookmine-accent/10 rounded-full mb-4">
              Pricing
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
              Simple, Transparent{" "}
              <span className="text-gradient">Pricing</span>
            </h2>
            <p className="max-w-2xl mx-auto text-lg text-hookmine-text-secondary">
              Start free, scale as you grow. No hidden fees, cancel anytime.
            </p>
          </motion.div>
        </div>

        <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
          {plans.map((plan, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className={`relative p-6 lg:p-8 rounded-2xl border transition-all duration-300 ${
                plan.popular
                  ? "bg-hookmine-card border-hookmine-primary/50 glow-primary"
                  : "bg-hookmine-card/50 border-hookmine-border hover:border-hookmine-primary/30"
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 text-xs font-medium text-hookmine-black bg-hookmine-primary rounded-full">
                  Most Popular
                </div>
              )}

              <div className="mb-6">
                <h3 className="text-xl font-semibold text-white mb-2">{plan.name}</h3>
                <div className="flex items-baseline gap-1">
                  <span className="text-4xl font-bold text-white">{plan.price}</span>
                  <span className="text-hookmine-text-muted">{plan.period}</span>
                </div>
                <p className="mt-2 text-sm text-hookmine-text-secondary">{plan.description}</p>
              </div>

              <ul className="space-y-3 mb-8">
                {plan.features.map((feature, fi) => (
                  <li key={fi} className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-hookmine-success shrink-0 mt-0.5" />
                    <span className="text-sm text-hookmine-text-secondary">{feature}</span>
                  </li>
                ))}
              </ul>

              <a
                href="#waitlist"
                className={`block w-full text-center py-3 rounded-lg font-medium transition-all duration-200 ${
                  plan.popular
                    ? "text-hookmine-black bg-hookmine-primary hover:bg-hookmine-primary/90"
                    : "text-white bg-hookmine-border/50 hover:bg-hookmine-border border border-hookmine-border"
                }`}
              >
                {plan.cta}
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function IntegrationsSection() {
  const platforms = [
    { name: "TikTok", icon: "🎵" },
    { name: "YouTube", icon: "▶️" },
    { name: "Instagram", icon: "📸" },
    { name: "X / Twitter", icon: "𝕏" },
    { name: "LinkedIn", icon: "💼" },
    { name: "Facebook", icon: "f" },
    { name: "Reddit", icon: "🤖" },
    { name: "Pinterest", icon: "📌" },
  ];

  return (
    <section id="integrations" className="py-24 relative bg-hookmine-dark/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block px-3 py-1 text-xs font-medium text-hookmine-success bg-hookmine-success/10 rounded-full mb-4">
              Integrations
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
              Works With{" "}
              <span className="text-gradient">Every Platform</span>
            </h2>
            <p className="max-w-2xl mx-auto text-lg text-hookmine-text-secondary">
              One intelligence layer for all your social channels. No more switching between tools.
            </p>
          </motion.div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {platforms.map((platform, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
              className="flex items-center justify-center gap-3 p-4 rounded-xl bg-hookmine-card border border-hookmine-border hover:border-hookmine-primary/30 transition-all duration-300"
            >
              <span className="text-2xl">{platform.icon}</span>
              <span className="font-medium text-white">{platform.name}</span>
            </motion.div>
          ))}
        </div>

        {/* API Note */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-12 text-center"
        >
          <div className="inline-flex items-center gap-2 px-4 py-3 rounded-xl bg-hookmine-card border border-hookmine-border">
            <code className="text-sm text-hookmine-primary font-mono">REST API</code>
            <span className="text-sm text-hookmine-text-secondary">
              coming soon — integrate HookMine into your existing workflow
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function WaitlistSection() {
  const [email, setEmail] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setIsSubmitted(true);
      setTimeout(() => setIsSubmitted(false), 3000);
      setEmail("");
    }
  };

  return (
    <section id="waitlist" className="py-24 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-hookmine-primary/5 to-transparent" />
      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
            Ready to{" "}
            <span className="text-gradient">Mine Your Next Hook</span>?
          </h2>
          <p className="text-lg text-hookmine-text-secondary mb-8 max-w-2xl mx-auto">
            Join 2,000+ creators and marketers already using HookMine to decode viral content
            patterns. Free during beta.
          </p>

          <form onSubmit={handleSubmit} className="max-w-md mx-auto">
            <div className="flex flex-col sm:flex-row gap-3">
              <div className="flex-1 relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-hookmine-text-muted" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  className="w-full pl-10 pr-4 py-3 bg-hookmine-card border border-hookmine-border rounded-lg text-white placeholder:text-hookmine-text-muted focus:outline-none focus:border-hookmine-primary focus:ring-1 focus:ring-hookmine-primary transition-all"
                  required
                />
              </div>
              <button
                type="submit"
                disabled={isSubmitted}
                className="px-6 py-3 font-medium text-hookmine-black bg-hookmine-primary rounded-lg hover:bg-hookmine-primary/90 transition-all duration-200 glow-primary flex items-center justify-center gap-2 disabled:opacity-70"
              >
                {isSubmitted ? (
                  <>
                    <CheckCircle2 className="w-5 h-5" />
                    You're on the list!
                  </>
                ) : (
                  <>
                    Join Waitlist
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </div>
          </form>

          <p className="mt-4 text-sm text-hookmine-text-muted">
            We respect your privacy. No spam, unsubscribe anytime.
          </p>
        </motion.div>
      </div>
    </section>
  );
}

function Footer() {
  const links = {
    Product: ["Features", "Pricing", "Integrations", "Changelog", "Roadmap"],
    Company: ["About", "Blog", "Careers", "Press Kit"],
    Resources: ["Documentation", "API Reference", "Community", "Templates"],
    Legal: ["Privacy Policy", "Terms of Service", "Cookie Policy"],
  };

  return (
    <footer className="py-16 border-t border-hookmine-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-8 mb-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <a href="/" className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-hookmine-primary to-hookmine-secondary flex items-center justify-center">
                <Zap className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold text-white">
                Hook<span className="text-gradient">Mine</span>
              </span>
            </a>
            <p className="text-sm text-hookmine-text-secondary max-w-sm mb-6">
              AI-powered intelligence platform that transforms competitor content into your winning
              content strategy.
            </p>
            <div className="flex items-center gap-4">
              <a href="#" className="text-hookmine-text-muted hover:text-white transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="text-hookmine-text-muted hover:text-white transition-colors">
                <Github className="w-5 h-5" />
              </a>
              <a href="#" className="text-hookmine-text-muted hover:text-white transition-colors">
                <MessageCircle className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Links */}
          {Object.entries(links).map(([category, items]) => (
            <div key={category}>
              <h4 className="text-sm font-semibold text-white mb-4">{category}</h4>
              <ul className="space-y-2">
                {items.map((item) => (
                  <li key={item}>
                    <a
                      href="#"
                      className="text-sm text-hookmine-text-secondary hover:text-white transition-colors"
                    >
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom */}
        <div className="pt-8 border-t border-hookmine-border flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-hookmine-text-muted">
            © 2026 HookMine. All rights reserved.
          </p>
          <div className="flex items-center gap-2 text-sm text-hookmine-text-muted">
            <span>Made with</span>
            <Sparkles className="w-4 h-4 text-hookmine-primary" />
            <span>by the HookMine Team</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

// ─── Main Page ──────────────────────────────────────────────────

export default function HomePage() {
  return (
    <main className="min-h-screen bg-hookmine-black">
      <Navbar />
      <HeroSection />
      <FeaturesSection />
      <HowItWorksSection />
      <PricingSection />
      <IntegrationsSection />
      <WaitlistSection />
      <Footer />
    </main>
  );
}
