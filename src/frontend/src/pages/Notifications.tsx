import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Bell } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";

const notifGroups = [
  {
    category: "📦 Shipment Alerts",
    color: "from-orange-400 to-amber-400",
    items: [
      {
        key: "delivery",
        label: "Delivery Notifications",
        desc: "Get notified when your package is delivered",
      },
      {
        key: "delay",
        label: "Delay Warnings",
        desc: "Alert if your shipment is delayed",
      },
      {
        key: "pickup_reminder",
        label: "Pickup Reminders",
        desc: "Remind before scheduled pickup",
      },
      {
        key: "delivery_confirm",
        label: "Delivery Confirmation",
        desc: "Confirm receipt of package",
      },
    ],
  },
  {
    category: "📱 Communication",
    color: "from-blue-400 to-cyan-400",
    items: [
      { key: "sms", label: "SMS Alerts", desc: "Receive updates via SMS" },
      {
        key: "email",
        label: "Email Updates",
        desc: "Detailed updates in your inbox",
      },
    ],
  },
  {
    category: "🎁 Promotions",
    color: "from-purple-400 to-pink-400",
    items: [
      {
        key: "offers",
        label: "Offer Alerts",
        desc: "Be first to know about discounts",
      },
      {
        key: "bulk_reports",
        label: "Bulk Reports",
        desc: "Weekly shipment summary reports",
      },
    ],
  },
];

export default function Notifications() {
  const [prefs, setPrefs] = useState<Record<string, boolean>>({
    delivery: true,
    delay: true,
    pickup_reminder: true,
    delivery_confirm: false,
    sms: true,
    email: false,
    offers: true,
    bulk_reports: false,
  });
  const [phone, setPhone] = useState("9811272404");

  const toggle = (key: string) => {
    setPrefs((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-sky-50 via-blue-50 to-indigo-50">
      <div className="bg-gradient-to-r from-sky-600 via-blue-600 to-indigo-600 text-white py-12 px-4">
        <div className="container mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <Bell className="w-12 h-12 mx-auto mb-3 text-sky-200" />
            <h1 className="text-3xl font-bold mb-2">
              🔔 Notification Preferences
            </h1>
            <p className="text-sky-200">
              Choose how and when you want to be notified
            </p>
          </motion.div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8 max-w-2xl">
        <Card className="border-sky-200 shadow-lg mb-6">
          <CardHeader className="bg-sky-50">
            <CardTitle className="text-sky-700 flex items-center gap-2">
              📞 SMS Phone Number
            </CardTitle>
          </CardHeader>
          <CardContent className="p-4">
            <Label className="text-sky-700">Phone for SMS alerts</Label>
            <Input
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="Enter your phone number"
              className="mt-1"
              data-ocid="notifications.input"
            />
          </CardContent>
        </Card>

        {notifGroups.map((group, gi) => (
          <motion.div
            key={group.category}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: gi * 0.1 }}
          >
            <Card className="border-blue-100 shadow-md mb-4 overflow-hidden">
              <div className={`h-1.5 bg-gradient-to-r ${group.color}`} />
              <CardHeader className="pb-2">
                <CardTitle className="text-base">{group.category}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {group.items.map((item) => (
                  <div
                    key={item.key}
                    className="flex items-center justify-between"
                  >
                    <div>
                      <p className="font-semibold text-sm">{item.label}</p>
                      <p className="text-xs text-gray-500">{item.desc}</p>
                    </div>
                    <Switch
                      checked={prefs[item.key]}
                      onCheckedChange={() => toggle(item.key)}
                      data-ocid="notifications.switch"
                    />
                  </div>
                ))}
              </CardContent>
            </Card>
          </motion.div>
        ))}

        <Button
          className="w-full bg-gradient-to-r from-sky-500 to-indigo-500 text-white border-0 font-bold py-3 mt-2"
          onClick={() => toast.success("✅ Notification preferences saved!")}
          data-ocid="notifications.submit_button"
        >
          💾 Save Preferences
        </Button>
      </div>
    </div>
  );
}
