import React, { useState, useEffect } from "react";
import { base44 } from "@/api/base44Client";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { User, Mail, LogOut, Settings, Bell, Globe, Type } from "lucide-react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";

export default function Profile() {
  const [user, setUser] = useState(null);
  const [settings, setSettings] = useState({
    notifications: true,
    voiceAssistant: true,
    language: "english",
    fontSize: "large"
  });

  useEffect(() => {
    loadUser();
  }, []);

  const loadUser = async () => {
    try {
      const currentUser = await base44.auth.me();
      setUser(currentUser);
    } catch (error) {
      console.error("Error loading user:", error);
    }
  };

  const handleLogout = () => {
    base44.auth.logout();
  };

  return (
    <div className="min-h-screen p-6 md:p-10">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-2">Profile & Settings</h1>
          <p className="text-xl text-gray-600">Manage your account and preferences</p>
        </div>

        {/* Profile Card */}
        <Card 
          className="mb-8 border-0"
          style={{
            background: "linear-gradient(135deg, rgba(255,255,255,0.95) 0%, rgba(255,255,255,0.85) 100%)",
            boxShadow: "0 10px 30px rgba(0,0,0,0.1)"
          }}
        >
          <CardHeader>
            <CardTitle className="text-3xl flex items-center gap-3">
              <User className="w-8 h-8 text-purple-600" />
              Your Profile
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="flex items-center gap-6">
              <div 
                className="w-24 h-24 rounded-3xl flex items-center justify-center text-4xl font-bold text-white"
                style={{
                  background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                  boxShadow: "0 10px 30px rgba(102, 126, 234, 0.3)"
                }}
              >
                {user?.full_name?.charAt(0) || 'U'}
              </div>
              <div>
                <h2 className="text-3xl font-bold text-gray-800">{user?.full_name || 'User'}</h2>
                <div className="flex items-center gap-2 text-lg text-gray-600 mt-2">
                  <Mail className="w-5 h-5" />
                  <span>{user?.email || 'email@example.com'}</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Settings Card */}
        <Card 
          className="mb-8 border-0"
          style={{
            background: "linear-gradient(135deg, rgba(255,255,255,0.95) 0%, rgba(255,255,255,0.85) 100%)",
            boxShadow: "0 10px 30px rgba(0,0,0,0.1)"
          }}
        >
          <CardHeader>
            <CardTitle className="text-3xl flex items-center gap-3">
              <Settings className="w-8 h-8 text-blue-600" />
              Preferences
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
              <div className="flex items-center gap-3">
                <Bell className="w-6 h-6 text-gray-600" />
                <div>
                  <Label className="text-lg font-semibold">Notifications</Label>
                  <p className="text-sm text-gray-600">Receive reminders and alerts</p>
                </div>
              </div>
              <Switch
                checked={settings.notifications}
                onCheckedChange={(checked) => setSettings({...settings, notifications: checked})}
                className="scale-125"
              />
            </div>

            <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
              <div className="flex items-center gap-3">
                <Settings className="w-6 h-6 text-gray-600" />
                <div>
                  <Label className="text-lg font-semibold">Voice Assistant</Label>
                  <p className="text-sm text-gray-600">Enable voice commands</p>
                </div>
              </div>
              <Switch
                checked={settings.voiceAssistant}
                onCheckedChange={(checked) => setSettings({...settings, voiceAssistant: checked})}
                className="scale-125"
              />
            </div>

            <div className="p-4 bg-gray-50 rounded-xl">
              <Label className="text-lg font-semibold mb-3 flex items-center gap-2">
                <Globe className="w-6 h-6 text-gray-600" />
                Language
              </Label>
              <Select
                value={settings.language}
                onValueChange={(value) => setSettings({...settings, language: value})}
              >
                <SelectTrigger className="h-12 text-lg rounded-xl">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="english">English</SelectItem>
                  <SelectItem value="spanish">Español</SelectItem>
                  <SelectItem value="french">Français</SelectItem>
                  <SelectItem value="german">Deutsch</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="p-4 bg-gray-50 rounded-xl">
              <Label className="text-lg font-semibold mb-3 flex items-center gap-2">
                <Type className="w-6 h-6 text-gray-600" />
                Text Size
              </Label>
              <Select
                value={settings.fontSize}
                onValueChange={(value) => setSettings({...settings, fontSize: value})}
              >
                <SelectTrigger className="h-12 text-lg rounded-xl">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="normal">Normal</SelectItem>
                  <SelectItem value="large">Large</SelectItem>
                  <SelectItem value="extra-large">Extra Large</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        {/* Logout Button */}
        <Button
          onClick={handleLogout}
          variant="destructive"
          className="w-full h-14 text-xl rounded-2xl"
        >
          <LogOut className="w-6 h-6 mr-2" />
          Sign Out
        </Button>
      </div>
    </div>
  );
}