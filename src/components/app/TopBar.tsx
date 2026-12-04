import { Activity } from "lucide-react";

interface TopBarProps {
  userEmail: string | null;
  onLogout: () => void;
}

export const TopBar = ({ userEmail }: TopBarProps) => {
  return (
    <div className="sticky top-0 z-50 border-b bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/80">
      <div className="flex h-16 items-center justify-between px-6">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary shadow-medical">
            <Activity className="h-6 w-6 text-primary-foreground" />
          </div>
          <div>
            <h1 className="text-lg font-bold leading-tight tracking-tight">Aarogya Mitra</h1>
            <p className="text-xs text-muted-foreground">AI Health Companion</p>
          </div>
        </div>
        
        <div className="flex items-center gap-3">
          {userEmail && (
            <span className="text-sm text-muted-foreground">{userEmail}</span>
          )}
        </div>
      </div>
    </div>
  );
};
