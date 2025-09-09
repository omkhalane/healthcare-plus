import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Mic, MicOff, Video, VideoOff, PhoneOff, Send, Paperclip } from "lucide-react";

export default function VirtualVisitPage() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-[calc(100vh-10rem)]">
      <div className="lg:col-span-2 flex flex-col">
        <Card className="flex-grow relative">
          <div className="bg-muted w-full h-full rounded-lg flex items-center justify-center">
            <img src="https://picsum.photos/seed/doctor-telehealth/800/600" data-ai-hint="doctor portrait" alt="Doctor on video call" className="object-cover w-full h-full rounded-lg" />
            <div className="absolute top-4 left-4 p-2 bg-background/50 backdrop-blur-sm rounded-lg">
                <p className="font-semibold">Dr. Isabella Rodriguez</p>
                <p className="text-sm text-muted-foreground">Cardiologist</p>
            </div>
          </div>
          <div className="absolute bottom-4 right-4 h-32 w-48 bg-background rounded-lg shadow-lg border">
             <img src="https://picsum.photos/seed/patient-telehealth/200/150" data-ai-hint="person portrait" alt="Patient on video call" className="object-cover w-full h-full rounded-lg" />
             <p className="absolute bottom-1 left-2 text-sm text-white drop-shadow-md">You</p>
          </div>
        </Card>
        <Card className="mt-4">
            <CardContent className="p-4 flex justify-center items-center gap-4">
                <Button variant="outline" size="icon" className="h-12 w-12 rounded-full">
                    <Mic className="h-6 w-6" />
                </Button>
                <Button variant="outline" size="icon" className="h-12 w-12 rounded-full">
                    <Video className="h-6 w-6" />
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
            <div className="flex items-end gap-2">
                <Avatar className="h-8 w-8">
                    <AvatarImage data-ai-hint="doctor portrait" src="https://picsum.photos/seed/doctor-telehealth/40/40" />
                    <AvatarFallback>DR</AvatarFallback>
                </Avatar>
                <div className="p-3 rounded-lg bg-muted max-w-xs">
                    <p className="text-sm">Hello Alexandra, thanks for joining. How can I help you today?</p>
                </div>
            </div>
             <div className="flex items-end gap-2 justify-end">
                <div className="p-3 rounded-lg bg-primary text-primary-foreground max-w-xs">
                    <p className="text-sm">Hi Dr. Rodriguez. I've been feeling some chest discomfort recently.</p>
                </div>
                <Avatar className="h-8 w-8">
                    <AvatarImage data-ai-hint="person portrait" src="https://picsum.photos/seed/patient-telehealth/40/40" />
                    <AvatarFallback>A</AvatarFallback>
                </Avatar>
            </div>
          </CardContent>
          <CardFooter className="p-4 border-t">
              <div className="relative w-full">
                  <Input placeholder="Type a message..." className="pr-20" />
                  <div className="absolute right-1 top-1/2 -translate-y-1/2 flex items-center">
                    <Button variant="ghost" size="icon">
                        <Paperclip className="h-5 w-5" />
                    </Button>
                    <Button variant="ghost" size="icon">
                        <Send className="h-5 w-5" />
                    </Button>
                  </div>
              </div>
          </CardFooter>
        </Card>
      </div>
    </div>
  );
}
