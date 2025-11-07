import React, { useState } from "react";
import { base44 } from "@/api/base44Client";
import { useQuery } from "@tanstack/react-query";
import { GraduationCap, Smartphone, Globe, Shield, MessageCircle, CreditCard, Play, X, CheckCircle } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";

const categoryIcons = {
  smartphone: Smartphone,
  internet: Globe,
  social_media: MessageCircle,
  banking: CreditCard,
  safety: Shield,
  communication: MessageCircle
};

const categoryColors = {
  smartphone: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
  internet: "linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)",
  social_media: "linear-gradient(135deg, #f093fb 0%, #f5576c 100%)",
  banking: "linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)",
  safety: "linear-gradient(135deg, #fa709a 0%, #fee140 100%)",
  communication: "linear-gradient(135deg, #30cfd0 0%, #330867 100%)"
};

export default function TechLearning() {
  const [selectedTutorial, setSelectedTutorial] = useState(null);
  const [completedSteps, setCompletedSteps] = useState({});

  const { data: tutorials = [] } = useQuery({
    queryKey: ['tutorials'],
    queryFn: () => base44.entities.Tutorial.list()
  });

  const groupedTutorials = tutorials.reduce((acc, tutorial) => {
    if (!acc[tutorial.category]) {
      acc[tutorial.category] = [];
    }
    acc[tutorial.category].push(tutorial);
    return acc;
  }, {});

  const toggleStep = (tutorialId, stepIndex) => {
    setCompletedSteps(prev => ({
      ...prev,
      [tutorialId]: {
        ...(prev[tutorialId] || {}),
        [stepIndex]: !prev[tutorialId]?.[stepIndex]
      }
    }));
  };

  const getProgress = (tutorialId, totalSteps) => {
    if (!totalSteps) return 0;
    const completed = Object.values(completedSteps[tutorialId] || {}).filter(Boolean).length;
    return (completed / totalSteps) * 100;
  };

  const getVideoEmbedUrl = (url) => {
    if (!url) return null;
    
    // Convert YouTube watch URL to embed URL
    if (url.includes('youtube.com/watch')) {
      const videoId = url.split('v=')[1]?.split('&')[0];
      return `https://www.youtube.com/embed/${videoId}`;
    }
    
    // Convert YouTube short URL to embed URL
    if (url.includes('youtu.be/')) {
      const videoId = url.split('youtu.be/')[1]?.split('?')[0];
      return `https://www.youtube.com/embed/${videoId}`;
    }
    
    // If already an embed URL
    if (url.includes('/embed/')) {
      return url;
    }
    
    return url;
  };

  return (
    <div className="w-full h-full overflow-y-auto p-8 lg:p-12">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-10">
          <h1 className="text-5xl lg:text-6xl font-bold text-gray-800 mb-3">Tech Learning Hub</h1>
          <p className="text-2xl text-gray-600">Master digital skills at your own pace with video tutorials</p>
        </div>

        {/* Tutorials by Category */}
        {Object.entries(groupedTutorials).map(([category, categoryTutorials]) => {
          const Icon = categoryIcons[category] || GraduationCap;
          const color = categoryColors[category] || "linear-gradient(135deg, #667eea 0%, #764ba2 100%)";

          return (
            <div key={category} className="mb-12">
              <div className="flex items-center gap-4 mb-8">
                <div 
                  className="w-16 h-16 rounded-2xl flex items-center justify-center"
                  style={{
                    background: color,
                    boxShadow: "0 5px 15px rgba(0,0,0,0.2)"
                  }}
                >
                  <Icon className="w-8 h-8 text-white" strokeWidth={2.5} />
                </div>
                <h2 className="text-4xl font-bold text-gray-800 capitalize">
                  {category.replace(/_/g, ' ')}
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {categoryTutorials.map((tutorial) => {
                  const progress = getProgress(tutorial.id, tutorial.steps?.length || 0);
                  
                  return (
                    <Card 
                      key={tutorial.id}
                      className="border-0 transition-all duration-300 hover:scale-105"
                      style={{
                        background: "linear-gradient(135deg, rgba(255,255,255,0.95) 0%, rgba(255,255,255,0.85) 100%)",
                        boxShadow: "0 10px 30px rgba(0,0,0,0.1)"
                      }}
                    >
                      <CardHeader>
                        <CardTitle className="text-2xl flex items-center justify-between">
                          <span>{tutorial.title}</span>
                          <Badge 
                            className="text-base px-4 py-1"
                            style={{
                              background: tutorial.difficulty === 'beginner' 
                                ? "linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)"
                                : tutorial.difficulty === 'intermediate'
                                ? "linear-gradient(135deg, #f093fb 0%, #f5576c 100%)"
                                : "linear-gradient(135deg, #fa709a 0%, #fee140 100%)"
                            }}
                          >
                            {tutorial.difficulty}
                          </Badge>
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-5">
                        <p className="text-lg text-gray-700">{tutorial.description}</p>
                        
                        {tutorial.duration_minutes && (
                          <div className="flex items-center gap-2 text-gray-600 text-lg">
                            <Play className="w-5 h-5" />
                            <span className="font-semibold">{tutorial.duration_minutes} minutes</span>
                          </div>
                        )}

                        {tutorial.steps && tutorial.steps.length > 0 && (
                          <div className="space-y-3">
                            <p className="font-semibold text-gray-700 text-lg">Progress:</p>
                            <Progress value={progress} className="h-3" />
                            <p className="text-base text-gray-500">
                              {Object.values(completedSteps[tutorial.id] || {}).filter(Boolean).length} / {tutorial.steps.length} completed
                            </p>
                          </div>
                        )}

                        <Button
                          className="w-full h-14 text-xl rounded-xl font-bold"
                          style={{
                            background: color,
                            boxShadow: "0 5px 15px rgba(0,0,0,0.2)"
                          }}
                          onClick={() => setSelectedTutorial(tutorial)}
                        >
                          <Play className="w-6 h-6 mr-2" />
                          Start Learning
                        </Button>
                      </CardContent>
                    </Card>
                  );
                })}
              </div>
            </div>
          );
        })}

        {tutorials.length === 0 && (
          <Card className="border-2 border-dashed border-gray-300 bg-white/50">
            <CardContent className="p-16 text-center">
              <GraduationCap className="w-20 h-20 text-gray-400 mx-auto mb-6" />
              <p className="text-3xl text-gray-600">No tutorials available yet</p>
              <p className="text-xl text-gray-500 mt-3">Check back soon for new learning content</p>
            </CardContent>
          </Card>
        )}
      </div>

      {/* Tutorial Video Dialog */}
      <Dialog open={!!selectedTutorial} onOpenChange={() => setSelectedTutorial(null)}>
        <DialogContent className="max-w-6xl max-h-[90vh] overflow-y-auto">
          {selectedTutorial && (
            <>
              <DialogHeader>
                <div className="flex items-center justify-between">
                  <DialogTitle className="text-3xl font-bold">{selectedTutorial.title}</DialogTitle>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => setSelectedTutorial(null)}
                    className="rounded-full"
                  >
                    <X className="w-6 h-6" />
                  </Button>
                </div>
              </DialogHeader>

              <div className="space-y-6">
                {/* Video Player */}
                {selectedTutorial.video_url && (
                  <div className="relative w-full rounded-2xl overflow-hidden" style={{paddingBottom: "56.25%", boxShadow: "0 10px 30px rgba(0,0,0,0.2)"}}>
                    <iframe
                      src={getVideoEmbedUrl(selectedTutorial.video_url)}
                      className="absolute top-0 left-0 w-full h-full"
                      frameBorder="0"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                      title={selectedTutorial.title}
                    />
                  </div>
                )}

                {/* Tutorial Details */}
                <div className="bg-gradient-to-r from-blue-50 to-purple-50 p-6 rounded-2xl">
                  <h3 className="text-2xl font-bold text-gray-800 mb-3">About This Tutorial</h3>
                  <p className="text-lg text-gray-700 mb-4">{selectedTutorial.description}</p>
                  
                  <div className="flex flex-wrap gap-4">
                    <Badge className="text-base px-4 py-2" style={{background: categoryColors[selectedTutorial.category]}}>
                      {selectedTutorial.category.replace(/_/g, ' ')}
                    </Badge>
                    <Badge className="text-base px-4 py-2" variant="outline">
                      {selectedTutorial.difficulty}
                    </Badge>
                    {selectedTutorial.duration_minutes && (
                      <Badge className="text-base px-4 py-2" variant="outline">
                        {selectedTutorial.duration_minutes} min
                      </Badge>
                    )}
                  </div>
                </div>

                {/* Step-by-Step Instructions */}
                {selectedTutorial.steps && selectedTutorial.steps.length > 0 && (
                  <div className="bg-white p-6 rounded-2xl shadow-lg">
                    <h3 className="text-2xl font-bold text-gray-800 mb-6">Step-by-Step Guide</h3>
                    <div className="space-y-4">
                      {selectedTutorial.steps.map((step, index) => (
                        <div 
                          key={index}
                          className="flex items-start gap-4 p-4 rounded-xl hover:bg-gray-50 transition-colors cursor-pointer"
                          onClick={() => toggleStep(selectedTutorial.id, index)}
                        >
                          <div 
                            className="flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center font-bold text-white"
                            style={{
                              background: completedSteps[selectedTutorial.id]?.[index]
                                ? "linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)"
                                : "linear-gradient(135deg, #667eea 0%, #764ba2 100%)"
                            }}
                          >
                            {completedSteps[selectedTutorial.id]?.[index] ? (
                              <CheckCircle className="w-6 h-6" />
                            ) : (
                              <span>{index + 1}</span>
                            )}
                          </div>
                          <div className="flex-1">
                            <p className={`text-lg ${completedSteps[selectedTutorial.id]?.[index] ? 'line-through text-gray-500' : 'text-gray-800'}`}>
                              {step}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                    
                    {/* Progress Summary */}
                    <div className="mt-6 p-4 bg-gradient-to-r from-green-50 to-blue-50 rounded-xl">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-lg font-semibold text-gray-700">Your Progress</span>
                        <span className="text-lg font-bold text-gray-800">
                          {Math.round(getProgress(selectedTutorial.id, selectedTutorial.steps.length))}%
                        </span>
                      </div>
                      <Progress 
                        value={getProgress(selectedTutorial.id, selectedTutorial.steps.length)} 
                        className="h-3"
                      />
                    </div>
                  </div>
                )}
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}