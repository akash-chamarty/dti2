import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Pill, Clock, Calendar } from "lucide-react";
import { format } from "date-fns";

export default function MedicationCard({ medication }) {
  return (
    <Card 
      className="border-0"
      style={{
        background: "linear-gradient(135deg, rgba(255,255,255,0.95) 0%, rgba(255,255,255,0.8) 100%)",
        boxShadow: "0 10px 30px rgba(0,0,0,0.1)"
      }}
    >
      <CardHeader>
        <CardTitle className="text-2xl flex items-center gap-3">
          <div 
            className="w-12 h-12 rounded-2xl flex items-center justify-center"
            style={{
              background: "linear-gradient(135deg, #f093fb 0%, #f5576c 100%)",
              boxShadow: "0 5px 15px rgba(240, 147, 251, 0.3)"
            }}
          >
            <Pill className="w-6 h-6 text-white" />
          </div>
          {medication.medication_name}
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex items-center gap-2">
          <Badge 
            className="text-base px-4 py-1"
            style={{background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)"}}
          >
            {medication.dosage}
          </Badge>
          <Badge 
            variant="outline" 
            className="text-base px-4 py-1 border-2"
          >
            {medication.frequency}
          </Badge>
        </div>
        
        {medication.time_of_day && medication.time_of_day.length > 0 && (
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-gray-700 font-semibold">
              <Clock className="w-5 h-5" />
              <span>Times:</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {medication.time_of_day.map((time, index) => (
                <Badge key={index} variant="secondary" className="text-base px-3 py-1">
                  {time}
                </Badge>
              ))}
            </div>
          </div>
        )}

        {(medication.start_date || medication.end_date) && (
          <div className="flex items-center gap-2 text-gray-600 text-sm">
            <Calendar className="w-4 h-4" />
            <span>
              {medication.start_date && format(new Date(medication.start_date), "MMM d, yyyy")}
              {medication.end_date && ` - ${format(new Date(medication.end_date), "MMM d, yyyy")}`}
            </span>
          </div>
        )}

        {medication.notes && (
          <p className="text-gray-600 text-base p-3 bg-gray-50 rounded-xl mt-3">
            {medication.notes}
          </p>
        )}
      </CardContent>
    </Card>
  );
}