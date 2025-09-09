'use client';

import { useState, useEffect, useRef, FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Mic, MicOff, Video, VideoOff, PhoneOff, Send, Paperclip } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import Image from "next/image";

interface ChatMessage {
    sender: 'doctor' | 'patient';
    text: string;
}

export default function VirtualVisitPage() {
  const [hasCameraPermission, setHasCameraPermission] = useState<boolean | null>(null);
  const [isMicOn, setIsMicOn] = useState(true);
  const [isCameraOn, setIsCameraOn] = useState(true);
  const videoRef = useRef<HTMLVideoElement>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const { toast } = useToast();

  const [messages, setMessages] = useState<ChatMessage[]>([
      { sender: 'doctor', text: "Hello Alexandra, thanks for joining. How can I help you today?" },
      { sender: 'patient', text: "Hi Dr. Rodriguez. I've been feeling some chest discomfort recently." },
  ]);
  const [newMessage, setNewMessage] = useState('');

  useEffect(() => {
    const getCameraPermission = async () => {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: true });
        streamRef.current = stream;
        setHasCameraPermission(true);

        if (videoRef.current) {
          videoRef.current.srcObject = stream;
        }
      } catch (error) {
        console.error('Error accessing camera:', error);
        setHasCameraPermission(false);
        toast({
          variant: 'destructive',
          title: 'Camera Access Denied',
          description: 'Please enable camera permissions in your browser settings to use this feature.',
        });
      }
    };

    getCameraPermission();

    return () => {
        // Cleanup: stop all tracks when component unmounts
        if (streamRef.current) {
            streamRef.current.getTracks().forEach(track => track.stop());
        }
    }
  }, [toast]);

  const toggleMic = () => {
      if (streamRef.current) {
          streamRef.current.getAudioTracks().forEach(track => {
              track.enabled = !isMicOn;
          });
          setIsMicOn(!isMicOn);
      }
  }

  const toggleCamera = () => {
      if (streamRef.current) {
          streamRef.current.getVideoTracks().forEach(track => {
              track.enabled = !isCameraOn;
          });
          setIsCameraOn(!isCameraOn);
      }
  }
  
  const handleSendMessage = (e: FormEvent) => {
    e.preventDefault();
    if (newMessage.trim()) {
        setMessages([...messages, { sender: 'patient', text: newMessage.trim() }]);
        setNewMessage('');
    }
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-[calc(100vh-10rem)]">
      <div className="lg:col-span-2 flex flex-col">
        <Card className="flex-grow relative">
          <div className="bg-muted w-full h-full rounded-lg flex items-center justify-center">
            <Image src="https://picsum.photos/seed/doctor-telehealth/800/600" data-ai-hint="doctor portrait" alt="Doctor on video call" className="object-cover w-full h-full rounded-lg" width={800} height={600} />
            <div className="absolute top-4 left-4 p-2 bg-background/50 backdrop-blur-sm rounded-lg">
                <p className="font-semibold">Dr. Isabella Rodriguez</p>
                <p className="text-sm text-muted-foreground">Cardiologist</p>
            </div>
          </div>
          <div className="absolute bottom-4 right-4 h-32 w-48 bg-background rounded-lg shadow-lg border flex items-center justify-center">
             <video ref={videoRef} className="object-cover w-full h-full rounded-lg" autoPlay muted playsInline />
             { !isCameraOn && <div className="absolute inset-0 bg-black/50 flex items-center justify-center rounded-lg"><VideoOff className="text-white"/></div> }
             { hasCameraPermission === false && (
                <div className="absolute inset-0 bg-black/70 flex flex-col items-center justify-center rounded-lg p-2 text-center">
                    <VideoOff className="text-destructive h-8 w-8 mb-2"/>
                    <p className="text-xs text-white">Camera access denied</p>
                </div>
             )}
             <p className="absolute bottom-1 left-2 text-sm text-white drop-shadow-md">You</p>
          </div>
        </Card>
        <Card className="mt-4">
            <CardContent className="p-4 flex justify-center items-center gap-4">
                <Button variant="outline" size="icon" className="h-12 w-12 rounded-full" onClick={toggleMic} disabled={!hasCameraPermission}>
                    {isMicOn ? <Mic className="h-6 w-6" /> : <MicOff className="h-6 w-6" />}
                </Button>
                <Button variant="outline" size="icon" className="h-12 w-12 rounded-full" onClick={toggleCamera} disabled={!hasCameraPermission}>
                    {isCameraOn ? <Video className="h-6 w-6" /> : <VideoOff className="h-6 w-6" />}
                </Button>
                 <Button variant="destructive" size="icon" className="h-16 w-16 rounded-full">
                    <PhoneOff className="h-8 w-8" />
                </Button>
            </CardContent>
        </Card>
      </div>

      <div className="flex flex-col h-full">
        <Card className="flex-grow flex flex-col">
          <CardHeader>
            <CardTitle>Chat</CardTitle>
          </CardHeader>
          <CardContent className="flex-grow space-y-4 overflow-y-auto">
            {messages.map((msg, index) => (
              <div key={index} className={`flex items-end gap-2 ${msg.sender === 'patient' ? 'justify-end' : ''}`}>
                {msg.sender === 'doctor' && (
                    <Avatar className="h-8 w-8">
                        <AvatarImage data-ai-hint="doctor portrait" src="https://picsum.photos/seed/doctor-telehealth/40/40" />
                        <AvatarFallback>DR</AvatarFallback>
                    </Avatar>
                )}
                <div className={`p-3 rounded-lg max-w-xs ${msg.sender === 'doctor' ? 'bg-muted' : 'bg-primary text-primary-foreground'}`}>
                    <p className="text-sm">{msg.text}</p>
                </div>
                {msg.sender === 'patient' && (
                    <Avatar className="h-8 w-8">
                        <AvatarImage data-ai-hint="person portrait" src="https://picsum.photos/seed/patient-telehealth/40/40" />
                        <AvatarFallback>A</AvatarFallback>
                    </Avatar>
                )}
              </div>  
            ))}
          </CardContent>
          <CardFooter className="p-4 border-t">
              <form onSubmit={handleSendMessage} className="relative w-full">
                  <Input 
                    placeholder="Type a message..." 
                    className="pr-20" 
                    value={newMessage}
                    onChange={(e) => setNewMessage(e.target.value)}
                  />
                  <div className="absolute right-1 top-1/2 -translate-y-1/2 flex items-center">
                    <Button variant="ghost" size="icon" type="button">
                        <Paperclip className="h-5 w-5" />
                    </Button>
                    <Button variant="ghost" size="icon" type="submit">
                        <Send className="h-5 w-5" />
                    </Button>
                  </div>
              </form>
          </CardFooter>
        </Card>
      </div>
    </div>
  );
}
