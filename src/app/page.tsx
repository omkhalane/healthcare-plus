
'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { ShieldCheck, BotMessageSquare, Users, Hospital, Video } from 'lucide-react';
import { Icons } from '@/components/icons';
import Image from 'next/image';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import Autoplay from "embla-carousel-autoplay"

const features = [
  {
    icon: <ShieldCheck className="h-8 w-8 text-primary" />,
    title: 'Real-time clinical decision support',
    description: 'Enhance patient safety with AI-driven alerts.',
  },
  {
    icon: <BotMessageSquare className="h-8 w-8 text-primary" />,
    title: 'AI-powered documentation',
    description: 'Automate note-taking and coding.',
  },
  {
    icon: <Users className="h-8 w-8 text-primary" />,
    title: 'Secure patient data management',
    description: 'Ensure patient data is always safe.',
  },
  {
    icon: <Video className="h-8 w-8 text-primary" />,
    title: 'Integrated virtual visits',
    description: 'Connect with patients anywhere, anytime.',
  },
  {
    icon: <Hospital className="h-8 w-8 text-primary" />,
    title: 'Scalable for hospitals & clinics',
    description: 'A flexible platform that grows with you.',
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
        quote: "The user interface is incredibly intuitive. Managing appointments and records has never been simpler for our entire team.",
        name: "David L.",
        role: "Clinic Administrator",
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
          <div className="absolute inset-0 z-0 bg-gradient-to-br from-blue-50/50 via-purple-50/50 to-white"></div>
          <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-32">
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div className="text-left animate-fade-in">
                  <h2 className="text-4xl md:text-6xl font-extrabold tracking-tight text-foreground">
                    AI-Powered Healthcare Platform
                  </h2>
                  <p className="mt-6 max-w-xl text-lg text-muted-foreground">
                    Empowering clinicians with cutting-edge AI to streamline workflows, enhance decision-making, and deliver superior patient outcomes.
                  </p>
                  <div className="mt-8">
                    <Button size="lg" asChild className="relative overflow-hidden group bg-black text-white hover:bg-black/90 p-[2px]">
                       <Link href="/login">
                        <span className="absolute inset-[-1000%] animate-[running-border_3s_linear_infinite] bg-[conic-gradient(from_90deg_at_50%_50%,#E2CBFF_0%,#393BB2_50%,#E2CBFF_100%)]"></span>
                        <div className="inline-flex h-full w-full cursor-pointer items-center justify-center rounded-md bg-black px-3 py-1 text-sm font-medium text-white backdrop-blur-3xl">
                        Get Started
                        </div>
                      </Link>
                    </Button>
                  </div>
              </div>
              <div className="relative animate-fade-in-up inline-block" style={{ animationDelay: '500ms' }}>
                 <div className="absolute inset-[-4px] bg-gradient-to-r from-purple-500 via-blue-500 to-green-500 rounded-2xl blur-xl opacity-75 animate-gradient-xy"></div>
                 <div className="relative z-10 p-1">
                      <Image 
                          src="https://picsum.photos/seed/1/600/400"
                          alt="AI Healthcare Platform"
                          data-ai-hint="dashboard analytics"
                          width={600}
                          height={400}
                          className="rounded-2xl shadow-2xl"
                      />
                 </div>
              </div>
            </div>
          </div>
        </section>
        
        <section id="highlights" className="py-20 bg-[#020817] text-white">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 space-y-24">
                <div className="grid md:grid-cols-2 gap-12 items-center">
                    <div className="animate-slide-in-up">
                        <h3 className="text-3xl font-bold">AI Clinical Decision Support</h3>
                        <p className="text-muted-foreground mt-4 mb-6">Leverage AI to get real-time alerts on potential drug interactions and guideline discrepancies, enhancing patient safety.</p>
                    </div>
                    <div className="animate-slide-in-up">
                        <Image 
                            src="https://picsum.photos/seed/2/500/281"
                            alt="AI Clinical Decision Support Screenshot" 
                            data-ai-hint="medical chart analytics"
                            className="rounded-lg shadow-2xl" 
                            width={500} 
                            height={281} 
                        />
                    </div>
                </div>

                <div className="text-center">
                     <h3 className="text-3xl font-bold">Unmatched Productivity</h3>
                     <p className="text-muted-foreground mt-4 max-w-2xl mx-auto">Our platform streamlines workflows, reduces administrative tasks, and allows clinicians to focus on what matters most: patient care.</p>
                     <div className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-4">
                        <Image  src="https://picsum.photos/seed/6/1200/800" alt="Productivity 3" data-ai-hint="calendar schedule" width={1200} height={800} className="rounded-lg shadow-lg col-span-2 md:mt-20"/>
                        <Image  src="https://picsum.photos/seed/3/1200/800" alt="Productivity 1" data-ai-hint="dashboard analytics" width={1200} height={800} className="rounded-lg shadow-lg col-span-2 "/>
                        <Image  src="https://picsum.photos/seed/4/1200/800" alt="Productivity 4" data-ai-hint="calendar schedule" width={1200} height={800} className="rounded-lg shadow-lg col-span-2 md:-mt-20"/>
                        <Image  src="https://picsum.photos/seed/5/1200/300" alt="Productivity 2" data-ai-hint="medical chart" width={1200} height={300} className="rounded-lg shadow-lg col-span-2 "/>
                     </div>
                </div>
                 <div className="grid md:grid-cols-2 gap-12 items-center">
                    <div className="animate-slide-in-up order-last md:order-first">
                        <h3 className="text-3xl font-bold">AI-Symptom Checker</h3>
                        <p className="text-muted-foreground mt-4 mb-6">Empower patients with an intelligent tool to check their symptoms and get guidance on the appropriate next steps for care.</p>
                    </div>
                    <div className="animate-slide-in-up order-first md:order-last">
                        <Image 
                            src="https://picsum.photos/seed/7/550/310"
                            alt="AI Symptom Checker Screenshot" 
                            data-ai-hint="leaf water drop"
                            className="rounded-lg shadow-2xl" 
                            width={550} 
                            height={310} 
                        />
                    </div>
                </div>
            </div>
        </section>

        <section id="collaboration" className="py-20 bg-background">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h3 className="text-3xl font-bold">Work together, like you're in the same room</h3>
              <p className="text-muted-foreground mt-2 max-w-2xl mx-auto">
                Our platform is designed to streamline workflows and improve health outcomes for everyone involved.
              </p>
            </div>
            <div className="flex justify-center">
              <div className="relative rounded-2xl shadow-2xl animate-slide-in-up inline-block">
                 <div className="absolute inset-0 bg-gradient-to-r from-purple-500 to-orange-500 rounded-2xl opacity-75 blur-2xl animate-pulse"></div>
                 <div className="relative z-10 p-1 bg-black rounded-2xl">
                      <Image 
                         src="https://picsum.photos/seed/8/900/450"
                          alt="Dark mode dashboard screenshot"
                          data-ai-hint="dashboard dark mode"
                          width={900}
                          height={450}
                          className="rounded-xl"
                      />
                 </div>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12 text-center">
                <div className="animate-slide-in-up" style={{ animationDelay: '100ms' }}>
                    <ShieldCheck className="h-10 w-10 text-primary mx-auto mb-4" />
                    <h4 className="font-semibold text-lg">For Patients and Providers</h4>
                    <p className="text-muted-foreground text-sm">Manage your health journey with easy access to records, appointments, and AI-driven insights.</p>
                </div>
                <div className="animate-slide-in-up" style={{ animationDelay: '200ms' }}>
                    <BotMessageSquare className="h-10 w-10 text-primary mx-auto mb-4" />
                    <h4 className="font-semibold text-lg">Assist Clinicians</h4>
                    <p className="text-muted-foreground text-sm">Reduce administrative burden with AI-assisted notes, decision support, and automated workflows.</p>
                </div>
                 <div className="animate-slide-in-up" style={{ animationDelay: '300ms' }}>
                    <Users className="h-10 w-10 text-primary mx-auto mb-4" />
                    <h4 className="font-semibold text-lg">Coordinate Care Teams</h4>
                    <p className="text-muted-foreground text-sm">Enable seamless collaboration between PCPs, specialists, and nurses with shared care plans.</p>
                </div>
            </div>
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

        <section id="testimonials" className="py-20 bg-muted">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                 <div className="text-center mb-12">
                    <h3 className="text-3xl font-bold">Trusted by Healthcare Professionals</h3>
                </div>
                 <Carousel
                    opts={{
                        align: "start",
                        loop: true,
                    }}
                    plugins={[
                        Autoplay({
                          delay: 3000,
                          stopOnInteraction: false,
                        }),
                      ]}
                    className="w-full"
                    >
                    <CarouselContent>
                        {testimonials.map((testimonial, index) => (
                        <CarouselItem key={index} className="md:basis-1/2 lg:basis-1/3">
                            <div className="p-1 h-full">
                            <Card className="flex flex-col justify-between h-full bg-black text-white border-primary/20">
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
                                        <p className="text-sm text-white/70">{testimonial.role}</p>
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
                <h3 className="text-3xl font-bold">If you’re looking for a new workflow, let’s talk.</h3>
                <div className="mt-8">
                    <Button size="lg" asChild className="bg-gradient-to-r from-primary to-accent text-white shadow-lg transform hover:scale-105 transition-transform animate-button-glow">
                        <Link href="/login">Get Started</Link>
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
