import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ShoppingCart, Stethoscope, Building2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import type { UserSettings } from "./AppScreen";
import { PHARMACIES, DOCTORS } from "@/lib/medicalData";

interface ActionPanelProps {
  settings: UserSettings;
  addMessage: (role: "user" | "assistant", content: string) => void;
}

export const ActionPanel = ({ settings, addMessage }: ActionPanelProps) => {
  const [medicine, setMedicine] = useState("Paracetamol 500mg");
  const [quantity, setQuantity] = useState(1);
  const [selectedDoctor, setSelectedDoctor] = useState("0");
  const [selectedSlot, setSelectedSlot] = useState("0");
  const { toast } = useToast();

  const handlePharmacyOrder = () => {
    const pharmacy = PHARMACIES.find(p => p.city === settings.city) || PHARMACIES[0];
    const token = `ORD-${Math.random().toString(36).substr(2, 6).toUpperCase()}`;

    const message = `**Pharmacy Order Placed**

**Pharmacy:** ${pharmacy.name}
**Medicine:** ${medicine}
**Quantity:** ${quantity}
**Order Token:** ${token}
**ETA:** 30-45 minutes

Order will be delivered to your location.`;

    addMessage("assistant", message);

    toast({
      title: "Order placed successfully",
      description: `Token: ${token}`,
    });
  };

  const handleDoctorBooking = () => {
    const doctor = DOCTORS[parseInt(selectedDoctor)];
    const slot = doctor.slots[parseInt(selectedSlot)];
    const token = `DOC-${Math.random().toString(36).substr(2, 6).toUpperCase()}`;

    const message = `**Doctor Appointment Booked**

**Doctor:** ${doctor.name}
**Specialty:** ${doctor.specialty}
**Time:** ${slot}
**Booking Token:** ${token}

Please arrive 10 minutes early.`;

    addMessage("assistant", message);

    toast({
      title: "Appointment booked",
      description: `${doctor.name} at ${slot}`,
    });
  };

  const handleHospitalInfo = () => {
    const message = `**Nearest Hospitals in ${settings.city}**

1. **Apollo Clinic**
   - Wait time: 6 patients
   - Distance: 2.5 km
   - Emergency: Yes

2. **City Care Hospital**
   - Wait time: 3 patients
   - Distance: 3.8 km
   - Emergency: Yes

3. **LifeSaver Medical Center**
   - Wait time: 8 patients
   - Distance: 4.2 km
   - Emergency: Yes

**Recommendation:** City Care Hospital (lowest wait)`;

    addMessage("assistant", message);

    toast({
      title: "Hospital information",
      description: "Check chat for details",
    });
  };

  return (
    <div className="space-y-4">
      <Card className="shadow-lg">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <ShoppingCart className="h-5 w-5" />
            Smart Pharmacy
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="medicine">Medicine</Label>
            <Input
              id="medicine"
              value={medicine}
              onChange={(e) => setMedicine(e.target.value)}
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
          <Button className="w-full" onClick={handlePharmacyOrder}>
            Place Order (24×7)
          </Button>
        </CardContent>
      </Card>

      <Card className="shadow-lg">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <Stethoscope className="h-5 w-5" />
            Doctor Connect
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="doctor">Select Doctor</Label>
            <Select value={selectedDoctor} onValueChange={setSelectedDoctor}>
              <SelectTrigger id="doctor">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {DOCTORS.map((doc, idx) => (
                  <SelectItem key={idx} value={idx.toString()}>
                    {doc.name} - {doc.specialty}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label htmlFor="slot">Available Slot</Label>
            <Select value={selectedSlot} onValueChange={setSelectedSlot}>
              <SelectTrigger id="slot">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {DOCTORS[parseInt(selectedDoctor)].slots.map((slot, idx) => (
                  <SelectItem key={idx} value={idx.toString()}>
                    {slot}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <Button className="w-full" onClick={handleDoctorBooking}>
            Book Appointment
          </Button>
        </CardContent>
      </Card>

      <Card className="shadow-lg">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <Building2 className="h-5 w-5" />
            Hospital Finder
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Button className="w-full" variant="outline" onClick={handleHospitalInfo}>
            Find Nearest Hospitals
          </Button>
        </CardContent>
      </Card>
    </div>
  );
};
