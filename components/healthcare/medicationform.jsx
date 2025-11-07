import React, { useState } from "react";
import { base44 } from "@/api/base44Client";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { X, Pill, Plus, Trash2 } from "lucide-react";

export default function MedicationForm({ onClose }) {
  const queryClient = useQueryClient();
  const [formData, setFormData] = useState({
    medication_name: "",
    dosage: "",
    frequency: "",
    time_of_day: [""],
    start_date: "",
    end_date: "",
    notes: ""
  });

  const createMutation = useMutation({
    mutationFn: (data) => base44.entities.Medication.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['medications'] });
      onClose();
    }
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    createMutation.mutate({
      ...formData,
      time_of_day: formData.time_of_day.filter(t => t !== "")
    });
  };

  const addTimeSlot = () => {
    setFormData({
      ...formData,
      time_of_day: [...formData.time_of_day, ""]
    });
  };

  const removeTimeSlot = (index) => {
    setFormData({
      ...formData,
      time_of_day: formData.time_of_day.filter((_, i) => i !== index)
    });
  };

  const updateTimeSlot = (index, value) => {
    const newTimes = [...formData.time_of_day];
    newTimes[index] = value;
    setFormData({...formData, time_of_day: newTimes});
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
      <Card 
        className="w-full max-w-2xl border-0 max-h-[90vh] overflow-y-auto"
        style={{
          background: "linear-gradient(135deg, rgba(255,255,255,0.98) 0%, rgba(255,255,255,0.95) 100%)",
          boxShadow: "0 20px 60px rgba(0,0,0,0.3)"
        }}
      >
        <CardHeader>
          <div className="flex justify-between items-center">
            <CardTitle className="text-3xl flex items-center gap-3">
              <Pill className="w-8 h-8 text-pink-600" />
              Add Medication
            </CardTitle>
            <Button variant="ghost" size="icon" onClick={onClose} className="rounded-full">
              <X className="w-6 h-6" />
            </Button>
          </div>
        </CardHeader>
        <form onSubmit={handleSubmit}>
          <CardContent className="space-y-6">
            <div>
              <Label htmlFor="medication_name" className="text-lg font-semibold">Medication Name</Label>
              <Input
                id="medication_name"
                value={formData.medication_name}
                onChange={(e) => setFormData({...formData, medication_name: e.target.value})}
                className="mt-2 h-12 text-lg rounded-xl"
                required
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="dosage" className="text-lg font-semibold">Dosage</Label>
                <Input
                  id="dosage"
                  value={formData.dosage}
                  onChange={(e) => setFormData({...formData, dosage: e.target.value})}
                  className="mt-2 h-12 text-lg rounded-xl"
                  placeholder="e.g., 500mg"
                  required
                />
              </div>
              <div>
                <Label htmlFor="frequency" className="text-lg font-semibold">Frequency</Label>
                <Input
                  id="frequency"
                  value={formData.frequency}
                  onChange={(e) => setFormData({...formData, frequency: e.target.value})}
                  className="mt-2 h-12 text-lg rounded-xl"
                  placeholder="e.g., Twice daily"
                  required
                />
              </div>
            </div>
            <div>
              <Label className="text-lg font-semibold mb-2 block">Time of Day</Label>
              {formData.time_of_day.map((time, index) => (
                <div key={index} className="flex gap-2 mb-2">
                  <Input
                    type="time"
                    value={time}
                    onChange={(e) => updateTimeSlot(index, e.target.value)}
                    className="h-12 text-lg rounded-xl"
                  />
                  {formData.time_of_day.length > 1 && (
                    <Button
                      type="button"
                      variant="outline"
                      size="icon"
                      onClick={() => removeTimeSlot(index)}
                      className="h-12 w-12 rounded-xl"
                    >
                      <Trash2 className="w-5 h-5" />
                    </Button>
                  )}
                </div>
              ))}
              <Button
                type="button"
                variant="outline"
                onClick={addTimeSlot}
                className="mt-2 rounded-xl"
              >
                <Plus className="w-4 h-4 mr-2" />
                Add Time
              </Button>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="start_date" className="text-lg font-semibold">Start Date</Label>
                <Input
                  id="start_date"
                  type="date"
                  value={formData.start_date}
                  onChange={(e) => setFormData({...formData, start_date: e.target.value})}
                  className="mt-2 h-12 text-lg rounded-xl"
                />
              </div>
              <div>
                <Label htmlFor="end_date" className="text-lg font-semibold">End Date</Label>
                <Input
                  id="end_date"
                  type="date"
                  value={formData.end_date}
                  onChange={(e) => setFormData({...formData, end_date: e.target.value})}
                  className="mt-2 h-12 text-lg rounded-xl"
                />
              </div>
            </div>
            <div>
              <Label htmlFor="notes" className="text-lg font-semibold">Notes (Optional)</Label>
              <Textarea
                id="notes"
                value={formData.notes}
                onChange={(e) => setFormData({...formData, notes: e.target.value})}
                className="mt-2 text-lg rounded-xl"
                rows={3}
                placeholder="Special instructions"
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
                background: "linear-gradient(135deg, #f093fb 0%, #f5576c 100%)",
                boxShadow: "0 5px 15px rgba(240, 147, 251, 0.4)"
              }}
              disabled={createMutation.isPending}
            >
              {createMutation.isPending ? "Adding..." : "Add Medication"}
            </Button>
          </CardFooter>
        </form>
      </Card>
    </div>
  );
}