import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "@/hooks/use-toast";
import { Save } from "lucide-react";

export type UserSettings = {
  mode: "partial" | "standard";
  city: string;
  age: number;
  weight: number;
  allergies: string;
  conditions: string;
  currentMeds: string;
};

export const Settings = () => {
  const [settings, setSettings] = useState<UserSettings>(() => {
    const saved = localStorage.getItem("userSettings");
    return saved
      ? JSON.parse(saved)
      : {
          mode: "partial",
          city: "Hyderabad",
          age: 25,
          weight: 70,
          allergies: "",
          conditions: "",
          currentMeds: "",
        };
  });

  const handleSave = () => {
    localStorage.setItem("userSettings", JSON.stringify(settings));
    toast({
      title: "Settings saved",
      description: "Your preferences have been saved successfully.",
    });
  };

  return (
    <div className="container mx-auto py-8 px-4 max-w-4xl">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-foreground">Settings</h1>
        <p className="text-muted-foreground">Manage your health profile and preferences</p>
      </div>

      <div className="space-y-6">
        {/* Consultation Mode */}
        <Card>
          <CardHeader>
            <CardTitle>Consultation Mode</CardTitle>
            <CardDescription>
              Choose between quick partial assistance or detailed standard consultation
            </CardDescription>
          </CardHeader>
          <CardContent>
            <RadioGroup
              value={settings.mode}
              onValueChange={(value: "partial" | "standard") =>
                setSettings({ ...settings, mode: value })
              }
            >
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="partial" id="partial" />
                <Label htmlFor="partial" className="font-normal">
                  Partial (Quick Assist) - Fast responses for common issues
                </Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="standard" id="standard" />
                <Label htmlFor="standard" className="font-normal">
                  Standard - Comprehensive analysis with detailed recommendations
                </Label>
              </div>
            </RadioGroup>
          </CardContent>
        </Card>

        {/* Personal Information */}
        <Card>
          <CardHeader>
            <CardTitle>Personal Information</CardTitle>
            <CardDescription>Help us provide personalized healthcare recommendations</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="city">City</Label>
                <Input
                  id="city"
                  value={settings.city}
                  onChange={(e) => setSettings({ ...settings, city: e.target.value })}
                  placeholder="Your city"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="age">Age (years)</Label>
                <Input
                  id="age"
                  type="number"
                  value={settings.age}
                  onChange={(e) => setSettings({ ...settings, age: parseInt(e.target.value) || 0 })}
                  min={0}
                  max={120}
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="weight">Weight (kg) - Optional</Label>
              <Input
                id="weight"
                type="number"
                value={settings.weight}
                onChange={(e) => setSettings({ ...settings, weight: parseFloat(e.target.value) || 0 })}
                min={0}
                max={300}
                step={0.5}
              />
            </div>
          </CardContent>
        </Card>

        {/* Medical History */}
        <Card>
          <CardHeader>
            <CardTitle>Medical History</CardTitle>
            <CardDescription>
              Provide information about allergies, conditions, and current medications
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="allergies">Known Allergies</Label>
              <Textarea
                id="allergies"
                value={settings.allergies}
                onChange={(e) => setSettings({ ...settings, allergies: e.target.value })}
                placeholder="e.g., Penicillin, Peanuts (comma-separated)"
                rows={2}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="conditions">Medical Conditions</Label>
              <Textarea
                id="conditions"
                value={settings.conditions}
                onChange={(e) => setSettings({ ...settings, conditions: e.target.value })}
                placeholder="e.g., Diabetes, Hypertension (comma-separated)"
                rows={2}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="currentMeds">Current Medications</Label>
              <Textarea
                id="currentMeds"
                value={settings.currentMeds}
                onChange={(e) => setSettings({ ...settings, currentMeds: e.target.value })}
                placeholder="e.g., Metformin, Aspirin (comma-separated)"
                rows={2}
              />
            </div>
          </CardContent>
        </Card>

        {/* Save Button */}
        <div className="flex justify-end">
          <Button onClick={handleSave} size="lg" className="gap-2">
            <Save className="h-4 w-4" />
            Save Settings
          </Button>
        </div>
      </div>
    </div>
  );
};

export default Settings;
