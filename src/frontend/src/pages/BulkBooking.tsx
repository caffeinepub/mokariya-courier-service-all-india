import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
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
import { Package, PlusCircle, Trash2 } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";

const RATES: Record<string, number> = {
  Standard: 60,
  Express: 120,
  Freight: 40,
};

interface Row {
  id: number;
  from: string;
  to: string;
  weight: string;
  type: string;
}

function calcPrice(weight: string, type: string) {
  const w = Number.parseFloat(weight) || 1;
  return Math.round(w * (RATES[type] || 60) + 50);
}

let nextId = 3;

export default function BulkBooking() {
  const [rows, setRows] = useState<Row[]>([
    { id: 1, from: "Delhi", to: "Mumbai", weight: "2", type: "Standard" },
    { id: 2, from: "Chennai", to: "Pune", weight: "5", type: "Express" },
  ]);

  const addRow = () => {
    setRows((prev) => [
      ...prev,
      { id: nextId++, from: "", to: "", weight: "1", type: "Standard" },
    ]);
  };

  const removeRow = (id: number) => {
    setRows((prev) => prev.filter((r) => r.id !== id));
  };

  const updateRow = (id: number, field: keyof Row, value: string) => {
    setRows((prev) =>
      prev.map((r) => (r.id === id ? { ...r, [field]: value } : r)),
    );
  };

  const totalCost = rows.reduce(
    (sum, r) => sum + calcPrice(r.weight, r.type),
    0,
  );

  const handleConfirm = () => {
    toast.success(
      `✅ Bulk booking confirmed for ${rows.length} shipments! Total: ₹${totalCost}`,
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-violet-50 via-purple-50 to-pink-50">
      <div className="bg-gradient-to-r from-violet-700 via-purple-600 to-pink-600 text-white py-12 px-4">
        <div className="container mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <Package className="w-12 h-12 mx-auto mb-3 text-pink-200" />
            <h1 className="text-3xl font-bold mb-2">📦 Bulk Booking</h1>
            <p className="text-purple-200">
              Book multiple shipments at once and save time!
            </p>
          </motion.div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <Card className="border-violet-200 shadow-xl mb-6">
          <CardHeader className="bg-gradient-to-r from-violet-100 to-pink-100">
            <CardTitle className="text-violet-700 flex items-center gap-2">
              <Package className="w-5 h-5" /> Shipment List
            </CardTitle>
          </CardHeader>
          <CardContent className="p-0 overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow className="bg-purple-50">
                  <TableHead>#</TableHead>
                  <TableHead>From City</TableHead>
                  <TableHead>To City</TableHead>
                  <TableHead>Weight (kg)</TableHead>
                  <TableHead>Type</TableHead>
                  <TableHead>Est. Price</TableHead>
                  <TableHead />
                </TableRow>
              </TableHeader>
              <TableBody>
                {rows.map((row, i) => (
                  <TableRow key={row.id} data-ocid={`bulk.row.item.${i + 1}`}>
                    <TableCell className="font-bold text-purple-600">
                      {i + 1}
                    </TableCell>
                    <TableCell>
                      <Input
                        value={row.from}
                        onChange={(e) =>
                          updateRow(row.id, "from", e.target.value)
                        }
                        placeholder="From city"
                        className="h-8 w-28"
                        data-ocid={`bulk.from.input.${i + 1}`}
                      />
                    </TableCell>
                    <TableCell>
                      <Input
                        value={row.to}
                        onChange={(e) =>
                          updateRow(row.id, "to", e.target.value)
                        }
                        placeholder="To city"
                        className="h-8 w-28"
                        data-ocid={`bulk.to.input.${i + 1}`}
                      />
                    </TableCell>
                    <TableCell>
                      <Input
                        type="number"
                        value={row.weight}
                        onChange={(e) =>
                          updateRow(row.id, "weight", e.target.value)
                        }
                        className="h-8 w-20"
                        min="0.1"
                        step="0.1"
                        data-ocid={`bulk.weight.input.${i + 1}`}
                      />
                    </TableCell>
                    <TableCell>
                      <Select
                        value={row.type}
                        onValueChange={(v) => updateRow(row.id, "type", v)}
                      >
                        <SelectTrigger
                          className="h-8 w-28"
                          data-ocid={`bulk.type.select.${i + 1}`}
                        >
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="Standard">Standard</SelectItem>
                          <SelectItem value="Express">Express</SelectItem>
                          <SelectItem value="Freight">Freight</SelectItem>
                        </SelectContent>
                      </Select>
                    </TableCell>
                    <TableCell className="font-bold text-green-600">
                      ₹{calcPrice(row.weight, row.type)}
                    </TableCell>
                    <TableCell>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => removeRow(row.id)}
                        className="text-red-500 hover:text-red-700 hover:bg-red-50"
                        data-ocid={`bulk.delete_button.${i + 1}`}
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        <div className="flex flex-col md:flex-row gap-4 items-start md:items-center justify-between">
          <Button
            onClick={addRow}
            variant="outline"
            className="border-violet-400 text-violet-700 hover:bg-violet-50"
            data-ocid="bulk.secondary_button"
          >
            <PlusCircle className="w-4 h-4 mr-2" /> Add Row
          </Button>

          <Card className="bg-gradient-to-r from-violet-600 to-pink-600 text-white border-0 shadow-xl min-w-72">
            <CardContent className="p-4">
              <div className="flex justify-between items-center mb-2">
                <span className="text-purple-100">Total Shipments:</span>
                <span className="font-bold text-2xl">{rows.length}</span>
              </div>
              <div className="flex justify-between items-center mb-4">
                <span className="text-purple-100">Total Estimated Cost:</span>
                <span className="font-bold text-2xl">₹{totalCost}</span>
              </div>
              <Button
                className="w-full bg-white text-violet-700 hover:bg-purple-50 font-bold"
                onClick={handleConfirm}
                data-ocid="bulk.submit_button"
              >
                ✅ Confirm Bulk Booking
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
