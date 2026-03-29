import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Link } from "@tanstack/react-router";
import { Loader2, Package, Truck } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { ShipmentStatus } from "../backend";
import { useInternetIdentity } from "../hooks/useInternetIdentity";
import { useCancelShipment, useMyShipments } from "../hooks/useQueries";

const statusColors: Record<string, string> = {
  [ShipmentStatus.pending]: "bg-yellow-100 text-yellow-800",
  [ShipmentStatus.picked_up]: "bg-blue-100 text-blue-800",
  [ShipmentStatus.in_transit]: "bg-purple-100 text-purple-800",
  [ShipmentStatus.out_for_delivery]: "bg-orange-100 text-orange-800",
  [ShipmentStatus.delivered]: "bg-green-100 text-green-800",
  cancelled: "bg-red-100 text-red-800",
};

function getETA(deliveryType: string): string {
  if (deliveryType === "express") return "1–2 Business Days";
  if (deliveryType === "freight") return "5–10 Business Days";
  return "3–5 Business Days";
}

export default function MyShipments() {
  const { identity, login, isLoggingIn } = useInternetIdentity();
  const { data: shipments, isLoading } = useMyShipments();
  const cancelShipment = useCancelShipment();
  const [confirmCancel, setConfirmCancel] = useState<string | null>(null);

  if (!identity) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center py-16 px-4">
        <Card className="border-0 shadow-card max-w-sm w-full">
          <CardContent className="p-8 text-center">
            <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
              <Truck className="w-7 h-7 text-primary" />
            </div>
            <h2 className="font-display text-xl font-bold mb-2">
              Login Required
            </h2>
            <p className="text-muted-foreground text-sm mb-6">
              Please login to view your shipments.
            </p>
            <Button
              onClick={login}
              disabled={isLoggingIn}
              className="bg-primary text-white hover:bg-brand-orange-hover w-full"
              data-ocid="my_shipments.primary_button"
            >
              {isLoggingIn ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin mr-2" />
                  Logging in...
                </>
              ) : (
                "Login"
              )}
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="py-12 px-4">
      <div className="container mx-auto max-w-5xl">
        <div className="mb-8">
          <span className="text-primary text-sm font-semibold uppercase tracking-wider">
            My Account
          </span>
          <h1 className="font-display text-3xl md:text-4xl font-bold mt-2">
            My Shipments
          </h1>
          <p className="text-muted-foreground mt-2">
            Track and manage all your booked shipments.
          </p>
        </div>

        {isLoading && (
          <div
            className="text-center py-16"
            data-ocid="my_shipments.loading_state"
          >
            <Loader2 className="w-8 h-8 animate-spin text-primary mx-auto mb-3" />
            <p className="text-muted-foreground">Loading your shipments...</p>
          </div>
        )}

        {!isLoading && (!shipments || shipments.length === 0) && (
          <Card
            className="border-0 shadow-card"
            data-ocid="my_shipments.empty_state"
          >
            <CardContent className="p-12 text-center">
              <Package className="w-14 h-14 text-muted-foreground mx-auto mb-4 opacity-40" />
              <h3 className="font-display font-semibold text-xl mb-2">
                No shipments found
              </h3>
              <p className="text-muted-foreground mb-6">
                Book your first shipment and it will appear here.
              </p>
              <Link to="/booking">
                <Button
                  className="bg-primary text-white hover:bg-brand-orange-hover"
                  data-ocid="my_shipments.primary_button"
                >
                  Book a Shipment
                </Button>
              </Link>
            </CardContent>
          </Card>
        )}

        {!isLoading && shipments && shipments.length > 0 && (
          <div className="space-y-4" data-ocid="my_shipments.list">
            {shipments.map((shipment, idx) => {
              const statusKey = String(shipment.status);
              const isPending =
                statusKey === ShipmentStatus.pending || statusKey === "pending";
              const isConfirming = confirmCancel === shipment.trackingNumber;
              return (
                <Card
                  key={shipment.trackingNumber}
                  className="border-0 shadow-card"
                  data-ocid={`my_shipments.item.${idx + 1}`}
                >
                  <CardHeader className="pb-3">
                    <div className="flex items-center justify-between flex-wrap gap-2">
                      <CardTitle className="font-display text-base font-bold text-primary">
                        #{shipment.trackingNumber}
                      </CardTitle>
                      <Badge
                        className={
                          statusColors[statusKey] || "bg-gray-100 text-gray-800"
                        }
                      >
                        {statusKey.replace(/_/g, " ")}
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent className="pt-0">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm mb-4">
                      <div>
                        <p className="text-muted-foreground text-xs">From</p>
                        <p className="font-semibold">{shipment.sender.name}</p>
                        <p className="text-muted-foreground text-xs truncate">
                          {shipment.sender.address}
                        </p>
                      </div>
                      <div>
                        <p className="text-muted-foreground text-xs">To</p>
                        <p className="font-semibold">
                          {shipment.receiver.name}
                        </p>
                        <p className="text-muted-foreground text-xs truncate">
                          {shipment.receiver.address}
                        </p>
                      </div>
                      <div>
                        <p className="text-muted-foreground text-xs">
                          Delivery Type
                        </p>
                        <p className="font-semibold capitalize">
                          {String(shipment.deliveryType)}
                        </p>
                        <p className="text-xs text-primary">
                          ETA: {getETA(String(shipment.deliveryType))}
                        </p>
                      </div>
                      <div>
                        <p className="text-muted-foreground text-xs">
                          Booked On
                        </p>
                        <p className="font-semibold text-xs">
                          {new Date(
                            Number(shipment.createdAt),
                          ).toLocaleDateString()}
                        </p>
                      </div>
                    </div>

                    {isPending && (
                      <div className="flex items-center gap-2">
                        {!isConfirming ? (
                          <Button
                            variant="outline"
                            size="sm"
                            className="text-red-600 border-red-200 hover:bg-red-50"
                            onClick={() =>
                              setConfirmCancel(shipment.trackingNumber)
                            }
                            data-ocid={`my_shipments.delete_button.${idx + 1}`}
                          >
                            Cancel Shipment
                          </Button>
                        ) : (
                          <>
                            <span className="text-sm text-muted-foreground">
                              Are you sure?
                            </span>
                            <Button
                              size="sm"
                              className="bg-red-600 text-white hover:bg-red-700"
                              disabled={cancelShipment.isPending}
                              onClick={async () => {
                                try {
                                  await cancelShipment.mutateAsync(
                                    shipment.trackingNumber,
                                  );
                                  toast.success(
                                    "Shipment cancelled successfully",
                                  );
                                  setConfirmCancel(null);
                                } catch {
                                  toast.error("Failed to cancel shipment");
                                }
                              }}
                              data-ocid={`my_shipments.confirm_button.${idx + 1}`}
                            >
                              {cancelShipment.isPending ? (
                                <Loader2 className="w-3 h-3 animate-spin" />
                              ) : (
                                "Yes, Cancel"
                              )}
                            </Button>
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => setConfirmCancel(null)}
                              data-ocid={`my_shipments.cancel_button.${idx + 1}`}
                            >
                              Keep
                            </Button>
                          </>
                        )}
                      </div>
                    )}
                  </CardContent>
                </Card>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
