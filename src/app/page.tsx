
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { ShieldCheck, BotMessageSquare, Users, Hospital, Video } from 'lucide-react';
import { Icons } from '@/components/icons';
import Image from 'next/image';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';

const productHighlights = [
  {
    title: 'AI Clinical Decision Support',
    description: 'Leverage AI to get real-time alerts on potential drug interactions and guideline discrepancies, enhancing patient safety.',
    screenshotUrl: 'https://picsum.photos/seed/decision-support/600/400',
    aiHint: 'medical dashboard chart',
    align: 'left',
  },
  {
    title: 'AI-Assisted Note Generation',
    description: 'Automatically convert patient encounter transcripts into structured SOAP notes, suggesting relevant ICD and CPT codes to save time.',
    screenshotUrl: 'https://picsum.photos/seed/ai-notes/600/400',
    aiHint: 'medical notes interface',
    align: 'right',
  },
  {
    title: 'Seamless Virtual Visits',
    description: 'Conduct secure, high-quality video consultations with integrated chat and file sharing, all within a unified platform.',
    screenshotUrl: 'https://picsum.photos/seed/virtual-visit/600/400',
    aiHint: 'video call interface',
    align: 'left',
  },
   {
    title: 'Unified Clinician Dashboard',
    description: 'Get a comprehensive overview of daily appointments, pending tasks, patient alerts, and messages in one centralized dashboard.',
    screenshotUrl: 'https://picsum.photos/seed/dashboard/600/400',
    aiHint: 'dashboard analytics graphs',
    align: 'right',
  },
];

const features = [
  {
    icon: <ShieldCheck className="h-8 w-8 text-primary" />,
    title: 'Real-time clinical decision support',
    description: 'Enhance patient safety with AI-driven alerts.',
  },
  {
    icon: <BotMessageSquare className="h-8 w-8 text-primary" />,
    title: 'AI-powered documentation',
    description: 'Automate note-taking and coding to reduce administrative burden.',
  },
  {
    icon: <Users className="h-8 w-8 text-primary" />,
    title: 'Secure patient data management',
    description: 'Ensure patient data is always safe and compliant.',
  },
  {
    icon: <Video className="h-8 w-8 text-primary" />,
    title: 'Integrated virtual visits',
    description: 'Connect with patients anywhere, anytime.',
  },
  {
    icon: <Hospital className="h-8 w-8 text-primary" />,
    title: 'Scalable for hospitals & clinics',
    description: 'A flexible platform that grows with your organization.',
  },
];

const testimonials = [
    {
        quote: "HealthCare+ has transformed our workflow. The AI-assisted notes save us hours every day, allowing us to focus more on patient care.",
        name: "Dr. Emily Carter",
        role: "Cardiologist",
        avatar: "https://picsum.photos/seed/carter/100/100"
    },
    {
        quote: "As a patient, having access to the virtual visit feature has been a game-changer for managing my chronic condition. It's so convenient and easy to use.",
        name: "Alexandra M.",
        role: "Patient",
        avatar: "https://i.pravatar.cc/150?u=a042581f4e29026704d"
    },
    {
        quote: "The AI-driven decision support has caught several potential drug interactions that could have been serious. It's an invaluable safety net for our practice.",
        name: "Dr. James Chen",
        role: "Primary Care Physician",
        avatar: "https://picsum.photos/seed/chen/100/100"
    },
     {
        quote: "The user interface is incredibly intuitive, both for me and my elderly parents. Managing appointments and records has never been simpler.",
        name: "David L.",
        role: "Patient",
        avatar: "https://picsum.photos/seed/david/100/100"
    }
]

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <header className="container mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center sticky top-0 z-50 bg-background/80 backdrop-blur-sm">
        <div className="flex items-center gap-2">
           <Icons.logo className="h-8 w-8 text-primary" />
          <h1 className="text-2xl font-bold text-primary">HealthCare+</h1>
        </div>
        <Button asChild>
          <Link href="/login">Login</Link>
        </Button>
      </header>

      <main className="flex-grow">
        <section className="relative overflow-hidden">
          <div className="absolute inset-0 z-0 bg-gradient-to-br from-blue-100 via-purple-100 to-pink-200 animate-gradient-xy"></div>
          <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 text-center py-20 md:py-32">
            <h2 className="text-4xl md:text-6xl font-extrabold tracking-tight text-foreground animate-fade-in">
              AI-Powered Healthcare Platform
            </h2>
            <p className="mt-6 max-w-2xl mx-auto text-lg text-muted-foreground animate-fade-in" style={{ animationDelay: '200ms' }}>
              Smart clinical decision support, virtual visits, and automated medical documentation in one place.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-in" style={{ animationDelay: '400ms' }}>
              <Button size="lg" asChild className="bg-gradient-to-r from-primary to-accent text-white shadow-lg transform hover:scale-105 transition-transform">
                <Link href="/dashboard">Get Started</Link>
              </Button>
               <Button size="lg" variant="outline" asChild className="bg-white/50 backdrop-blur-sm">
                <Link href="#">Book Demo</Link>
              </Button>
            </div>
          </div>
        </section>
        
        <section id="highlights" className="py-20 bg-background">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 space-y-24">
                {productHighlights.map((highlight, index) => (
                    <div key={index} className={`grid md:grid-cols-2 gap-12 items-center ${highlight.align === 'right' ? 'md:grid-flow-col-dense' : ''}`}>
                        <div className={`animate-slide-in-up ${highlight.align === 'right' ? 'md:col-start-2' : ''}`}>
                            <h3 className="text-3xl font-bold">{highlight.title}</h3>
                            <p className="text-muted-foreground mt-4 mb-6">{highlight.description}</p>
                        </div>
                        <div className={`animate-slide-in-up ${highlight.align === 'right' ? 'md:col-start-1' : ''}`}>
                            <Image 
                                src={highlight.screenshotUrl} 
                                alt={`${highlight.title} Screenshot`} 
                                data-ai-hint={highlight.aiHint}
                                className="rounded-lg shadow-2xl" 
                                width={600} 
                                height={400} 
                            />
                        </div>
                    </div>
                ))}
            </div>
        </section>

        <section id="features" className="bg-muted py-20">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h3 className="text-3xl font-bold">A New Standard of Care</h3>
              <p className="text-muted-foreground mt-2">
                Discover the features that make HealthCare+ a trusted healthcare partner.
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {features.map((feature, index) => (
                <Card 
                  key={feature.title} 
                  className="text-center bg-background border-border hover:border-primary transition-all duration-300 transform hover:-translate-y-2 hover:shadow-xl animate-slide-in-up"
                  style={{ animationDelay: `${index * 150}ms` }}
                >
                  <CardHeader>
                    <div className="mx-auto bg-primary/10 rounded-full h-16 w-16 flex items-center justify-center">
                      {feature.icon}
                    </div>
                  </CardHeader>
                  <CardContent>
                    <h4 className="text-xl font-semibold mb-2">{feature.title}</h4>
                    <p className="text-muted-foreground">{feature.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>
        
        <section id="testimonials" className="py-20 bg-background">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                 <div className="text-center mb-12">
                    <h3 className="text-3xl font-bold">Trusted by Healthcare Professionals</h3>
                </div>
                 <Carousel
                    opts={{
                        align: "start",
                        loop: true,
                    }}
                    className="w-full"
                    >
                    <CarouselContent>
                        {testimonials.map((testimonial, index) => (
                        <CarouselItem key={index} className="md:basis-1/2 lg:basis-1/3">
                            <div className="p-1 h-full">
                            <Card className="bg-muted/50 flex flex-col justify-between h-full">
                                <CardContent className="p-8 flex-grow">
                                    <p className="italic">"{testimonial.quote}"</p>
                                </CardContent>
                                <CardHeader className="flex-row items-center gap-4">
                                    <Avatar>
                                        <AvatarImage src={testimonial.avatar} data-ai-hint="person portrait" />
                                        <AvatarFallback>{testimonial.name.split(' ').map(n=>n[0]).join('')}</AvatarFallback>
                                    </Avatar>
                                    <div>
                                        <p className="font-semibold">{testimonial.name}</p>
                                        <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                                    </div>
                                </CardHeader>
                            </Card>
                            </div>
                        </CarouselItem>
                        ))}
                    </CarouselContent>
                    <CarouselPrevious />
                    <CarouselNext />
                </Carousel>
            </div>
        </section>

        <section id="cta" className="py-20">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
                <h3 className="text-3xl font-bold">Transform the way you deliver healthcare</h3>
                <div className="mt-8">
                    <Button size="lg" asChild className="bg-gradient-to-r from-primary to-accent text-white shadow-lg transform hover:scale-105 transition-transform">
                        <Link href="/login">Start Free Trial</Link>
                    </Button>
                </div>
            </div>
        </section>

      </main>

      <footer className="bg-muted">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col sm:flex-row justify-between items-center">
          <div className="flex items-center gap-2">
            <Icons.logo className="h-6 w-6 text-primary" />
            <span className="font-semibold">HealthCare+</span>
          </div>
          <div className="flex gap-4 mt-4 sm:mt-0">
            <Link href="#" className="text-sm text-muted-foreground hover:text-primary">About</Link>
            <Link href="#" className="text-sm text-muted-foreground hover:text-primary">Contact</Link>
            <Link href="#" className="text-sm text-muted-foreground hover:text-primary">Privacy Policy</Link>
          </div>
        </div>
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-4 border-t border-border">
          <p className="text-center text-sm text-muted-foreground">&copy; {new Date().getFullYear()} HealthCare+. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
