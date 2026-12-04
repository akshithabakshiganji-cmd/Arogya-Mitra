import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { toast } from "@/hooks/use-toast";
import { AlertCircle, Phone, MapPin, Clock, Ambulance, Users } from "lucide-react";

export const Emergency = () => {
  const [emergencyToken, setEmergencyToken] = useState<string | null>(null);

  const handleEmergency = () => {
    const token = Math.random().toString(36).substring(2, 10).toUpperCase();
    setEmergencyToken(token);
    toast({
      title: "Emergency request activated",
      description: `Fast-track token: ${token}`,
      variant: "destructive",
    });
  };

  const handleCancel = () => {
    setEmergencyToken(null);
    toast({
      title: "Emergency cancelled",
      description: "Your emergency request has been cancelled",
    });
  };

  return (
    <div className="container mx-auto py-8 px-4 max-w-4xl">
      <Alert variant="destructive" className="mb-6">
        <AlertCircle className="h-5 w-5" />
        <AlertTitle className="text-lg font-bold">Emergency Services</AlertTitle>
        <AlertDescription>
          For life-threatening emergencies, call <strong>108</strong> (Ambulance) or <strong>102</strong> (Medical Emergency) immediately
        </AlertDescription>
      </Alert>

      <div className="mb-6">
        <h1 className="text-3xl font-bold text-foreground flex items-center gap-2">
          <AlertCircle className="h-8 w-8 text-destructive" />
          Emergency Services
        </h1>
        <p className="text-muted-foreground">Fast-track emergency hospital admission</p>
      </div>

      {/* Emergency Numbers */}
      <Card className="mb-6">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Phone className="h-5 w-5 text-destructive" />
            Emergency Helpline Numbers
          </CardTitle>
        </CardHeader>
        <CardContent className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Button variant="destructive" size="lg" className="h-auto py-4 flex-col gap-1">
            <Phone className="h-6 w-6" />
            <span className="text-2xl font-bold">108</span>
            <span className="text-xs">Ambulance</span>
          </Button>
          <Button variant="destructive" size="lg" className="h-auto py-4 flex-col gap-1">
            <Phone className="h-6 w-6" />
            <span className="text-2xl font-bold">102</span>
            <span className="text-xs">Medical Emergency</span>
          </Button>
          <Button variant="destructive" size="lg" className="h-auto py-4 flex-col gap-1">
            <Phone className="h-6 w-6" />
            <span className="text-2xl font-bold">112</span>
            <span className="text-xs">National Emergency</span>
          </Button>
        </CardContent>
      </Card>

      {/* Fast-Track Service */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Ambulance className="h-5 w-5 text-destructive" />
            Fast-Track Hospital Admission
          </CardTitle>
          <CardDescription>
            Get priority admission to nearest hospital with available emergency services
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {!emergencyToken ? (
            <>
              <p className="text-sm text-muted-foreground">
                Our system will identify the nearest hospital with lowest wait time and generate a fast-track token for priority admission.
              </p>
              <Button
                onClick={handleEmergency}
                variant="destructive"
                size="lg"
                className="w-full gap-2"
              >
                <AlertCircle className="h-5 w-5" />
                Activate Emergency Fast-Track
              </Button>
            </>
          ) : (
            <div className="space-y-4">
              <Alert className="border-destructive">
                <AlertCircle className="h-5 w-5 text-destructive" />
                <AlertTitle className="text-destructive">Emergency Activated</AlertTitle>
                <AlertDescription>
                  Your fast-track token: <strong className="text-lg">{emergencyToken}</strong>
                </AlertDescription>
              </Alert>

              <Card className="bg-muted">
                <CardHeader>
                  <CardTitle className="text-base">City Care Hospital</CardTitle>
                  <CardDescription>Nearest hospital with emergency services</CardDescription>
                </CardHeader>
                <CardContent className="space-y-2 text-sm">
                  <div className="flex items-center gap-2">
                    <MapPin className="h-4 w-4 text-muted-foreground" />
                    <span>Hyderabad - 2.3 km away</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Users className="h-4 w-4 text-muted-foreground" />
                    <span>3 patients in emergency queue</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="h-4 w-4 text-muted-foreground" />
                    <span>Priority admission - No wait</span>
                  </div>
                </CardContent>
              </Card>

              <div className="bg-amber-50 dark:bg-amber-950 border border-amber-200 dark:border-amber-800 rounded-lg p-4">
                <h4 className="font-semibold text-sm mb-2">Important Instructions:</h4>
                <ul className="text-sm space-y-1 list-disc list-inside text-muted-foreground">
                  <li>Show this token at hospital reception</li>
                  <li>Carry valid ID and insurance documents</li>
                  <li>Emergency contact has been notified</li>
                  <li>Token valid for 2 hours</li>
                </ul>
              </div>

              <Button onClick={handleCancel} variant="outline" className="w-full">
                Cancel Emergency Request
              </Button>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default Emergency;
