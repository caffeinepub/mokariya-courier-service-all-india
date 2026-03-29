import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Link } from "@tanstack/react-router";
import { CheckCircle, Clock, MapPin, Shield, Star, Zap } from "lucide-react";
import { motion } from "motion/react";

const SERVICES = [
  {
    id: "flash",
    badge: "FASTEST",
    badgeColor: "bg-primary text-white",
    title: "Flash Express",
    subtitle: "Same Day Delivery",
    icon: Zap,
    price: "₹299+",
    time: "Within 8 hours",
    coverage: "Metro cities only",
    highlight: true,
    features: [
      "Guaranteed same-day delivery",
      "Priority handling",
      "Real-time GPS tracking",
      "Dedicated agent",
      "Up to 5kg packages",
    ],
  },
  {
    id: "overnight",
    badge: "POPULAR",
    badgeColor: "bg-orange-700 text-white",
    title: "Overnight Express",
    subtitle: "Next Day by 10 AM",
    icon: Clock,
    price: "₹149+",
    time: "Next day 10 AM",
    coverage: "50+ major cities",
    highlight: false,
    features: [
      "Guaranteed next-day delivery",
      "Morning delivery window",
      "SMS & email alerts",
      "Proof of delivery",
      "Up to 20kg packages",
    ],
  },
  {
    id: "priority",
    badge: "BEST VALUE",
    badgeColor: "bg-green-700 text-white",
    title: "Priority Standard",
    subtitle: "2-3 Business Days",
    icon: Star,
    price: "₹79+",
    time: "2-3 business days",
    coverage: "All India (500+ cities)",
    highlight: false,
    features: [
      "Pan-India coverage",
      "Cost-effective rates",
      "Online tracking",
      "Insurance available",
      "No weight limit",
    ],
  },
];

const CITIES = [
  "Mumbai",
  "Delhi",
  "Bangalore",
  "Chennai",
  "Hyderabad",
  "Ahmedabad",
  "Pune",
  "Kolkata",
  "Jaipur",
  "Surat",
  "Lucknow",
  "Nagpur",
  "Indore",
  "Bhopal",
  "Patna",
];

const FAQS = [
  {
    id: "cutoff",
    q: "What is the cutoff time for same-day delivery?",
    a: "For Flash Express same-day delivery, orders must be placed before 12:00 PM. Orders placed after noon will be scheduled for next-day delivery.",
  },
  {
    id: "weekend",
    q: "Is Flash Express available on weekends and holidays?",
    a: "Flash Express is available Monday to Saturday. On Sundays and public holidays, the service may be limited to select cities. Overnight Express operates 7 days a week.",
  },
  {
    id: "pricing",
    q: "How is fast service priced?",
    a: "Pricing depends on package weight, dimensions, and pickup-delivery distance. Our base rates start from ₹79 for Priority Standard, ₹149 for Overnight Express, and ₹299 for Flash Express.",
  },
  {
    id: "delay",
    q: "What happens if my express delivery is delayed?",
    a: "We guarantee our delivery windows. In the rare event of a delay, you'll receive a full refund of the express surcharge and we'll prioritize your shipment.",
  },
  {
    id: "schedule",
    q: "Can I schedule a pick-up time?",
    a: "Yes! After booking, you can schedule your pickup window (morning 8-12 or afternoon 12-6). Our agent will arrive within the chosen window.",
  },
];

export default function FastService() {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero */}
      <section className="hero-saffron indian-pattern relative overflow-hidden">
        <div className="absolute inset-0 bg-[#0A0A0A]/75" />
        <div className="relative container mx-auto px-4 py-20 text-center">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="bg-gradient-to-r from-orange-500 via-pink-500 to-purple-600 bg-clip-text text-transparent text-sm font-bold uppercase tracking-widest block mb-4">
              🇮🇳 PAN-INDIA FAST DELIVERY
            </span>
            <h1 className="text-5xl md:text-6xl font-display font-extrabold text-white mb-4">
              ⚡ Fast <span className="text-primary">Service</span>
            </h1>
            <div className="w-32 h-1 bg-gradient-to-r from-brand-saffron via-brand-gold to-brand-saffron mx-auto mb-5 rounded-full" />
            <p className="text-gray-300 text-xl max-w-2xl mx-auto leading-relaxed">
              When speed matters, we deliver. Same-day, overnight, and express
              delivery services across India.
            </p>
            <div className="flex flex-wrap justify-center gap-4 mt-8">
              <div className="flex items-center gap-2 bg-white/10 backdrop-blur-sm rounded-full px-4 py-2">
                <Zap className="w-4 h-4 text-primary" />
                <span className="text-white text-sm font-medium">
                  Same Day Delivery
                </span>
              </div>
              <div className="flex items-center gap-2 bg-white/10 backdrop-blur-sm rounded-full px-4 py-2">
                <Clock className="w-4 h-4 text-primary" />
                <span className="text-white text-sm font-medium">
                  Next Day 10 AM
                </span>
              </div>
              <div className="flex items-center gap-2 bg-white/10 backdrop-blur-sm rounded-full px-4 py-2">
                <MapPin className="w-4 h-4 text-primary" />
                <span className="text-white text-sm font-medium">
                  500+ Cities
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Service Cards */}
      <section className="container mx-auto px-4 py-16">
        <div className="text-center mb-10">
          <h2 className="text-3xl font-display font-bold text-foreground">
            CHOOSE YOUR <span className="text-primary">SPEED</span>
          </h2>
          <p className="text-muted-foreground mt-2">
            Flexible delivery options for every need and budget
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {SERVICES.map((svc, i) => (
            <motion.div
              key={svc.id}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className={`relative bg-[#0A0A0A] rounded-2xl p-6 flex flex-col border-2 transition-all hover:shadow-card-hover ${
                svc.highlight
                  ? "border-primary"
                  : "border-orange-900/40 hover:border-primary/60"
              }`}
              data-ocid="fast-service.card"
            >
              {svc.highlight && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                  <span className="bg-primary text-white text-xs font-bold px-3 py-1 rounded-full">
                    ⭐ RECOMMENDED
                  </span>
                </div>
              )}
              <div className="flex items-start justify-between mb-4">
                <div className="w-12 h-12 rounded-xl bg-primary/15 flex items-center justify-center">
                  <svc.icon className="w-6 h-6 text-primary" />
                </div>
                <Badge className={`text-xs font-bold ${svc.badgeColor}`}>
                  {svc.badge}
                </Badge>
              </div>
              <h3 className="text-xl font-display font-bold text-white">
                {svc.title}
              </h3>
              <p className="text-primary font-medium text-sm mb-1">
                {svc.subtitle}
              </p>
              <div className="text-3xl font-extrabold text-white mb-1">
                {svc.price}
              </div>
              <p className="text-gray-500 text-xs mb-4">
                Starting price per shipment
              </p>

              <div className="flex items-center gap-2 text-sm text-gray-300 mb-1">
                <Clock className="w-3.5 h-3.5 text-primary" />
                {svc.time}
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-300 mb-5">
                <MapPin className="w-3.5 h-3.5 text-primary" />
                {svc.coverage}
              </div>

              <ul className="space-y-2 mb-6 flex-1">
                {svc.features.map((f) => (
                  <li
                    key={f}
                    className="flex items-center gap-2 text-sm text-gray-400"
                  >
                    <CheckCircle className="w-3.5 h-3.5 text-green-500 flex-shrink-0" />
                    {f}
                  </li>
                ))}
              </ul>

              <Link to="/booking">
                <Button
                  className={`w-full font-bold ${
                    svc.highlight
                      ? "bg-primary text-white hover:bg-brand-orange-hover"
                      : "bg-white/10 text-white hover:bg-primary"
                  }`}
                  data-ocid="fast-service.primary_button"
                >
                  Book {svc.title}
                </Button>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Coverage */}
      <section className="bg-[#0A0A0A] py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-display font-bold text-white">
              COVERAGE <span className="text-primary">MAP</span>
            </h2>
            <p className="text-gray-400 mt-2">
              Major cities with fast delivery service
            </p>
          </div>
          <div className="flex flex-wrap justify-center gap-3 max-w-3xl mx-auto">
            {CITIES.map((city) => (
              <div
                key={city}
                className="flex items-center gap-1.5 bg-white/5 border border-orange-900/30 rounded-full px-4 py-2 hover:border-primary/60 transition-colors"
              >
                <MapPin className="w-3 h-3 text-primary" />
                <span className="text-white text-sm font-medium">{city}</span>
              </div>
            ))}
          </div>
          <p className="text-center text-gray-500 text-sm mt-6">
            + 500 more cities across all 28 states and union territories
          </p>
        </div>
      </section>

      {/* Guarantees */}
      <section className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              icon: Zap,
              title: "Speed Guarantee",
              desc: "If we miss the delivery window, you get a full surcharge refund — no questions asked.",
            },
            {
              icon: Shield,
              title: "Package Safety",
              desc: "All fast-service shipments are insured up to ₹5,000. Declare higher value at booking.",
            },
            {
              icon: CheckCircle,
              title: "Live Tracking",
              desc: "Track your shipment in real-time. Know exactly where your package is at all times.",
            },
          ].map((g) => (
            <div
              key={g.title}
              className="flex gap-4 p-5 rounded-xl border border-border bg-card"
            >
              <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                <g.icon className="w-5 h-5 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold text-foreground">{g.title}</h3>
                <p className="text-muted-foreground text-sm mt-1 leading-relaxed">
                  {g.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-muted/40 py-16">
        <div className="container mx-auto px-4 max-w-2xl">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-display font-bold text-foreground">
              FAST SERVICE <span className="text-primary">FAQ</span>
            </h2>
          </div>
          <Accordion type="single" collapsible className="space-y-2">
            {FAQS.map((faq) => (
              <AccordionItem
                key={faq.id}
                value={faq.id}
                className="bg-card border border-border rounded-xl overflow-hidden"
                data-ocid="fast-service.panel"
              >
                <AccordionTrigger className="px-5 py-4 text-left font-medium hover:text-primary hover:no-underline">
                  {faq.q}
                </AccordionTrigger>
                <AccordionContent className="px-5 pb-4 text-muted-foreground leading-relaxed">
                  {faq.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-gradient-to-r from-[#0A0A0A] via-orange-950 to-[#0A0A0A] py-16">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-display font-extrabold text-white mb-4">
            Ready to Ship <span className="text-primary">Fast?</span>
          </h2>
          <p className="text-gray-400 mb-8 text-lg">
            Book your express delivery now — same-day pickup available
          </p>
          <Link to="/booking">
            <Button
              size="lg"
              className="bg-primary text-white hover:bg-brand-orange-hover font-bold text-lg px-10 py-6"
              data-ocid="fast-service.primary_button"
            >
              ⚡ Book Fast Delivery Now
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
