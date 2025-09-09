'use client';

import { useState, useEffect, useRef, FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Mic, MicOff, Video, VideoOff, PhoneOff, Send, Paperclip, Loader2, ArrowLeft } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import Image from "next/image";
import { Badge } from "@/components/ui/badge";

interface ChatMessage {
    sender: 'doctor' | 'patient';
    text?: string;
    imageUrl?: string;
}

interface Doctor {
    id: string;
    name: string;
    specialty: string;
    avatar: string;
    status: 'online' | 'offline';
}

const doctors: Doctor[] = [
    { id: '1', name: 'Dr. Isabella Rodriguez', specialty: 'Cardiologist', avatar: 'https://picsum.photos/seed/rodriguez/40/40', status: 'online' },
    { id: '2', name: 'Dr. James Chen', specialty: 'Primary Care', avatar: 'https://picsum.photos/seed/chen/40/40', status: 'offline' },
    { id: '3', name: 'Dr. Emily Carter', specialty: 'Dermatologist', avatar: 'https://picsum.photos/seed/carter/40/40', status: 'offline' },
]

type VisitState = 'selecting_doctor' | 'chatting' | 'inviting_video' | 'waiting_for_doctor' | 'in_call';

export default function VirtualVisitPage() {
  const [visitState, setVisitState] = useState<VisitState>('selecting_doctor');
  const [selectedDoctor, setSelectedDoctor] = useState<Doctor | null>(null);
  
  // Video Call State
  const [hasCameraPermission, setHasCameraPermission] = useState<boolean | null>(null);
  const [isMicOn, setIsMicOn] = useState(true);
  const [isCameraOn, setIsCameraOn] = useState(true);
  const [estimatedTime, setEstimatedTime] = useState(10);
  const videoRef = useRef<HTMLVideoElement>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const { toast } = useToast();

  // Chat State
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [newMessage, setNewMessage] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Effect for camera permissions
  useEffect(() => {
    if (visitState === 'in_call') {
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
    }
    
    return () => {
        if (streamRef.current) {
            streamRef.current.getTracks().forEach(track => track.stop());
        }
    }
  }, [visitState, toast]);

  // Effect for simulating wait time fluctuation
  useEffect(() => {
      let interval: NodeJS.Timeout;
      if (visitState === 'waiting_for_doctor') {
          interval = setInterval(() => {
              setEstimatedTime(prev => {
                  const change = Math.random() > 0.6 ? (Math.random() > 0.5 ? 1 : -1) : 0;
                  const newTime = prev + change;
                  return newTime > 0 ? newTime : 1;
              });
          }, 3000);
      }
      return () => clearInterval(interval);
  }, [visitState]);


  // Handlers
  const handleSelectDoctor = (doctor: Doctor) => {
      setSelectedDoctor(doctor);
      setVisitState('chatting'); // Default to chat view after selection
      setMessages([
          { sender: 'doctor', text: `Hello Alexandra, I'm ${doctor.name}. How can I help you today?` },
      ]);
  }
  
  const handleStartVideo = () => {
      setVisitState('inviting_video');
      setTimeout(() => setVisitState('waiting_for_doctor'), 2000);
      // Simulate doctor accepting the call
      setTimeout(() => setVisitState('in_call'), 12000); 
  };

  const handleEndCall = () => {
      if (streamRef.current) {
        streamRef.current.getTracks().forEach(track => track.stop());
      }
      setVisitState('selecting_doctor');
      setSelectedDoctor(null);
      setHasCameraPermission(null);
  }
  
  const handleSendMessage = (e: FormEvent) => {
    e.preventDefault();
    if (newMessage.trim() && selectedDoctor) {
        const newMessages: ChatMessage[] = [...messages, { sender: 'patient', text: newMessage.trim() }];
        if (selectedDoctor.status === 'offline') {
            newMessages.push({ sender: 'doctor', text: "I'm currently offline, but I will get back to you as soon as possible." });
        }
        setMessages(newMessages);
        setNewMessage('');
    }
  }

  const handleAttachmentClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const imageUrl = reader.result as string;
        setMessages(prev => [...prev, { sender: 'patient', imageUrl }]);
      };
      reader.readAsDataURL(file);
    }
    // Reset file input value to allow selecting the same file again
    if(e.target) e.target.value = '';
  };


  const goBackToSelection = () => {
      setVisitState('selecting_doctor');
      setSelectedDoctor(null);
  }

  // --- Render Components ---

  const renderDoctorSelection = () => (
    <Card className="w-full max-w-2xl mx-auto">
      <CardHeader>
        <CardTitle>Start a Virtual Visit</CardTitle>
        <CardDescription>Select a doctor to start a chat or video consultation.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {doctors.map(doctor => (
          <div key={doctor.id} className="flex items-center justify-between p-4 border rounded-lg">
            <div className="flex items-center gap-4">
              <Avatar className="h-12 w-12">
                <AvatarImage src={doctor.avatar} alt={doctor.name} />
                <AvatarFallback>{doctor.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
              </Avatar>
              <div>
                <p className="font-semibold">{doctor.name}</p>
                <p className="text-sm text-muted-foreground">{doctor.specialty}</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
                <Badge variant={doctor.status === 'online' ? 'default' : 'outline'} className={doctor.status === 'online' ? 'bg-green-500 text-white' : ''}>
                    {doctor.status}
                </Badge>
                <Button onClick={() => handleSelectDoctor(doctor)}>Consult</Button>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  );

  const renderChat = () => (
    <Card className="flex-grow flex flex-col h-full">
        <CardHeader>
            <div className="flex items-center gap-2">
                <Button variant="ghost" size="icon" className="mr-2" onClick={goBackToSelection}>
                    <ArrowLeft className="h-4 w-4" />
                </Button>
                <Avatar className="h-10 w-10">
                    <AvatarImage src={selectedDoctor?.avatar} alt={selectedDoctor?.name} />
                    <AvatarFallback>{selectedDoctor?.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                </Avatar>
                <div>
                    <CardTitle>{selectedDoctor?.name}</CardTitle>
                    <p className="text-sm text-muted-foreground">{selectedDoctor?.specialty}</p>
                </div>
            </div>
        </CardHeader>
        <CardContent className="flex-grow space-y-4 overflow-y-auto p-4">
        {messages.map((msg, index) => (
            <div key={index} className={`flex items-end gap-2 ${msg.sender === 'patient' ? 'justify-end' : ''}`}>
            {msg.sender === 'doctor' && (
                <Avatar className="h-8 w-8">
                    <AvatarImage src={selectedDoctor?.avatar} />
                    <AvatarFallback>{selectedDoctor?.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                </Avatar>
            )}
            <div className={`p-3 rounded-lg max-w-xs ${msg.sender === 'doctor' ? 'bg-muted' : 'bg-primary text-primary-foreground'}`}>
                {msg.text && <p className="text-sm">{msg.text}</p>}
                {msg.imageUrl && <Image src={msg.imageUrl} alt="attached media" width={200} height={200} className="rounded-md" />}
            </div>
            </div>  
        ))}
        </CardContent>
        <CardFooter className="p-4 border-t flex flex-col items-start gap-4">
            <Button onClick={handleStartVideo} disabled={selectedDoctor?.status === 'offline'}>
                <Video className="mr-2 h-4 w-4" /> Start Video Call
            </Button>
            {selectedDoctor?.status === 'offline' && <p className="text-xs text-muted-foreground">Video call is unavailable when the doctor is offline.</p>}
            <form onSubmit={handleSendMessage} className="relative w-full">
                <input type="file" ref={fileInputRef} hidden onChange={handleFileSelect} accept="image/*" />
                <Input 
                    placeholder="Type a message..." 
                    className="pr-20" 
                    value={newMessage}
                    onChange={(e) => setNewMessage(e.target.value)}
                />
                <div className="absolute right-1 top-1/2 -translate-y-1/2 flex items-center">
                    <Button variant="ghost" size="icon" type="button" onClick={handleAttachmentClick}><Paperclip className="h-5 w-5" /></Button>
                    <Button variant="ghost" size="icon" type="submit"><Send className="h-5 w-5" /></Button>
                </div>
            </form>
        </CardFooter>
    </Card>
  );

  const renderVideoCall = () => {
    let content;
    if (visitState === 'inviting_video' || visitState === 'waiting_for_doctor') {
      content = (
        <div className="flex flex-col items-center justify-center h-full text-center p-8">
          <Loader2 className="h-12 w-12 animate-spin text-primary mb-6" />
          <h2 className="text-2xl font-semibold mb-2">Connecting to {selectedDoctor?.name}...</h2>
          {visitState === 'waiting_for_doctor' && (
            <>
                <p className="text-muted-foreground">The doctor will connect shortly.</p>
                <p className="text-lg font-bold mt-4">Estimated wait time: {estimatedTime} minutes</p>
                <Button variant="destructive" className="mt-8" onClick={handleEndCall}>
                    <PhoneOff className="mr-2 h-4 w-4" /> Cancel Call
                </Button>
            </>
          )}
        </div>
      )
    } else { // in_call
      content = (
        <div className="flex-grow relative">
            <div className="bg-muted w-full h-full rounded-lg flex items-center justify-center">
                <Image src={selectedDoctor?.avatar.replace('40/40', '800/600') || ''} data-ai-hint="doctor portrait" alt="Doctor on video call" className="object-cover w-full h-full rounded-lg" width={800} height={600} />
                <div className="absolute top-4 left-4 p-2 bg-background/50 backdrop-blur-sm rounded-lg">
                    <p className="font-semibold">{selectedDoctor?.name}</p>
                    <p className="text-sm text-muted-foreground">{selectedDoctor?.specialty}</p>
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
        </div>
      );
    }

    return (
        <div className="lg:col-span-3 flex flex-col h-full">
            <Card className="flex-grow flex flex-col">{content}</Card>
            {visitState === 'in_call' && (
                <Card className="mt-4">
                    <CardContent className="p-4 flex justify-center items-center gap-4">
                        <Button variant="outline" size="icon" className="h-12 w-12 rounded-full" onClick={() => setIsMicOn(!isMicOn)} disabled={!hasCameraPermission}>
                            {isMicOn ? <Mic className="h-6 w-6" /> : <MicOff className="h-6 w-6" />}
                        </Button>
                        <Button variant="outline" size="icon" className="h-12 w-12 rounded-full" onClick={() => setIsCameraOn(!isCameraOn)} disabled={!hasCameraPermission}>
                            {isCameraOn ? <Video className="h-6 w-6" /> : <VideoOff className="h-6 w-6" />}
                        </Button>
                        <Button variant="destructive" size="icon" className="h-16 w-16 rounded-full" onClick={handleEndCall}>
                            <PhoneOff className="h-8 w-8" />
                        </Button>
                    </CardContent>
                </Card>
            )}
        </div>
    );
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-[calc(100vh-10rem)]">
        {visitState === 'selecting_doctor' && (
            <div className="lg:col-span-3 flex items-start justify-center pt-8">
                {renderDoctorSelection()}
            </div>
        )}
        {(visitState === 'chatting') && (
            <div className="lg:col-span-3 h-full">
                {renderChat()}
            </div>
        )}
        {(visitState === 'inviting_video' || visitState === 'waiting_for_doctor' || visitState === 'in_call') && (
            renderVideoCall()
        )}
    </div>
  );
}
