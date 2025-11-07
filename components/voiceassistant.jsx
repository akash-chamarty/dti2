import React, { useState, useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Mic, MicOff, X, Volume2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { base44 } from "@/api/base44Client";

export default function VoiceAssistant() {
  const [isOpen, setIsOpen] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [transcript, setTranscript] = useState("");
  const [response, setResponse] = useState("");
  const [isSpeaking, setIsSpeaking] = useState(false);
  const navigate = useNavigate();
  const recognitionRef = useRef(null);
  const synthRef = useRef(window.speechSynthesis);

  useEffect(() => {
    if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
      const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
      recognitionRef.current = new SpeechRecognition();
      recognitionRef.current.continuous = false;
      recognitionRef.current.interimResults = false;
      recognitionRef.current.lang = 'en-US';

      recognitionRef.current.onresult = (event) => {
        const spokenText = event.results[0][0].transcript;
        setTranscript(spokenText);
        handleVoiceCommand(spokenText);
      };

      recognitionRef.current.onend = () => {
        setIsListening(false);
      };

      recognitionRef.current.onerror = (event) => {
        console.error('Speech recognition error:', event.error);
        setIsListening(false);
        setResponse("Sorry, I couldn't understand that. Please try again.");
      };
    }

    return () => {
      if (recognitionRef.current) {
        recognitionRef.current.stop();
      }
      synthRef.current.cancel();
    };
  }, []);

  const startListening = () => {
    if (recognitionRef.current) {
      setTranscript("");
      setResponse("");
      setIsListening(true);
      recognitionRef.current.start();
    } else {
      setResponse("Voice recognition is not supported in your browser.");
    }
  };

  const stopListening = () => {
    if (recognitionRef.current) {
      recognitionRef.current.stop();
    }
    setIsListening(false);
  };

  const speak = (text) => {
    synthRef.current.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = 0.9;
    utterance.pitch = 1;
    utterance.volume = 1;
    
    utterance.onstart = () => setIsSpeaking(true);
    utterance.onend = () => setIsSpeaking(false);
    
    synthRef.current.speak(utterance);
  };

  const handleVoiceCommand = async (command) => {
    const lowerCommand = command.toLowerCase();
    let responseText = "";

    // Navigation commands
    if (lowerCommand.includes("home") || lowerCommand.includes("dashboard")) {
      navigate(createPageUrl("Dashboard"));
      responseText = "Going to home dashboard";
    } else if (lowerCommand.includes("health") || lowerCommand.includes("doctor") || lowerCommand.includes("medical")) {
      navigate(createPageUrl("Healthcare"));
      responseText = "Opening healthcare section";
    } else if (lowerCommand.includes("service") || lowerCommand.includes("plumber") || lowerCommand.includes("electrician")) {
      navigate(createPageUrl("HomeServices"));
      responseText = "Opening home services";
    } else if (lowerCommand.includes("social") || lowerCommand.includes("event") || lowerCommand.includes("friend")) {
      navigate(createPageUrl("SocialSpace"));
      responseText = "Opening social space";
    } else if (lowerCommand.includes("learn") || lowerCommand.includes("tutorial") || lowerCommand.includes("tech")) {
      navigate(createPageUrl("TechLearning"));
      responseText = "Opening tech learning hub";
    } else if (lowerCommand.includes("task") || lowerCommand.includes("reminder") || lowerCommand.includes("todo")) {
      navigate(createPageUrl("TaskManager"));
      responseText = "Opening task manager";
    } else if (lowerCommand.includes("profile") || lowerCommand.includes("setting")) {
      navigate(createPageUrl("Profile"));
      responseText = "Opening your profile";
    }
    // Information queries
    else if (lowerCommand.includes("what can you do") || lowerCommand.includes("help")) {
      responseText = "I can help you navigate the app. You can say things like: Go to healthcare, Show my tasks, Open social space, or Go to learning hub. How can I help you today?";
    }
    // Time and date
    else if (lowerCommand.includes("time") || lowerCommand.includes("what time")) {
      const time = new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
      responseText = `The time is ${time}`;
    } else if (lowerCommand.includes("date") || lowerCommand.includes("what day")) {
      const date = new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
      responseText = `Today is ${date}`;
    }
    // Default response
    else {
      responseText = "I'm not sure how to help with that. Try saying 'Go to healthcare' or 'Show my tasks'. You can also say 'help' to learn what I can do.";
    }

    setResponse(responseText);
    speak(responseText);
  };

  return (
    <>
      {/* Floating Voice Button */}
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        className="fixed bottom-8 right-8 z-50"
      >
        <Button
          onClick={() => setIsOpen(!isOpen)}
          className="w-20 h-20 rounded-full shadow-2xl border-4 border-white"
          style={{
            background: isListening 
              ? "linear-gradient(135deg, #f093fb 0%, #f5576c 100%)"
              : "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
            animation: isListening ? "pulse 1.5s infinite" : "none"
          }}
        >
          {isListening ? (
            <Mic className="w-10 h-10 text-white animate-pulse" strokeWidth={2.5} />
          ) : (
            <Mic className="w-10 h-10 text-white" strokeWidth={2.5} />
          )}
        </Button>
      </motion.div>

      {/* Voice Assistant Modal */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={() => setIsOpen(false)}
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
            >
              <Card 
                className="w-full max-w-2xl border-0"
                style={{
                  background: "linear-gradient(135deg, rgba(255,255,255,0.98) 0%, rgba(255,255,255,0.95) 100%)",
                  boxShadow: "0 20px 60px rgba(0,0,0,0.3)"
                }}
              >
                <CardContent className="p-8">
                  {/* Header */}
                  <div className="flex justify-between items-center mb-8">
                    <div className="flex items-center gap-4">
                      <div 
                        className="w-16 h-16 rounded-2xl flex items-center justify-center"
                        style={{
                          background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                          boxShadow: "0 10px 30px rgba(102, 126, 234, 0.4)"
                        }}
                      >
                        <Volume2 className="w-8 h-8 text-white" strokeWidth={2.5} />
                      </div>
                      <div>
                        <h2 className="text-3xl font-bold text-gray-800">Voice Assistant</h2>
                        <p className="text-lg text-gray-600">I'm here to help you</p>
                      </div>
                    </div>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => setIsOpen(false)}
                      className="rounded-full w-12 h-12"
                    >
                      <X className="w-6 h-6" />
                    </Button>
                  </div>

                  {/* Listening Indicator */}
                  <div className="text-center mb-8">
                    <div 
                      className="w-32 h-32 mx-auto rounded-full flex items-center justify-center mb-4"
                      style={{
                        background: isListening 
                          ? "linear-gradient(135deg, #f093fb 0%, #f5576c 100%)"
                          : "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                        boxShadow: isListening 
                          ? "0 0 0 0 rgba(240, 147, 251, 0.7), 0 0 0 20px rgba(240, 147, 251, 0.3), 0 0 0 40px rgba(240, 147, 251, 0.1)"
                          : "0 10px 30px rgba(102, 126, 234, 0.4)",
                        animation: isListening ? "ripple 2s infinite" : "none"
                      }}
                    >
                      {isListening ? (
                        <Mic className="w-16 h-16 text-white" strokeWidth={2.5} />
                      ) : (
                        <MicOff className="w-16 h-16 text-white" strokeWidth={2.5} />
                      )}
                    </div>
                    <p className="text-2xl font-bold text-gray-800">
                      {isListening ? "Listening..." : "Tap to speak"}
                    </p>
                  </div>

                  {/* Transcript */}
                  {transcript && (
                    <div 
                      className="mb-6 p-6 rounded-2xl"
                      style={{
                        background: "linear-gradient(135deg, #e0f2fe 0%, #dbeafe 100%)",
                        boxShadow: "inset 0 2px 10px rgba(0,0,0,0.05)"
                      }}
                    >
                      <p className="text-sm font-semibold text-gray-600 mb-2">You said:</p>
                      <p className="text-xl text-gray-800 font-medium">{transcript}</p>
                    </div>
                  )}

                  {/* Response */}
                  {response && (
                    <div 
                      className="mb-6 p-6 rounded-2xl"
                      style={{
                        background: "linear-gradient(135deg, #f0fdf4 0%, #dcfce7 100%)",
                        boxShadow: "inset 0 2px 10px rgba(0,0,0,0.05)"
                      }}
                    >
                      <p className="text-sm font-semibold text-gray-600 mb-2">Assistant:</p>
                      <p className="text-xl text-gray-800 font-medium">{response}</p>
                      {isSpeaking && (
                        <div className="mt-3 flex items-center gap-2 text-green-600">
                          <Volume2 className="w-5 h-5 animate-pulse" />
                          <span className="text-sm font-medium">Speaking...</span>
                        </div>
                      )}
                    </div>
                  )}

                  {/* Control Button */}
                  <Button
                    onClick={isListening ? stopListening : startListening}
                    className="w-full h-16 text-xl rounded-2xl font-bold"
                    style={{
                      background: isListening 
                        ? "linear-gradient(135deg, #f093fb 0%, #f5576c 100%)"
                        : "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                      boxShadow: "0 10px 30px rgba(102, 126, 234, 0.4)"
                    }}
                  >
                    {isListening ? (
                      <>
                        <MicOff className="w-6 h-6 mr-3" strokeWidth={2.5} />
                        Stop Listening
                      </>
                    ) : (
                      <>
                        <Mic className="w-6 h-6 mr-3" strokeWidth={2.5} />
                        Start Voice Command
                      </>
                    )}
                  </Button>

                  {/* Suggestions */}
                  <div className="mt-6">
                    <p className="text-sm font-semibold text-gray-600 mb-3">Try saying:</p>
                    <div className="grid grid-cols-2 gap-3">
                      {[
                        "Go to healthcare",
                        "Show my tasks",
                        "Open social space",
                        "What time is it?",
                        "Go to learning hub",
                        "Help me"
                      ].map((suggestion, index) => (
                        <button
                          key={index}
                          onClick={() => {
                            setTranscript(suggestion);
                            handleVoiceCommand(suggestion);
                          }}
                          className="p-3 rounded-xl bg-gray-100 hover:bg-gray-200 transition-colors text-left text-sm font-medium text-gray-700"
                        >
                          "{suggestion}"
                        </button>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        @keyframes pulse {
          0%, 100% {
            transform: scale(1);
          }
          50% {
            transform: scale(1.1);
          }
        }
        
        @keyframes ripple {
          0% {
            box-shadow: 0 0 0 0 rgba(240, 147, 251, 0.7),
                        0 0 0 20px rgba(240, 147, 251, 0.3),
                        0 0 0 40px rgba(240, 147, 251, 0.1);
          }
          100% {
            box-shadow: 0 0 0 20px rgba(240, 147, 251, 0.3),
                        0 0 0 40px rgba(240, 147, 251, 0.1),
                        0 0 0 60px rgba(240, 147, 251, 0);
          }
        }
      `}</style>
    </>
  );
}