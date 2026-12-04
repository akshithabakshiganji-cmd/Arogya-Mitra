import { Link } from "react-router-dom";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Pill, Stethoscope, Building2, AlertCircle, MessageCircle, Heart } from "lucide-react";

export const Home = () => {
  return (
    <div className="container mx-auto py-8 px-4">
      {/* Hero Section */}
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-foreground mb-4">
          Welcome to Aarogya Mitra
        </h1>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          Your AI-powered health companion providing instant medical guidance, 
          medicine recommendations, and healthcare services - all in one place.
        </p>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        <Card className="border-l-4 border-l-primary">
          <CardHeader className="pb-3">
            <CardTitle className="text-2xl font-bold">24/7</CardTitle>
            <CardDescription>Always Available</CardDescription>
          </CardHeader>
        </Card>
        <Card className="border-l-4 border-l-primary">
          <CardHeader className="pb-3">
            <CardTitle className="text-2xl font-bold">AI-Powered</CardTitle>
            <CardDescription>Smart Assistance</CardDescription>
          </CardHeader>
        </Card>
        <Card className="border-l-4 border-l-primary">
          <CardHeader className="pb-3">
            <CardTitle className="text-2xl font-bold">Instant</CardTitle>
            <CardDescription>Quick Responses</CardDescription>
          </CardHeader>
        </Card>
      </div>

      {/* Services Grid */}
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-foreground mb-6">Our Services</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* AI Consultation */}
          <Card className="hover:shadow-lg transition-shadow cursor-pointer group">
            <CardHeader>
              <MessageCircle className="h-10 w-10 text-primary mb-2 group-hover:scale-110 transition-transform" />
              <CardTitle>AI Consultation</CardTitle>
              <CardDescription>
                Get instant medical guidance through our AI-powered chatbot with voice support
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground mb-4">
                Available in the floating chat widget on the bottom right
              </p>
            </CardContent>
          </Card>

          {/* Smart Pharmacy */}
          <Link to="/pharmacy">
            <Card className="hover:shadow-lg transition-shadow cursor-pointer group h-full">
              <CardHeader>
                <Pill className="h-10 w-10 text-primary mb-2 group-hover:scale-110 transition-transform" />
                <CardTitle>Smart Pharmacy</CardTitle>
                <CardDescription>
                  Order medicines with instant availability check from nearby pharmacies
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Button variant="outline" className="w-full">
                  Browse Medicines →
                </Button>
              </CardContent>
            </Card>
          </Link>

          {/* Doctor Connect */}
          <Link to="/doctors">
            <Card className="hover:shadow-lg transition-shadow cursor-pointer group h-full">
              <CardHeader>
                <Stethoscope className="h-10 w-10 text-primary mb-2 group-hover:scale-110 transition-transform" />
                <CardTitle>Doctor Connect</CardTitle>
                <CardDescription>
                  Book appointments with verified doctors and specialists
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Button variant="outline" className="w-full">
                  Find Doctors →
                </Button>
              </CardContent>
            </Card>
          </Link>

          {/* Hospital Finder */}
          <Link to="/hospitals">
            <Card className="hover:shadow-lg transition-shadow cursor-pointer group h-full">
              <CardHeader>
                <Building2 className="h-10 w-10 text-primary mb-2 group-hover:scale-110 transition-transform" />
                <CardTitle>Hospital Finder</CardTitle>
                <CardDescription>
                  Find nearest hospitals with real-time wait time information
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Button variant="outline" className="w-full">
                  Find Hospitals →
                </Button>
              </CardContent>
            </Card>
          </Link>

          {/* Emergency Services */}
          <Link to="/emergency">
            <Card className="hover:shadow-lg transition-shadow cursor-pointer group h-full border-destructive/50">
              <CardHeader>
                <AlertCircle className="h-10 w-10 text-destructive mb-2 group-hover:scale-110 transition-transform" />
                <CardTitle className="text-destructive">Emergency</CardTitle>
                <CardDescription>
                  Fast-track emergency services with priority hospital admission
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Button variant="destructive" className="w-full">
                  Emergency Help →
                </Button>
              </CardContent>
            </Card>
          </Link>

          {/* Health Profile */}
          <Link to="/settings">
            <Card className="hover:shadow-lg transition-shadow cursor-pointer group h-full">
              <CardHeader>
                <Heart className="h-10 w-10 text-primary mb-2 group-hover:scale-110 transition-transform" />
                <CardTitle>Health Profile</CardTitle>
                <CardDescription>
                  Manage your health information and consultation preferences
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Button variant="outline" className="w-full">
                  Manage Profile →
                </Button>
              </CardContent>
            </Card>
          </Link>
        </div>
      </div>

      {/* Call to Action */}
      <Card className="bg-gradient-peach text-primary-foreground">
        <CardHeader className="text-center">
          <CardTitle className="text-2xl mb-2">Need Medical Assistance?</CardTitle>
          <CardDescription className="text-primary-foreground/80">
            Click the chat icon in the bottom right to start a conversation with our AI assistant
          </CardDescription>
        </CardHeader>
      </Card>
    </div>
  );
};

export default Home;
