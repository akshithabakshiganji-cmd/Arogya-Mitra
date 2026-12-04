import { useState } from "react";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthScreen } from "@/components/auth/AuthScreen";
import { AuthenticatedLayout } from "@/layouts/AuthenticatedLayout";
import Home from "./pages/Home";
import Settings from "./pages/Settings";
import Pharmacy from "./pages/Pharmacy";
import Doctors from "./pages/Doctors";
import Hospitals from "./pages/Hospitals";
import Emergency from "./pages/Emergency";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [userEmail, setUserEmail] = useState<string | null>(null);

  const handleLogin = (email: string) => {
    setIsAuthenticated(true);
    setUserEmail(email);
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setUserEmail(null);
  };

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          {!isAuthenticated ? (
            <div className="min-h-screen gradient-subtle">
              <AuthScreen onLogin={handleLogin} />
            </div>
          ) : (
            <div className="min-h-screen gradient-subtle">
              <AuthenticatedLayout userEmail={userEmail} onLogout={handleLogout}>
                <Routes>
                  <Route path="/" element={<Home />} />
                  <Route path="/settings" element={<Settings />} />
                  <Route path="/pharmacy" element={<Pharmacy />} />
                  <Route path="/doctors" element={<Doctors />} />
                  <Route path="/hospitals" element={<Hospitals />} />
                  <Route path="/emergency" element={<Emergency />} />
                  <Route path="*" element={<NotFound />} />
                </Routes>
              </AuthenticatedLayout>
            </div>
          )}
        </BrowserRouter>
      </TooltipProvider>
    </QueryClientProvider>
  );
};

export default App;
