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

interface Patient {
    id: string;
    name: string;
    lastMessage: string;
    avatar: string;
    status: 'online' | 'offline';
}

const patients: Patient[] = [
    { id: '1', name: 'Alexandra Miles', lastMessage: 'Thanks, Doctor!', avatar: 'https://i.pravatar.cc/150?u=a042581f4e29026704d', status: 'online' },
    { id: '2', name: 'Liam Johnson', lastMessage: 'Okay, I will monitor it.', avatar: 'https://picsum.photos/seed/liam/40/40', status: 'online' },
    { id: '3', name: 'Emma Brown', lastMessage: 'See you then.', avatar: 'https://picsum.photos/seed/emma/40/40', status: 'offline' },
];

type VisitState = 'selecting_patient' | 'chatting' | 'inviting_video' | 'waiting_for_patient' | 'in_call';

export default function AdminVirtualVisitPage() {
  const [visitState, setVisitState] = useState<VisitState>('selecting_patient');
  const [selectedPatient, setSelectedPatient] = useState<Patient | null>(null);
  
  // Video Call State
  const [hasCameraPermission, setHasCameraPermission] = useState<boolean | null>(null);
  const [isMicOn, setIsMicOn] = useState(true);
  const [isCameraOn, setIsCameraOn] = useState(true);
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

  // Handlers
  const handleSelectPatient = (patient: Patient) => {
      setSelectedPatient(patient);
      setVisitState('chatting');
      setMessages([
          { sender: 'patient', text: `Hi Doctor, I need some help.` },
          { sender: 'doctor', text: `Hello ${patient.name.split(' ')[0]}, how can I help you today?` },
      ]);
  }
  
  const handleStartVideo = () => {
      setVisitState('inviting_video');
      setTimeout(() => setVisitState('waiting_for_patient'), 2000);
      setTimeout(() => setVisitState('in_call'), 8000); 
  };

  const handleEndCall = () => {
      if (streamRef.current) {
        streamRef.current.getTracks().forEach(track => track.stop());
      }
      setVisitState('selecting_patient');
      setSelectedPatient(null);
      setHasCameraPermission(null);
  }
  
  const handleSendMessage = (e: FormEvent) => {
    e.preventDefault();
    if (newMessage.trim() && selectedPatient) {
        const newMessages: ChatMessage[] = [...messages, { sender: 'doctor', text: newMessage.trim() }];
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
        setMessages(prev => [...prev, { sender: 'doctor', imageUrl }]);
      };
      reader.readAsDataURL(file);
    }
    // Reset file input value to allow selecting the same file again
    if(e.target) e.target.value = '';
  };


  const goBackToSelection = () => {
      setVisitState('selecting_patient');
      setSelectedPatient(null);
  }

  // --- Render Components ---

  const renderPatientSelection = () => (
    <Card className="w-full max-w-2xl mx-auto">
      <CardHeader>
        <CardTitle>Patient Conversations</CardTitle>
        <CardDescription>Select a patient to start or continue a conversation.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {patients.map(patient => (
          <div key={patient.id} className="flex items-center justify-between p-4 border rounded-lg hover:bg-muted cursor-pointer" onClick={() => handleSelectPatient(patient)}>
            <div className="flex items-center gap-4">
              <div className="relative">
                <Avatar className="h-12 w-12">
                  <AvatarImage src={patient.avatar} alt={patient.name} />
                  <AvatarFallback>{patient.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                </Avatar>
                {patient.status === 'online' && <span className="absolute bottom-0 right-0 block h-3 w-3 rounded-full bg-green-500 ring-2 ring-white" />}
              </div>
              <div>
                <p className="font-semibold">{patient.name}</p>
                <p className="text-sm text-muted-foreground">{patient.lastMessage}</p>
              </div>
            </div>
            <Button variant="outline">Open Chat</Button>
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
                    <AvatarImage src={selectedPatient?.avatar} alt={selectedPatient?.name} />
                    <AvatarFallback>{selectedPatient?.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                </Avatar>
                <div>
                    <CardTitle>{selectedPatient?.name}</CardTitle>
                    <Badge variant={selectedPatient?.status === 'online' ? 'default' : 'outline'} className={selectedPatient?.status === 'online' ? 'bg-green-500 text-white' : ''}>
                      {selectedPatient?.status}
                    </Badge>
                </div>
            </div>
        </CardHeader>
        <CardContent className="flex-grow space-y-4 overflow-y-auto p-4">
        {messages.map((msg, index) => (
            <div key={index} className={`flex items-end gap-2 ${msg.sender === 'doctor' ? 'justify-end' : ''}`}>
              {msg.sender === 'patient' && (
                  <Avatar className="h-8 w-8">
                      <AvatarImage src={selectedPatient?.avatar} />
                      <AvatarFallback>{selectedPatient?.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                  </Avatar>
              )}
              <div className={`p-3 rounded-lg max-w-xs ${msg.sender === 'patient' ? 'bg-muted' : 'bg-primary text-primary-foreground'}`}>
                  {msg.text && <p className="text-sm">{msg.text}</p>}
                  {msg.imageUrl && <Image src={msg.imageUrl} alt="attached media" width={200} height={200} className="rounded-md" />}
              </div>
            </div>  
        ))}
        </CardContent>
        <CardFooter className="p-4 border-t flex flex-col items-start gap-4">
            <Button onClick={handleStartVideo} disabled={selectedPatient?.status === 'offline'}>
                <Video className="mr-2 h-4 w-4" /> Start Video Call
            </Button>
            {selectedPatient?.status === 'offline' && <p className="text-xs text-muted-foreground">Video call is unavailable when the patient is offline.</p>}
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
    if (visitState === 'inviting_video' || visitState === 'waiting_for_patient') {
      content = (
        <div className="flex flex-col items-center justify-center h-full text-center p-8">
          <Loader2 className="h-12 w-12 animate-spin text-primary mb-6" />
          <h2 className="text-2xl font-semibold mb-2">Calling {selectedPatient?.name}...</h2>
          {visitState === 'waiting_for_patient' && (
            <>
                <p className="text-muted-foreground">Waiting for the patient to join.</p>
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
                {selectedPatient?.avatar && (
                  <Image src={selectedPatient.avatar.replace('40/40', '800/600')} data-ai-hint="person portrait" alt="Patient on video call" className="object-cover w-full h-full rounded-lg" width={800} height={600} />
                )}
                <div className="absolute top-4 left-4 p-2 bg-background/50 backdrop-blur-sm rounded-lg">
                    <p className="font-semibold">{selectedPatient?.name}</p>
                    <Badge variant={selectedPatient?.status === 'online' ? 'default' : 'outline'} className={selectedPatient?.status === 'online' ? 'bg-green-500 text-white' : ''}>
                      {selectedPatient?.status}
                    </Badge>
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
        {visitState === 'selecting_patient' && (
            <div className="lg:col-span-3 flex items-start justify-center pt-8">
                {renderPatientSelection()}
            </div>
        )}
        {(visitState === 'chatting') && (
            <div className="lg:col-span-3 h-full">
                {renderChat()}
            </div>
        )}
        {(visitState === 'inviting_video' || visitState === 'waiting_for_patient' || visitState === 'in_call') && (
            renderVideoCall()
        )}
    </div>
  );
}
