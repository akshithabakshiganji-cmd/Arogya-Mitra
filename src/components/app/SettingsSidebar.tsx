import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Button } from "@/components/ui/button";
import { Settings, Download, LogOut } from "lucide-react";
import type { UserSettings, Message } from "./AppScreen";

interface SettingsSidebarProps {
  settings: UserSettings;
  setSettings: (settings: UserSettings) => void;
  messages: Message[];
}

export const SettingsSidebar = ({ settings, setSettings, messages }: SettingsSidebarProps) => {
  const handleExport = () => {
    const report = messages
      .map((m) => `${m.role.toUpperCase()}: ${m.content}`)
      .join("\n\n");
    
    const blob = new Blob([report], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `bhashavaidya_report_${new Date().toISOString().split('T')[0]}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="w-80 space-y-4">
      <Card className="shadow-lg">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <Settings className="h-5 w-5" />
            Settings
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label>Consultation Mode</Label>
            <RadioGroup
              value={settings.mode}
              onValueChange={(value) =>
                setSettings({ ...settings, mode: value as "partial" | "standard" })
              }
            >
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="partial" id="partial" />
                <Label htmlFor="partial" className="font-normal">
                  Partial (Quick)
                </Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="standard" id="standard" />
                <Label htmlFor="standard" className="font-normal">
                  Standard (Detailed)
                </Label>
              </div>
            </RadioGroup>
          </div>

          <div className="space-y-2">
            <Label htmlFor="city">City</Label>
            <Input
              id="city"
              value={settings.city}
              onChange={(e) => setSettings({ ...settings, city: e.target.value })}
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="age">Age (years)</Label>
              <Input
                id="age"
                type="number"
                value={settings.age}
                onChange={(e) =>
                  setSettings({ ...settings, age: parseInt(e.target.value) || 0 })
                }
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="weight">Weight (kg)</Label>
              <Input
                id="weight"
                type="number"
                value={settings.weight}
                onChange={(e) =>
                  setSettings({ ...settings, weight: parseFloat(e.target.value) || 0 })
                }
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="allergies">Allergies</Label>
            <Input
              id="allergies"
              placeholder="e.g., penicillin, peanuts"
              value={settings.allergies}
              onChange={(e) => setSettings({ ...settings, allergies: e.target.value })}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="conditions">Conditions</Label>
            <Input
              id="conditions"
              placeholder="e.g., diabetes, hypertension"
              value={settings.conditions}
              onChange={(e) => setSettings({ ...settings, conditions: e.target.value })}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="meds">Current Medications</Label>
            <Input
              id="meds"
              placeholder="e.g., metformin, aspirin"
              value={settings.currentMeds}
              onChange={(e) =>
                setSettings({ ...settings, currentMeds: e.target.value })
              }
            />
          </div>
        </CardContent>
      </Card>

      <Card className="shadow-lg">
        <CardHeader>
          <CardTitle className="text-base">Export & Account</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
          <Button
            variant="outline"
            className="w-full justify-start gap-2"
            onClick={handleExport}
          >
            <Download className="h-4 w-4" />
            Export Report
          </Button>
        </CardContent>
      </Card>
    </div>
  );
};
