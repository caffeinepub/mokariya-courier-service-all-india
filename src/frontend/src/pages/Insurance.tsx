import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle, Shield } from "lucide-react";
import { motion } from "motion/react";
import { toast } from "sonner";

const tiers = [
  {
    name: "Basic",
    price: 50,
    cover: 2000,
    color: "from-blue-500 to-cyan-500",
    badge: "bg-blue-100 text-blue-700",
    features: [
      "Covers up to ₹2,000",
      "Transit damage protection",
      "Document loss cover",
      "48hr claim processing",
    ],
  },
  {
    name: "Standard",
    price: 150,
    cover: 10000,
    color: "from-purple-500 to-pink-500",
    badge: "bg-purple-100 text-purple-700",
    popular: true,
    features: [
      "Covers up to ₹10,000",
      "All Basic features",
      "Theft protection",
      "Priority claim support",
      "24hr claim processing",
    ],
  },
  {
    name: "Premium",
    price: 500,
    cover: 50000,
    color: "from-amber-500 to-orange-500",
    badge: "bg-amber-100 text-amber-700",
    features: [
      "Covers up to ₹50,000",
      "All Standard features",
      "Fragile item cover",
      "High-value goods",
      "4hr claim processing",
      "Dedicated agent",
    ],
  },
];

const faqs = [
  {
    q: "How do I file an insurance claim?",
    a: "Visit our Claims page or call 9811272404. Provide your AWB number, photos of damage, and invoice. Claims are processed within the time specified in your plan.",
  },
  {
    q: "What is NOT covered by insurance?",
    a: "Insurance does not cover perishable goods, cash, jewelry, or items packed improperly by the sender.",
  },
  {
    q: "When does insurance coverage start?",
    a: "Coverage begins as soon as your shipment is picked up and an AWB is generated.",
  },
  {
    q: "Can I insure a shipment after booking?",
    a: "Insurance must be added at the time of booking. It cannot be added after the shipment has been dispatched.",
  },
];

export default function Insurance() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-cyan-50 via-blue-50 to-purple-50">
      <div className="bg-gradient-to-r from-cyan-600 via-blue-600 to-purple-600 text-white py-12 px-4">
        <div className="container mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <Shield className="w-12 h-12 mx-auto mb-3 text-cyan-200" />
            <h1 className="text-3xl font-bold mb-2">🛡️ Package Insurance</h1>
            <p className="text-blue-200">
              Protect your shipments with our comprehensive insurance plans
            </p>
          </motion.div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {tiers.map((tier, i) => (
            <motion.div
              key={tier.name}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
            >
              <Card
                className={`border-0 shadow-xl overflow-hidden ${tier.popular ? "ring-2 ring-purple-500" : ""}`}
              >
                <div className={`h-2 bg-gradient-to-r ${tier.color}`} />
                <CardHeader className="pb-2">
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-xl">{tier.name}</CardTitle>
                    {tier.popular && (
                      <Badge className="bg-purple-600 text-white">
                        ⭐ Popular
                      </Badge>
                    )}
                  </div>
                  <div className="mt-2">
                    <span className="text-3xl font-bold">₹{tier.price}</span>
                    <span className="text-gray-500 text-sm ml-1">
                      /shipment
                    </span>
                  </div>
                  <p className="text-sm text-gray-500">
                    Coverage up to ₹{tier.cover.toLocaleString("en-IN")}
                  </p>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2 mb-4">
                    {tier.features.map((f) => (
                      <li key={f} className="flex items-center gap-2 text-sm">
                        <CheckCircle className="w-4 h-4 text-green-500 shrink-0" />
                        {f}
                      </li>
                    ))}
                  </ul>
                  <Button
                    className={`w-full bg-gradient-to-r ${tier.color} text-white border-0`}
                    onClick={() =>
                      toast.success(
                        `🛡️ ${tier.name} Insurance selected! ₹${tier.price} added to your booking.`,
                      )
                    }
                    data-ocid="insurance.primary_button"
                  >
                    Get Insured — ₹{tier.price}
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        <Card className="border-blue-200 shadow-lg">
          <CardHeader>
            <CardTitle className="text-blue-700">❓ Insurance FAQ</CardTitle>
          </CardHeader>
          <CardContent>
            <Accordion type="single" collapsible>
              {faqs.map((f, fi) => (
                <AccordionItem key={f.q} value={`faq-${fi}`}>
                  <AccordionTrigger className="text-left font-semibold">
                    {f.q}
                  </AccordionTrigger>
                  <AccordionContent className="text-gray-600">
                    {f.a}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
