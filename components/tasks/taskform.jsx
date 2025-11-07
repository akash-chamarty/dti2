import React, { useState } from "react";
import { base44 } from "@/api/base44Client";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { X, CheckSquare } from "lucide-react";

export default function TaskForm({ onClose }) {
  const queryClient = useQueryClient();
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    due_date: "",
    category: "other",
    priority: "medium"
  });

  const createMutation = useMutation({
    mutationFn: (data) => base44.entities.Task.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['tasks'] });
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
              <CheckSquare className="w-8 h-8 text-purple-600" />
              Add New Task
            </CardTitle>
            <Button variant="ghost" size="icon" onClick={onClose} className="rounded-full">
              <X className="w-6 h-6" />
            </Button>
          </div>
        </CardHeader>
        <form onSubmit={handleSubmit}>
          <CardContent className="space-y-6">
            <div>
              <Label htmlFor="title" className="text-lg font-semibold">Task Title</Label>
              <Input
                id="title"
                value={formData.title}
                onChange={(e) => setFormData({...formData, title: e.target.value})}
                className="mt-2 h-12 text-lg rounded-xl"
                placeholder="What needs to be done?"
                required
              />
            </div>
            <div>
              <Label htmlFor="description" className="text-lg font-semibold">Description (Optional)</Label>
              <Textarea
                id="description"
                value={formData.description}
                onChange={(e) => setFormData({...formData, description: e.target.value})}
                className="mt-2 text-lg rounded-xl"
                rows={3}
                placeholder="Add more details"
              />
            </div>
            <div>
              <Label htmlFor="due_date" className="text-lg font-semibold">Due Date & Time</Label>
              <Input
                id="due_date"
                type="datetime-local"
                value={formData.due_date}
                onChange={(e) => setFormData({...formData, due_date: e.target.value})}
                className="mt-2 h-12 text-lg rounded-xl"
                required
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="category" className="text-lg font-semibold">Category</Label>
                <Select
                  value={formData.category}
                  onValueChange={(value) => setFormData({...formData, category: value})}
                >
                  <SelectTrigger className="mt-2 h-12 text-lg rounded-xl">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="bill">Bill Payment</SelectItem>
                    <SelectItem value="doctor">Doctor Visit</SelectItem>
                    <SelectItem value="grocery">Grocery Shopping</SelectItem>
                    <SelectItem value="medicine">Medicine</SelectItem>
                    <SelectItem value="social">Social</SelectItem>
                    <SelectItem value="other">Other</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label htmlFor="priority" className="text-lg font-semibold">Priority</Label>
                <Select
                  value={formData.priority}
                  onValueChange={(value) => setFormData({...formData, priority: value})}
                >
                  <SelectTrigger className="mt-2 h-12 text-lg rounded-xl">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="low">Low</SelectItem>
                    <SelectItem value="medium">Medium</SelectItem>
                    <SelectItem value="high">High</SelectItem>
                  </SelectContent>
                </Select>
              </div>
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
              {createMutation.isPending ? "Adding..." : "Add Task"}
            </Button>
          </CardFooter>
        </form>
      </Card>
    </div>
  );
}