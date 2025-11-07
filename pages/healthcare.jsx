import React, { useState } from "react";
import { base44 } from "@/api/base44Client";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Calendar, Pill, Video, ShoppingBag, Plus, Clock, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { format } from "date-fns";

import AppointmentForm from "../components/healthcare/AppointmentForm";
import MedicationCard from "../components/healthcare/MedicationCard";
import MedicationForm from "../components/healthcare/MedicationForm";

export default function Healthcare() {
  const [showAppointmentForm, setShowAppointmentForm] = useState(false);
  const [showMedicationForm, setShowMedicationForm] = useState(false);
  const queryClient = useQueryClient();

  const { data: appointments = [] } = useQuery({
    queryKey: ['appointments'],
    queryFn: () => base44.entities.Appointment.list('-appointment_date')
  });

  const { data: medications = [] } = useQuery({
    queryKey: ['medications'],
    queryFn: () => base44.entities.Medication.list('-created_date')
  });

  const features = [
    {
      title: "Doctor Appointments",
      icon: Calendar,
      gradient: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
      action: () => setShowAppointmentForm(true)
    },
    {
      title: "Medication Reminders",
      icon: Pill,
      gradient: "linear-gradient(135deg, #f093fb 0%, #f5576c 100%)",
      action: () => setShowMedicationForm(true)
    },
    {
      title: "Virtual Consultation",
      icon: Video,
      gradient: "linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)",
      action: () => alert("Virtual consultation feature coming soon!")
    },
    {
      title: "Order Medicines",
      icon: ShoppingBag,
      gradient: "linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)",
      action: () => alert("Medicine ordering feature coming soon!")
    }
  ];

  return (
    <div className="w-full h-full overflow-y-auto p-8 lg:p-12">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-10">
          <h1 className="text-5xl lg:text-6xl font-bold text-gray-800 mb-3">Healthcare</h1>
          <p className="text-2xl text-gray-600">Manage your health and wellbeing</p>
        </div>

        {/* Feature Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {features.map((feature, index) => (
            <Card
              key={feature.title}
              className="border-0 cursor-pointer transition-all duration-300 hover:scale-105 h-48"
              style={{
                background: feature.gradient,
                boxShadow: "0 10px 30px rgba(0,0,0,0.15)"
              }}
              onClick={feature.action}
            >
              <CardContent className="p-6 flex flex-col items-center justify-center text-center h-full">
                <div 
                  className="w-20 h-20 rounded-2xl flex items-center justify-center mb-4"
                  style={{
                    background: "rgba(255,255,255,0.3)",
                    boxShadow: "inset 0 2px 10px rgba(255,255,255,0.5)"
                  }}
                >
                  <feature.icon className="w-10 h-10 text-white" strokeWidth={2.5} />
                </div>
                <h3 className="text-xl font-bold text-white">{feature.title}</h3>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Forms */}
        {showAppointmentForm && (
          <AppointmentForm onClose={() => setShowAppointmentForm(false)} />
        )}

        {showMedicationForm && (
          <MedicationForm onClose={() => setShowMedicationForm(false)} />
        )}

        {/* Upcoming Appointments */}
        <div className="mb-12">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-4xl font-bold text-gray-800">Upcoming Appointments</h2>
            <Button
              onClick={() => setShowAppointmentForm(true)}
              className="rounded-2xl h-14 px-8 text-xl"
              style={{
                background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                boxShadow: "0 5px 15px rgba(102, 126, 234, 0.4)"
              }}
            >
              <Plus className="w-6 h-6 mr-2" />
              Add Appointment
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {appointments.filter(apt => apt.status === 'scheduled').map((appointment) => (
              <Card 
                key={appointment.id}
                className="border-0"
                style={{
                  background: "linear-gradient(135deg, rgba(255,255,255,0.95) 0%, rgba(255,255,255,0.8) 100%)",
                  boxShadow: "0 10px 30px rgba(0,0,0,0.1)"
                }}
              >
                <CardHeader>
                  <CardTitle className="text-2xl flex items-center justify-between">
                    <span>{appointment.doctor_name}</span>
                    <Badge 
                      className="text-base px-4 py-1"
                      style={{background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)"}}
                    >
                      {appointment.specialty}
                    </Badge>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex items-center gap-3 text-lg text-gray-700">
                    <Clock className="w-5 h-5" />
                    <span>{format(new Date(appointment.appointment_date), "PPP 'at' p")}</span>
                  </div>
                  <div className="flex items-center gap-3 text-lg text-gray-700">
                    <MapPin className="w-5 h-5" />
                    <span>{appointment.location}</span>
                  </div>
                  {appointment.notes && (
                    <p className="text-gray-600 text-base mt-2 p-3 bg-gray-50 rounded-xl">
                      {appointment.notes}
                    </p>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>

          {appointments.filter(apt => apt.status === 'scheduled').length === 0 && (
            <Card className="border-2 border-dashed border-gray-300 bg-white/50">
              <CardContent className="p-16 text-center">
                <Calendar className="w-20 h-20 text-gray-400 mx-auto mb-6" />
                <p className="text-3xl text-gray-600">No upcoming appointments</p>
                <p className="text-xl text-gray-500 mt-3">Click the button above to schedule one</p>
              </CardContent>
            </Card>
          )}
        </div>

        {/* Medications */}
        <div className="pb-8">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-4xl font-bold text-gray-800">Current Medications</h2>
            <Button
              onClick={() => setShowMedicationForm(true)}
              className="rounded-2xl h-14 px-8 text-xl"
              style={{
                background: "linear-gradient(135deg, #f093fb 0%, #f5576c 100%)",
                boxShadow: "0 5px 15px rgba(240, 147, 251, 0.4)"
              }}
            >
              <Plus className="w-6 h-6 mr-2" />
              Add Medication
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {medications.map((medication) => (
              <MedicationCard key={medication.id} medication={medication} />
            ))}
          </div>

          {medications.length === 0 && (
            <Card className="border-2 border-dashed border-gray-300 bg-white/50">
              <CardContent className="p-16 text-center">
                <Pill className="w-20 h-20 text-gray-400 mx-auto mb-6" />
                <p className="text-3xl text-gray-600">No medications tracked</p>
                <p className="text-xl text-gray-500 mt-3">Add your medications to get reminders</p>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}