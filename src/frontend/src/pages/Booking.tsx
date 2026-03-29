import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  CheckCircle,
  FileText,
  Loader2,
  Package,
  Printer,
  Truck,
  User,
} from "lucide-react";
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

function getEstimatedDelivery(deliveryType: DeliveryType) {
  if (deliveryType === "express") return "1-2 Business Days";
  if (deliveryType === "freight") return "5-10 Business Days";
  return "3-5 Business Days";
}

function printReceipt({
  trackingResult,
  sender,
  receiver,
  packageSize,
  weight,
  deliveryType,
  distance,
}: {
  trackingResult: string;
  sender: PersonForm;
  receiver: PersonForm;
  packageSize: PackageSize;
  weight: string;
  deliveryType: DeliveryType;
  distance: DistanceCategory;
}) {
  const date = new Date().toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  });
  const estimatedDelivery = getEstimatedDelivery(deliveryType);
  const html = `<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8" />
  <title>Receipt - ${trackingResult}</title>
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body { font-family: Arial, sans-serif; font-size: 13px; color: #222; background: #fff; }
    .page { max-width: 680px; margin: 0 auto; padding: 24px; }
    .header { background: linear-gradient(135deg, #ff6a00, #ee0979); color: #fff; padding: 20px 24px; border-radius: 8px 8px 0 0; text-align: center; }
    .header h1 { font-size: 18px; font-weight: bold; letter-spacing: 1px; }
    .header h2 { font-size: 13px; margin-top: 4px; opacity: 0.9; }
    .meta { display: flex; justify-content: space-between; padding: 12px 16px; background: #fff8f0; border: 1px solid #ffd09a; border-top: none; }
    .meta span { font-size: 12px; color: #666; }
    .meta strong { color: #333; }
    .divider { border: none; border-top: 2px dashed #e0c080; margin: 12px 0; }
    .section { padding: 12px 16px; }
    .section-title { font-size: 11px; font-weight: bold; text-transform: uppercase; letter-spacing: 1px; color: #ee0979; margin-bottom: 8px; }
    .row { display: flex; justify-content: space-between; margin-bottom: 5px; }
    .row .label { color: #666; }
    .row .value { font-weight: 600; color: #222; text-align: right; max-width: 60%; }
    .grid2 { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; padding: 12px 16px; }
    .grid2 .col-title { font-size: 11px; font-weight: bold; text-transform: uppercase; letter-spacing: 1px; color: #6a0dad; margin-bottom: 6px; }
    .footer { background: #1a1a2e; color: #fff; text-align: center; padding: 14px; border-radius: 0 0 8px 8px; font-size: 11px; line-height: 1.7; }
    .badge { display: inline-block; background: #d4f5e9; color: #0a7a4e; padding: 2px 10px; border-radius: 12px; font-size: 11px; font-weight: bold; }
    @media print {
      body { -webkit-print-color-adjust: exact; print-color-adjust: exact; }
    }
  </style>
</head>
<body>
<div class="page">
  <div class="header">
    <h1>🚚 MOKARIYA COURIER SERVICE ALL INDIA</h1>
    <h2>🧾 BOOKING RECEIPT</h2>
  </div>
  <div class="meta">
    <span>Receipt No: <strong>${trackingResult}</strong></span>
    <span>Date: <strong>${date}</strong></span>
  </div>

  <hr class="divider" />

  <div class="grid2">
    <div>
      <div class="col-title">📤 Sender Details</div>
      <div class="row"><span class="label">Name</span><span class="value">${sender.name}</span></div>
      <div class="row"><span class="label">Email</span><span class="value">${sender.email}</span></div>
      <div class="row"><span class="label">Phone</span><span class="value">${sender.phone}</span></div>
      <div class="row"><span class="label">Address</span><span class="value">${sender.address}</span></div>
    </div>
    <div>
      <div class="col-title">📥 Receiver Details</div>
      <div class="row"><span class="label">Name</span><span class="value">${receiver.name}</span></div>
      <div class="row"><span class="label">Email</span><span class="value">${receiver.email}</span></div>
      <div class="row"><span class="label">Phone</span><span class="value">${receiver.phone}</span></div>
      <div class="row"><span class="label">Address</span><span class="value">${receiver.address}</span></div>
    </div>
  </div>

  <hr class="divider" />

  <div class="section">
    <div class="section-title">📦 Shipment Details</div>
    <div class="row"><span class="label">Tracking Number</span><span class="value">${trackingResult}</span></div>
    <div class="row"><span class="label">Package Size</span><span class="value">${packageSize.charAt(0).toUpperCase() + packageSize.slice(1)}</span></div>
    <div class="row"><span class="label">Weight</span><span class="value">${weight} kg</span></div>
    <div class="row"><span class="label">Delivery Type</span><span class="value">${deliveryType.charAt(0).toUpperCase() + deliveryType.slice(1)}</span></div>
    <div class="row"><span class="label">Distance Category</span><span class="value">${distance.charAt(0).toUpperCase() + distance.slice(1)}</span></div>
    <div class="row"><span class="label">Estimated Delivery</span><span class="value">${estimatedDelivery}</span></div>
    <div class="row"><span class="label">Status</span><span class="value"><span class="badge">✅ Booked / Pending</span></span></div>
  </div>

  <hr class="divider" />

  <div class="footer">
    Thank you for choosing Mokariya Courier Service<br />
    🇮🇳 All India Available &nbsp;|&nbsp; 📞 Ph: +91-98112-72404<br />
    <span style="opacity:0.7;font-size:10px;">This is a system-generated receipt. No signature required.</span>
  </div>
</div>
<script>window.onload = function() { window.print(); }<\/script>
</body>
</html>`;

  const win = window.open("", "_blank");
  if (win) {
    win.document.write(html);
    win.document.close();
  }
}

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
  const [showReceipt, setShowReceipt] = useState(false);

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

  const receiptProps = {
    trackingResult,
    sender,
    receiver,
    packageSize,
    weight,
    deliveryType,
    distance,
  };

  if (trackingResult) {
    const estimatedDelivery = getEstimatedDelivery(deliveryType);
    const date = new Date().toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "long",
      year: "numeric",
    });

    return (
      <div className="min-h-[60vh] flex items-center justify-center py-16 px-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center max-w-md w-full"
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
              {estimatedDelivery}
            </p>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col gap-3">
            {/* PRIMARY: Print Receipt — most dominant */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15 }}
            >
              <Button
                className="w-full text-white border-0 text-base font-bold py-6 shadow-lg hover:shadow-xl transition-all"
                style={{
                  background:
                    "linear-gradient(135deg, #16a34a 0%, #0284c7 100%)",
                }}
                onClick={() => printReceipt(receiptProps)}
                data-ocid="booking.primary_button"
              >
                <Printer className="w-5 h-5 mr-2" />
                🖨️ Print Receipt
              </Button>
            </motion.div>

            {/* Secondary row */}
            <div className="flex gap-3">
              <Button
                variant="outline"
                className="flex-1 border-orange-400 text-orange-600 hover:bg-orange-50"
                onClick={() => setShowReceipt(true)}
                data-ocid="booking.open_modal_button"
              >
                <FileText className="w-4 h-4 mr-2" />
                View Receipt
              </Button>
              <Button
                variant="outline"
                className="flex-1 border-gray-300 text-gray-600 hover:bg-gray-50"
                onClick={() => {
                  setStep(0);
                  setSender(defaultPerson);
                  setReceiver(defaultPerson);
                  setWeight("");
                  setTrackingResult("");
                }}
                data-ocid="booking.secondary_button"
              >
                Book Another
              </Button>
            </div>

            {/* Hint note */}
            <p className="text-xs text-muted-foreground mt-1">
              🖨️ Click{" "}
              <span className="font-semibold text-green-700">
                Print Receipt
              </span>{" "}
              to get your booking document
            </p>
          </div>
        </motion.div>

        {/* Receipt Modal */}
        <Dialog open={showReceipt} onOpenChange={setShowReceipt}>
          <DialogContent
            className="max-w-2xl max-h-[90vh] overflow-y-auto p-0"
            data-ocid="booking.dialog"
          >
            <DialogHeader className="sr-only">
              <DialogTitle>Booking Receipt</DialogTitle>
            </DialogHeader>

            {/* Receipt Header */}
            <div
              className="text-white text-center py-6 px-4"
              style={{
                background: "linear-gradient(135deg, #ff6a00, #ee0979)",
              }}
            >
              <h2 className="text-xl font-bold tracking-wide">
                🚚 MOKARIYA COURIER SERVICE ALL INDIA
              </h2>
              <p className="text-sm mt-1 opacity-90">🧾 BOOKING RECEIPT</p>
            </div>

            <div className="flex justify-between px-5 py-3 bg-orange-50 border-b border-orange-200 text-sm">
              <span className="text-muted-foreground">
                Receipt No:{" "}
                <strong className="text-foreground">{trackingResult}</strong>
              </span>
              <span className="text-muted-foreground">
                Date: <strong className="text-foreground">{date}</strong>
              </span>
            </div>

            <div className="p-5 space-y-4">
              {/* Sender / Receiver */}
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <p className="text-xs font-bold uppercase tracking-wider text-purple-600">
                    📤 Sender
                  </p>
                  <ReceiptRow label="Name" value={sender.name} />
                  <ReceiptRow label="Email" value={sender.email} />
                  <ReceiptRow label="Phone" value={sender.phone} />
                  <ReceiptRow label="Address" value={sender.address} />
                </div>
                <div className="space-y-2">
                  <p className="text-xs font-bold uppercase tracking-wider text-blue-600">
                    📥 Receiver
                  </p>
                  <ReceiptRow label="Name" value={receiver.name} />
                  <ReceiptRow label="Email" value={receiver.email} />
                  <ReceiptRow label="Phone" value={receiver.phone} />
                  <ReceiptRow label="Address" value={receiver.address} />
                </div>
              </div>

              <hr className="border-dashed border-orange-300" />

              {/* Shipment Details */}
              <div className="space-y-2">
                <p className="text-xs font-bold uppercase tracking-wider text-orange-600">
                  📦 Shipment Details
                </p>
                <ReceiptRow label="Tracking Number" value={trackingResult} />
                <ReceiptRow
                  label="Package Size"
                  value={
                    packageSize.charAt(0).toUpperCase() + packageSize.slice(1)
                  }
                />
                <ReceiptRow label="Weight" value={`${weight} kg`} />
                <ReceiptRow
                  label="Delivery Type"
                  value={
                    deliveryType.charAt(0).toUpperCase() + deliveryType.slice(1)
                  }
                />
                <ReceiptRow
                  label="Distance Category"
                  value={distance.charAt(0).toUpperCase() + distance.slice(1)}
                />
                <ReceiptRow
                  label="Estimated Delivery"
                  value={estimatedDelivery}
                />
                <div className="flex justify-between">
                  <span className="text-sm text-muted-foreground">Status</span>
                  <span className="text-xs bg-green-100 text-green-700 px-3 py-0.5 rounded-full font-semibold">
                    ✅ Booked / Pending
                  </span>
                </div>
              </div>

              <hr className="border-dashed border-orange-300" />

              {/* Footer */}
              <div className="text-center text-xs text-muted-foreground bg-gray-900 text-white rounded-lg py-4 px-3 space-y-1">
                <p className="font-semibold">
                  Thank you for choosing Mokariya Courier Service
                </p>
                <p>
                  🇮🇳 All India Available &nbsp;|&nbsp; 📞 Ph: +91-98112-72404
                </p>
                <p className="opacity-60">
                  System-generated receipt. No signature required.
                </p>
              </div>

              {/* Modal Actions */}
              <div className="flex gap-3 pt-1">
                <Button
                  className="flex-1 bg-blue-600 hover:bg-blue-700 text-white"
                  onClick={() => printReceipt(receiptProps)}
                  data-ocid="booking.confirm_button"
                >
                  <Printer className="w-4 h-4 mr-2" />
                  Print Receipt
                </Button>
                <Button
                  variant="outline"
                  className="flex-1"
                  onClick={() => setShowReceipt(false)}
                  data-ocid="booking.close_button"
                >
                  Close
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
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

                <div className="flex justify-between items-center pt-2">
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
                    <div className="flex items-center gap-3">
                      <span className="text-xs text-muted-foreground flex items-center gap-1">
                        🧾 <span>Receipt available after booking</span>
                      </span>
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
                    </div>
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

function ReceiptRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between text-sm">
      <span className="text-muted-foreground">{label}</span>
      <span className="font-medium text-right max-w-[60%]">{value}</span>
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
