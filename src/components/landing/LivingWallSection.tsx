import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Leaf } from 'lucide-react';

export default function LivingWallSection() {
  const livingWallImage = PlaceHolderImages.find(p => p.id === 'living-wall');
  return (
    <section className="py-16 md:py-24 bg-secondary">
      <div className="container">
        <div className="grid md:grid-cols-2 gap-8 md:gap-16 items-center">
          <div className="md:order-2">
            {livingWallImage && (
              <div className="overflow-hidden rounded-lg shadow-2xl">
                <Image
                  src={livingWallImage.imageUrl}
                  alt={livingWallImage.description}
                  width={800}
                  height={600}
                  className="w-full object-cover"
                  data-ai-hint={livingWallImage.imageHint}
                />
              </div>
            )}
          </div>
          <div className="md:order-1">
            <div className="bg-accent/10 text-accent rounded-lg w-12 h-12 flex items-center justify-center mb-4">
                <Leaf className="w-6 h-6" />
            </div>
            <h2 className="font-headline text-3xl md:text-4xl font-bold">
              More Than Cool. It's Clean.
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
              ArogyaX is designed not just for health, but for a healthier environment. An integrated 'Living Wall' of air-purifying plants actively filters pollutants and improves air quality in its immediate vicinity, making clinics and waiting areas safer for everyone.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
