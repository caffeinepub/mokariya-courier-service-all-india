import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Link } from "@tanstack/react-router";
import { ArrowRight, Eye, Heart, Shield, Zap } from "lucide-react";
import { motion } from "motion/react";

const values = [
  {
    icon: Zap,
    title: "Speed",
    desc: "We move fast so your business doesn't slow down. Every delivery is treated with urgency and purpose.",
  },
  {
    icon: Shield,
    title: "Reliability",
    desc: "99% on-time delivery rate built over years of consistent, dedicated service to our customers.",
  },
  {
    icon: Eye,
    title: "Transparency",
    desc: "Real-time tracking and clear communication at every step. No guessing, no surprises.",
  },
  {
    icon: Heart,
    title: "Customer-First",
    desc: "Every policy, every process, every decision is made with our customers' best interests in mind.",
  },
];

const team = [
  {
    name: "Marcus Webb",
    role: "CEO & Co-Founder",
    initials: "MW",
    bio: "15 years in logistics, former VP at FedEx. Passionate about building reliable supply chains.",
  },
  {
    name: "Aisha Okonkwo",
    role: "Head of Operations",
    initials: "AO",
    bio: "Logistics engineer with expertise in last-mile delivery optimization and fleet management.",
  },
  {
    name: "Daniel Park",
    role: "CTO",
    initials: "DP",
    bio: "Ex-Uber engineer who built the real-time tracking platform powering millions of deliveries.",
  },
];

export default function About() {
  return (
    <div>
      {/* Hero */}
      <section className="bg-brand-dark py-20 px-4">
        <div className="container mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="bg-gradient-to-r from-orange-500 via-pink-500 to-purple-600 bg-clip-text text-transparent text-sm font-bold uppercase tracking-widest">
              Our Story
            </span>
            <h1 className="font-display text-4xl md:text-5xl font-bold text-white mt-3 mb-4">
              About{" "}
              <span className="text-primary">
                Mokariya Courier Service All India
              </span>
            </h1>
            <p className="text-gray-300 text-lg max-w-2xl mx-auto leading-relaxed">
              Founded in 2018, Mokariya Courier Service All India started with a
              single van and a bold promise: to make courier services as easy
              and reliable as possible for businesses and individuals alike.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Mission */}
      <section className="py-20 px-4 bg-background">
        <div className="container mx-auto max-w-4xl">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <span className="bg-gradient-to-r from-orange-500 via-pink-500 to-purple-600 bg-clip-text text-transparent text-sm font-bold uppercase tracking-widest">
                Our Mission
              </span>
              <h2 className="font-display text-3xl font-bold mt-2 mb-4">
                Connecting People Through Reliable Delivery
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                We believe that every package carries more than just goods — it
                carries expectations, relationships, and opportunities. Our
                mission is to honor those expectations with every single
                delivery.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                From individual senders to enterprise clients, we provide the
                same level of care, speed, and transparency that has made us a
                trusted partner for over 10,000 customers nationwide.
              </p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="grid grid-cols-2 gap-4"
            >
              {[
                { val: "2018", label: "Founded" },
                { val: "10K+", label: "Happy Clients" },
                { val: "50+", label: "Cities" },
                { val: "500K+", label: "Packages Delivered" },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="bg-white rounded-2xl p-5 text-center shadow-card border border-border"
                >
                  <p className="font-display text-3xl font-bold text-primary">
                    {stat.val}
                  </p>
                  <p className="text-sm text-muted-foreground mt-1">
                    {stat.label}
                  </p>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 px-4 bg-white">
        <div className="container mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <span className="bg-gradient-to-r from-orange-500 via-pink-500 to-purple-600 bg-clip-text text-transparent text-sm font-bold uppercase tracking-widest">
              What Drives Us
            </span>
            <h2 className="font-display text-3xl md:text-4xl font-bold mt-2">
              Our Core Values
            </h2>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {values.map((val, i) => (
              <motion.div
                key={val.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <Card className="border-0 shadow-card text-center h-full">
                  <CardContent className="p-6">
                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
                      <val.icon className="w-6 h-6 text-primary" />
                    </div>
                    <h3 className="font-display font-semibold text-lg mb-2">
                      {val.title}
                    </h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">
                      {val.desc}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-20 px-4 bg-background">
        <div className="container mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <span className="bg-gradient-to-r from-orange-500 via-pink-500 to-purple-600 bg-clip-text text-transparent text-sm font-bold uppercase tracking-widest">
              The People
            </span>
            <h2 className="font-display text-3xl md:text-4xl font-bold mt-2">
              Meet Our Team
            </h2>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-3xl mx-auto">
            {team.map((member, i) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
              >
                <Card className="border-0 shadow-card text-center h-full">
                  <CardContent className="p-6">
                    <div className="w-16 h-16 rounded-full bg-primary flex items-center justify-center mx-auto mb-4 text-white font-display font-bold text-lg">
                      {member.initials}
                    </div>
                    <h3 className="font-display font-semibold text-base">
                      {member.name}
                    </h3>
                    <p className="text-primary text-sm font-medium mt-0.5 mb-3">
                      {member.role}
                    </p>
                    <p className="text-muted-foreground text-sm leading-relaxed">
                      {member.bio}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-primary py-16 px-4">
        <div className="container mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="font-display text-3xl font-bold text-white mb-4">
              Ready to Ship with Us?
            </h2>
            <p className="text-orange-100 mb-8">
              Join thousands of businesses trusting Mokariya Courier Service All
              India for their logistics needs.
            </p>
            <Link to="/booking">
              <Button
                size="lg"
                className="bg-white text-primary hover:bg-orange-50 font-semibold gap-2"
                data-ocid="about.primary_button"
              >
                Book a Shipment <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
