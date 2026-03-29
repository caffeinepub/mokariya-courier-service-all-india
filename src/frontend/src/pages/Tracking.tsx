import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { useSearch } from "@tanstack/react-router";
import {
  CheckCircle,
  Clock,
  Loader2,
  MapPin,
  Package,
  Search,
  Truck,
} from "lucide-react";
import { motion } from "motion/react";
import { useEffect, useState } from "react";
import { ShipmentStatus } from "../backend";
import { useTrackShipment } from "../hooks/useQueries";

const statusSteps: {
  status: ShipmentStatus;
  label: string;
  icon: React.ElementType;
  desc: string;
}[] = [
  {
    status: ShipmentStatus.pending,
    label: "Order Placed",
    icon: Clock,
    desc: "Shipment booking confirmed",
  },
  {
    status: ShipmentStatus.picked_up,
    label: "Picked Up",
    icon: Package,
    desc: "Package collected from sender",
  },
  {
    status: ShipmentStatus.in_transit,
    label: "In Transit",
    icon: Truck,
    desc: "Package is on its way",
  },
  {
    status: ShipmentStatus.out_for_delivery,
    label: "Out for Delivery",
    icon: MapPin,
    desc: "Package out for final delivery",
  },
  {
    status: ShipmentStatus.delivered,
    label: "Delivered",
    icon: CheckCircle,
    desc: "Package successfully delivered",
  },
];

const statusOrder = statusSteps.map((s) => s.status);

function getStatusIndex(status: ShipmentStatus) {
  return statusOrder.indexOf(status);
}

const statusColors: Record<string, string> = {
  [ShipmentStatus.pending]: "bg-yellow-100 text-yellow-800",
  [ShipmentStatus.picked_up]: "bg-blue-100 text-blue-800",
  [ShipmentStatus.in_transit]: "bg-purple-100 text-purple-800",
  [ShipmentStatus.out_for_delivery]: "bg-orange-100 text-orange-800",
  [ShipmentStatus.delivered]: "bg-green-100 text-green-800",
  cancelled: "bg-red-100 text-red-800",
};

export default function Tracking() {
  const search = useSearch({ strict: false }) as { tracking?: string };
  const [inputValue, setInputValue] = useState(search.tracking || "");
  const [activeTracking, setActiveTracking] = useState(search.tracking || "");

  useEffect(() => {
    if (search.tracking) {
      setInputValue(search.tracking);
      setActiveTracking(search.tracking);
    }
  }, [search.tracking]);

  const {
    data: shipment,
    isLoading,
    isFetching,
  } = useTrackShipment(activeTracking);

  const handleTrack = () => {
    setActiveTracking(inputValue.trim());
  };

  return (
    <div className="py-12 px-4">
      <div className="container mx-auto max-w-3xl">
        <div className="text-center mb-10">
          <span className="bg-gradient-to-r from-orange-500 via-pink-500 to-purple-600 bg-clip-text text-transparent text-sm font-bold uppercase tracking-widest">
            Track Your Package
          </span>
          <h1 className="font-display text-3xl md:text-4xl font-bold mt-2">
            Shipment Tracking
          </h1>
          <p className="text-muted-foreground mt-2">
            Enter your tracking number to see real-time status updates
          </p>
        </div>

        {/* Search */}
        <Card className="border-0 shadow-card mb-8">
          <CardContent className="p-6">
            <div className="flex gap-3">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && handleTrack()}
                  placeholder="e.g. SW-2024-001234"
                  className="pl-9"
                  data-ocid="tracking.search_input"
                />
              </div>
              <Button
                onClick={handleTrack}
                disabled={!inputValue.trim() || isFetching}
                className="bg-primary text-white hover:bg-brand-orange-hover px-6"
                data-ocid="tracking.primary_button"
              >
                {isFetching ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  "Track"
                )}
              </Button>
            </div>
          </CardContent>
        </Card>

        {isLoading && activeTracking && (
          <div className="text-center py-12" data-ocid="tracking.loading_state">
            <Loader2 className="w-8 h-8 animate-spin text-primary mx-auto mb-3" />
            <p className="text-muted-foreground">Looking up your shipment...</p>
          </div>
        )}

        {activeTracking && !isLoading && shipment === null && (
          <Card
            className="border-0 shadow-card"
            data-ocid="tracking.error_state"
          >
            <CardContent className="p-8 text-center">
              <Package className="w-12 h-12 text-muted-foreground mx-auto mb-3" />
              <h3 className="font-display font-semibold text-lg mb-1">
                Shipment Not Found
              </h3>
              <p className="text-muted-foreground text-sm">
                No shipment found for tracking number{" "}
                <strong>{activeTracking}</strong>. Please check and try again.
              </p>
            </CardContent>
          </Card>
        )}

        {shipment && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-6"
            data-ocid="tracking.panel"
          >
            {/* Shipment Info */}
            <Card className="border-0 shadow-card">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="font-display text-lg">
                    Shipment Details
                  </CardTitle>
                  <Badge
                    className={
                      statusColors[String(shipment.status)] ||
                      "bg-gray-100 text-gray-800"
                    }
                  >
                    {shipment.status.replace(/_/g, " ")}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4 text-sm">
                  <div>
                    <p className="text-muted-foreground">Tracking #</p>
                    <p className="font-semibold text-primary">
                      {shipment.trackingNumber}
                    </p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Delivery Type</p>
                    <p className="font-semibold capitalize">
                      {shipment.deliveryType}
                    </p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Package Size</p>
                    <p className="font-semibold capitalize">
                      {shipment.packageSize}
                    </p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">From</p>
                    <p className="font-semibold">{shipment.sender.name}</p>
                    <p className="text-muted-foreground text-xs">
                      {shipment.sender.address}
                    </p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">To</p>
                    <p className="font-semibold">{shipment.receiver.name}</p>
                    <p className="text-muted-foreground text-xs">
                      {shipment.receiver.address}
                    </p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Weight</p>
                    <p className="font-semibold">
                      {shipment.packageWeight.toString()} kg
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Cancelled notice */}
            {String(shipment.status) === "cancelled" && (
              <Card className="border-0 shadow-card border-red-200 bg-red-50">
                <CardContent className="p-6 text-center">
                  <p className="text-red-700 font-semibold text-lg">
                    This shipment has been cancelled.
                  </p>
                  <p className="text-red-500 text-sm mt-1">
                    No further updates will be available.
                  </p>
                </CardContent>
              </Card>
            )}

            {/* Timeline */}
            {String(shipment.status) !== "cancelled" && (
              <Card className="border-0 shadow-card">
                <CardHeader>
                  <CardTitle className="font-display text-lg">
                    Tracking Timeline
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-0">
                    {statusSteps.map((step, i) => {
                      const currentIdx = getStatusIndex(shipment.status);
                      const isCompleted = i <= currentIdx;
                      const isCurrent = i === currentIdx;
                      return (
                        <div key={step.status} className="flex gap-4">
                          <div className="flex flex-col items-center">
                            <div
                              className={`w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0 transition-all ${
                                isCurrent
                                  ? "bg-primary text-white ring-4 ring-primary/20"
                                  : isCompleted
                                    ? "bg-primary/20 text-primary"
                                    : "bg-muted text-muted-foreground"
                              }`}
                            >
                              <step.icon className="w-4 h-4" />
                            </div>
                            {i < statusSteps.length - 1 && (
                              <div
                                className={`w-0.5 h-8 mt-1 ${isCompleted && i < currentIdx ? "bg-primary" : "bg-border"}`}
                              />
                            )}
                          </div>
                          <div
                            className={`pb-6 ${i === statusSteps.length - 1 ? "pb-0" : ""}`}
                          >
                            <p
                              className={`font-semibold text-sm ${isCompleted ? "text-foreground" : "text-muted-foreground"}`}
                            >
                              {step.label}
                              {isCurrent && (
                                <span className="ml-2 text-xs text-primary font-normal bg-primary/10 px-2 py-0.5 rounded-full">
                                  Current
                                </span>
                              )}
                            </p>
                            <p className="text-xs text-muted-foreground mt-0.5">
                              {step.desc}
                            </p>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </CardContent>
              </Card>
            )}
          </motion.div>
        )}

        {!activeTracking && (
          <div
            className="text-center py-12 text-muted-foreground"
            data-ocid="tracking.empty_state"
          >
            <Package className="w-12 h-12 mx-auto mb-3 opacity-30" />
            <p>Enter a tracking number above to get started</p>
          </div>
        )}
      </div>
    </div>
  );
}
