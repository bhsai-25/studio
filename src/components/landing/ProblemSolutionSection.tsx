import Image from 'next/image';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { XCircle, CheckCircle } from 'lucide-react';

export default function ProblemSolutionSection() {
  const problemImage = PlaceHolderImages.find(p => p.id === 'problem-broken-chain');
  const solutionImage = PlaceHolderImages.find(p => p.id === 'solution-arogyax-device');

  return (
    <section id="features" className="py-16 md:py-24 bg-background">
      <div className="container">
        <div className="text-center mb-12">
          <h2 className="font-headline text-3xl md:text-4xl font-bold">
            The Cold Chain is Broken. We're Here to Fix It.
          </h2>
          <p className="mt-4 max-w-3xl mx-auto text-lg text-muted-foreground">
            A significant portion of vaccines lose their potency due to failures in the cold chain. ArogyaX provides the solution for last-mile delivery.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 items-start">
          <Card className="bg-card border-destructive/50">
            <CardHeader className="flex-row items-center gap-4">
              <XCircle className="w-8 h-8 text-destructive" />
              <CardTitle className="font-headline text-2xl text-destructive">The Problem</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {problemImage && (
                <div className="overflow-hidden rounded-lg">
                  <Image
                    src={problemImage.imageUrl}
                    alt={problemImage.description}
                    width={600}
                    height={400}
                    className="w-full object-cover"
                    data-ai-hint={problemImage.imageHint}
                  />
                </div>
              )}
              <p className="text-muted-foreground">
                Up to 50% of vaccines are wasted globally every year because of temperature control and logistics issues. This broken cold chain compromises global health initiatives, especially in remote areas with unreliable electricity.
              </p>
            </CardContent>
          </Card>
          
          <Card className="bg-card border-green-500/50">
            <CardHeader className="flex-row items-center gap-4">
              <CheckCircle className="w-8 h-8 text-green-500" />
              <CardTitle className="font-headline text-2xl text-green-500">The ArogyaX Solution</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {solutionImage && (
                <div className="overflow-hidden rounded-lg">
                  <Image
                    src={solutionImage.imageUrl}
                    alt={solutionImage.description}
                    width={600}
                    height={400}
                    className="w-full object-cover"
                    data-ai-hint={solutionImage.imageHint}
                  />
                </div>
              )}
              <p className="text-muted-foreground">
                ArogyaX is a smart, portable refrigeration unit that leverages solar power and advanced materials to maintain a consistent temperature for days. It creates an unbroken, reliable cold chain from the clinic to the patient, no matter the location.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
