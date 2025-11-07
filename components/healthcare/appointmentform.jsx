import React, { useState } from "react";
import { base44 } from "@/api/base44Client";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { X, Calendar } from "lucide-react";

export default function AppointmentForm({ onClose }) {
  const queryClient = useQueryClient();
  const [formData, setFormData] = useState({
    doctor_name: "",
    specialty: "",
    appointment_date: "",
    location: "",
    notes: ""
  });

  const createMutation = useMutation({
    mutationFn: (data) => base44.entities.Appointment.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['appointments'] });
      onClose();
    }
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    createMutation.mutate(formData);
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
      <Card 
        className="w-full max-w-2xl border-0"
        style={{
          background: "linear-gradient(135deg, rgba(255,255,255,0.98) 0%, rgba(255,255,255,0.95) 100%)",
          boxShadow: "0 20px 60px rgba(0,0,0,0.3)"
        }}
      >
        <CardHeader>
          <div className="flex justify-between items-center">
            <CardTitle className="text-3xl flex items-center gap-3">
              <Calendar className="w-8 h-8 text-purple-600" />
              Schedule Appointment
            </CardTitle>
            <Button variant="ghost" size="icon" onClick={onClose} className="rounded-full">
              <X className="w-6 h-6" />
            </Button>
          </div>
        </CardHeader>
        <form onSubmit={handleSubmit}>
          <CardContent className="space-y-6">
            <div>
              <Label htmlFor="doctor_name" className="text-lg font-semibold">Doctor Name</Label>
              <Input
                id="doctor_name"
                value={formData.doctor_name}
                onChange={(e) => setFormData({...formData, doctor_name: e.target.value})}
                className="mt-2 h-12 text-lg rounded-xl"
                required
              />
            </div>
            <div>
              <Label htmlFor="specialty" className="text-lg font-semibold">Specialty</Label>
              <Input
                id="specialty"
                value={formData.specialty}
                onChange={(e) => setFormData({...formData, specialty: e.target.value})}
                className="mt-2 h-12 text-lg rounded-xl"
                placeholder="e.g., Cardiologist, Dentist"
              />
            </div>
            <div>
              <Label htmlFor="appointment_date" className="text-lg font-semibold">Date & Time</Label>
              <Input
                id="appointment_date"
                type="datetime-local"
                value={formData.appointment_date}
                onChange={(e) => setFormData({...formData, appointment_date: e.target.value})}
                className="mt-2 h-12 text-lg rounded-xl"
                required
              />
            </div>
            <div>
              <Label htmlFor="location" className="text-lg font-semibold">Location</Label>
              <Input
                id="location"
                value={formData.location}
                onChange={(e) => setFormData({...formData, location: e.target.value})}
                className="mt-2 h-12 text-lg rounded-xl"
                placeholder="Hospital or clinic address"
              />
            </div>
            <div>
              <Label htmlFor="notes" className="text-lg font-semibold">Notes (Optional)</Label>
              <Textarea
                id="notes"
                value={formData.notes}
                onChange={(e) => setFormData({...formData, notes: e.target.value})}
                className="mt-2 text-lg rounded-xl"
                rows={3}
                placeholder="Any additional information"
              />
            </div>
          </CardContent>
          <CardFooter className="flex justify-end gap-4 pt-6">
            <Button
              type="button"
              variant="outline"
              onClick={onClose}
              className="h-12 px-6 text-lg rounded-xl"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              className="h-12 px-8 text-lg rounded-xl"
              style={{
                background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                boxShadow: "0 5px 15px rgba(102, 126, 234, 0.4)"
              }}
              disabled={createMutation.isPending}
            >
              {createMutation.isPending ? "Scheduling..." : "Schedule Appointment"}
            </Button>
          </CardFooter>
        </form>
      </Card>
    </div>
  );
}