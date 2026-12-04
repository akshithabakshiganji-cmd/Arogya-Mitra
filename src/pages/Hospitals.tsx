import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Building2, MapPin, Users, Clock } from "lucide-react";

const HOSPITALS = [
  { name: "Apollo Clinic", city: "Hyderabad", waiting_patients: 6, type: "Clinic" },
  { name: "City Care Hospital", city: "Hyderabad", waiting_patients: 3, type: "Hospital" },
  { name: "LifeSaver Medical Center", city: "Hyderabad", waiting_patients: 8, type: "Medical Center" },
  { name: "GreenHealth Clinic", city: "Hyderabad", waiting_patients: 2, type: "Clinic" },
  { name: "MediCare Super Specialty", city: "Hyderabad", waiting_patients: 12, type: "Super Specialty" },
  { name: "QuickCare Emergency", city: "Hyderabad", waiting_patients: 5, type: "Emergency Center" },
];

const getWaitBadge = (count: number) => {
  if (count <= 3) return <Badge className="bg-success">Low Wait</Badge>;
  if (count <= 7) return <Badge className="bg-warning text-warning-foreground">Moderate Wait</Badge>;
  return <Badge variant="destructive">High Wait</Badge>;
};

export const Hospitals = () => {
  const sortedHospitals = [...HOSPITALS].sort((a, b) => a.waiting_patients - b.waiting_patients);

  return (
    <div className="container mx-auto py-8 px-4 max-w-6xl">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-foreground flex items-center gap-2">
          <Building2 className="h-8 w-8 text-primary" />
          Hospital Finder
        </h1>
        <p className="text-muted-foreground">Find nearest hospitals with real-time wait times</p>
      </div>

      <Card className="mb-6 bg-primary/5 border-primary/20">
        <CardHeader>
          <CardTitle className="text-lg">Recommended Hospital</CardTitle>
          <CardDescription>Based on lowest wait time</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-xl font-bold text-primary">{sortedHospitals[0].name}</h3>
              <p className="text-sm text-muted-foreground flex items-center gap-4 mt-1">
                <span className="flex items-center gap-1">
                  <MapPin className="h-3 w-3" />
                  {sortedHospitals[0].city}
                </span>
                <span className="flex items-center gap-1">
                  <Users className="h-3 w-3" />
                  {sortedHospitals[0].waiting_patients} waiting
                </span>
              </p>
            </div>
            {getWaitBadge(sortedHospitals[0].waiting_patients)}
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {sortedHospitals.map((hospital, idx) => (
          <Card key={idx} className="hover:shadow-md transition-shadow">
            <CardHeader>
              <div className="flex items-start justify-between">
                <div>
                  <CardTitle className="text-base">{hospital.name}</CardTitle>
                  <CardDescription className="mt-1">
                    <Badge variant="outline" className="text-xs">
                      {hospital.type}
                    </Badge>
                  </CardDescription>
                </div>
                <Building2 className="h-8 w-8 text-primary/20" />
              </div>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <MapPin className="h-4 w-4" />
                {hospital.city}
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-sm">
                  <Users className="h-4 w-4 text-muted-foreground" />
                  <span className="font-medium">{hospital.waiting_patients} patients waiting</span>
                </div>
                {getWaitBadge(hospital.waiting_patients)}
              </div>
              <div className="flex items-center gap-2 text-xs text-muted-foreground">
                <Clock className="h-3 w-3" />
                Est. wait: {hospital.waiting_patients * 5}-{hospital.waiting_patients * 8} min
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default Hospitals;
