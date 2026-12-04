import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { toast } from "@/hooks/use-toast";
import { Stethoscope, Calendar, MapPin, Clock } from "lucide-react";

const DOCTORS = [
  {
    name: "Dr. Ananya Rao",
    specialty: "General Medicine",
    city: "Hyderabad",
    experience: "15 years",
    slots: ["Today 5:00 PM", "Today 7:00 PM", "Tomorrow 10:30 AM"],
  },
  {
    name: "Dr. R. Vivek",
    specialty: "Emergency Physician",
    city: "Hyderabad",
    experience: "12 years",
    slots: ["Today 6:30 PM", "Tomorrow 11:00 AM", "Tomorrow 3:00 PM"],
  },
  {
    name: "Dr. Priya Sharma",
    specialty: "Pediatrician",
    city: "Hyderabad",
    experience: "10 years",
    slots: ["Tomorrow 9:00 AM", "Tomorrow 2:00 PM", "Tomorrow 5:00 PM"],
  },
];

export const Doctors = () => {
  const [selectedDoctor, setSelectedDoctor] = useState<string | null>(null);
  const [selectedSlot, setSelectedSlot] = useState<string | null>(null);

  const handleBooking = (doctorName: string, slot: string) => {
    const token = Math.random().toString(36).substring(2, 8).toUpperCase();
    toast({
      title: "Appointment booked",
      description: `Confirmed with ${doctorName} at ${slot}. Token: ${token}`,
    });
    setSelectedDoctor(null);
    setSelectedSlot(null);
  };

  return (
    <div className="container mx-auto py-8 px-4 max-w-6xl">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-foreground flex items-center gap-2">
          <Stethoscope className="h-8 w-8 text-primary" />
          Doctor Connect
        </h1>
        <p className="text-muted-foreground">Book appointments with verified doctors</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {DOCTORS.map((doctor, idx) => (
          <Card key={idx} className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <div className="flex items-start justify-between">
                <div>
                  <CardTitle className="text-lg">{doctor.name}</CardTitle>
                  <CardDescription className="mt-1">
                    <Badge variant="outline" className="text-xs">
                      {doctor.specialty}
                    </Badge>
                  </CardDescription>
                </div>
                <Stethoscope className="h-10 w-10 text-primary/20" />
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2 text-sm">
                <div className="flex items-center gap-2 text-muted-foreground">
                  <MapPin className="h-4 w-4" />
                  {doctor.city}
                </div>
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Clock className="h-4 w-4" />
                  {doctor.experience} experience
                </div>
              </div>

              <div className="space-y-2">
                <p className="text-sm font-medium flex items-center gap-1">
                  <Calendar className="h-4 w-4" />
                  Available Slots:
                </p>
                <div className="space-y-1">
                  {doctor.slots.map((slot, slotIdx) => (
                    <Button
                      key={slotIdx}
                      variant={
                        selectedDoctor === doctor.name && selectedSlot === slot
                          ? "default"
                          : "outline"
                      }
                      size="sm"
                      className="w-full justify-start text-xs"
                      onClick={() => {
                        setSelectedDoctor(doctor.name);
                        setSelectedSlot(slot);
                        handleBooking(doctor.name, slot);
                      }}
                    >
                      {slot}
                    </Button>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default Doctors;
