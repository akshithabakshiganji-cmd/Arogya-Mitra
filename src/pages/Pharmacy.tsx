import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { toast } from "@/hooks/use-toast";
import { Pill, ShoppingCart, MapPin, Clock } from "lucide-react";

const PHARMACIES = [
  {
    name: "QuickMeds 24x7",
    city: "Hyderabad",
    stock: { "Paracetamol 500mg": true, "Ibuprofen 400mg": true, "Dextromethorphan + CPM syrup": true },
  },
  {
    name: "CityPharma Express",
    city: "Hyderabad",
    stock: { "Paracetamol 500mg": true, "Ibuprofen 400mg": false, "Dextromethorphan + CPM syrup": true },
  },
  {
    name: "CarePlus Pharmacy",
    city: "Hyderabad",
    stock: { "Paracetamol 500mg": false, "Ibuprofen 400mg": true, "Dextromethorphan + CPM syrup": true },
  },
];

export const Pharmacy = () => {
  const [selectedDrug, setSelectedDrug] = useState("Paracetamol 500mg");
  const [quantity, setQuantity] = useState(1);
  const [selectedPharmacy, setSelectedPharmacy] = useState("");

  const handleOrder = () => {
    if (!selectedPharmacy) {
      toast({
        title: "Select pharmacy",
        description: "Please select a pharmacy to place your order",
        variant: "destructive",
      });
      return;
    }

    const orderId = Math.random().toString(36).substring(2, 10).toUpperCase();
    toast({
      title: "Order placed successfully",
      description: `Order #${orderId} - ETA 30-45 minutes`,
    });
  };

  return (
    <div className="container mx-auto py-8 px-4 max-w-6xl">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-foreground flex items-center gap-2">
          <Pill className="h-8 w-8 text-primary" />
          Smart Pharmacy
        </h1>
        <p className="text-muted-foreground">Order medicines with instant availability check</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Order Form */}
        <Card className="lg:col-span-1">
          <CardHeader>
            <CardTitle>Place Order</CardTitle>
            <CardDescription>Select medicine and quantity</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="medicine">Medicine</Label>
              <Input
                id="medicine"
                value={selectedDrug}
                onChange={(e) => setSelectedDrug(e.target.value)}
                placeholder="Enter medicine name"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="quantity">Quantity</Label>
              <Input
                id="quantity"
                type="number"
                min={1}
                max={10}
                value={quantity}
                onChange={(e) => setQuantity(parseInt(e.target.value) || 1)}
              />
            </div>
            <Button onClick={handleOrder} className="w-full gap-2">
              <ShoppingCart className="h-4 w-4" />
              Place Order
            </Button>
          </CardContent>
        </Card>

        {/* Pharmacy List */}
        <div className="lg:col-span-2 space-y-4">
          <h2 className="text-xl font-semibold">Available Pharmacies</h2>
          {PHARMACIES.map((pharmacy, idx) => {
            const hasStock = pharmacy.stock[selectedDrug as keyof typeof pharmacy.stock];
            return (
              <Card
                key={idx}
                className={`cursor-pointer transition-all ${
                  selectedPharmacy === pharmacy.name
                    ? "border-primary border-2 shadow-md"
                    : "hover:border-primary/50"
                }`}
                onClick={() => setSelectedPharmacy(pharmacy.name)}
              >
                <CardHeader>
                  <div className="flex justify-between items-start">
                    <div>
                      <CardTitle className="flex items-center gap-2">
                        {pharmacy.name}
                        {hasStock ? (
                          <Badge className="bg-success">In Stock</Badge>
                        ) : (
                          <Badge variant="secondary">Check Availability</Badge>
                        )}
                      </CardTitle>
                      <CardDescription className="flex items-center gap-4 mt-2">
                        <span className="flex items-center gap-1">
                          <MapPin className="h-3 w-3" />
                          {pharmacy.city}
                        </span>
                        <span className="flex items-center gap-1">
                          <Clock className="h-3 w-3" />
                          30-45 min
                        </span>
                      </CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">
                    24/7 delivery service • Verified medicines • Prescription required for controlled substances
                  </p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Pharmacy;
