import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Star } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";

const reviews = [
  {
    name: "Amit Sharma",
    city: "Delhi",
    rating: 5,
    text: "Outstanding service! My parcel reached Mumbai in just 2 days. Very professional handling.",
    date: "15 Mar 2026",
  },
  {
    name: "Priya Patel",
    city: "Ahmedabad",
    rating: 5,
    text: "Best courier service in India. The tracking system is amazing and delivery was on time.",
    date: "10 Mar 2026",
  },
  {
    name: "Rahul Singh",
    city: "Lucknow",
    rating: 4,
    text: "Good service overall. The pickup was quick and staff was courteous. Will recommend!",
    date: "8 Mar 2026",
  },
  {
    name: "Sunita Reddy",
    city: "Hyderabad",
    rating: 5,
    text: "Switched from my old courier and never looked back. Mokariya is reliable and affordable!",
    date: "5 Mar 2026",
  },
  {
    name: "Deepak Verma",
    city: "Mumbai",
    rating: 5,
    text: "Fast, efficient, and affordable. The AI assistant helped me track my shipment easily.",
    date: "2 Mar 2026",
  },
  {
    name: "Kavita Joshi",
    city: "Pune",
    rating: 4,
    text: "Good packaging and timely delivery. The customer support team resolved my query instantly.",
    date: "28 Feb 2026",
  },
  {
    name: "Suresh Nair",
    city: "Chennai",
    rating: 5,
    text: "Excellent for bulk shipments! Used their bulk booking feature and saved a lot of time.",
    date: "22 Feb 2026",
  },
  {
    name: "Meera Gupta",
    city: "Jaipur",
    rating: 5,
    text: "Delivered my fragile items with utmost care. The insurance option gave me peace of mind.",
    date: "18 Feb 2026",
  },
];

const breakdown = [
  { stars: 5, count: 245, pct: 72 },
  { stars: 4, count: 62, pct: 18 },
  { stars: 3, count: 20, pct: 6 },
  { stars: 2, count: 8, pct: 2 },
  { stars: 1, count: 5, pct: 2 },
];

function Stars({ n }: { n: number }) {
  return (
    <div className="flex gap-0.5">
      {[1, 2, 3, 4, 5].map((s) => (
        <Star
          key={s}
          className={`w-4 h-4 ${s <= n ? "fill-yellow-400 text-yellow-400" : "text-gray-200"}`}
        />
      ))}
    </div>
  );
}

export default function Reviews() {
  const [open, setOpen] = useState(false);
  const [rName, setRName] = useState("");
  const [rRating, setRRating] = useState(5);
  const [rText, setRText] = useState("");

  const submit = () => {
    if (!rName || !rText) {
      toast.error("Please fill name and review");
      return;
    }
    toast.success("⭐ Thank you for your review!");
    setOpen(false);
    setRName("");
    setRText("");
    setRRating(5);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-yellow-50 via-orange-50 to-red-50">
      <div className="bg-gradient-to-r from-yellow-500 via-orange-500 to-red-500 text-white py-12 px-4">
        <div className="container mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <Star className="w-12 h-12 mx-auto mb-3 text-yellow-200 fill-yellow-200" />
            <h1 className="text-3xl font-bold mb-2">⭐ Customer Reviews</h1>
            <p className="text-yellow-100">What our customers say about us</p>
          </motion.div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        {/* Overall Rating */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <Card className="border-yellow-200 shadow-xl text-center p-6">
            <div className="text-6xl font-bold text-orange-500 mb-1">4.8</div>
            <Stars n={5} />
            <p className="text-gray-500 mt-2 text-sm">Based on 340 reviews</p>
            <Dialog open={open} onOpenChange={setOpen}>
              <DialogTrigger asChild>
                <Button
                  className="mt-4 bg-gradient-to-r from-yellow-500 to-orange-500 text-white border-0"
                  data-ocid="reviews.open_modal_button"
                >
                  ✍️ Write a Review
                </Button>
              </DialogTrigger>
              <DialogContent data-ocid="reviews.dialog">
                <DialogHeader>
                  <DialogTitle>Write Your Review</DialogTitle>
                </DialogHeader>
                <div className="space-y-4">
                  <div>
                    <Label>Your Name</Label>
                    <Input
                      value={rName}
                      onChange={(e) => setRName(e.target.value)}
                      placeholder="Enter name"
                      data-ocid="reviews.input"
                    />
                  </div>
                  <div>
                    <Label>Rating</Label>
                    <div className="flex gap-1 mt-1">
                      {[1, 2, 3, 4, 5].map((s) => (
                        <button
                          key={s}
                          type="button"
                          onClick={() => setRRating(s)}
                        >
                          <Star
                            className={`w-8 h-8 cursor-pointer ${s <= rRating ? "fill-yellow-400 text-yellow-400" : "text-gray-300"}`}
                          />
                        </button>
                      ))}
                    </div>
                  </div>
                  <div>
                    <Label>Your Review</Label>
                    <Textarea
                      value={rText}
                      onChange={(e) => setRText(e.target.value)}
                      placeholder="Share your experience..."
                      rows={4}
                      data-ocid="reviews.textarea"
                    />
                  </div>
                  <div className="flex gap-2">
                    <Button
                      className="flex-1 bg-orange-500 text-white"
                      onClick={submit}
                      data-ocid="reviews.submit_button"
                    >
                      Submit Review
                    </Button>
                    <Button
                      variant="outline"
                      onClick={() => setOpen(false)}
                      data-ocid="reviews.cancel_button"
                    >
                      Cancel
                    </Button>
                  </div>
                </div>
              </DialogContent>
            </Dialog>
          </Card>

          <Card className="border-yellow-200 shadow-xl p-6">
            <h3 className="font-bold mb-3 text-gray-700">Rating Breakdown</h3>
            {breakdown.map((b) => (
              <div key={b.stars} className="flex items-center gap-2 mb-2">
                <span className="text-sm w-6">{b.stars}★</span>
                <div className="flex-1 bg-gray-100 rounded-full h-2.5">
                  <div
                    className="h-2.5 rounded-full bg-gradient-to-r from-yellow-400 to-orange-400"
                    style={{ width: `${b.pct}%` }}
                  />
                </div>
                <span className="text-xs text-gray-500 w-8">{b.count}</span>
              </div>
            ))}
          </Card>
        </div>

        {/* Review Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {reviews.map((r, i) => (
            <motion.div
              key={r.name}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.07 }}
            >
              <Card
                className="border-orange-100 shadow-md h-full"
                data-ocid={`reviews.item.${i + 1}`}
              >
                <CardContent className="p-4">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <p className="font-bold">{r.name}</p>
                      <Badge
                        variant="outline"
                        className="text-xs border-orange-300 text-orange-600"
                      >
                        {r.city}
                      </Badge>
                    </div>
                    <Stars n={r.rating} />
                  </div>
                  <p className="text-sm text-gray-600 leading-relaxed">
                    "{r.text}"
                  </p>
                  <p className="text-xs text-gray-400 mt-3">{r.date}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
