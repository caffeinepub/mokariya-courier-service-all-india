import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Link } from "@tanstack/react-router";
import { Clock, Gift, Percent, Star, Tag, Truck, Zap } from "lucide-react";
import { motion } from "motion/react";
import { toast } from "sonner";

const offers = [
  {
    id: 1,
    icon: "🪔",
    title: "Diwali Special",
    subtitle: "20% off Express Delivery",
    description:
      "Celebrate the festival of lights with massive savings on all express deliveries across India.",
    discount: "20% OFF",
    code: "DIWALI20",
    validity: "Valid till 31 Oct",
    gradient: "from-orange-500 via-yellow-500 to-red-500",
    badgeColor: "bg-orange-600",
    urgency: "🔥 Only 3 days left!",
  },
  {
    id: 2,
    icon: "📦",
    title: "Bulk Booking Deal",
    subtitle: "5+ parcels get 15% discount",
    description:
      "Book 5 or more parcels in a single order and enjoy automatic 15% discount on total bill.",
    discount: "15% OFF",
    code: "BULK15",
    validity: "Ongoing offer",
    gradient: "from-purple-600 via-violet-500 to-indigo-600",
    badgeColor: "bg-purple-600",
    urgency: "✅ Always available",
  },
  {
    id: 3,
    icon: "🎉",
    title: "New User Offer",
    subtitle: "First booking ₹50 off",
    description:
      "New to Mokariya? Get ₹50 instant discount on your very first booking. Welcome aboard!",
    discount: "₹50 OFF",
    code: "NEWUSER50",
    validity: "First booking only",
    gradient: "from-green-500 via-emerald-500 to-teal-500",
    badgeColor: "bg-green-600",
    urgency: "🎊 New users only",
  },
  {
    id: 4,
    icon: "⚡",
    title: "Weekend Flash Sale",
    subtitle: "Same-day delivery at flat ₹199",
    description:
      "Every Saturday & Sunday, book same-day delivery anywhere in city limits at a flat rate of ₹199.",
    discount: "FLAT ₹199",
    code: "WEEKEND199",
    validity: "Sat & Sun only",
    gradient: "from-yellow-400 via-amber-500 to-orange-500",
    badgeColor: "bg-yellow-600",
    urgency: "⏰ Weekend special",
  },
  {
    id: 5,
    icon: "🎁",
    title: "Festival Season",
    subtitle: "Free packaging on orders above ₹500",
    description:
      "During festive season, get complimentary premium packaging on all orders totaling ₹500 or more.",
    discount: "FREE PACK",
    code: "FESTPACK",
    validity: "Festival months",
    gradient: "from-pink-500 via-rose-500 to-red-500",
    badgeColor: "bg-pink-600",
    urgency: "🛍️ Limited period",
  },
  {
    id: 6,
    icon: "🚀",
    title: "Refer & Earn",
    subtitle: "₹100 credit per successful referral",
    description:
      "Refer a friend to Mokariya Courier and both of you get ₹100 wallet credit on their first booking.",
    discount: "₹100 CREDIT",
    code: "REFER100",
    validity: "No expiry",
    gradient: "from-blue-500 via-cyan-500 to-sky-500",
    badgeColor: "bg-blue-600",
    urgency: "💰 Earn unlimited",
  },
];

const stats = [
  { label: "Active Offers", value: "6+", icon: Tag },
  { label: "Happy Customers", value: "50K+", icon: Star },
  { label: "Cities Covered", value: "500+", icon: Truck },
  { label: "Max Savings", value: "₹500", icon: Percent },
];

export default function Offers() {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero Banner */}
      <section className="relative overflow-hidden bg-gradient-to-br from-orange-600 via-orange-500 to-yellow-500 text-white py-16 px-4">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-4 left-8 text-6xl">🪔</div>
          <div className="absolute top-8 right-12 text-5xl">🎁</div>
          <div className="absolute bottom-4 left-1/4 text-4xl">⚡</div>
          <div className="absolute bottom-8 right-1/4 text-5xl">🎉</div>
          <div className="absolute top-1/2 left-4 text-3xl">🛍️</div>
          <div className="absolute top-1/3 right-8 text-4xl">💯</div>
        </div>
        <div className="container mx-auto max-w-4xl text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur rounded-full px-4 py-1.5 text-sm font-semibold mb-4">
              <Gift className="w-4 h-4" />
              Special Offers &amp; Deals
            </div>
            <h1 className="text-4xl md:text-5xl font-bold mb-4 drop-shadow">
              🎊 Exclusive Courier Offers
            </h1>
            <p className="text-lg text-orange-100 max-w-xl mx-auto">
              Save big on every delivery! Festival discounts, bulk deals, and
              flash sales — only on Mokariya Courier Service All India.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Stats Row */}
      <section className="bg-[#111] border-b border-orange-900/30 py-6 px-4">
        <div className="container mx-auto max-w-4xl">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="text-center"
              >
                <stat.icon className="w-5 h-5 mx-auto mb-1 text-orange-400" />
                <div className="text-2xl font-bold text-white">
                  {stat.value}
                </div>
                <div className="text-xs text-gray-400">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Offers Grid */}
      <section className="py-12 px-4">
        <div className="container mx-auto max-w-5xl">
          <div className="text-center mb-10">
            <h2 className="text-2xl md:text-3xl font-bold text-white mb-2">
              🔥 Current Offers
            </h2>
            <p className="text-gray-400">
              Use the promo code at checkout to avail your discount
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {offers.map((offer, i) => (
              <motion.div
                key={offer.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.08 }}
                whileHover={{ y: -4 }}
                data-ocid={`offers.item.${i + 1}`}
              >
                <Card className="overflow-hidden border-0 bg-[#1a1a1a] hover:shadow-xl hover:shadow-orange-900/20 transition-all">
                  {/* Gradient Header */}
                  <div
                    className={`h-2 w-full bg-gradient-to-r ${offer.gradient}`}
                  />
                  <CardHeader className="pb-2">
                    <div className="flex items-start justify-between">
                      <div className="text-3xl">{offer.icon}</div>
                      <Badge
                        className={`${offer.badgeColor} text-white text-xs font-bold border-0`}
                      >
                        {offer.discount}
                      </Badge>
                    </div>
                    <CardTitle className="text-white text-lg mt-1">
                      {offer.title}
                    </CardTitle>
                    <p
                      className={`text-sm font-semibold bg-gradient-to-r ${offer.gradient} bg-clip-text text-transparent`}
                    >
                      {offer.subtitle}
                    </p>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <p className="text-gray-400 text-sm leading-relaxed">
                      {offer.description}
                    </p>

                    {/* Promo Code */}
                    <div className="bg-[#111] border border-dashed border-orange-500/50 rounded-lg px-3 py-2 flex items-center justify-between">
                      <span className="text-xs text-gray-400">Promo Code</span>
                      <span className="text-sm font-bold text-orange-400 font-mono tracking-wider">
                        {offer.code}
                      </span>
                    </div>

                    {/* Meta */}
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-gray-500 flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {offer.validity}
                      </span>
                      <span className="text-yellow-400 font-semibold">
                        {offer.urgency}
                      </span>
                    </div>

                    <Link to="/booking">
                      <Button
                        size="sm"
                        className={`w-full mt-1 text-white border-0 bg-gradient-to-r ${offer.gradient} hover:opacity-90 transition-opacity`}
                        data-ocid={`offers.primary_button.${i + 1}`}
                      >
                        Book Now &amp; Save
                      </Button>
                    </Link>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Refer and Earn */}
      <section className="py-12 px-4 bg-gradient-to-br from-blue-900 via-cyan-900 to-sky-900 border-t border-blue-700/40">
        <div className="container mx-auto max-w-2xl text-center">
          <div className="text-5xl mb-4">🚀</div>
          <h3 className="text-2xl font-bold text-white mb-2">
            Refer &amp; Earn ₹100
          </h3>
          <p className="text-blue-200 mb-6">
            Refer a friend to Mokariya Courier Service and both of you get ₹100
            off your next booking!
          </p>
          <div className="bg-white/10 backdrop-blur rounded-2xl p-6 mb-4">
            <p className="text-sm text-blue-200 mb-2">Your Referral Code</p>
            <div className="flex items-center gap-2 bg-white/20 rounded-xl px-4 py-3">
              <span className="flex-1 font-mono text-xl font-bold text-yellow-300 tracking-widest">
                MOKARIYA100
              </span>
              <button
                type="button"
                className="bg-yellow-400 text-black px-4 py-2 rounded-lg font-bold text-sm hover:bg-yellow-300 transition-colors"
                onClick={() => {
                  navigator.clipboard.writeText("MOKARIYA100");
                  toast.success("✅ Referral code copied!");
                }}
              >
                📋 Copy
              </button>
            </div>
            <p className="text-xs text-blue-300 mt-3">
              Share this code with friends. They get ₹100 off. You get ₹100
              credit!
            </p>
          </div>
          <button
            type="button"
            className="bg-gradient-to-r from-yellow-400 to-orange-400 text-black font-bold px-8 py-3 rounded-xl hover:opacity-90 transition-opacity"
          >
            📤 Share with Friends
          </button>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-12 px-4 bg-gradient-to-br from-[#1a0a00] to-[#0a0a0a] border-t border-orange-900/30">
        <div className="container mx-auto max-w-3xl text-center">
          <Zap className="w-10 h-10 text-yellow-400 mx-auto mb-4" />
          <h3 className="text-2xl font-bold text-white mb-2">
            Don't Miss Out!
          </h3>
          <p className="text-gray-400 mb-6">
            New offers added every week. Book now to lock in today's best
            prices.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link to="/booking">
              <Button
                className="gradient-saffron text-white border-0 px-8"
                data-ocid="offers.primary_button"
              >
                📦 Book a Shipment
              </Button>
            </Link>
            <Link to="/pricing">
              <Button
                variant="outline"
                className="border-orange-500/50 text-orange-400 hover:bg-orange-500/10 px-8"
                data-ocid="offers.secondary_button"
              >
                💰 View Pricing
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
