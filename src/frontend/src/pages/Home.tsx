import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Link, useNavigate } from "@tanstack/react-router";
import {
  ArrowRight,
  CheckCircle,
  Headphones,
  MapPin,
  Package,
  Search,
  ShoppingCart,
  Star,
  Zap,
} from "lucide-react";
import { motion } from "motion/react";
import { useEffect, useRef, useState } from "react";

const services = [
  {
    icon: Zap,
    title: "Express Delivery",
    description:
      "Same-day and next-day delivery options for your most urgent shipments. Guaranteed speed with real-time tracking.",
    headerClass: "gradient-saffron",
    iconColor: "text-white",
  },
  {
    icon: Package,
    title: "Freight & Cargo",
    description:
      "Heavy and bulk freight solutions for businesses. Competitive rates with secure handling for all cargo sizes.",
    headerClass: "bg-purple-600",
    iconColor: "text-white",
  },
  {
    icon: ShoppingCart,
    title: "eCommerce Logistics",
    description:
      "End-to-end fulfillment solutions for online retailers. Seamless integration and automated order processing.",
    headerClass: "bg-blue-600",
    iconColor: "text-white",
  },
];

const stats = [
  {
    icon: Package,
    value: "10K+",
    label: "Deliveries Done",
    color: "text-orange-500",
    bg: "bg-orange-100",
  },
  {
    icon: CheckCircle,
    value: "99%",
    label: "On-Time Rate",
    color: "text-purple-600",
    bg: "bg-purple-100",
  },
  {
    icon: MapPin,
    value: "500+",
    label: "Cities Covered",
    color: "text-blue-600",
    bg: "bg-blue-100",
  },
  {
    icon: Headphones,
    value: "24/7",
    label: "Customer Support",
    color: "text-green-600",
    bg: "bg-green-100",
  },
];

const testimonials = [
  {
    name: "Priya Sharma",
    role: "E-commerce Entrepreneur",
    text: "Mokariya Courier Service All India transformed our fulfillment process. Our customers now receive orders 40% faster and our return rate dropped significantly.",
    rating: 5,
  },
  {
    name: "Rajesh Kumar",
    role: "Operations Manager, RetailCo",
    text: "The real-time tracking and reliable express delivery have made Mokariya Courier Service our go-to courier partner. Exceptional service every time.",
    rating: 5,
  },
  {
    name: "Anita Patel",
    role: "Small Business Owner",
    text: "Affordable pricing, professional handling, and fantastic customer support. Switched from our old courier 6 months ago and never looked back.",
    rating: 5,
  },
];

const heroPills = [
  { label: "🚚 Express 1-2 Days", color: "bg-orange-500" },
  { label: "📦 500+ Cities", color: "bg-purple-600" },
  { label: "⭐ Trusted Service", color: "bg-green-600" },
];

function CountUpCard({
  stat,
  index,
}: {
  stat: {
    target: number;
    label: string;
    suffix: string;
    prefix: string;
    emoji: string;
    color: string;
  };
  index: number;
}) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const started = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true;
          const duration = 2000;
          const steps = 60;
          const increment = stat.target / steps;
          let current = 0;
          const timer = setInterval(() => {
            current += increment;
            if (current >= stat.target) {
              setCount(stat.target);
              clearInterval(timer);
            } else {
              setCount(Math.floor(current));
            }
          }, duration / steps);
        }
      },
      { threshold: 0.5 },
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [stat.target]);

  const display =
    stat.target < 1000
      ? count.toFixed(stat.target % 1 !== 0 ? 1 : 0)
      : count.toLocaleString("en-IN");

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, scale: 0.8 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
      className="rounded-2xl bg-white/10 backdrop-blur p-5 text-center border border-white/10"
    >
      <div className="text-3xl mb-2">{stat.emoji}</div>
      <div
        className={`text-3xl font-bold bg-gradient-to-r ${stat.color} bg-clip-text text-transparent`}
      >
        {stat.prefix}
        {display}
        {stat.suffix}
      </div>
      <div className="text-xs text-purple-200 mt-1 font-semibold">
        {stat.label}
      </div>
    </motion.div>
  );
}

export default function Home() {
  const [trackInput, setTrackInput] = useState("");
  const navigate = useNavigate();

  const handleTrack = () => {
    if (trackInput.trim()) {
      navigate({
        to: "/tracking",
        search: { tracking: trackInput.trim() } as any,
      });
    }
  };

  return (
    <div>
      {/* Hero */}
      <section className="relative min-h-[85vh] flex items-center gradient-india indian-pattern">
        <div className="absolute inset-0 bg-black/40" />
        <div className="relative z-10 container mx-auto px-4 py-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-2xl"
          >
            <span className="inline-block bg-gradient-to-r from-orange-500 via-pink-500 to-purple-600 bg-clip-text text-transparent text-xs font-bold px-0 py-1 mb-4 uppercase tracking-widest">
              #1 Courier Service — All India
            </span>
            <h1 className="font-display text-4xl md:text-6xl font-bold text-white leading-tight mb-4">
              Fast &amp; Reliable
              <br />
              <span className="text-orange-400">Courier Services</span>
            </h1>
            <p className="text-gray-300 text-lg mb-6 leading-relaxed">
              Delivering trust with every package. From express parcels to
              freight cargo — we get it there on time, every time.
            </p>

            {/* Hero Highlight Pills */}
            <div className="flex flex-wrap gap-2 mb-6">
              {heroPills.map((pill) => (
                <span
                  key={pill.label}
                  className={`${pill.color} text-white text-xs font-bold px-3 py-1.5 rounded-full shadow-md`}
                >
                  {pill.label}
                </span>
              ))}
            </div>

            {/* Inline tracking widget */}
            <div
              className="flex gap-2 max-w-md mb-6 bg-white/10 backdrop-blur-sm rounded-lg p-2 border border-white/20"
              data-ocid="hero.panel"
            >
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <Input
                  value={trackInput}
                  onChange={(e) => setTrackInput(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && handleTrack()}
                  placeholder="Enter tracking number..."
                  className="pl-9 bg-white border-0 h-10"
                  data-ocid="hero.input"
                />
              </div>
              <Button
                onClick={handleTrack}
                className="gradient-saffron text-white border-0 h-10 px-5"
                data-ocid="hero.primary_button"
              >
                Track
              </Button>
            </div>

            <Link to="/booking">
              <Button
                size="lg"
                className="gradient-saffron text-white border-0 font-semibold gap-2"
                data-ocid="hero.secondary_button"
              >
                Book a Shipment <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Rainbow divider */}
      <div className="gradient-rainbow h-1 w-full opacity-70" />

      {/* Stats Bar */}
      <section className="bg-brand-black py-8">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="flex flex-col items-center text-center"
              >
                <div
                  className={`w-10 h-10 rounded-full ${stat.bg} flex items-center justify-center mb-2`}
                >
                  <stat.icon className={`w-5 h-5 ${stat.color}`} />
                </div>
                <span className="font-display text-3xl font-bold text-white">
                  {stat.value}
                </span>
                <span className="text-sm text-gray-400 mt-1">{stat.label}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Rainbow divider */}
      <div className="gradient-rainbow h-1 w-full opacity-60" />

      {/* Services */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <span className="bg-gradient-to-r from-orange-500 via-pink-500 to-purple-600 bg-clip-text text-transparent text-sm font-bold uppercase tracking-widest">
              What We Offer
            </span>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mt-2">
              Our Services
            </h2>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {services.map((service, i) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
              >
                <Card className="border-0 shadow-card hover:shadow-card-hover transition-shadow duration-300 h-full overflow-hidden">
                  <div className={`h-2 ${service.headerClass}`} />
                  <CardContent className="p-6">
                    <div
                      className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 ${service.headerClass}`}
                    >
                      <service.icon
                        className={`w-6 h-6 ${service.iconColor}`}
                      />
                    </div>
                    <h3 className="font-display font-semibold text-lg mb-2 text-foreground">
                      {service.title}
                    </h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">
                      {service.description}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Animated Count-Up Stats */}
      <section className="py-10 bg-gradient-to-r from-violet-900 via-purple-900 to-indigo-900">
        <div className="container mx-auto px-4">
          <div className="text-center mb-6">
            <span className="text-sm font-bold text-purple-300 uppercase tracking-widest">
              Our Achievements
            </span>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              {
                target: 500000,
                label: "Shipments Delivered",
                suffix: "+",
                prefix: "",
                emoji: "📦",
                color: "from-orange-400 to-amber-400",
              },
              {
                target: 500,
                label: "Cities Covered",
                suffix: "+",
                prefix: "",
                emoji: "🏙️",
                color: "from-blue-400 to-cyan-400",
              },
              {
                target: 50000,
                label: "Happy Customers",
                suffix: "+",
                prefix: "",
                emoji: "😊",
                color: "from-pink-400 to-rose-400",
              },
              {
                target: 99.8,
                label: "On-Time Delivery",
                suffix: "%",
                prefix: "",
                emoji: "⏱️",
                color: "from-green-400 to-teal-400",
              },
            ].map((stat, i) => (
              <CountUpCard key={stat.label} stat={stat} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* second rainbow divider */}

      {/* Why Us */}
      <section className="py-16 indian-pattern bg-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <span className="bg-gradient-to-r from-orange-500 via-pink-500 to-purple-600 bg-clip-text text-transparent text-sm font-bold uppercase tracking-widest">
              Our Numbers
            </span>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mt-2">
              Why Choose Mokariya Courier Service All India
            </h2>
          </motion.div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className={`${stat.bg} rounded-2xl p-6 text-center border border-border`}
              >
                <stat.icon className={`w-8 h-8 ${stat.color} mx-auto mb-3`} />
                <p className={`font-display text-4xl font-bold ${stat.color}`}>
                  {stat.value}
                </p>
                <p className="text-sm text-muted-foreground mt-1">
                  {stat.label}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Rainbow divider */}
      <div className="gradient-rainbow h-1 w-full opacity-60" />

      {/* Testimonials */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <span className="bg-gradient-to-r from-orange-500 via-pink-500 to-purple-600 bg-clip-text text-transparent text-sm font-bold uppercase tracking-widest">
              Testimonials
            </span>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mt-2">
              What Our Clients Say
            </h2>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <motion.div
                key={t.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
              >
                <Card className="border-0 shadow-card h-full">
                  <CardContent className="p-6">
                    <div className="flex gap-0.5 mb-4">
                      {[1, 2, 3, 4, 5].slice(0, t.rating).map((n) => (
                        <Star
                          key={n}
                          className="w-4 h-4 fill-primary text-primary"
                        />
                      ))}
                    </div>
                    <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                      &ldquo;{t.text}&rdquo;
                    </p>
                    <div>
                      <p className="font-semibold text-foreground text-sm">
                        {t.name}
                      </p>
                      <p className="text-xs text-muted-foreground">{t.role}</p>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="gradient-india py-16">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="font-display text-3xl md:text-4xl font-bold text-white mb-4">
              Ready to Ship with Us?
            </h2>
            <p className="text-orange-200 mb-8 text-lg">
              Book your first shipment today and experience the Mokariya Courier
              difference.
            </p>
            <div className="flex justify-center gap-4 flex-wrap">
              <Link to="/booking">
                <Button
                  size="lg"
                  className="bg-white text-primary hover:bg-orange-50 font-semibold gap-2"
                  data-ocid="cta.primary_button"
                >
                  Book a Shipment <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>
              <Link to="/contact">
                <Button
                  size="lg"
                  variant="outline"
                  className="border-white text-white hover:bg-white/10"
                  data-ocid="cta.secondary_button"
                >
                  Contact Us
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
