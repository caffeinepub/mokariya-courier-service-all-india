import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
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
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { Lock, Printer, RefreshCw, Truck } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";
import { useActor } from "../hooks/useActor";
import { useAllShipments, useIsAdmin } from "../hooks/useQueries";

interface DRSEntry {
  trackingNumber: string;
  deliveryResult: string;
  note: string;
}

interface DRSRecord {
  id: string;
  date: string;
  agentName: string;
  agentPhone: string;
  trackingNumbers: string[];
  status: string;
  createdAt: string;
  entries: DRSEntry[];
}

function statusBadge(status: string) {
  if (status === "active")
    return <Badge className="bg-primary text-white">{status}</Badge>;
  if (status === "completed")
    return <Badge className="bg-green-700 text-white">{status}</Badge>;
  return <Badge className="bg-gray-500 text-white">{status}</Badge>;
}

export default function DRS() {
  const { data: isAdmin, isLoading: adminLoading } = useIsAdmin();
  const { data: shipments = [] } = useAllShipments();
  const { actor } = useActor();
  const queryClient = useQueryClient();

  const [date, setDate] = useState(new Date().toISOString().split("T")[0]);
  const [agentName, setAgentName] = useState("");
  const [agentPhone, setAgentPhone] = useState("");
  const [selectedTracking, setSelectedTracking] = useState<Set<string>>(
    new Set(),
  );
  const [creating, setCreating] = useState(false);
  const [expandedDrs, setExpandedDrs] = useState<string | null>(null);
  const [entryResults, setEntryResults] = useState<
    Record<string, { result: string; note: string }>
  >({});

  const { data: allDRS = [], isLoading: drsLoading } = useQuery<DRSRecord[]>({
    queryKey: ["all-drs"],
    queryFn: async () => {
      if (!actor) return [];
      try {
        return await (actor as any).getAllDRS();
      } catch {
        return [];
      }
    },
    enabled: !!actor && !!isAdmin,
  });

  const toggleTracking = (tn: string) => {
    setSelectedTracking((prev) => {
      const next = new Set(prev);
      if (next.has(tn)) next.delete(tn);
      else next.add(tn);
      return next;
    });
  };

  const handleCreateDRS = async () => {
    if (!actor || !agentName || !date || selectedTracking.size === 0) {
      toast.error("Please fill all fields and select at least one shipment");
      return;
    }
    setCreating(true);
    try {
      const drsId = await (actor as any).createDRS(
        date,
        agentName,
        agentPhone,
        Array.from(selectedTracking),
      );
      toast.success(`DRS created successfully! ID: ${drsId}`);
      setAgentName("");
      setAgentPhone("");
      setSelectedTracking(new Set());
      queryClient.invalidateQueries({ queryKey: ["all-drs"] });
    } catch {
      toast.error("Failed to create DRS");
    } finally {
      setCreating(false);
    }
  };

  const handleUpdateEntry = async (drsId: string, trackingNumber: string) => {
    if (!actor) return;
    const entry = entryResults[`${drsId}-${trackingNumber}`];
    if (!entry) return;
    try {
      await (actor as any).updateDRSEntry(
        drsId,
        trackingNumber,
        entry.result,
        entry.note,
      );
      toast.success("Entry updated");
      queryClient.invalidateQueries({ queryKey: ["all-drs"] });
    } catch {
      toast.error("Failed to update entry");
    }
  };

  const handleCloseDRS = async (drsId: string) => {
    if (!actor) return;
    try {
      await (actor as any).closeDRS(drsId);
      toast.success("DRS closed successfully");
      queryClient.invalidateQueries({ queryKey: ["all-drs"] });
      setExpandedDrs(null);
    } catch {
      toast.error("Failed to close DRS");
    }
  };

  if (adminLoading) {
    return (
      <div
        className="min-h-screen flex items-center justify-center"
        data-ocid="drs.loading_state"
      >
        <div className="text-center">
          <RefreshCw className="w-8 h-8 text-primary animate-spin mx-auto mb-3" />
          <p className="text-muted-foreground">Checking permissions...</p>
        </div>
      </div>
    );
  }

  if (!isAdmin) {
    return (
      <div
        className="min-h-screen flex items-center justify-center bg-background"
        data-ocid="drs.panel"
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center max-w-sm p-8 bg-[#0A0A0A] rounded-2xl border border-orange-900/40"
        >
          <div className="w-16 h-16 rounded-full bg-primary/15 flex items-center justify-center mx-auto mb-4">
            <Lock className="w-8 h-8 text-primary" />
          </div>
          <h2 className="text-2xl font-display font-bold text-white mb-2">
            Admin Only
          </h2>
          <p className="text-gray-400 text-sm">
            The Delivery Run Sheet (DRS) feature is only accessible to admins.
            Please log in and have admin role assigned.
          </p>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Hero */}
      <section className="bg-[#0A0A0A] border-b border-orange-900/30 py-10">
        <div className="container mx-auto px-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-primary/15 flex items-center justify-center">
              <Truck className="w-5 h-5 text-primary" />
            </div>
            <div>
              <h1 className="text-3xl font-display font-extrabold text-white">
                Delivery Run Sheet <span className="text-primary">(DRS)</span>
              </h1>
              <p className="text-gray-400 text-sm mt-0.5">
                Manage daily delivery assignments for your agents
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="container mx-auto px-4 py-8">
        <Tabs defaultValue="all" className="w-full">
          <TabsList className="mb-6" data-ocid="drs.tab">
            <TabsTrigger value="all" data-ocid="drs.tab">
              All DRS
            </TabsTrigger>
            <TabsTrigger value="create" data-ocid="drs.tab">
              Create DRS
            </TabsTrigger>
          </TabsList>

          {/* All DRS Tab */}
          <TabsContent value="all">
            {drsLoading ? (
              <div className="text-center py-12" data-ocid="drs.loading_state">
                <RefreshCw className="w-6 h-6 text-primary animate-spin mx-auto mb-2" />
                <p className="text-muted-foreground">Loading DRS records...</p>
              </div>
            ) : allDRS.length === 0 ? (
              <div
                className="text-center py-16 border border-dashed border-border rounded-xl"
                data-ocid="drs.empty_state"
              >
                <Truck className="w-10 h-10 text-muted-foreground mx-auto mb-3" />
                <p className="text-muted-foreground font-medium">
                  No DRS records yet
                </p>
                <p className="text-muted-foreground text-sm mt-1">
                  Create your first Delivery Run Sheet from the Create DRS tab.
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                {allDRS.map((drs, idx) => (
                  <div
                    key={drs.id}
                    className="border border-border rounded-xl overflow-hidden bg-card"
                    data-ocid={`drs.item.${idx + 1}`}
                  >
                    <button
                      type="button"
                      onClick={() =>
                        setExpandedDrs(expandedDrs === drs.id ? null : drs.id)
                      }
                      className="w-full px-5 py-4 flex items-center justify-between hover:bg-muted/50 transition-colors"
                      data-ocid="drs.button"
                    >
                      <div className="flex items-center gap-4 text-left">
                        <div>
                          <p className="font-semibold text-foreground text-sm">
                            DRS #{drs.id}
                          </p>
                          <p className="text-muted-foreground text-xs">
                            {drs.date}
                          </p>
                        </div>
                        <div className="hidden sm:block">
                          <p className="text-sm text-foreground">
                            {drs.agentName}
                          </p>
                          <p className="text-xs text-muted-foreground">
                            {drs.agentPhone}
                          </p>
                        </div>
                        <div className="text-sm text-muted-foreground">
                          {drs.trackingNumbers?.length ?? 0} shipments
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        {statusBadge(drs.status)}
                        <span className="text-muted-foreground text-xs">
                          {expandedDrs === drs.id ? "▲" : "▼"}
                        </span>
                      </div>
                    </button>

                    {expandedDrs === drs.id && (
                      <div className="border-t border-border p-5">
                        <div className="flex flex-wrap gap-4 mb-4 text-sm">
                          <div>
                            <span className="text-muted-foreground">
                              Agent:
                            </span>{" "}
                            <span className="font-semibold">
                              {drs.agentName}
                            </span>
                          </div>
                          <div>
                            <span className="text-muted-foreground">
                              Phone:
                            </span>{" "}
                            <span className="font-semibold">
                              {drs.agentPhone}
                            </span>
                          </div>
                          <div>
                            <span className="text-muted-foreground">Date:</span>{" "}
                            <span className="font-semibold">{drs.date}</span>
                          </div>
                          <div>
                            <span className="text-muted-foreground">
                              Status:
                            </span>{" "}
                            {statusBadge(drs.status)}
                          </div>
                        </div>

                        <div className="overflow-x-auto mb-4">
                          <Table>
                            <TableHeader>
                              <TableRow>
                                <TableHead>Tracking #</TableHead>
                                <TableHead>Receiver</TableHead>
                                <TableHead>Delivery Result</TableHead>
                                <TableHead>Note</TableHead>
                                <TableHead>Action</TableHead>
                              </TableRow>
                            </TableHeader>
                            <TableBody>
                              {(drs.trackingNumbers ?? []).map((tn) => {
                                const shipment = shipments.find(
                                  (s) => s.trackingNumber === tn,
                                );
                                const key = `${drs.id}-${tn}`;
                                const current = entryResults[key] ?? {
                                  result:
                                    drs.entries?.find(
                                      (e) => e.trackingNumber === tn,
                                    )?.deliveryResult ?? "pending",
                                  note:
                                    drs.entries?.find(
                                      (e) => e.trackingNumber === tn,
                                    )?.note ?? "",
                                };
                                return (
                                  <TableRow key={tn} data-ocid="drs.row">
                                    <TableCell className="font-mono text-xs">
                                      {tn}
                                    </TableCell>
                                    <TableCell className="text-sm">
                                      {shipment?.receiver?.name ?? "—"}
                                    </TableCell>
                                    <TableCell>
                                      <Select
                                        value={current.result}
                                        onValueChange={(val) =>
                                          setEntryResults((prev) => ({
                                            ...prev,
                                            [key]: { ...current, result: val },
                                          }))
                                        }
                                      >
                                        <SelectTrigger
                                          className="w-36 h-8 text-xs"
                                          data-ocid="drs.select"
                                        >
                                          <SelectValue />
                                        </SelectTrigger>
                                        <SelectContent>
                                          <SelectItem value="pending">
                                            Pending
                                          </SelectItem>
                                          <SelectItem value="delivered">
                                            Delivered
                                          </SelectItem>
                                          <SelectItem value="attempted">
                                            Attempted
                                          </SelectItem>
                                          <SelectItem value="failed">
                                            Failed
                                          </SelectItem>
                                        </SelectContent>
                                      </Select>
                                    </TableCell>
                                    <TableCell>
                                      <Input
                                        value={current.note}
                                        onChange={(ev) =>
                                          setEntryResults((prev) => ({
                                            ...prev,
                                            [key]: {
                                              ...current,
                                              note: ev.target.value,
                                            },
                                          }))
                                        }
                                        placeholder="Note..."
                                        className="h-8 text-xs w-32"
                                        data-ocid="drs.input"
                                      />
                                    </TableCell>
                                    <TableCell>
                                      <Button
                                        size="sm"
                                        variant="outline"
                                        className="h-8 text-xs"
                                        onClick={() =>
                                          handleUpdateEntry(drs.id, tn)
                                        }
                                        data-ocid="drs.save_button"
                                      >
                                        Update
                                      </Button>
                                    </TableCell>
                                  </TableRow>
                                );
                              })}
                            </TableBody>
                          </Table>
                        </div>

                        <div className="flex gap-3 justify-end print:hidden">
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => window.print()}
                            data-ocid="drs.button"
                          >
                            <Printer className="w-3.5 h-3.5 mr-1.5" />
                            Print
                          </Button>
                          {drs.status !== "completed" && (
                            <Button
                              size="sm"
                              variant="destructive"
                              onClick={() => handleCloseDRS(drs.id)}
                              data-ocid="drs.confirm_button"
                            >
                              Close DRS
                            </Button>
                          )}
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </TabsContent>

          {/* Create DRS Tab */}
          <TabsContent value="create">
            <div className="max-w-3xl space-y-6">
              <div className="bg-card border border-border rounded-xl p-6">
                <h3 className="font-display font-bold text-foreground mb-4">
                  DRS Details
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="space-y-1.5">
                    <Label htmlFor="drs-date">Date</Label>
                    <Input
                      id="drs-date"
                      type="date"
                      value={date}
                      onChange={(e) => setDate(e.target.value)}
                      data-ocid="drs.input"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <Label htmlFor="agent-name">Agent Name</Label>
                    <Input
                      id="agent-name"
                      placeholder="e.g. Rahul Sharma"
                      value={agentName}
                      onChange={(e) => setAgentName(e.target.value)}
                      data-ocid="drs.input"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <Label htmlFor="agent-phone">Agent Phone</Label>
                    <Input
                      id="agent-phone"
                      placeholder="+91-XXXXX-XXXXX"
                      value={agentPhone}
                      onChange={(e) => setAgentPhone(e.target.value)}
                      data-ocid="drs.input"
                    />
                  </div>
                </div>
              </div>

              <div className="bg-card border border-border rounded-xl p-6">
                <h3 className="font-display font-bold text-foreground mb-1">
                  Select Shipments
                </h3>
                <p className="text-muted-foreground text-sm mb-4">
                  {selectedTracking.size} shipment
                  {selectedTracking.size !== 1 ? "s" : ""} selected
                </p>
                {shipments.length === 0 ? (
                  <p
                    className="text-muted-foreground text-sm"
                    data-ocid="drs.empty_state"
                  >
                    No shipments available.
                  </p>
                ) : (
                  <div className="overflow-x-auto">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead className="w-10">Select</TableHead>
                          <TableHead>Tracking #</TableHead>
                          <TableHead>Receiver</TableHead>
                          <TableHead>Address</TableHead>
                          <TableHead>Status</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {shipments.map((s) => (
                          <TableRow key={s.trackingNumber} data-ocid="drs.row">
                            <TableCell>
                              <Checkbox
                                checked={selectedTracking.has(s.trackingNumber)}
                                onCheckedChange={() =>
                                  toggleTracking(s.trackingNumber)
                                }
                                data-ocid="drs.checkbox"
                              />
                            </TableCell>
                            <TableCell className="font-mono text-xs">
                              {s.trackingNumber}
                            </TableCell>
                            <TableCell className="text-sm">
                              {s.receiver.name}
                            </TableCell>
                            <TableCell className="text-xs text-muted-foreground max-w-[160px] truncate">
                              {s.receiver.address}
                            </TableCell>
                            <TableCell>
                              <Badge variant="outline" className="text-xs">
                                {String(s.status)}
                              </Badge>
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </div>
                )}
              </div>

              <Button
                onClick={handleCreateDRS}
                disabled={creating || selectedTracking.size === 0 || !agentName}
                className="bg-primary text-white hover:bg-brand-orange-hover w-full py-5 font-bold text-base"
                data-ocid="drs.submit_button"
              >
                {creating ? (
                  <>
                    <RefreshCw className="w-4 h-4 mr-2 animate-spin" /> Creating
                    DRS...
                  </>
                ) : (
                  <>Create DRS ({selectedTracking.size} shipments)</>
                )}
              </Button>
            </div>
          </TabsContent>
        </Tabs>
      </section>

      <style>{`
        @media print {
          header, footer, nav, .print\\:hidden { display: none !important; }
          body { background: white; }
        }
      `}</style>
    </div>
  );
}
