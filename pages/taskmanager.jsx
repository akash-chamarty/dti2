import React, { useState } from "react";
import { base44 } from "@/api/base44Client";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { CheckSquare, Plus, Calendar, Clock, AlertCircle } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Checkbox } from "@/components/ui/checkbox";
import { format, isToday, isTomorrow, isPast } from "date-fns";

import TaskForm from "../components/tasks/TaskForm";

const categoryColors = {
  bill: "linear-gradient(135deg, #f093fb 0%, #f5576c 100%)",
  doctor: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
  grocery: "linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)",
  medicine: "linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)",
  social: "linear-gradient(135deg, #fa709a 0%, #fee140 100%)",
  other: "linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)"
};

export default function TaskManager() {
  const [showTaskForm, setShowTaskForm] = useState(false);
  const queryClient = useQueryClient();

  const { data: tasks = [] } = useQuery({
    queryKey: ['tasks'],
    queryFn: () => base44.entities.Task.list('due_date')
  });

  const toggleTaskMutation = useMutation({
    mutationFn: ({ taskId, completed }) => 
      base44.entities.Task.update(taskId, { completed }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['tasks'] });
    }
  });

  const handleToggleTask = (taskId, completed) => {
    toggleTaskMutation.mutate({ taskId, completed });
  };

  const getTaskDateLabel = (dueDate) => {
    const date = new Date(dueDate);
    if (isToday(date)) return "Today";
    if (isTomorrow(date)) return "Tomorrow";
    if (isPast(date)) return "Overdue";
    return format(date, "MMM d, yyyy");
  };

  const getTaskDateColor = (dueDate) => {
    const date = new Date(dueDate);
    if (isPast(date) && !isToday(date)) return "text-red-600";
    if (isToday(date)) return "text-orange-600";
    return "text-gray-600";
  };

  const activeTasks = tasks.filter(t => !t.completed);
  const completedTasks = tasks.filter(t => t.completed);

  return (
    <div className="min-h-screen p-6 md:p-10">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-2">Task Manager</h1>
          <p className="text-xl text-gray-600">Stay organized and never miss important tasks</p>
        </div>

        {/* Task Form */}
        {showTaskForm && (
          <TaskForm onClose={() => setShowTaskForm(false)} />
        )}

        {/* Add Task Button */}
        <Button
          onClick={() => setShowTaskForm(true)}
          className="mb-8 rounded-2xl h-14 px-8 text-lg w-full md:w-auto"
          style={{
            background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
            boxShadow: "0 5px 15px rgba(102, 126, 234, 0.4)"
          }}
        >
          <Plus className="w-6 h-6 mr-2" />
          Add New Task
        </Button>

        {/* Active Tasks */}
        <div className="mb-10">
          <h2 className="text-3xl font-bold text-gray-800 mb-6">Active Tasks</h2>
          <div className="space-y-4">
            {activeTasks.map((task) => (
              <Card 
                key={task.id}
                className="border-0 transition-all duration-300 hover:scale-[1.02]"
                style={{
                  background: "linear-gradient(135deg, rgba(255,255,255,0.95) 0%, rgba(255,255,255,0.85) 100%)",
                  boxShadow: "0 10px 30px rgba(0,0,0,0.1)"
                }}
              >
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <Checkbox
                      checked={task.completed}
                      onCheckedChange={(checked) => handleToggleTask(task.id, checked)}
                      className="mt-1 w-6 h-6"
                    />
                    <div className="flex-1">
                      <div className="flex items-start justify-between mb-2">
                        <h3 className="text-2xl font-bold text-gray-800">{task.title}</h3>
                        <Badge 
                          className="text-base px-4 py-1"
                          style={{background: categoryColors[task.category]}}
                        >
                          {task.category}
                        </Badge>
                      </div>
                      {task.description && (
                        <p className="text-lg text-gray-600 mb-3">{task.description}</p>
                      )}
                      <div className="flex items-center gap-4 text-base">
                        <div className={`flex items-center gap-2 font-semibold ${getTaskDateColor(task.due_date)}`}>
                          <Clock className="w-5 h-5" />
                          <span>{getTaskDateLabel(task.due_date)}</span>
                        </div>
                        {isPast(new Date(task.due_date)) && !isToday(new Date(task.due_date)) && (
                          <Badge variant="destructive" className="text-sm">
                            <AlertCircle className="w-3 h-3 mr-1" />
                            Overdue
                          </Badge>
                        )}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {activeTasks.length === 0 && (
            <Card className="border-2 border-dashed border-gray-300 bg-white/50">
              <CardContent className="p-12 text-center">
                <CheckSquare className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                <p className="text-2xl text-gray-600">No active tasks</p>
                <p className="text-lg text-gray-500 mt-2">Add a task to get started</p>
              </CardContent>
            </Card>
          )}
        </div>

        {/* Completed Tasks */}
        {completedTasks.length > 0 && (
          <div>
            <h2 className="text-3xl font-bold text-gray-800 mb-6">Completed Tasks</h2>
            <div className="space-y-3">
              {completedTasks.map((task) => (
                <Card 
                  key={task.id}
                  className="border-0 opacity-60"
                  style={{
                    background: "linear-gradient(135deg, rgba(255,255,255,0.9) 0%, rgba(255,255,255,0.7) 100%)",
                    boxShadow: "0 5px 20px rgba(0,0,0,0.05)"
                  }}
                >
                  <CardContent className="p-4">
                    <div className="flex items-center gap-4">
                      <Checkbox
                        checked={task.completed}
                        onCheckedChange={(checked) => handleToggleTask(task.id, checked)}
                        className="w-5 h-5"
                      />
                      <span className="text-xl text-gray-600 line-through">{task.title}</span>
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