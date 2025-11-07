import React from "react";
import { base44 } from "@/api/base44Client";
import { useQuery } from "@tanstack/react-query";
import { Wrench, Zap, Droplet, Sparkles, Phone, Star } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const ServiceTypeCard = ({ title, icon: Icon, color, providers }) => {
  return (
    <div className="mb-10">
      <div className="flex items-center gap-3 mb-6">
        <div 
          className="w-14 h-14 rounded-2xl flex items-center justify-center"
          style={{
            background: color,
            boxShadow: "0 5px 15px rgba(0,0,0,0.2)"
          }}
        >
          <Icon className="w-7 h-7 text-white" strokeWidth={2.5} />
        </div>
        <h2 className="text-3xl font-bold text-gray-800">{title}</h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {providers.map((provider) => (
          <Card 
            key={provider.id}
            className="border-0 transition-all duration-300 hover:scale-105"
            style={{
              background: "linear-gradient(135deg, rgba(255,255,255,0.95) 0%, rgba(255,255,255,0.85) 100%)",
              boxShadow: "0 10px 30px rgba(0,0,0,0.1)"
            }}
          >
            <CardHeader>
              <CardTitle className="text-2xl flex items-center justify-between">
                <span>{provider.name}</span>
                {provider.verified && (
                  <Badge 
                    className="text-sm px-3 py-1"
                    style={{background: "linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)"}}
                  >
                    Verified
                  </Badge>
                )}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center gap-2">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`w-5 h-5 ${i < (provider.rating || 5) ? 'text-yellow-400 fill-yellow-400' : 'text-gray-300'}`}
                  />
                ))}
                <span className="text-lg font-semibold text-gray-700">
                  {provider.rating || 5}.0
                </span>
              </div>

              {provider.availability && (
                <p className="text-base text-gray-600 bg-blue-50 p-3 rounded-xl">
                  {provider.availability}
                </p>
              )}

              <Button
                className="w-full h-12 text-lg rounded-xl"
                style={{
                  background: color,
                  boxShadow: "0 5px 15px rgba(0,0,0,0.2)"
                }}
                onClick={() => window.location.href = `tel:${provider.phone}`}
              >
                <Phone className="w-5 h-5 mr-2" />
                Call: {provider.phone}
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>

      {providers.length === 0 && (
        <Card className="border-2 border-dashed border-gray-300 bg-white/50">
          <CardContent className="p-12 text-center">
            <Icon className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <p className="text-2xl text-gray-600">No providers available yet</p>
          </CardContent>
        </Card>
      )}
    </div>
  );
};

export default function HomeServices() {
  const { data: providers = [] } = useQuery({
    queryKey: ['serviceProviders'],
    queryFn: () => base44.entities.ServiceProvider.list()
  });

  const electricians = providers.filter(p => p.service_type === 'electrician');
  const plumbers = providers.filter(p => p.service_type === 'plumber');
  const cleaners = providers.filter(p => p.service_type === 'cleaner');

  const serviceTypes = [
    {
      title: "Electricians",
      icon: Zap,
      color: "linear-gradient(135deg, #f093fb 0%, #f5576c 100%)",
      providers: electricians
    },
    {
      title: "Plumbers",
      icon: Droplet,
      color: "linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)",
      providers: plumbers
    },
    {
      title: "Cleaners",
      icon: Sparkles,
      color: "linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)",
      providers: cleaners
    }
  ];

  return (
    <div className="min-h-screen p-6 md:p-10">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-10">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-2">Home Services</h1>
          <p className="text-xl text-gray-600">Verified professionals at your service</p>
        </div>

        {/* Service Sections */}
        {serviceTypes.map((service) => (
          <ServiceTypeCard key={service.title} {...service} />
        ))}
      </div>
    </div>
  );
}