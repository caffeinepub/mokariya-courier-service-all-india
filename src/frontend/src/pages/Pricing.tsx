import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Link } from "@tanstack/react-router";
import { Calculator, Package, Truck, Zap } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { DeliveryType, DistanceCategory, PackageSize } from "../backend";

function calculatePrice(
  deliveryType: DeliveryType,
  packageSize: PackageSize,
  weight: number,
  distance: DistanceCategory,
): number {
  const base =
    deliveryType === DeliveryType.express
      ? 499
      : deliveryType === DeliveryType.standard
        ? 299
        : 199;
  const sizeMulti =
    packageSize === PackageSize.small
      ? 1
      : packageSize === PackageSize.medium
        ? 1.5
        : 2.5;
  const distMulti =
    distance === DistanceCategory.local
      ? 1
      : distance === DistanceCategory.regional
        ? 1.8
        : 3;
  return (base + weight * 20) * sizeMulti * distMulti;
}

const plans = [
  {
    icon: Truck,
    name: "Standard",
    tagline: "Best for regular deliveries",
    price: "From ₹299",
    borderClass: "border-2 border-blue-500",
    iconBg: "bg-blue-100",
    iconColor: "text-blue-600",
    features: [
      "3-5 business days",
      "Real-time tracking",
      "Package insurance",
      "Door-to-door service",
    ],
    highlight: false,
  },
  {
    icon: Zap,
    name: "Express",
    tagline: "Same-day or next-day delivery",
    price: "From ₹499",
    borderClass: "border-2 border-orange-500",
    iconBg: "gradient-saffron",
    iconColor: "text-white",
    features: [
      "Same/next day delivery",
      "Priority handling",
      "Live GPS tracking",
      "Dedicated courier",
      "Insurance included",
    ],
    highlight: true,
  },
  {
    icon: Package,
    name: "Freight",
    tagline: "For bulk and heavy cargo",
    price: "From ₹199",
    borderClass: "border-2 border-green-500",
    iconBg: "bg-green-100",
    iconColor: "text-green-600",
    features: [
      "Flexible scheduling",
      "Bulk rate discounts",
      "Warehouse pickup",
      "B2B invoicing",
    ],
    highlight: false,
  },
];

export default function Pricing() {
  const [deliveryType, setDeliveryType] = useState<DeliveryType>(
    DeliveryType.standard,
  );
  const [packageSize, setPackageSize] = useState<PackageSize>(
    PackageSize.small,
  );
  const [weight, setWeight] = useState("");
  const [distance, setDistance] = useState<DistanceCategory>(
    DistanceCategory.local,
  );
  const [estimatedPrice, setEstimatedPrice] = useState<number | null>(null);

  const handleCalculate = () => {
    const w = Number.parseFloat(weight);
    if (!w || w <= 0) return;
    setEstimatedPrice(calculatePrice(deliveryType, packageSize, w, distance));
  };

  return (
    <div className="py-12 px-4">
      <div className="container mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <span className="text-primary text-sm font-semibold uppercase tracking-wider">
            Transparent Pricing
          </span>
          <h1 className="font-display text-3xl md:text-4xl font-bold mt-2">
            Simple, Honest Pricing
          </h1>
          <p className="text-muted-foreground mt-2 max-w-xl mx-auto">
            No hidden fees. Use our calculator to get an instant estimate for
            your shipment.
          </p>
        </div>

        {/* Plans */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          {plans.map((plan, i) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              <Card
                className={`h-full relative ${plan.borderClass} ${
                  plan.highlight ? "shadow-card-hover" : "shadow-card"
                }`}
              >
                {plan.highlight && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 gradient-saffron text-white text-xs px-3 py-1 rounded-full font-semibold">
                    Most Popular
                  </div>
                )}
                <CardContent className="p-6">
                  <div
                    className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 ${plan.iconBg}`}
                  >
                    <plan.icon className={`w-6 h-6 ${plan.iconColor}`} />
                  </div>
                  <h3 className="font-display text-xl font-bold">
                    {plan.name}
                  </h3>
                  <p className="text-muted-foreground text-sm mt-1 mb-3">
                    {plan.tagline}
                  </p>
                  <p className="font-display text-2xl font-bold text-primary mb-4">
                    {plan.price}
                  </p>
                  <ul className="space-y-2 mb-6">
                    {plan.features.map((f) => (
                      <li
                        key={f}
                        className="flex items-center gap-2 text-sm text-muted-foreground"
                      >
                        <div className="w-1.5 h-1.5 rounded-full bg-primary flex-shrink-0" />
                        {f}
                      </li>
                    ))}
                  </ul>
                  <Link to="/booking">
                    <Button
                      className={`w-full ${
                        plan.highlight
                          ? "gradient-saffron text-white border-0"
                          : "bg-primary/10 text-primary hover:bg-primary/20"
                      }`}
                      data-ocid={`pricing.primary_button.${i + 1}`}
                    >
                      Book Now
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Calculator */}
        <div className="max-w-2xl mx-auto">
          <Card className="border-0 shadow-card" data-ocid="pricing.panel">
            <CardHeader>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-purple-100 flex items-center justify-center">
                  <Calculator className="w-5 h-5 text-purple-600" />
                </div>
                <div>
                  <CardTitle className="font-display text-xl">
                    Price Calculator
                  </CardTitle>
                  <p className="text-sm text-muted-foreground">
                    Get an instant estimate
                  </p>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-5">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <Label>Delivery Type</Label>
                  <Select
                    value={deliveryType}
                    onValueChange={(v) => setDeliveryType(v as DeliveryType)}
                  >
                    <SelectTrigger data-ocid="pricing.select">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value={DeliveryType.standard}>
                        Standard
                      </SelectItem>
                      <SelectItem value={DeliveryType.express}>
                        Express
                      </SelectItem>
                      <SelectItem value={DeliveryType.freight}>
                        Freight
                      </SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-1.5">
                  <Label>Package Size</Label>
                  <Select
                    value={packageSize}
                    onValueChange={(v) => setPackageSize(v as PackageSize)}
                  >
                    <SelectTrigger data-ocid="pricing.select">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value={PackageSize.small}>Small</SelectItem>
                      <SelectItem value={PackageSize.medium}>Medium</SelectItem>
                      <SelectItem value={PackageSize.large}>Large</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <Label htmlFor="calc-weight">Weight (kg)</Label>
                  <Input
                    id="calc-weight"
                    type="number"
                    min="0.1"
                    step="0.1"
                    value={weight}
                    onChange={(e) => setWeight(e.target.value)}
                    placeholder="e.g. 5"
                    data-ocid="pricing.input"
                  />
                </div>
                <div className="space-y-1.5">
                  <Label>Distance</Label>
                  <Select
                    value={distance}
                    onValueChange={(v) => setDistance(v as DistanceCategory)}
                  >
                    <SelectTrigger data-ocid="pricing.select">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value={DistanceCategory.local}>
                        Local
                      </SelectItem>
                      <SelectItem value={DistanceCategory.regional}>
                        Regional
                      </SelectItem>
                      <SelectItem value={DistanceCategory.national}>
                        National
                      </SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <Button
                onClick={handleCalculate}
                className="w-full gradient-saffron text-white border-0"
                data-ocid="pricing.submit_button"
              >
                <Calculator className="w-4 h-4 mr-2" /> Calculate Price
              </Button>

              {estimatedPrice !== null && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="bg-orange-50 border border-orange-200 rounded-xl p-5 text-center"
                  data-ocid="pricing.success_state"
                >
                  <span className="text-3xl">₹</span>
                  <p className="text-sm text-muted-foreground mt-1">
                    Estimated Price
                  </p>
                  <p className="font-display text-4xl font-bold text-primary mt-1">
                    ₹{estimatedPrice.toFixed(0)}
                  </p>
                  <p className="text-xs text-muted-foreground mt-2">
                    Final price may vary based on actual weight and distance
                    measurements.
                  </p>
                </motion.div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Package Size Guide */}
        <div className="mt-16 max-w-4xl mx-auto">
          <div className="text-center mb-8">
            <h2 className="text-2xl font-bold mb-2">📦 Package Size Guide</h2>
            <p className="text-muted-foreground">
              Choose the right size for your shipment
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="rounded-2xl border-2 border-green-200 bg-gradient-to-br from-green-50 to-teal-50 p-6 text-center shadow-md">
              <div className="text-4xl mb-3">🟢</div>
              <h3 className="text-xl font-bold text-green-700 mb-1">Small</h3>
              <p className="text-sm text-green-600 font-semibold mb-3">
                Up to 2 kg
              </p>
              <div className="bg-green-100 rounded-xl p-3 mb-3 text-sm text-gray-600">
                <p className="font-semibold">Fits in a shoebox</p>
                <p className="text-xs mt-1">Max: 30×20×20 cm</p>
              </div>
              <p className="text-xs text-gray-500 mb-3">
                📱 Phones, documents, small gifts, books, clothes
              </p>
              <div className="bg-green-600 text-white rounded-lg px-3 py-1.5 text-sm font-bold">
                ₹60 – ₹200
              </div>
            </div>
            <div className="rounded-2xl border-2 border-blue-200 bg-gradient-to-br from-blue-50 to-purple-50 p-6 text-center shadow-md">
              <div className="text-4xl mb-3">🔵</div>
              <h3 className="text-xl font-bold text-blue-700 mb-1">Medium</h3>
              <p className="text-sm text-blue-600 font-semibold mb-3">
                2 – 10 kg
              </p>
              <div className="bg-blue-100 rounded-xl p-3 mb-3 text-sm text-gray-600">
                <p className="font-semibold">Fits in a suitcase</p>
                <p className="text-xs mt-1">Max: 60×40×40 cm</p>
              </div>
              <p className="text-xs text-gray-500 mb-3">
                👕 Apparel bundles, electronics, shoe boxes, grocery boxes
              </p>
              <div className="bg-blue-600 text-white rounded-lg px-3 py-1.5 text-sm font-bold">
                ₹200 – ₹800
              </div>
            </div>
            <div className="rounded-2xl border-2 border-orange-200 bg-gradient-to-br from-orange-50 to-red-50 p-6 text-center shadow-md">
              <div className="text-4xl mb-3">🟠</div>
              <h3 className="text-xl font-bold text-orange-700 mb-1">Large</h3>
              <p className="text-sm text-orange-600 font-semibold mb-3">
                10 – 30 kg
              </p>
              <div className="bg-orange-100 rounded-xl p-3 mb-3 text-sm text-gray-600">
                <p className="font-semibold">Oversized items</p>
                <p className="text-xs mt-1">Max: 120×80×80 cm</p>
              </div>
              <p className="text-xs text-gray-500 mb-3">
                🖥️ Furniture, appliances, large machinery parts, cargo
              </p>
              <div className="bg-orange-600 text-white rounded-lg px-3 py-1.5 text-sm font-bold">
                ₹800 – ₹3,000
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
