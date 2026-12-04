import { useState, useRef, useEffect } from "react";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Send, Mic, AlertCircle, Salad, Trash2, Activity } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import type { Message, UserSettings } from "./AppScreen";
import { processMedicalQuery } from "@/lib/medicalData";
import { cleanTextForSpeech } from "@/lib/utils";

interface ChatAreaProps {
  messages: Message[];
  addMessage: (role: "user" | "assistant", content: string) => void;
  clearChat: () => void;
  settings: UserSettings;
}

export const ChatArea = ({ messages, addMessage, clearChat, settings }: ChatAreaProps) => {
  const [input, setInput] = useState("");
  const [isRecording, setIsRecording] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const { toast } = useToast();

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = () => {
    if (!input.trim()) return;

    addMessage("user", input);
    
    // Process the medical query
    const response = processMedicalQuery(input, settings);
    addMessage("assistant", response);
    
    // Text-to-speech with cleaned text
    if ('speechSynthesis' in window) {
      const cleanedText = cleanTextForSpeech(response);
      const utterance = new SpeechSynthesisUtterance(cleanedText);
      utterance.lang = 'en-IN';
      speechSynthesis.speak(utterance);
    }

    setInput("");
  };

  const handleVoiceInput = () => {
    if (!('webkitSpeechRecognition' in window)) {
      toast({
        title: "Not supported",
        description: "Voice input is not supported in this browser",
        variant: "destructive",
      });
      return;
    }

    const recognition = new (window as any).webkitSpeechRecognition();
    recognition.lang = 'en-IN';
    recognition.continuous = false;
    recognition.interimResults = false;

    recognition.onstart = () => {
      setIsRecording(true);
      toast({
        title: "Listening...",
        description: "Speak now",
      });
    };

    recognition.onresult = (event: any) => {
      const transcript = event.results[0][0].transcript;
      setInput(transcript);
      setIsRecording(false);
      toast({
        title: "Got it!",
        description: `You said: ${transcript}`,
      });
    };

    recognition.onerror = () => {
      setIsRecording(false);
      toast({
        title: "Error",
        description: "Could not understand audio",
        variant: "destructive",
      });
    };

    recognition.onend = () => {
      setIsRecording(false);
    };

    recognition.start();
  };

  const handleEmergency = () => {
    addMessage("user", "Emergency");
    const response = `Emergency Fast Track Activated

Nearest Hospital Apollo Clinic
City ${settings.city}
Current Wait 3 patients
Emergency Token EMG ${Math.random().toString(36).substr(2, 6).toUpperCase()}

Ambulance on the way. Please stay calm.
If unconscious or severe bleeding call emergency services immediately.`;
    
    addMessage("assistant", response);
    
    toast({
      title: "Emergency activated",
      description: "Fast-track to nearest hospital",
      variant: "destructive",
    });
  };

  const handleDietPlan = () => {
    const lastUserMsg = [...messages].reverse().find(m => m.role === "user")?.content || "general wellness";
    addMessage("user", "Request diet plan");
    
    const response = `Diet Plan Suggestion

Based on your query about ${lastUserMsg}

Breakfast 8 AM
Oats porridge with banana
Herbal tea with ginger or tulsi

Mid Morning 11 AM
Fresh fruit like papaya or apple
Coconut water

Lunch 1 PM
Rice or roti with dal
Vegetable curry
Curd

Evening 5 PM
Warm soup vegetable or lentil
Green tea

Dinner 8 PM
Light khichdi or porridge
Steamed vegetables

Hydration 8 to 10 glasses of water daily

When to consult If symptoms persist more than 3 days or worsen`;

    addMessage("assistant", response);
  };

  return (
    <Card className="flex h-[calc(100vh-140px)] flex-col shadow-lg">
      <div className="border-b p-4">
        <h2 className="font-semibold">Consultation Chat</h2>
      </div>

      <div className="flex-1 space-y-4 overflow-y-auto p-4">
        {messages.length === 0 && (
          <div className="flex h-full flex-col items-center justify-center text-center text-muted-foreground">
            <Activity className="mb-4 h-12 w-12 opacity-20" />
            <p className="text-sm">Start a consultation by typing or using voice input</p>
          </div>
        )}

        {messages.map((msg, idx) => (
          <div
            key={idx}
            className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
          >
            <div
              className={`max-w-[85%] rounded-2xl px-4 py-3 ${
                msg.role === "user"
                  ? "rounded-tr-sm bg-primary text-primary-foreground shadow-medical"
                  : "rounded-tl-sm border bg-card shadow-sm"
              }`}
            >
              <div className="whitespace-pre-wrap text-sm">{msg.content}</div>
            </div>
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>

      <div className="space-y-3 border-t p-4">
        <div className="flex gap-2">
          <Button
            size="sm"
            variant="outline"
            onClick={handleEmergency}
            className="gap-2"
          >
            <AlertCircle className="h-4 w-4" />
            Emergency
          </Button>
          <Button
            size="sm"
            variant="outline"
            onClick={handleDietPlan}
            className="gap-2"
          >
            <Salad className="h-4 w-4" />
            Diet Plan
          </Button>
          <Button
            size="sm"
            variant="outline"
            onClick={clearChat}
            className="ml-auto gap-2"
          >
            <Trash2 className="h-4 w-4" />
            Clear
          </Button>
        </div>

        <div className="flex gap-2">
          <Button
            size="icon"
            variant={isRecording ? "destructive" : "outline"}
            onClick={handleVoiceInput}
            className={isRecording ? "pulse-ring" : ""}
          >
            <Mic className="h-4 w-4" />
          </Button>
          <Input
            placeholder="Describe your symptoms..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={(e) => e.key === "Enter" && handleSend()}
          />
          <Button size="icon" onClick={handleSend}>
            <Send className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </Card>
  );
};
