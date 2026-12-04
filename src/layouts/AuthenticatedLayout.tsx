import { ReactNode, useState, useEffect } from "react";
import { NavigationBar } from "@/components/navigation/NavigationBar";
import { FloatingChatWidget } from "@/components/chat/FloatingChatWidget";
import { UserSettings } from "@/pages/Settings";

interface AuthenticatedLayoutProps {
  children: ReactNode;
  userEmail: string | null;
  onLogout: () => void;
}

export const AuthenticatedLayout = ({ children, userEmail, onLogout }: AuthenticatedLayoutProps) => {
  const [settings, setSettings] = useState<UserSettings>({
    mode: "partial",
    city: "Hyderabad",
    age: 25,
    weight: 70,
    allergies: "",
    conditions: "",
    currentMeds: "",
  });

  useEffect(() => {
    const saved = localStorage.getItem("userSettings");
    if (saved) {
      setSettings(JSON.parse(saved));
    }
  }, []);

  return (
    <>
      <NavigationBar userEmail={userEmail} onLogout={onLogout} />
      {children}
      <FloatingChatWidget settings={settings} />
    </>
  );
};
