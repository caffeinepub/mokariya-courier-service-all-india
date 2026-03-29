import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Link } from "@tanstack/react-router";
import {
  CheckCircle,
  Clock,
  History,
  Loader2,
  Package,
  Printer,
  Search,
  Truck,
  XCircle,
} from "lucide-react";
import { motion } from "motion/react";
import { useMemo, useState } from "react";
import { ShipmentStatus } from "../backend";
import { useInternetIdentity } from "../hooks/useInternetIdentity";
import { useMyShipments } from "../hooks/useQueries";

const statusColors: Record<string, string> = {
  [ShipmentStatus.pending]:
    "bg-yellow-500/20 text-yellow-300 border-yellow-500/30",
  [ShipmentStatus.picked_up]: "bg-blue-500/20 text-blue-300 border-blue-500/30",
  [ShipmentStatus.in_transit]:
    "bg-purple-500/20 text-purple-300 border-purple-500/30",
  [ShipmentStatus.out_for_delivery]:
    "bg-orange-500/20 text-orange-300 border-orange-500/30",
  [ShipmentStatus.delivered]:
    "bg-green-500/20 text-green-300 border-green-500/30",
  cancelled: "bg-red-500/20 text-red-300 border-red-500/30",
};

const statusColorsPrint: Record<string, string> = {
  [ShipmentStatus.pending]: "#d97706",
  [ShipmentStatus.picked_up]: "#2563eb",
  [ShipmentStatus.in_transit]: "#7c3aed",
  [ShipmentStatus.out_for_delivery]: "#ea580c",
  [ShipmentStatus.delivered]: "#16a34a",
  cancelled: "#dc2626",
};

type FilterTab = "all" | "delivered" | "in_transit" | "pending" | "cancelled";

const filterTabs: {
  key: FilterTab;
  label: string;
  color: string;
  activeColor: string;
}[] = [
  {
    key: "all",
    label: "All",
    color: "border-gray-600 text-gray-400",
    activeColor:
      "bg-gradient-to-r from-orange-500 to-amber-500 text-white border-transparent",
  },
  {
    key: "delivered",
    label: "✅ Delivered",
    color: "border-green-700 text-green-400",
    activeColor: "bg-green-600 text-white border-transparent",
  },
  {
    key: "in_transit",
    label: "🚚 In Transit",
    color: "border-purple-700 text-purple-400",
    activeColor: "bg-purple-600 text-white border-transparent",
  },
  {
    key: "pending",
    label: "⏳ Pending",
    color: "border-yellow-700 text-yellow-400",
    activeColor: "bg-yellow-600 text-white border-transparent",
  },
  {
    key: "cancelled",
    label: "❌ Cancelled",
    color: "border-red-700 text-red-400",
    activeColor: "bg-red-600 text-white border-transparent",
  },
];

function getETA(deliveryType: string): string {
  if (deliveryType === "express") return "1–2 Business Days";
  if (deliveryType === "freight") return "5–10 Business Days";
  return "3–5 Business Days";
}

function formatPrice(price: bigint | number): string {
  const val = Number(price) / 100;
  return `₹${val.toFixed(2)}`;
}

type Shipment = NonNullable<ReturnType<typeof useMyShipments>["data"]>[number];

function buildReceiptHTML(shipment: Shipment): string {
  const statusKey = String(shipment.status);
  const statusLabel = statusKey.replace(/_/g, " ");
  const statusColor = statusColorsPrint[statusKey] || "#666";
  const bookedOn = new Date(Number(shipment.createdAt)).toLocaleDateString(
    "en-IN",
    { day: "2-digit", month: "long", year: "numeric" },
  );
  const amount = formatPrice(shipment.price);
  const eta = getETA(String(shipment.deliveryType));

  return `<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8" />
  <title>Receipt - ${shipment.trackingNumber}</title>
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body { font-family: Arial, sans-serif; background: #fff; color: #111; padding: 24px; }
    .receipt { max-width: 600px; margin: 0 auto; border: 2px solid #111; border-radius: 8px; overflow: hidden; }
    .receipt-header { background: linear-gradient(135deg, #f97316, #d97706); color: #fff; padding: 24px; text-align: center; }
    .company-name { font-size: 20px; font-weight: 900; letter-spacing: 1px; }
    .receipt-title { font-size: 13px; letter-spacing: 4px; margin-top: 4px; opacity: 0.85; }
    .receipt-body { padding: 24px; }
    .divider { border: none; border-top: 1px dashed #ccc; margin: 16px 0; }
    .section-title { font-size: 11px; font-weight: 700; text-transform: uppercase; color: #f97316; margin-bottom: 8px; letter-spacing: 1px; }
    .info-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; margin-bottom: 4px; }
    .info-item label { font-size: 10px; color: #666; display: block; margin-bottom: 2px; }
    .info-item span { font-size: 13px; font-weight: 600; }
    table { width: 100%; border-collapse: collapse; font-size: 12px; }
    table th { text-align: left; padding: 6px 8px; background: #f5f5f5; font-size: 10px; text-transform: uppercase; color: #666; letter-spacing: 0.5px; }
    table td { padding: 8px; border-bottom: 1px solid #eee; }
    .status-badge { display: inline-block; padding: 2px 8px; border-radius: 20px; font-size: 11px; font-weight: 700; color: #fff; background: ${statusColor}; }
    .amount-section { text-align: center; padding: 16px; background: #f0fdf4; border-radius: 8px; margin-top: 16px; }
    .amount-label { font-size: 12px; color: #666; margin-bottom: 4px; }
    .amount-value { font-size: 32px; font-weight: 900; color: #16a34a; }
    .receipt-footer { background: #111; color: #ccc; text-align: center; padding: 14px; font-size: 11px; line-height: 1.6; }
    .receipt-footer strong { color: #f97316; }
    @media print { body { padding: 0; } .receipt { border-radius: 0; } }
  </style>
</head>
<body>
  <div class="receipt">
    <div class="receipt-header">
      <div class="company-name">🚚 MOKARIYA COURIER SERVICE</div>
      <div style="font-size:11px;opacity:0.8;margin-top:2px;">ALL INDIA AVAILABLE</div>
      <div class="receipt-title">OFFICIAL RECEIPT</div>
    </div>
    <div class="receipt-body">
      <div class="info-grid" style="margin-bottom:8px;">
        <div class="info-item">
          <label>Receipt / Tracking No.</label>
          <span style="color:#f97316;">#${shipment.trackingNumber}</span>
        </div>
        <div class="info-item">
          <label>Date Issued</label>
          <span>${bookedOn}</span>
        </div>
      </div>

      <hr class="divider" />

      <div class="info-grid">
        <div>
          <p class="section-title">📤 Sender</p>
          <div class="info-item"><label>Name</label><span>${shipment.sender.name}</span></div>
          <div class="info-item"><label>Phone</label><span>${shipment.sender.phone}</span></div>
          <div class="info-item"><label>Address</label><span>${shipment.sender.address}</span></div>
        </div>
        <div>
          <p class="section-title">📥 Receiver</p>
          <div class="info-item"><label>Name</label><span>${shipment.receiver.name}</span></div>
          <div class="info-item"><label>Phone</label><span>${shipment.receiver.phone}</span></div>
          <div class="info-item"><label>Address</label><span>${shipment.receiver.address}</span></div>
        </div>
      </div>

      <hr class="divider" />

      <p class="section-title">📦 Shipment Details</p>
      <table>
        <thead>
          <tr>
            <th>Field</th>
            <th>Details</th>
          </tr>
        </thead>
        <tbody>
          <tr><td>Tracking Number</td><td><strong>${shipment.trackingNumber}</strong></td></tr>
          <tr><td>Package Size</td><td style="text-transform:capitalize;">${String(shipment.packageSize)}</td></tr>
          <tr><td>Weight</td><td>${Number(shipment.packageWeight)} kg</td></tr>
          <tr><td>Delivery Type</td><td style="text-transform:capitalize;">${String(shipment.deliveryType)}</td></tr>
          <tr><td>Distance Category</td><td style="text-transform:capitalize;">${String(shipment.distanceCategory)}</td></tr>
          <tr><td>Status</td><td><span class="status-badge">${statusLabel.toUpperCase()}</span></td></tr>
          <tr><td>ETA</td><td>${eta}</td></tr>
        </tbody>
      </table>

      <div class="amount-section">
        <div class="amount-label">TOTAL AMOUNT PAID</div>
        <div class="amount-value">${amount}</div>
      </div>
    </div>
    <div class="receipt-footer">
      <strong>Thank you for choosing Mokariya Courier Service!</strong><br />
      All India Available &nbsp;|&nbsp; Ph: +91-98112-72404<br />
      Powered by Mokariya Courier Service All India
    </div>
  </div>
</body>
</html>`;
}

function ReceiptModal({
  shipment,
  onClose,
}: {
  shipment: Shipment | null;
  onClose: () => void;
}) {
  if (!shipment) return null;

  const statusKey = String(shipment.status);
  const statusLabel = statusKey.replace(/_/g, " ");
  const bookedOn = new Date(Number(shipment.createdAt)).toLocaleDateString(
    "en-IN",
    { day: "2-digit", month: "long", year: "numeric" },
  );
  const eta = getETA(String(shipment.deliveryType));

  const handlePrint = () => {
    const html = buildReceiptHTML(shipment);
    const win = window.open("", "_blank");
    if (!win) return;
    win.document.write(html);
    win.document.close();
    win.focus();
    setTimeout(() => {
      win.print();
    }, 300);
  };

  return (
    <Dialog open={!!shipment} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="max-w-2xl w-full bg-[#0e0e0e] border border-gray-800 text-white p-0 overflow-hidden max-h-[90vh] overflow-y-auto">
        {/* Receipt Header */}
        <div className="bg-gradient-to-r from-orange-500 to-amber-500 px-6 py-5 text-center">
          <DialogHeader>
            <DialogTitle className="text-white text-xl font-black tracking-wide">
              🚚 MOKARIYA COURIER SERVICE
            </DialogTitle>
          </DialogHeader>
          <p className="text-white/80 text-xs mt-1">ALL INDIA AVAILABLE</p>
          <p className="text-white/90 text-sm font-bold tracking-widest mt-2">
            OFFICIAL RECEIPT
          </p>
        </div>

        <div className="px-6 py-4 space-y-4">
          {/* Receipt meta */}
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <p className="text-gray-500 text-xs">Receipt / Tracking No.</p>
              <p className="font-bold text-orange-400">
                #{shipment.trackingNumber}
              </p>
            </div>
            <div>
              <p className="text-gray-500 text-xs">Date Issued</p>
              <p className="font-semibold text-white">{bookedOn}</p>
            </div>
          </div>

          <hr className="border-dashed border-gray-700" />

          {/* Sender / Receiver */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-[#1a1a1a] rounded-lg p-3 border border-gray-800">
              <p className="text-orange-400 text-xs font-bold uppercase tracking-widest mb-2">
                📤 Sender
              </p>
              <p className="text-gray-400 text-xs">Name</p>
              <p className="text-white font-semibold text-sm">
                {shipment.sender.name}
              </p>
              <p className="text-gray-400 text-xs mt-1">Phone</p>
              <p className="text-white text-sm">{shipment.sender.phone}</p>
              <p className="text-gray-400 text-xs mt-1">Address</p>
              <p className="text-white text-sm">{shipment.sender.address}</p>
            </div>
            <div className="bg-[#1a1a1a] rounded-lg p-3 border border-gray-800">
              <p className="text-orange-400 text-xs font-bold uppercase tracking-widest mb-2">
                📥 Receiver
              </p>
              <p className="text-gray-400 text-xs">Name</p>
              <p className="text-white font-semibold text-sm">
                {shipment.receiver.name}
              </p>
              <p className="text-gray-400 text-xs mt-1">Phone</p>
              <p className="text-white text-sm">{shipment.receiver.phone}</p>
              <p className="text-gray-400 text-xs mt-1">Address</p>
              <p className="text-white text-sm">{shipment.receiver.address}</p>
            </div>
          </div>

          <hr className="border-dashed border-gray-700" />

          {/* Shipment details */}
          <div>
            <p className="text-orange-400 text-xs font-bold uppercase tracking-widest mb-2">
              📦 Shipment Details
            </p>
            <div className="bg-[#1a1a1a] rounded-lg border border-gray-800 overflow-hidden">
              <table className="w-full text-sm">
                <tbody>
                  {(
                    [
                      ["Tracking Number", `#${shipment.trackingNumber}`],
                      ["Package Size", String(shipment.packageSize)],
                      ["Weight", `${Number(shipment.packageWeight)} kg`],
                      ["Delivery Type", String(shipment.deliveryType)],
                      ["Distance Category", String(shipment.distanceCategory)],
                      ["ETA", eta],
                    ] as [string, string][]
                  ).map(([label, value], i) => (
                    <tr key={label} className={i % 2 === 0 ? "bg-white/5" : ""}>
                      <td className="px-3 py-2 text-gray-400 text-xs w-40">
                        {label}
                      </td>
                      <td className="px-3 py-2 text-white font-medium capitalize">
                        {value}
                      </td>
                    </tr>
                  ))}
                  <tr className="bg-white/5">
                    <td className="px-3 py-2 text-gray-400 text-xs w-40">
                      Status
                    </td>
                    <td className="px-3 py-2">
                      <Badge
                        className={`text-xs border font-semibold capitalize ${
                          statusColors[statusKey] ||
                          "bg-gray-500/20 text-gray-300 border-gray-500/30"
                        }`}
                      >
                        {statusLabel}
                      </Badge>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <hr className="border-dashed border-gray-700" />

          {/* Amount */}
          <div className="bg-green-950/40 border border-green-800/40 rounded-lg p-4 text-center">
            <p className="text-gray-400 text-xs uppercase tracking-widest mb-1">
              Total Amount Paid
            </p>
            <p className="text-green-400 text-4xl font-black">
              {formatPrice(shipment.price)}
            </p>
          </div>

          {/* Footer */}
          <div className="bg-[#111] border border-gray-800 rounded-lg p-3 text-center">
            <p className="text-orange-400 text-xs font-semibold">
              Thank you for choosing Mokariya Courier Service!
            </p>
            <p className="text-gray-500 text-xs mt-1">
              All India Available &nbsp;|&nbsp; Ph: +91-98112-72404
            </p>
          </div>

          {/* Actions */}
          <div className="flex gap-3 pt-1 pb-2">
            <Button
              onClick={handlePrint}
              className="flex-1 bg-gradient-to-r from-orange-500 to-amber-500 text-white border-0 font-bold"
              data-ocid="booking_history.print_button"
            >
              <Printer className="w-4 h-4 mr-2" />
              🖨️ Print Receipt
            </Button>
            <Button
              variant="outline"
              onClick={onClose}
              className="flex-1 border-gray-700 text-gray-300 hover:bg-gray-800"
              data-ocid="booking_history.close_button"
            >
              Close
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

export default function BookingHistory() {
  const { identity, login, isLoggingIn } = useInternetIdentity();
  const { data: shipments, isLoading } = useMyShipments();
  const [search, setSearch] = useState("");
  const [activeFilter, setActiveFilter] = useState<FilterTab>("all");
  const [receiptShipment, setReceiptShipment] = useState<Shipment | null>(null);

  const filtered = useMemo(() => {
    if (!shipments) return [];
    return shipments.filter((s) => {
      const statusKey = String(s.status);
      const matchesFilter =
        activeFilter === "all" ||
        (activeFilter === "delivered" &&
          statusKey === ShipmentStatus.delivered) ||
        (activeFilter === "in_transit" &&
          (statusKey === ShipmentStatus.in_transit ||
            statusKey === ShipmentStatus.picked_up ||
            statusKey === ShipmentStatus.out_for_delivery)) ||
        (activeFilter === "pending" && statusKey === ShipmentStatus.pending) ||
        (activeFilter === "cancelled" && statusKey === "cancelled");

      const q = search.toLowerCase();
      const matchesSearch =
        !q ||
        s.trackingNumber.toLowerCase().includes(q) ||
        s.sender.name.toLowerCase().includes(q) ||
        s.receiver.name.toLowerCase().includes(q);

      return matchesFilter && matchesSearch;
    });
  }, [shipments, activeFilter, search]);

  const stats = useMemo(() => {
    if (!shipments) return { total: 0, delivered: 0, active: 0, cancelled: 0 };
    return {
      total: shipments.length,
      delivered: shipments.filter(
        (s) => String(s.status) === ShipmentStatus.delivered,
      ).length,
      active: shipments.filter((s) => {
        const k = String(s.status);
        return (
          k === ShipmentStatus.pending ||
          k === ShipmentStatus.picked_up ||
          k === ShipmentStatus.in_transit ||
          k === ShipmentStatus.out_for_delivery
        );
      }).length,
      cancelled: shipments.filter((s) => String(s.status) === "cancelled")
        .length,
    };
  }, [shipments]);

  if (!identity) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center py-16 px-4">
        <Card className="border border-orange-900/30 bg-[#111] shadow-2xl max-w-sm w-full">
          <CardContent className="p-8 text-center">
            <div className="w-14 h-14 rounded-full bg-orange-500/20 flex items-center justify-center mx-auto mb-4">
              <History className="w-7 h-7 text-orange-400" />
            </div>
            <h2 className="font-bold text-xl mb-2 text-white">
              Login Required
            </h2>
            <p className="text-gray-400 text-sm mb-6">
              Please login to view your booking history.
            </p>
            <Button
              onClick={login}
              disabled={isLoggingIn}
              className="bg-gradient-to-r from-orange-500 to-amber-500 text-white border-0 w-full"
              data-ocid="booking_history.primary_button"
            >
              {isLoggingIn ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin mr-2" />
                  Logging in...
                </>
              ) : (
                "Login to View History"
              )}
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="py-12 px-4 bg-[#0A0A0A] min-h-screen">
      <div className="container mx-auto max-w-5xl">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <span className="text-orange-400 text-sm font-semibold uppercase tracking-wider">
            My Account
          </span>
          <h1 className="font-bold text-3xl md:text-4xl mt-2 text-white flex items-center gap-3">
            <History className="w-8 h-8 text-amber-400" />
            Booking History
          </h1>
          <p className="text-gray-400 mt-2">
            View all your past and active shipment bookings.
          </p>
        </motion.div>

        {/* Stats Cards */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8"
          data-ocid="booking_history.section"
        >
          {[
            {
              label: "Total Bookings",
              value: stats.total,
              icon: Package,
              gradient: "from-orange-500 to-amber-500",
              iconColor: "text-orange-100",
            },
            {
              label: "Delivered",
              value: stats.delivered,
              icon: CheckCircle,
              gradient: "from-green-500 to-emerald-600",
              iconColor: "text-green-100",
            },
            {
              label: "Active",
              value: stats.active,
              icon: Clock,
              gradient: "from-purple-500 to-violet-600",
              iconColor: "text-purple-100",
            },
            {
              label: "Cancelled",
              value: stats.cancelled,
              icon: XCircle,
              gradient: "from-red-500 to-rose-600",
              iconColor: "text-red-100",
            },
          ].map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.1 + i * 0.05 }}
              data-ocid="booking_history.card"
            >
              <Card
                className={`border-0 bg-gradient-to-br ${stat.gradient} shadow-lg`}
              >
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-white/70 text-xs font-medium">
                        {stat.label}
                      </p>
                      <p className="text-white text-2xl font-bold mt-1">
                        {isLoading ? "–" : stat.value}
                      </p>
                    </div>
                    <stat.icon
                      className={`w-8 h-8 ${stat.iconColor} opacity-80`}
                    />
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>

        {/* Search + Filter */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="mb-6 space-y-4"
        >
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <Input
              placeholder="Search by tracking number or name..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-10 bg-[#1a1a1a] border-gray-700 text-white placeholder-gray-500 focus:border-orange-500"
              data-ocid="booking_history.search_input"
            />
          </div>

          <div className="flex flex-wrap gap-2" data-ocid="booking_history.tab">
            {filterTabs.map((tab) => (
              <button
                key={tab.key}
                type="button"
                onClick={() => setActiveFilter(tab.key)}
                className={`px-3 py-1.5 rounded-full text-xs font-semibold border transition-all ${
                  activeFilter === tab.key
                    ? tab.activeColor
                    : `${tab.color} hover:bg-white/5`
                }`}
                data-ocid="booking_history.tab"
              >
                {tab.label}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Loading */}
        {isLoading && (
          <div
            className="text-center py-16"
            data-ocid="booking_history.loading_state"
          >
            <Loader2 className="w-8 h-8 animate-spin text-orange-400 mx-auto mb-3" />
            <p className="text-gray-400">Loading your booking history...</p>
          </div>
        )}

        {/* Empty State */}
        {!isLoading && filtered.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            data-ocid="booking_history.empty_state"
          >
            <Card className="border border-gray-800 bg-[#111] shadow-xl">
              <CardContent className="p-12 text-center">
                <Package className="w-14 h-14 text-gray-600 mx-auto mb-4" />
                <h3 className="font-bold text-xl mb-2 text-white">
                  {search || activeFilter !== "all"
                    ? "No matching bookings"
                    : "No bookings yet"}
                </h3>
                <p className="text-gray-500 mb-6">
                  {search || activeFilter !== "all"
                    ? "Try adjusting your search or filter."
                    : "Book your first shipment and it will appear here."}
                </p>
                {!search && activeFilter === "all" && (
                  <Link to="/booking">
                    <Button
                      className="bg-gradient-to-r from-orange-500 to-amber-500 text-white border-0"
                      data-ocid="booking_history.primary_button"
                    >
                      Book a Shipment
                    </Button>
                  </Link>
                )}
              </CardContent>
            </Card>
          </motion.div>
        )}

        {/* History List */}
        {!isLoading && filtered.length > 0 && (
          <div className="space-y-4" data-ocid="booking_history.list">
            {filtered.map((shipment, idx) => {
              const statusKey = String(shipment.status);
              const statusLabel = statusKey.replace(/_/g, " ");
              return (
                <motion.div
                  key={shipment.trackingNumber}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.05 }}
                  data-ocid={`booking_history.item.${idx + 1}`}
                >
                  <Card className="border border-gray-800 bg-[#111] shadow-lg hover:border-orange-900/50 transition-colors">
                    <CardHeader className="pb-3">
                      <div className="flex items-center justify-between flex-wrap gap-2">
                        <CardTitle className="font-bold text-base text-orange-400 flex items-center gap-2">
                          <Truck className="w-4 h-4" />#
                          {shipment.trackingNumber}
                        </CardTitle>
                        <Badge
                          className={`text-xs border font-semibold capitalize ${
                            statusColors[statusKey] ||
                            "bg-gray-500/20 text-gray-300 border-gray-500/30"
                          }`}
                        >
                          {statusLabel}
                        </Badge>
                      </div>
                    </CardHeader>
                    <CardContent className="pt-0">
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                        {/* Route */}
                        <div className="col-span-2 md:col-span-1">
                          <p className="text-gray-500 text-xs mb-1">Route</p>
                          <div className="flex items-center gap-1 flex-wrap">
                            <span className="font-semibold text-white text-xs">
                              {shipment.sender.name}
                            </span>
                            <span className="text-orange-400 text-xs">→</span>
                            <span className="font-semibold text-white text-xs">
                              {shipment.receiver.name}
                            </span>
                          </div>
                        </div>

                        {/* Delivery Type */}
                        <div>
                          <p className="text-gray-500 text-xs mb-1">Delivery</p>
                          <p className="font-semibold text-white capitalize text-xs">
                            {String(shipment.deliveryType)}
                          </p>
                          <p className="text-orange-300 text-xs">
                            ETA: {getETA(String(shipment.deliveryType))}
                          </p>
                        </div>

                        {/* Date */}
                        <div>
                          <p className="text-gray-500 text-xs mb-1">
                            Booked On
                          </p>
                          <p className="font-semibold text-white text-xs">
                            {new Date(
                              Number(shipment.createdAt),
                            ).toLocaleDateString("en-IN", {
                              day: "2-digit",
                              month: "short",
                              year: "numeric",
                            })}
                          </p>
                        </div>

                        {/* Price */}
                        <div>
                          <p className="text-gray-500 text-xs mb-1">Amount</p>
                          <p className="font-bold text-green-400 text-sm">
                            {formatPrice(shipment.price)}
                          </p>
                        </div>
                      </div>

                      {/* Receipt button */}
                      <div className="mt-3 flex justify-end">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => setReceiptShipment(shipment)}
                          className="text-xs border-orange-700/50 text-orange-400 hover:bg-orange-500/10 hover:text-orange-300 gap-1.5"
                          data-ocid={`booking_history.secondary_button.${idx + 1}`}
                        >
                          <Printer className="w-3.5 h-3.5" />🧾 Receipt
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        )}
      </div>

      {/* Receipt Modal */}
      <ReceiptModal
        shipment={receiptShipment}
        onClose={() => setReceiptShipment(null)}
      />
    </div>
  );
}
