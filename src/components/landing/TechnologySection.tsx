import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Sun, Snowflake } from 'lucide-react';

export default function TechnologySection() {
  return (
    <section id="technology" className="py-16 md:py-24 bg-secondary">
      <div className="container">
        <div className="text-center mb-12">
          <h2 className="font-headline text-3xl md:text-4xl font-bold">
            Powered by Innovation, Built for the Field
          </h2>
          <p className="mt-4 max-w-3xl mx-auto text-lg text-muted-foreground">
            Our core technologies ensure vaccine integrity even in the most challenging environments.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          <Card className="bg-card text-card-foreground">
            <CardHeader>
              <div className="bg-accent/10 text-accent rounded-lg w-12 h-12 flex items-center justify-center mb-4">
                <Sun className="w-6 h-6" />
              </div>
              <CardTitle className="font-headline text-2xl">Solar Direct Drive (SDD)</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">
                By connecting directly to solar panels, ArogyaX operates independently of unreliable power grids. This green technology provides continuous, reliable cooling using the power of the sun, making it ideal for off-grid and remote locations.
              </p>
            </CardContent>
          </Card>

          <Card className="bg-card text-card-foreground">
            <CardHeader>
              <div className="bg-accent/10 text-accent rounded-lg w-12 h-12 flex items-center justify-center mb-4">
                <Snowflake className="w-6 h-6" />
              </div>
              <CardTitle className="font-headline text-2xl">Phase-Change Material (PCM)</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">
                Our advanced thermal storage solution uses a proprietary Phase-Change Material that acts like a thermal battery. It stores cooling energy, guaranteeing a stable 2-8°C environment for up to 4 days, even without any power input or sunlight.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
