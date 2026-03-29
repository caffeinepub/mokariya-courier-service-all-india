import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Clock, MapPin, Phone, Search } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";

const branches = [
  {
    city: "Delhi",
    address: "45, Connaught Place, New Delhi 110001",
    phone: "011-4567-8901",
    hours: "Mon-Sat: 8AM-8PM",
    color: "bg-red-100 text-red-700",
    badge: "from-red-500 to-orange-500",
  },
  {
    city: "Mumbai",
    address: "12, Nariman Point, Mumbai 400021",
    phone: "022-3456-7890",
    hours: "Mon-Sat: 8AM-9PM",
    color: "bg-blue-100 text-blue-700",
    badge: "from-blue-500 to-cyan-500",
  },
  {
    city: "Chennai",
    address: "78, Anna Salai, Chennai 600002",
    phone: "044-2345-6789",
    hours: "Mon-Sat: 9AM-7PM",
    color: "bg-green-100 text-green-700",
    badge: "from-green-500 to-teal-500",
  },
  {
    city: "Kolkata",
    address: "33, Park Street, Kolkata 700016",
    phone: "033-1234-5678",
    hours: "Mon-Sat: 8AM-7PM",
    color: "bg-yellow-100 text-yellow-700",
    badge: "from-yellow-500 to-amber-500",
  },
  {
    city: "Bangalore",
    address: "56, MG Road, Bengaluru 560001",
    phone: "080-9876-5432",
    hours: "Mon-Sat: 8AM-9PM",
    color: "bg-purple-100 text-purple-700",
    badge: "from-purple-500 to-pink-500",
  },
  {
    city: "Hyderabad",
    address: "22, Banjara Hills, Hyderabad 500034",
    phone: "040-8765-4321",
    hours: "Mon-Sat: 8AM-8PM",
    color: "bg-pink-100 text-pink-700",
    badge: "from-pink-500 to-rose-500",
  },
  {
    city: "Ahmedabad",
    address: "11, CG Road, Ahmedabad 380009",
    phone: "079-7654-3210",
    hours: "Mon-Sat: 9AM-7PM",
    color: "bg-orange-100 text-orange-700",
    badge: "from-orange-500 to-amber-500",
  },
  {
    city: "Pune",
    address: "90, FC Road, Pune 411004",
    phone: "020-6543-2109",
    hours: "Mon-Sat: 8AM-8PM",
    color: "bg-teal-100 text-teal-700",
    badge: "from-teal-500 to-cyan-500",
  },
  {
    city: "Jaipur",
    address: "15, Tonk Road, Jaipur 302015",
    phone: "0141-5432-1098",
    hours: "Mon-Sat: 9AM-7PM",
    color: "bg-rose-100 text-rose-700",
    badge: "from-rose-500 to-pink-500",
  },
  {
    city: "Surat",
    address: "67, Ring Road, Surat 395002",
    phone: "0261-4321-0987",
    hours: "Mon-Sat: 9AM-7PM",
    color: "bg-lime-100 text-lime-700",
    badge: "from-lime-500 to-green-500",
  },
  {
    city: "Lucknow",
    address: "34, Hazratganj, Lucknow 226001",
    phone: "0522-3210-9876",
    hours: "Mon-Sat: 8AM-7PM",
    color: "bg-indigo-100 text-indigo-700",
    badge: "from-indigo-500 to-blue-500",
  },
  {
    city: "Chandigarh",
    address: "Sector 17, Chandigarh 160017",
    phone: "0172-2109-8765",
    hours: "Mon-Sat: 9AM-7PM",
    color: "bg-violet-100 text-violet-700",
    badge: "from-violet-500 to-purple-500",
  },
];

export default function BranchLocator() {
  const [search, setSearch] = useState("");
  const filtered = branches.filter(
    (b) =>
      b.city.toLowerCase().includes(search.toLowerCase()) ||
      b.address.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-amber-50 to-yellow-50">
      <div className="bg-gradient-to-r from-orange-700 via-amber-600 to-yellow-500 text-white py-12 px-4">
        <div className="container mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <MapPin className="w-12 h-12 mx-auto mb-3 text-yellow-200" />
            <h1 className="text-3xl font-bold mb-2">📍 Branch Locator</h1>
            <p className="text-yellow-100">
              Find your nearest Mokariya service center
            </p>
          </motion.div>
        </div>
      </div>

      {/* Map Placeholder */}
      <div className="w-full h-40 bg-gradient-to-r from-amber-200 via-orange-200 to-yellow-200 flex items-center justify-center border-b-4 border-orange-400">
        <div className="text-center">
          <MapPin className="w-10 h-10 text-orange-500 mx-auto mb-2" />
          <p className="text-orange-700 font-bold">
            🗺️ Interactive Map — 12 Cities Covered Across India
          </p>
          <p className="text-orange-500 text-sm">
            Pan-India Network | 500+ Delivery Points
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="relative mb-6 max-w-md mx-auto">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-orange-400" />
          <Input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by city..."
            className="pl-10 border-orange-300"
            data-ocid="locator.search_input"
          />
        </div>

        {filtered.length === 0 && (
          <div
            className="text-center py-12 text-gray-500"
            data-ocid="locator.empty_state"
          >
            <MapPin className="w-12 h-12 mx-auto mb-3 text-gray-300" />
            <p>No branches found for "{search}"</p>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((b, i) => (
            <motion.div
              key={b.city}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
            >
              <Card
                className="border-orange-100 shadow-md hover:shadow-lg transition-shadow"
                data-ocid={`locator.item.${i + 1}`}
              >
                <CardContent className="p-4">
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="font-bold text-lg">{b.city}</h3>
                    <Badge
                      className={`bg-gradient-to-r ${b.badge} text-white border-0 text-xs`}
                    >
                      Open
                    </Badge>
                  </div>
                  <div className="space-y-1.5 text-sm text-gray-600 mb-4">
                    <div className="flex items-start gap-2">
                      <MapPin className="w-4 h-4 text-orange-500 mt-0.5 shrink-0" />
                      <span>{b.address}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Phone className="w-4 h-4 text-green-500 shrink-0" />
                      <span>{b.phone}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock className="w-4 h-4 text-blue-500 shrink-0" />
                      <span>{b.hours}</span>
                    </div>
                  </div>
                  <Button
                    variant="outline"
                    size="sm"
                    className="w-full border-orange-400 text-orange-600 hover:bg-orange-50"
                    onClick={() =>
                      toast.success(
                        `📍 Opening directions to ${b.city} branch...`,
                      )
                    }
                    data-ocid="locator.secondary_button"
                  >
                    🗺️ Get Directions
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
