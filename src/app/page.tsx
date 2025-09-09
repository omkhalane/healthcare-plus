import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { CheckCircle, HeartPulse, Stethoscope, Video } from 'lucide-react';
import { Icons } from '@/components/icons';
import Image from 'next/image';

const features = [
  {
    icon: <Stethoscope className="h-8 w-8 text-primary" />,
    title: 'AI Symptom Checker',
    description: 'Get instant guidance on your symptoms and understand the urgency with our intelligent triage tool.',
  },
  {
    icon: <Video className="h-8 w-8 text-primary" />,
    title: 'Virtual Visits',
    description: 'Connect with healthcare professionals from the comfort of your home through secure video consultations.',
  },
  {
    icon: <HeartPulse className="h-8 w-8 text-primary" />,
    title: 'Personalized Care',
    description: 'Access your health records, manage medications, and follow personalized care plans effortlessly.',
  },
];

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50">
      <header className="container mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
        <div className="flex items-center gap-2">
           <Icons.logo className="h-8 w-8 text-primary" />
          <h1 className="text-2xl font-bold text-primary">HealthCare+</h1>
        </div>
        <Button asChild>
          <Link href="/login">Login</Link>
        </Button>
      </header>

      <main className="flex-grow">
        <section className="container mx-auto px-4 sm:px-6 lg:px-8 text-center py-20 md:py-32">
          <h2 className="text-4xl md:text-6xl font-extrabold tracking-tight text-foreground animate-fade-in">
            Intelligent Healthcare,
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent animate-fade-in" style={{ animationDelay: '200ms' }}>Centered Around You</span>
          </h2>
          <p className="mt-6 max-w-2xl mx-auto text-lg text-muted-foreground animate-fade-in" style={{ animationDelay: '400ms' }}>
            HealthCare+ combines AI-powered assistance with comprehensive care tools to empower patients and support clinicians.
          </p>
          <div className="mt-8 animate-fade-in" style={{ animationDelay: '600ms' }}>
            <Button size="lg" asChild className="bg-gradient-to-r from-primary to-accent text-white shadow-lg transform hover:scale-105 transition-transform">
              <Link href="/dashboard">Get Started</Link>
            </Button>
          </div>
        </section>

        <section id="features" className="bg-transparent py-20">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h3 className="text-3xl font-bold">A New Standard of Care</h3>
              <p className="text-muted-foreground mt-2">
                Discover the features that make HealthCare+ a trusted healthcare partner.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {features.map((feature, index) => (
                <Card 
                  key={feature.title} 
                  className="text-center bg-white/60 backdrop-blur-sm border-border hover:border-primary transition-all duration-300 transform hover:-translate-y-2 hover:shadow-2xl animate-slide-in-up"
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

        <section className="container mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <Image src="https://picsum.photos/600/400" alt="Doctor consulting patient online" data-ai-hint="telehealth online" className="rounded-lg shadow-2xl" width={600} height={400} />
            </div>
            <div>
              <h3 className="text-3xl font-bold">For Patients and Providers</h3>
              <p className="text-muted-foreground mt-4 mb-6">
                Our platform is designed to streamline workflows and improve health outcomes for everyone involved.
              </p>
              <ul className="space-y-4">
                <li className="flex items-start">
                  <CheckCircle className="h-6 w-6 text-accent mr-3 mt-1 flex-shrink-0" />
                  <div>
                    <h4 className="font-semibold">Empower Patients</h4>
                    <p className="text-muted-foreground">Manage your health journey with easy access to records, appointments, and AI-driven insights.</p>
                  </div>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="h-6 w-6 text-accent mr-3 mt-1 flex-shrink-0" />
                  <div>
                    <h4 className="font-semibold">Assist Clinicians</h4>
                    <p className="text-muted-foreground">Reduce administrative burden with AI-assisted notes, decision support, and automated workflows.</p>
                  </div>
                </li>
                 <li className="flex items-start">
                  <CheckCircle className="h-6 w-6 text-accent mr-3 mt-1 flex-shrink-0" />
                  <div>
                    <h4 className="font-semibold">Coordinate Care Teams</h4>
                    <p className="text-muted-foreground">Enable seamless collaboration between PCPs, specialists, and nurses with shared care plans.</p>
                  </div>
                </li>
              </ul>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-transparent py-6">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} HealthCare+. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
