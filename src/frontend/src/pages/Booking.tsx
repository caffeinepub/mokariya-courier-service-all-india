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
import { CheckCircle, Loader2, Package, Truck, User } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";
import {
  DeliveryType,
  DistanceCategory,
  PackageSize,
  ShipmentStatus,
} from "../backend";
import { useCreateShipment } from "../hooks/useQueries";

interface PersonForm {
  name: string;
  email: string;
  address: string;
  phone: string;
}

const defaultPerson: PersonForm = {
  name: "",
  email: "",
  address: "",
  phone: "",
};

const steps = [
  { label: "Sender", icon: User, color: "bg-orange-500" },
  { label: "Receiver", icon: User, color: "bg-purple-600" },
  { label: "Package", icon: Package, color: "bg-blue-600" },
];

export default function Booking() {
  const [step, setStep] = useState(0);
  const [sender, setSender] = useState<PersonForm>(defaultPerson);
  const [receiver, setReceiver] = useState<PersonForm>(defaultPerson);
  const [packageSize, setPackageSize] = useState<PackageSize>(
    PackageSize.small,
  );
  const [weight, setWeight] = useState("");
  const [deliveryType, setDeliveryType] = useState<DeliveryType>(
    DeliveryType.standard,
  );
  const [distance, setDistance] = useState<DistanceCategory>(
    DistanceCategory.local,
  );
  const [trackingResult, setTrackingResult] = useState("");

  const createShipment = useCreateShipment();

  const updatePerson = (
    setter: React.Dispatch<React.SetStateAction<PersonForm>>,
    field: keyof PersonForm,
    value: string,
  ) => {
    setter((prev) => ({ ...prev, [field]: value }));
  };

  const validatePerson = (p: PersonForm) =>
    p.name && p.email && p.address && p.phone;

  const handleNext = () => {
    if (step === 0 && !validatePerson(sender)) {
      toast.error("Please fill all sender details");
      return;
    }
    if (step === 1 && !validatePerson(receiver)) {
      toast.error("Please fill all receiver details");
      return;
    }
    setStep((s) => s + 1);
  };

  const handleSubmit = async () => {
    if (!weight || Number(weight) <= 0) {
      toast.error("Please enter a valid weight");
      return;
    }
    try {
      const trackingNumber = await createShipment.mutateAsync({
        trackingNumber: "",
        sender,
        receiver,
        packageWeight: BigInt(Math.round(Number(weight))),
        packageSize,
        deliveryType,
        distanceCategory: distance,
        status: ShipmentStatus.pending,
        price: BigInt(0),
        createdAt: BigInt(Date.now()),
      });
      setTrackingResult(trackingNumber);
    } catch {
      toast.error("Failed to create shipment. Please try again.");
    }
  };

  if (trackingResult) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center py-16 px-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center max-w-md"
          data-ocid="booking.success_state"
        >
          <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-4">
            <CheckCircle className="w-8 h-8 text-green-600" />
          </div>
          <h2 className="font-display text-2xl font-bold mb-2">
            Shipment Booked!
          </h2>
          <p className="text-muted-foreground mb-4">
            Your shipment has been successfully created.
          </p>
          <div className="bg-primary/10 border border-primary/20 rounded-lg p-4 mb-3">
            <p className="text-sm text-muted-foreground">Tracking Number</p>
            <p className="font-display text-2xl font-bold text-primary mt-1">
              {trackingResult}
            </p>
          </div>
          <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-6">
            <p className="text-sm text-muted-foreground">Estimated Delivery</p>
            <p className="font-semibold text-green-700 mt-1">
              {deliveryType === "express"
                ? "1-2 Business Days"
                : deliveryType === "freight"
                  ? "5-10 Business Days"
                  : "3-5 Business Days"}
            </p>
          </div>
          <Button
            onClick={() => {
              setStep(0);
              setSender(defaultPerson);
              setReceiver(defaultPerson);
              setWeight("");
              setTrackingResult("");
            }}
            className="gradient-saffron text-white border-0"
            data-ocid="booking.primary_button"
          >
            Book Another Shipment
          </Button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="py-12 px-4">
      <div className="container mx-auto max-w-2xl">
        <div className="text-center mb-10">
          <span className="text-primary text-sm font-semibold uppercase tracking-wider">
            Get Started
          </span>
          <h1 className="font-display text-3xl md:text-4xl font-bold mt-2">
            Book a Shipment
          </h1>
          <p className="text-muted-foreground mt-2">
            Fill in the details below to schedule your delivery
          </p>
        </div>

        {/* Step Indicators */}
        <div
          className="flex items-center justify-center gap-0 mb-8"
          data-ocid="booking.panel"
        >
          {steps.map((s, i) => (
            <div key={s.label} className="flex items-center">
              <div
                className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-all ${
                  i === step
                    ? `${s.color} text-white shadow-md`
                    : i < step
                      ? "bg-green-100 text-green-700"
                      : "bg-muted text-muted-foreground"
                }`}
              >
                <s.icon className="w-4 h-4" />
                {s.label}
              </div>
              {i < steps.length - 1 && (
                <div
                  className={`w-8 h-0.5 ${i < step ? "bg-green-500" : "bg-border"}`}
                />
              )}
            </div>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={step}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.25 }}
          >
            <Card className="border-0 shadow-card">
              <CardHeader>
                <CardTitle className="font-display text-xl">
                  {step === 0 && "Sender Details"}
                  {step === 1 && "Receiver Details"}
                  {step === 2 && "Package Details"}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {(step === 0 || step === 1) && (
                  <PersonFields
                    data={step === 0 ? sender : receiver}
                    onChange={(f, v) =>
                      step === 0
                        ? updatePerson(setSender, f, v)
                        : updatePerson(setReceiver, f, v)
                    }
                    prefix={step === 0 ? "sender" : "receiver"}
                  />
                )}

                {step === 2 && (
                  <div className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <Label>Package Size</Label>
                        <Select
                          value={packageSize}
                          onValueChange={(v) =>
                            setPackageSize(v as PackageSize)
                          }
                        >
                          <SelectTrigger data-ocid="booking.select">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value={PackageSize.small}>
                              Small
                            </SelectItem>
                            <SelectItem value={PackageSize.medium}>
                              Medium
                            </SelectItem>
                            <SelectItem value={PackageSize.large}>
                              Large
                            </SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="space-y-1.5">
                        <Label htmlFor="weight">Weight (kg)</Label>
                        <Input
                          id="weight"
                          type="number"
                          min="0.1"
                          step="0.1"
                          value={weight}
                          onChange={(e) => setWeight(e.target.value)}
                          placeholder="e.g. 2.5"
                          data-ocid="booking.input"
                        />
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <Label>Delivery Type</Label>
                        <Select
                          value={deliveryType}
                          onValueChange={(v) =>
                            setDeliveryType(v as DeliveryType)
                          }
                        >
                          <SelectTrigger data-ocid="booking.select">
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
                        <Label>Distance</Label>
                        <Select
                          value={distance}
                          onValueChange={(v) =>
                            setDistance(v as DistanceCategory)
                          }
                        >
                          <SelectTrigger data-ocid="booking.select">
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
                  </div>
                )}

                <div className="flex justify-between pt-2">
                  {step > 0 ? (
                    <Button
                      variant="outline"
                      onClick={() => setStep((s) => s - 1)}
                      data-ocid="booking.secondary_button"
                    >
                      Back
                    </Button>
                  ) : (
                    <div />
                  )}
                  {step < 2 ? (
                    <Button
                      onClick={handleNext}
                      className="gradient-saffron text-white border-0"
                      data-ocid="booking.primary_button"
                    >
                      Next Step
                    </Button>
                  ) : (
                    <Button
                      onClick={handleSubmit}
                      disabled={createShipment.isPending}
                      className="gradient-saffron text-white border-0"
                      data-ocid="booking.submit_button"
                    >
                      {createShipment.isPending ? (
                        <>
                          <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                          Creating...
                        </>
                      ) : (
                        <>
                          <Truck className="w-4 h-4 mr-2" />
                          Book Shipment
                        </>
                      )}
                    </Button>
                  )}
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

function PersonFields({
  data,
  onChange,
  prefix,
}: {
  data: PersonForm;
  onChange: (field: keyof PersonForm, value: string) => void;
  prefix: string;
}) {
  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <Label htmlFor={`${prefix}-name`}>Full Name</Label>
          <Input
            id={`${prefix}-name`}
            value={data.name}
            onChange={(e) => onChange("name", e.target.value)}
            placeholder="John Doe"
            data-ocid={`${prefix}.input`}
          />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor={`${prefix}-email`}>Email</Label>
          <Input
            id={`${prefix}-email`}
            type="email"
            value={data.email}
            onChange={(e) => onChange("email", e.target.value)}
            placeholder="john@example.com"
            data-ocid={`${prefix}.input`}
          />
        </div>
      </div>
      <div className="space-y-1.5">
        <Label htmlFor={`${prefix}-address`}>Address</Label>
        <Input
          id={`${prefix}-address`}
          value={data.address}
          onChange={(e) => onChange("address", e.target.value)}
          placeholder="123 Main St, City, State"
          data-ocid={`${prefix}.input`}
        />
      </div>
      <div className="space-y-1.5">
        <Label htmlFor={`${prefix}-phone`}>Phone Number</Label>
        <Input
          id={`${prefix}-phone`}
          value={data.phone}
          onChange={(e) => onChange("phone", e.target.value)}
          placeholder="+91 98765 43210"
          data-ocid={`${prefix}.input`}
        />
      </div>
    </div>
  );
}
