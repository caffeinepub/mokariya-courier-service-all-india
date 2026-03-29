import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Input } from "@/components/ui/input";
import { HelpCircle, Search } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";

const categories = [
  {
    name: "General",
    color: "bg-blue-500",
    textColor: "text-blue-700",
    bg: "bg-blue-50",
    faqs: [
      {
        q: "What is Mokariya Courier Service?",
        a: "Mokariya Courier Service is a pan-India courier and logistics company offering express delivery, freight services, and real-time package tracking across 500+ cities.",
      },
      {
        q: "How do I contact customer support?",
        a: "You can reach us at 9811272404 (24/7), or visit our Contact page. Our AI Assistant is also available round the clock for instant help.",
      },
      {
        q: "Do you offer door-to-door pickup?",
        a: "Yes! Use our Pickup Scheduler to book a home/office pickup at your preferred date and time slot.",
      },
    ],
  },
  {
    name: "Delivery",
    color: "bg-orange-500",
    textColor: "text-orange-700",
    bg: "bg-orange-50",
    faqs: [
      {
        q: "How long does standard delivery take?",
        a: "Standard delivery takes 3-5 business days within India. Express delivery is available for 1-2 day turnaround. Check our Fast Service tab for more options.",
      },
      {
        q: "Do you offer same-day delivery?",
        a: "Flash Express same-day delivery is available in select metros: Delhi, Mumbai, Bangalore, Hyderabad, and Chennai.",
      },
      {
        q: "What happens if I miss a delivery attempt?",
        a: "We attempt delivery twice. On the third attempt, the package is held at the nearest branch for 7 days. You can also reschedule via our tracking page.",
      },
      {
        q: "Can I track my shipment in real-time?",
        a: "Yes! Use the Tracking tab and enter your AWB number for live shipment updates, including location and ETA.",
      },
    ],
  },
  {
    name: "Pricing",
    color: "bg-green-500",
    textColor: "text-green-700",
    bg: "bg-green-50",
    faqs: [
      {
        q: "How is shipping cost calculated?",
        a: "Shipping cost is based on package weight, dimensions, source city, destination city, and delivery type. Use our Pricing Calculator for an instant quote.",
      },
      {
        q: "Are there any hidden charges?",
        a: "No hidden charges! The price shown in the booking form includes all taxes. Fuel surcharges, if any, are clearly displayed.",
      },
      {
        q: "Do you offer bulk discounts?",
        a: "Yes! Businesses booking 20+ shipments monthly get 10-25% discount. Contact our sales team or use the Bulk Booking tab.",
      },
      {
        q: "What is Cash on Delivery (COD)?",
        a: "COD allows your customers to pay at the time of delivery. We collect the payment and transfer it to your account within 2 business days.",
      },
    ],
  },
  {
    name: "Services",
    color: "bg-purple-500",
    textColor: "text-purple-700",
    bg: "bg-purple-50",
    faqs: [
      {
        q: "Do you ship fragile items?",
        a: "Yes, we offer special fragile item handling with extra protective packaging. Select 'Fragile' during booking and consider our Premium Insurance plan.",
      },
      {
        q: "What is the maximum weight per shipment?",
        a: "Standard parcels: up to 30kg. For heavier shipments, use our Freight service which handles up to 500kg per booking.",
      },
      {
        q: "Do you offer international shipping?",
        a: "Currently we serve all 28 states and 8 UTs within India. International shipping is coming soon — sign up for notifications!",
      },
      {
        q: "How do I cancel a booking?",
        a: "Cancellations are free if requested within 2 hours of booking. Go to My Shipments, select your booking, and click Cancel.",
      },
      {
        q: "What is a Delivery Run Sheet (DRS)?",
        a: "A DRS is a document used by our delivery executives listing all shipments to be delivered on a given day. Admins can generate and manage DRS from the admin panel.",
      },
    ],
  },
];

export default function FAQ() {
  const [search, setSearch] = useState("");

  const filtered = search.trim()
    ? categories
        .map((c) => ({
          ...c,
          faqs: c.faqs.filter(
            (f) =>
              f.q.toLowerCase().includes(search.toLowerCase()) ||
              f.a.toLowerCase().includes(search.toLowerCase()),
          ),
        }))
        .filter((c) => c.faqs.length > 0)
    : categories;

  return (
    <div className="min-h-screen bg-gradient-to-br from-fuchsia-50 via-purple-50 to-pink-50">
      <div className="bg-gradient-to-r from-fuchsia-600 via-purple-600 to-pink-600 text-white py-12 px-4">
        <div className="container mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <HelpCircle className="w-12 h-12 mx-auto mb-3 text-fuchsia-200" />
            <h1 className="text-3xl font-bold mb-2">
              ❓ Frequently Asked Questions
            </h1>
            <p className="text-purple-200">
              Find answers to common questions about our services
            </p>
          </motion.div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8 max-w-3xl">
        <div className="relative mb-8">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-purple-400" />
          <Input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search FAQ..."
            className="pl-10 border-purple-300 focus:border-purple-500"
            data-ocid="faq.search_input"
          />
        </div>

        {filtered.length === 0 && (
          <div
            className="text-center py-12 text-gray-500"
            data-ocid="faq.empty_state"
          >
            <HelpCircle className="w-12 h-12 mx-auto mb-3 text-gray-300" />
            <p>No results found for "{search}"</p>
          </div>
        )}

        {filtered.map((cat) => (
          <div key={cat.name} className="mb-8">
            <div
              className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full ${cat.color} text-white text-sm font-bold mb-4`}
            >
              {cat.name}
            </div>
            <Accordion
              type="single"
              collapsible
              className={`${cat.bg} rounded-2xl p-4`}
            >
              {cat.faqs.map((f, i) => (
                <AccordionItem
                  key={f.q}
                  value={`${cat.name}-${i}`}
                  className="border-b border-purple-100 last:border-0"
                >
                  <AccordionTrigger
                    className={`text-left font-semibold ${cat.textColor} hover:no-underline`}
                  >
                    {f.q}
                  </AccordionTrigger>
                  <AccordionContent className="text-gray-600 leading-relaxed">
                    {f.a}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        ))}
      </div>
    </div>
  );
}
