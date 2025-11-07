import React from "react";
import { Link, useLocation } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { Home, Heart, Wrench, Users, GraduationCap, CheckSquare, User, Menu } from "lucide-react";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarHeader,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import VoiceAssistant from "./components/VoiceAssistant";

const navigationItems = [
  { title: "Home", url: createPageUrl("Dashboard"), icon: Home },
  { title: "Healthcare", url: createPageUrl("Healthcare"), icon: Heart },
  { title: "Home Services", url: createPageUrl("HomeServices"), icon: Wrench },
  { title: "Social Space", url: createPageUrl("SocialSpace"), icon: Users },
  { title: "Tech Learning", url: createPageUrl("TechLearning"), icon: GraduationCap },
  { title: "Task Manager", url: createPageUrl("TaskManager"), icon: CheckSquare },
  { title: "Profile", url: createPageUrl("Profile"), icon: User },
];

export default function Layout({ children }) {
  const location = useLocation();

  return (
    <SidebarProvider>
      <style>{`
        body, html, #root {
          margin: 0 !important;
          padding: 0 !important;
          width: 100vw !important;
          height: 100vh !important;
          overflow: hidden !important;
        }
      `}</style>
      
      <div className="fixed inset-0 w-screen h-screen flex overflow-hidden" style={{background: "linear-gradient(135deg, #FAF9F6 0%, #E8F5E9 100%)"}}>
        <Sidebar className="border-r-0 h-full flex-shrink-0" style={{background: "linear-gradient(180deg, #FDFCFB 0%, #E2F0CB 100%)"}}>
          <SidebarHeader className="p-6 border-b border-green-100 flex-shrink-0">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl flex items-center justify-center text-3xl" 
                   style={{background: "linear-gradient(135deg, #84FAB0 0%, #8FD3F4 100%)", boxShadow: "0 8px 16px rgba(132, 250, 176, 0.3)"}}>
                👵
              </div>
              <div>
                <h2 className="text-2xl font-bold text-gray-800">Easy-AGE</h2>
                <p className="text-sm text-gray-600">Your Daily Companion</p>
              </div>
            </div>
          </SidebarHeader>
          
          <SidebarContent className="p-4 flex-1 overflow-y-auto">
            <SidebarGroup>
              <SidebarGroupContent>
                <SidebarMenu className="space-y-2">
                  {navigationItems.map((item) => (
                    <SidebarMenuItem key={item.title}>
                      <SidebarMenuButton 
                        asChild 
                        className={`h-14 rounded-2xl transition-all duration-300 ${
                          location.pathname === item.url 
                            ? 'bg-gradient-to-r from-green-100 to-blue-100 shadow-lg' 
                            : 'hover:bg-white/60'
                        }`}
                      >
                        <Link to={item.url} className="flex items-center gap-4 px-4">
                          <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                            location.pathname === item.url
                              ? 'bg-gradient-to-br from-green-400 to-blue-400 shadow-md'
                              : 'bg-white/80'
                          }`}>
                            <item.icon className={`w-5 h-5 ${
                              location.pathname === item.url ? 'text-white' : 'text-gray-600'
                            }`} />
                          </div>
                          <span className={`text-lg font-semibold ${
                            location.pathname === item.url ? 'text-gray-800' : 'text-gray-700'
                          }`}>
                            {item.title}
                          </span>
                        </Link>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  ))}
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>
          </SidebarContent>
        </Sidebar>

        <main className="flex-1 flex flex-col h-full overflow-hidden">
          <header className="bg-white/40 backdrop-blur-sm border-b border-white/60 px-6 py-4 md:hidden flex-shrink-0">
            <div className="flex items-center gap-4">
              <SidebarTrigger className="p-2 hover:bg-white/60 rounded-xl transition-colors duration-200">
                <Menu className="w-6 h-6 text-gray-700" />
              </SidebarTrigger>
              <div className="flex items-center gap-2">
                <span className="text-2xl">👵</span>
                <h1 className="text-2xl font-bold text-gray-800">Easy-AGE</h1>
              </div>
            </div>
          </header>

          <div className="flex-1 overflow-y-auto w-full h-full">
            {children}
          </div>
        </main>

        {/* Voice Assistant */}
        <VoiceAssistant />
      </div>
    </SidebarProvider>
  );
}