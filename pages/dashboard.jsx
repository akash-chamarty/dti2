import React, { useState, useEffect } from "react";
import { base44 } from "@/api/base44Client";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { Heart, Wrench, Users, GraduationCap, CheckSquare, Sun, Moon, Cloud } from "lucide-react";
import { Card } from "@/components/ui/card";

const DashboardCard = ({ title, icon: Icon, color, gradient, link, delay }) => {
  return (
    <Link to={link}>
      <Card 
        className="group relative overflow-hidden border-0 h-56 transition-all duration-500 hover:scale-105 cursor-pointer"
        style={{
          background: gradient,
          boxShadow: "0 10px 30px rgba(0,0,0,0.1)",
          animation: `fadeInUp 0.6s ease-out ${delay}s both`
        }}
      >
        <div className="absolute inset-0 bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        <div className="relative h-full flex flex-col items-center justify-center p-6 text-center">
          <div 
            className="w-24 h-24 rounded-3xl flex items-center justify-center mb-4 transition-transform duration-300 group-hover:scale-110"
            style={{
              background: "rgba(255,255,255,0.3)",
              boxShadow: "inset 0 2px 10px rgba(255,255,255,0.5), 0 5px 15px rgba(0,0,0,0.1)"
            }}
          >
            <Icon className="w-12 h-12 text-white" strokeWidth={2.5} />
          </div>
          <h3 className="text-3xl font-bold text-white drop-shadow-lg">{title}</h3>
        </div>
      </Card>
    </Link>
  );
};

export default function Dashboard() {
  const [greeting, setGreeting] = useState("");
  const [user, setUser] = useState(null);

  useEffect(() => {
    loadUser();
    updateGreeting();
  }, []);

  const loadUser = async () => {
    try {
      const currentUser = await base44.auth.me();
      setUser(currentUser);
    } catch (error) {
      console.error("Error loading user:", error);
    }
  };

  const updateGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) setGreeting("Good Morning");
    else if (hour < 18) setGreeting("Good Afternoon");
    else setGreeting("Good Evening");
  };

  const cards = [
    {
      title: "Healthcare",
      icon: Heart,
      gradient: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
      link: createPageUrl("Healthcare")
    },
    {
      title: "Home Services",
      icon: Wrench,
      gradient: "linear-gradient(135deg, #f093fb 0%, #f5576c 100%)",
      link: createPageUrl("HomeServices")
    },
    {
      title: "Social Space",
      icon: Users,
      gradient: "linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)",
      link: createPageUrl("SocialSpace")
    },
    {
      title: "Tech Learning",
      icon: GraduationCap,
      gradient: "linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)",
      link: createPageUrl("TechLearning")
    },
    {
      title: "Task Manager",
      icon: CheckSquare,
      gradient: "linear-gradient(135deg, #fa709a 0%, #fee140 100%)",
      link: createPageUrl("TaskManager")
    }
  ];

  const getTimeIcon = () => {
    const hour = new Date().getHours();
    if (hour < 12) return Sun;
    if (hour < 18) return Cloud;
    return Moon;
  };

  const TimeIcon = getTimeIcon();

  return (
    <div className="w-full h-full overflow-y-auto p-8 lg:p-12">
      <style>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>

      <div className="max-w-7xl mx-auto h-full flex flex-col">
        {/* Greeting Section */}
        <div 
          className="mb-8 p-10 rounded-3xl flex-shrink-0"
          style={{
            background: "linear-gradient(135deg, rgba(255,255,255,0.9) 0%, rgba(255,255,255,0.6) 100%)",
            boxShadow: "0 10px 40px rgba(0,0,0,0.1)",
            animation: "fadeInUp 0.5s ease-out"
          }}
        >
          <div className="flex items-center gap-6">
            <div 
              className="w-20 h-20 rounded-3xl flex items-center justify-center text-5xl"
              style={{
                background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                boxShadow: "0 5px 15px rgba(102, 126, 234, 0.4)"
              }}
            >
              🧓
            </div>
            <div>
              <h1 className="text-5xl lg:text-6xl font-bold text-gray-800">
                {greeting}, {user?.full_name?.split(' ')[0] || 'Friend'}! 👋
              </h1>
              <p className="text-2xl text-gray-600 mt-2">How can we help you today?</p>
            </div>
          </div>
        </div>

        {/* Feature Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-8 flex-1">
          {cards.map((card, index) => (
            <DashboardCard key={card.title} {...card} delay={index * 0.1} />
          ))}
        </div>

        {/* Voice Assistant Hint */}
        <div 
          className="text-center p-8 rounded-3xl flex-shrink-0"
          style={{
            background: "linear-gradient(135deg, rgba(255,255,255,0.8) 0%, rgba(255,255,255,0.5) 100%)",
            boxShadow: "0 5px 20px rgba(0,0,0,0.08)"
          }}
        >
          <p className="text-3xl font-bold text-gray-800 mb-2">Need Help?</p>
          <p className="text-2xl text-gray-600">
            Tap the voice button in the bottom right corner to use voice commands
          </p>
        </div>
      </div>
    </div>
  );
}