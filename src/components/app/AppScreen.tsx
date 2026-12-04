import { useState } from "react";
import { TopBar } from "./TopBar";
import { ChatArea } from "./ChatArea";
import { ActionPanel } from "./ActionPanel";
import { SettingsSidebar } from "./SettingsSidebar";

interface AppScreenProps {
  userEmail: string | null;
  onLogout: () => void;
}

export type Message = {
  role: "user" | "assistant";
  content: string;
};

export type UserSettings = {
  mode: "partial" | "standard";
  city: string;
  age: number;
  weight: number;
  allergies: string;
  conditions: string;
  currentMeds: string;
};

export const AppScreen = ({ userEmail, onLogout }: AppScreenProps) => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [settings, setSettings] = useState<UserSettings>({
    mode: "partial",
    city: "Hyderabad",
    age: 25,
    weight: 70,
    allergies: "",
    conditions: "",
    currentMeds: "",
  });

  const addMessage = (role: "user" | "assistant", content: string) => {
    setMessages((prev) => [...prev, { role, content }]);
  };

  const clearChat = () => {
    setMessages([]);
  };

  return (
    <div className="flex min-h-screen flex-col">
      <TopBar userEmail={userEmail} onLogout={onLogout} />
      
      <div className="flex flex-1 gap-6 p-6">
        <SettingsSidebar settings={settings} setSettings={setSettings} messages={messages} />
        
        <div className="flex flex-1 gap-6">
          <div className="flex-[3]">
            <ChatArea 
              messages={messages} 
              addMessage={addMessage}
              clearChat={clearChat}
              settings={settings}
            />
          </div>
          
          <div className="flex-[2]">
            <ActionPanel settings={settings} addMessage={addMessage} />
          </div>
        </div>
      </div>
    </div>
  );
};
