'use client';

import { useFormState, useFormStatus } from 'react-dom';
import { useEffect } from 'react';
import { submitContactForm } from '@/app/actions';
import { useToast } from '@/hooks/use-toast';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Loader2 } from 'lucide-react';

const initialState = {
  message: null,
  errors: {},
  success: false,
};

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} size="lg" className="w-full bg-accent hover:bg-accent/90 text-accent-foreground">
      {pending ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
      Send Inquiry
    </Button>
  );
}

export default function ContactSection() {
  const [state, formAction] = useFormState(submitContactForm, initialState);
  const { toast } = useToast();

  useEffect(() => {
    if (state.message) {
      if (state.success) {
        toast({
          title: "Success!",
          description: state.message,
        });
      } else {
        toast({
          title: "Error",
          description: state.message,
          variant: 'destructive',
        });
      }
    }
  }, [state, toast]);

  return (
    <section id="contact" className="py-16 md:py-24 bg-background">
      <div className="container">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="font-headline text-3xl md:text-4xl font-bold">
            Join the Future of Healthcare
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Reach out to learn more about how ArogyaX can strengthen your health systems, or to schedule a demonstration.
          </p>
        </div>

        <div className="max-w-xl mx-auto mt-12">
          <form action={formAction} className="space-y-6">
            <div>
              <Label htmlFor="name" className="font-semibold">Full Name</Label>
              <Input id="name" name="name" type="text" placeholder="John Doe" required className="mt-2"/>
              {state.errors?.name && <p className="text-sm font-medium text-destructive mt-1">{state.errors.name[0]}</p>}
            </div>
            <div>
              <Label htmlFor="email" className="font-semibold">Email Address</Label>
              <Input id="email" name="email" type="email" placeholder="john.doe@example.com" required className="mt-2"/>
              {state.errors?.email && <p className="text-sm font-medium text-destructive mt-1">{state.errors.email[0]}</p>}
            </div>
            <div>
              <Label htmlFor="organization" className="font-semibold">Organization (Optional)</Label>
              <Input id="organization" name="organization" type="text" placeholder="Global Health Corp" className="mt-2"/>
               {state.errors?.organization && <p className="text-sm font-medium text-destructive mt-1">{state.errors.organization[0]}</p>}
            </div>
            <div>
              <Label htmlFor="message" className="font-semibold">Message</Label>
              <Textarea id="message" name="message" placeholder="I'm interested in learning more about..." required rows={5} className="mt-2"/>
               {state.errors?.message && <p className="text-sm font-medium text-destructive mt-1">{state.errors.message[0]}</p>}
            </div>
            <SubmitButton />
          </form>
        </div>
      </div>
    </section>
  );
}
