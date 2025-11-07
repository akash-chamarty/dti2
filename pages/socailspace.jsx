import React, { useState } from "react";
import { base44 } from "@/api/base44Client";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Users, Calendar, MapPin, Plus, Clock, UserPlus } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { format } from "date-fns";

import EventForm from "../components/social/EventForm";

export default function SocialSpace() {
  const [showEventForm, setShowEventForm] = useState(false);
  const queryClient = useQueryClient();

  const { data: events = [] } = useQuery({
    queryKey: ['socialEvents'],
    queryFn: () => base44.entities.SocialEvent.list('-event_date')
  });

  const joinEventMutation = useMutation({
    mutationFn: async ({ eventId, userEmail }) => {
      const event = events.find(e => e.id === eventId);
      const updatedParticipants = [...(event.participants || []), userEmail];
      return base44.entities.SocialEvent.update(eventId, {
        participants: updatedParticipants
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['socialEvents'] });
    }
  });

  const handleJoinEvent = async (eventId) => {
    try {
      const user = await base44.auth.me();
      joinEventMutation.mutate({ eventId, userEmail: user.email });
    } catch (error) {
      console.error("Error joining event:", error);
    }
  };

  const upcomingEvents = events.filter(e => new Date(e.event_date) > new Date());
  const pastEvents = events.filter(e => new Date(e.event_date) <= new Date());

  return (
    <div className="min-h-screen p-6 md:p-10">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-2">Social Space</h1>
          <p className="text-xl text-gray-600">Connect with friends and join events</p>
        </div>

        {/* Event Form */}
        {showEventForm && (
          <EventForm onClose={() => setShowEventForm(false)} />
        )}

        {/* Upcoming Events */}
        <div className="mb-10">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-3xl font-bold text-gray-800">Upcoming Events</h2>
            <Button
              onClick={() => setShowEventForm(true)}
              className="rounded-2xl h-12 px-6 text-lg"
              style={{
                background: "linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)",
                boxShadow: "0 5px 15px rgba(79, 172, 254, 0.4)"
              }}
            >
              <Plus className="w-5 h-5 mr-2" />
              Create Event
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {upcomingEvents.map((event) => (
              <Card 
                key={event.id}
                className="border-0"
                style={{
                  background: "linear-gradient(135deg, rgba(255,255,255,0.95) 0%, rgba(255,255,255,0.85) 100%)",
                  boxShadow: "0 10px 30px rgba(0,0,0,0.1)"
                }}
              >
                <CardHeader>
                  <CardTitle className="text-2xl flex items-center justify-between">
                    <span>{event.title}</span>
                    <Badge 
                      className="text-base px-4 py-1"
                      style={{
                        background: event.event_type === 'virtual' 
                          ? "linear-gradient(135deg, #667eea 0%, #764ba2 100%)"
                          : "linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)"
                      }}
                    >
                      {event.event_type}
                    </Badge>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-lg text-gray-700">{event.description}</p>
                  
                  <div className="space-y-2">
                    <div className="flex items-center gap-3 text-lg text-gray-700">
                      <Clock className="w-5 h-5" />
                      <span>{format(new Date(event.event_date), "PPP 'at' p")}</span>
                    </div>
                    <div className="flex items-center gap-3 text-lg text-gray-700">
                      <MapPin className="w-5 h-5" />
                      <span>{event.location}</span>
                    </div>
                    <div className="flex items-center gap-3 text-lg text-gray-700">
                      <Users className="w-5 h-5" />
                      <span>
                        {event.participants?.length || 0}
                        {event.max_participants && ` / ${event.max_participants}`} participants
                      </span>
                    </div>
                  </div>

                  <Button
                    className="w-full h-12 text-lg rounded-xl"
                    style={{
                      background: "linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)",
                      boxShadow: "0 5px 15px rgba(79, 172, 254, 0.3)"
                    }}
                    onClick={() => handleJoinEvent(event.id)}
                    disabled={joinEventMutation.isPending}
                  >
                    <UserPlus className="w-5 h-5 mr-2" />
                    Join Event
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>

          {upcomingEvents.length === 0 && (
            <Card className="border-2 border-dashed border-gray-300 bg-white/50">
              <CardContent className="p-12 text-center">
                <Calendar className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                <p className="text-2xl text-gray-600">No upcoming events</p>
                <p className="text-lg text-gray-500 mt-2">Create an event to get started</p>
              </CardContent>
            </Card>
          )}
        </div>

        {/* Past Events */}
        {pastEvents.length > 0 && (
          <div>
            <h2 className="text-3xl font-bold text-gray-800 mb-6">Past Events</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {pastEvents.map((event) => (
                <Card 
                  key={event.id}
                  className="border-0 opacity-75"
                  style={{
                    background: "linear-gradient(135deg, rgba(255,255,255,0.9) 0%, rgba(255,255,255,0.7) 100%)",
                    boxShadow: "0 5px 20px rgba(0,0,0,0.08)"
                  }}
                >
                  <CardHeader>
                    <CardTitle className="text-xl">{event.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center gap-2 text-base text-gray-600">
                      <Calendar className="w-4 h-4" />
                      <span>{format(new Date(event.event_date), "PPP")}</span>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}