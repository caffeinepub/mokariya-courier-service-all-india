import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { CalendarCheck, Clock } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";

const slots = [
  { label: "Morning", time: "9:00 – 11:00 AM", emoji: "🌅" },
  { label: "Afternoon", time: "12:00 – 2:00 PM", emoji: "☀️" },
  { label: "Evening", time: "3:00 – 6:00 PM", emoji: "🌆" },
  { label: "Night", time: "7:00 – 9:00 PM", emoji: "🌙" },
];

function getNext7Days() {
  const days: Date[] = [];
  for (let i = 0; i < 7; i++) {
    const d = new Date();
    d.setDate(d.getDate() + i);
    days.push(d);
  }
  return days;
}

export default function PickupScheduler() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [pincode, setPincode] = useState("");
  const [selectedDay, setSelectedDay] = useState<Date | null>(null);
  const [selectedSlot, setSelectedSlot] = useState("");
  const [confirmed, setConfirmed] = useState(false);

  const days = getNext7Days();

  const handleSchedule = () => {
    if (
      !name ||
      !phone ||
      !address ||
      !pincode ||
      !selectedDay ||
      !selectedSlot
    ) {
      toast.error("Please fill all fields and select date & time slot");
      return;
    }
    setConfirmed(true);
    toast.success("🗓️ Pickup scheduled successfully!");
  };

  if (confirmed) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-lime-50 via-green-50 to-teal-50 flex items-center justify-center p-4">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
        >
          <Card className="max-w-md w-full border-green-300 shadow-2xl">
            <div className="h-2 bg-gradient-to-r from-lime-400 to-teal-500" />
            <CardContent className="p-8 text-center">
              <div className="text-6xl mb-4">✅</div>
              <h2 className="text-2xl font-bold text-green-700 mb-4">
                Pickup Confirmed!
              </h2>
              <div className="text-left space-y-2 bg-green-50 rounded-xl p-4 text-sm">
                <p>
                  <span className="font-semibold">Name:</span> {name}
                </p>
                <p>
                  <span className="font-semibold">Phone:</span> {phone}
                </p>
                <p>
                  <span className="font-semibold">Address:</span> {address},{" "}
                  {pincode}
                </p>
                <p>
                  <span className="font-semibold">Date:</span>{" "}
                  {selectedDay?.toDateString()}
                </p>
                <p>
                  <span className="font-semibold">Slot:</span>{" "}
                  {slots.find((s) => s.label === selectedSlot)?.emoji}{" "}
                  {selectedSlot} (
                  {slots.find((s) => s.label === selectedSlot)?.time})
                </p>
              </div>
              <Button
                className="mt-6 w-full bg-gradient-to-r from-lime-500 to-teal-500 text-white border-0"
                onClick={() => setConfirmed(false)}
                data-ocid="pickup.secondary_button"
              >
                Schedule Another Pickup
              </Button>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-lime-50 via-green-50 to-teal-50">
      <div className="bg-gradient-to-r from-lime-600 via-green-600 to-teal-600 text-white py-12 px-4">
        <div className="container mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <CalendarCheck className="w-12 h-12 mx-auto mb-3 text-lime-200" />
            <h1 className="text-3xl font-bold mb-2">🗓️ Schedule Pickup</h1>
            <p className="text-lime-200">
              Book a home pickup at your convenience
            </p>
          </motion.div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8 max-w-2xl">
        <Card className="border-lime-200 shadow-xl">
          <CardHeader className="bg-gradient-to-r from-lime-50 to-teal-50">
            <CardTitle className="text-green-700">
              Your Pickup Details
            </CardTitle>
          </CardHeader>
          <CardContent className="p-6 space-y-5">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label className="text-green-700 font-semibold">
                  Full Name
                </Label>
                <Input
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter your name"
                  className="mt-1"
                  data-ocid="pickup.input"
                />
              </div>
              <div>
                <Label className="text-green-700 font-semibold">
                  Phone Number
                </Label>
                <Input
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="9XXXXXXXXX"
                  className="mt-1"
                  data-ocid="pickup.input"
                />
              </div>
              <div className="md:col-span-2">
                <Label className="text-green-700 font-semibold">
                  Pickup Address
                </Label>
                <Input
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="House/Flat, Street, Area"
                  className="mt-1"
                  data-ocid="pickup.input"
                />
              </div>
              <div>
                <Label className="text-green-700 font-semibold">Pincode</Label>
                <Input
                  value={pincode}
                  onChange={(e) => setPincode(e.target.value)}
                  placeholder="6-digit pincode"
                  className="mt-1"
                  data-ocid="pickup.input"
                />
              </div>
            </div>

            <div>
              <Label className="text-green-700 font-semibold flex items-center gap-2">
                <CalendarCheck className="w-4 h-4" /> Select Date
              </Label>
              <div className="flex gap-2 flex-wrap mt-2">
                {days.map((d) => (
                  <button
                    key={d.toISOString()}
                    type="button"
                    onClick={() => setSelectedDay(d)}
                    className={`px-3 py-2 rounded-xl border-2 text-sm font-semibold transition-all ${
                      selectedDay?.toDateString() === d.toDateString()
                        ? "border-green-500 bg-green-500 text-white shadow-lg"
                        : "border-green-200 text-green-700 hover:border-green-400 bg-white"
                    }`}
                    data-ocid="pickup.toggle"
                  >
                    <div className="text-xs">
                      {d.toLocaleDateString("en-IN", { weekday: "short" })}
                    </div>
                    <div>{d.getDate()}</div>
                  </button>
                ))}
              </div>
            </div>

            <div>
              <Label className="text-green-700 font-semibold flex items-center gap-2">
                <Clock className="w-4 h-4" /> Select Time Slot
              </Label>
              <div className="grid grid-cols-2 gap-3 mt-2">
                {slots.map((s) => (
                  <button
                    key={s.label}
                    type="button"
                    onClick={() => setSelectedSlot(s.label)}
                    className={`p-3 rounded-xl border-2 text-left transition-all ${
                      selectedSlot === s.label
                        ? "border-teal-500 bg-teal-500 text-white shadow-lg"
                        : "border-teal-200 text-teal-700 hover:border-teal-400 bg-white"
                    }`}
                    data-ocid="pickup.toggle"
                  >
                    <div className="text-2xl">{s.emoji}</div>
                    <div className="font-semibold text-sm">{s.label}</div>
                    <div className="text-xs opacity-80">{s.time}</div>
                  </button>
                ))}
              </div>
            </div>

            <Button
              className="w-full bg-gradient-to-r from-lime-500 to-teal-500 text-white border-0 font-bold py-3"
              onClick={handleSchedule}
              data-ocid="pickup.submit_button"
            >
              📅 Schedule Pickup
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
