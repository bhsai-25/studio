import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { PlayCircle } from 'lucide-react';
import Link from 'next/link';

export default function HeroSection() {
  const heroImage = PlaceHolderImages.find(p => p.id === 'hero-video-placeholder');

  return (
    <section id="home" className="relative w-full h-[calc(100vh-3.5rem)] overflow-hidden">
      {heroImage && (
        <Image
          src={heroImage.imageUrl}
          alt={heroImage.description}
          fill
          className="object-cover"
          data-ai-hint={heroImage.imageHint}
          priority
        />
      )}
      <div className="absolute inset-0 bg-black/60" />
      <div className="relative z-10 flex flex-col items-center justify-center h-full text-center text-white px-4">
        <h1 className="font-headline text-4xl md:text-6xl lg:text-7xl font-bold leading-tight tracking-tighter">
          Revolutionizing Vaccine Delivery
        </h1>
        <p className="mt-4 max-w-2xl text-lg md:text-xl text-foreground/80 font-body">
          ArogyaX ensures life-saving vaccines remain effective, from production to patient, with our smart, solar-powered cooling technology.
        </p>
        <div className="mt-8 flex flex-col sm:flex-row gap-4">
          <Button asChild size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground">
            <Link href="#features">Learn More</Link>
          </Button>
          <Button variant="outline" size="lg" className="bg-transparent border-primary text-primary hover:bg-primary hover:text-primary-foreground">
            <PlayCircle className="mr-2 h-5 w-5" />
            Watch Video
          </Button>
        </div>
      </div>
    </section>
  );
}
