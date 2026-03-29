import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  ClipboardList,
  Loader2,
  Lock,
  Mail,
  Package,
  RefreshCw,
  Shield,
} from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";
import { ShipmentStatus } from "../backend";
import { useInternetIdentity } from "../hooks/useInternetIdentity";
import {
  useAllContactMessages,
  useAllShipments,
  useIsAdmin,
  useUpdateShipmentStatus,
} from "../hooks/useQueries";

const statusOptions = [
  { value: ShipmentStatus.pending, label: "Pending" },
  { value: ShipmentStatus.picked_up, label: "Picked Up" },
  { value: ShipmentStatus.in_transit, label: "In Transit" },
  { value: ShipmentStatus.out_for_delivery, label: "Out for Delivery" },
  { value: ShipmentStatus.delivered, label: "Delivered" },
];

const statusColors: Record<ShipmentStatus, string> = {
  [ShipmentStatus.pending]: "bg-yellow-100 text-yellow-800 border-yellow-200",
  [ShipmentStatus.picked_up]: "bg-blue-100 text-blue-800 border-blue-200",
  [ShipmentStatus.in_transit]:
    "bg-purple-100 text-purple-800 border-purple-200",
  [ShipmentStatus.out_for_delivery]:
    "bg-orange-100 text-orange-800 border-orange-200",
  [ShipmentStatus.delivered]: "bg-green-100 text-green-800 border-green-200",
};

export default function Admin() {
  const { identity, login, isLoggingIn } = useInternetIdentity();
  const { data: isAdmin, isLoading: checkingAdmin } = useIsAdmin();
  const {
    data: shipments,
    isLoading: loadingShipments,
    refetch: refetchShipments,
  } = useAllShipments();
  const { data: messages, isLoading: loadingMessages } =
    useAllContactMessages();
  const updateStatus = useUpdateShipmentStatus();
  const [pendingUpdates, setPendingUpdates] = useState<
    Record<string, ShipmentStatus>
  >({});

  const handleStatusChange = (
    trackingNumber: string,
    status: ShipmentStatus,
  ) => {
    setPendingUpdates((prev) => ({ ...prev, [trackingNumber]: status }));
  };

  const handleUpdate = async (trackingNumber: string) => {
    const status = pendingUpdates[trackingNumber];
    if (!status) return;
    try {
      await updateStatus.mutateAsync({ trackingNumber, status });
      toast.success(`Status updated for ${trackingNumber}`);
      setPendingUpdates((prev) => {
        const n = { ...prev };
        delete n[trackingNumber];
        return n;
      });
      refetchShipments();
    } catch {
      toast.error("Failed to update status");
    }
  };

  if (!identity) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center py-16 px-4">
        <Card
          className="border-0 shadow-card max-w-md w-full text-center"
          data-ocid="admin.panel"
        >
          <CardContent className="p-8">
            <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
              <Lock className="w-8 h-8 text-primary" />
            </div>
            <h2 className="font-display text-2xl font-bold mb-2">
              Login Required
            </h2>
            <p className="text-muted-foreground mb-6">
              Please login to access the admin panel.
            </p>
            <Button
              onClick={login}
              disabled={isLoggingIn}
              className="gradient-saffron text-white border-0"
              data-ocid="admin.primary_button"
            >
              {isLoggingIn ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  Logging in...
                </>
              ) : (
                "Login to Continue"
              )}
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (checkingAdmin) {
    return (
      <div
        className="min-h-[60vh] flex items-center justify-center"
        data-ocid="admin.loading_state"
      >
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  if (!isAdmin) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center py-16 px-4">
        <Card
          className="border-0 shadow-card max-w-md w-full text-center"
          data-ocid="admin.error_state"
        >
          <CardContent className="p-8">
            <div className="w-16 h-16 rounded-full bg-red-100 flex items-center justify-center mx-auto mb-4">
              <Shield className="w-8 h-8 text-red-500" />
            </div>
            <h2 className="font-display text-2xl font-bold mb-2">
              Access Denied
            </h2>
            <p className="text-muted-foreground">
              You don&apos;t have admin privileges to access this panel.
            </p>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="py-12 px-4">
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="flex items-center justify-between mb-8">
            <div>
              <span className="text-primary text-sm font-semibold uppercase tracking-wider">
                Dashboard
              </span>
              <h1 className="font-display text-3xl font-bold mt-1">
                Admin Panel
              </h1>
            </div>
            <Button
              variant="outline"
              onClick={() => refetchShipments()}
              className="gap-2"
              data-ocid="admin.secondary_button"
            >
              <RefreshCw className="w-4 h-4" /> Refresh
            </Button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-8">
            {statusOptions.map((s, i) => {
              const colors = [
                "bg-yellow-50 border-yellow-200 text-yellow-700",
                "bg-blue-50 border-blue-200 text-blue-700",
                "bg-purple-50 border-purple-200 text-purple-700",
                "bg-orange-50 border-orange-200 text-orange-700",
                "bg-green-50 border-green-200 text-green-700",
              ];
              return (
                <Card key={s.value} className={`border ${colors[i]}`}>
                  <CardContent className="p-4">
                    <p className="text-xs font-medium mb-1">{s.label}</p>
                    <p className="font-display text-2xl font-bold">
                      {shipments?.filter((sh) => sh.status === s.value)
                        .length ?? 0}
                    </p>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          <Tabs defaultValue="shipments" data-ocid="admin.tab">
            <TabsList className="mb-6 bg-gray-100 p-1 rounded-lg gap-1">
              <TabsTrigger
                value="shipments"
                className="gap-2 data-[state=active]:tab-gradient-orange data-[state=active]:text-white rounded-md"
                data-ocid="admin.tab"
              >
                <Package className="w-4 h-4" />
                Shipments
              </TabsTrigger>
              <TabsTrigger
                value="messages"
                className="gap-2 data-[state=active]:tab-gradient-purple data-[state=active]:text-white rounded-md"
                data-ocid="admin.tab"
              >
                <Mail className="w-4 h-4" />
                Messages
              </TabsTrigger>
              <TabsTrigger
                value="drs"
                className="gap-2 data-[state=active]:tab-gradient-blue data-[state=active]:text-white rounded-md"
                data-ocid="admin.tab"
                onClick={() => {
                  window.location.href = "/drs";
                }}
              >
                <ClipboardList className="w-4 h-4" />
                DRS
              </TabsTrigger>
            </TabsList>

            <TabsContent value="shipments">
              <Card className="border-0 shadow-card" data-ocid="admin.table">
                <CardHeader>
                  <CardTitle className="font-display text-lg">
                    All Shipments ({shipments?.length ?? 0})
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  {loadingShipments ? (
                    <div className="space-y-3" data-ocid="admin.loading_state">
                      {[1, 2, 3].map((n) => (
                        <Skeleton key={n} className="h-12 w-full" />
                      ))}
                    </div>
                  ) : (
                    <div className="overflow-x-auto">
                      <Table>
                        <TableHeader>
                          <TableRow>
                            <TableHead>Tracking #</TableHead>
                            <TableHead>Sender</TableHead>
                            <TableHead>Receiver</TableHead>
                            <TableHead>Type</TableHead>
                            <TableHead>Status</TableHead>
                            <TableHead>Created</TableHead>
                            <TableHead>Actions</TableHead>
                          </TableRow>
                        </TableHeader>
                        <TableBody>
                          {(shipments ?? []).length === 0 ? (
                            <TableRow>
                              <TableCell
                                colSpan={7}
                                className="text-center text-muted-foreground py-8"
                                data-ocid="admin.empty_state"
                              >
                                No shipments found
                              </TableCell>
                            </TableRow>
                          ) : (
                            (shipments ?? []).map((s, i) => (
                              <TableRow
                                key={s.trackingNumber}
                                data-ocid={`admin.row.item.${i + 1}`}
                              >
                                <TableCell className="font-mono text-xs font-medium text-primary">
                                  {s.trackingNumber}
                                </TableCell>
                                <TableCell className="text-sm">
                                  {s.sender.name}
                                </TableCell>
                                <TableCell className="text-sm">
                                  {s.receiver.name}
                                </TableCell>
                                <TableCell className="text-sm capitalize">
                                  {s.deliveryType}
                                </TableCell>
                                <TableCell>
                                  <Badge className={statusColors[s.status]}>
                                    {s.status.replace(/_/g, " ")}
                                  </Badge>
                                </TableCell>
                                <TableCell className="text-xs text-muted-foreground">
                                  {new Date(
                                    Number(s.createdAt),
                                  ).toLocaleDateString()}
                                </TableCell>
                                <TableCell>
                                  <div className="flex items-center gap-2">
                                    <Select
                                      value={
                                        pendingUpdates[s.trackingNumber] ??
                                        s.status
                                      }
                                      onValueChange={(v) =>
                                        handleStatusChange(
                                          s.trackingNumber,
                                          v as ShipmentStatus,
                                        )
                                      }
                                    >
                                      <SelectTrigger
                                        className="w-36 h-8 text-xs"
                                        data-ocid={`admin.select.${i + 1}`}
                                      >
                                        <SelectValue />
                                      </SelectTrigger>
                                      <SelectContent>
                                        {statusOptions.map((opt) => (
                                          <SelectItem
                                            key={opt.value}
                                            value={opt.value}
                                            className="text-xs"
                                          >
                                            {opt.label}
                                          </SelectItem>
                                        ))}
                                      </SelectContent>
                                    </Select>
                                    <Button
                                      size="sm"
                                      className="h-8 text-xs gradient-saffron text-white border-0"
                                      onClick={() =>
                                        handleUpdate(s.trackingNumber)
                                      }
                                      disabled={
                                        !pendingUpdates[s.trackingNumber] ||
                                        updateStatus.isPending
                                      }
                                      data-ocid={`admin.save_button.${i + 1}`}
                                    >
                                      Update
                                    </Button>
                                  </div>
                                </TableCell>
                              </TableRow>
                            ))
                          )}
                        </TableBody>
                      </Table>
                    </div>
                  )}
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="messages">
              <Card className="border-0 shadow-card" data-ocid="admin.table">
                <CardHeader>
                  <CardTitle className="font-display text-lg">
                    Contact Messages ({messages?.length ?? 0})
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  {loadingMessages ? (
                    <div className="space-y-3" data-ocid="admin.loading_state">
                      {[1, 2, 3].map((n) => (
                        <Skeleton key={n} className="h-12 w-full" />
                      ))}
                    </div>
                  ) : (
                    <div className="overflow-x-auto">
                      <Table>
                        <TableHeader>
                          <TableRow>
                            <TableHead>Name</TableHead>
                            <TableHead>Email</TableHead>
                            <TableHead>Message</TableHead>
                            <TableHead>Date</TableHead>
                          </TableRow>
                        </TableHeader>
                        <TableBody>
                          {(messages ?? []).length === 0 ? (
                            <TableRow>
                              <TableCell
                                colSpan={4}
                                className="text-center text-muted-foreground py-8"
                                data-ocid="admin.empty_state"
                              >
                                No messages yet
                              </TableCell>
                            </TableRow>
                          ) : (
                            (messages ?? []).map((m, i) => (
                              <TableRow
                                key={m.email + String(m.timestamp)}
                                data-ocid={`admin.messages.item.${i + 1}`}
                              >
                                <TableCell className="font-medium text-sm">
                                  {m.name}
                                </TableCell>
                                <TableCell className="text-sm text-primary">
                                  {m.email}
                                </TableCell>
                                <TableCell className="text-sm text-muted-foreground max-w-xs truncate">
                                  {m.message}
                                </TableCell>
                                <TableCell className="text-xs text-muted-foreground">
                                  {new Date(
                                    Number(m.timestamp),
                                  ).toLocaleDateString()}
                                </TableCell>
                              </TableRow>
                            ))
                          )}
                        </TableBody>
                      </Table>
                    </div>
                  )}
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="drs">
              <Card className="border-0 shadow-card">
                <CardContent className="p-8 text-center">
                  <ClipboardList className="w-12 h-12 text-blue-500 mx-auto mb-4" />
                  <h3 className="font-display text-xl font-bold mb-2">
                    Delivery Run Sheet
                  </h3>
                  <p className="text-muted-foreground mb-4">
                    Manage daily delivery run sheets for field agents.
                  </p>
                  <Button
                    className="tab-gradient-blue text-white border-0"
                    onClick={() => {
                      window.location.href = "/drs";
                    }}
                    data-ocid="admin.primary_button"
                  >
                    <ClipboardList className="w-4 h-4 mr-2" />
                    Open DRS Manager
                  </Button>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </motion.div>
      </div>
    </div>
  );
}
