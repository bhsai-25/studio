export default function StatusIndicatorSection() {
    return (
        <section className="py-16 md:py-24 bg-background">
            <div className="container">
                <div className="text-center mb-12">
                    <h2 className="font-headline text-3xl md:text-4xl font-bold">At-a-Glance Certainty</h2>
                    <p className="mt-4 max-w-3xl mx-auto text-lg text-muted-foreground">
                        The simple, intuitive status light provides immediate peace of mind.
                    </p>
                </div>
                <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-8 text-center">
                    <div className="flex flex-col items-center p-8 border border-green-500/30 rounded-lg bg-green-500/10">
                        <div className="relative w-24 h-24 flex items-center justify-center mb-4">
                            <div className="absolute w-full h-full bg-green-500 rounded-full animate-pulse opacity-75"></div>
                            <div className="w-20 h-20 bg-green-500 rounded-full border-4 border-background"></div>
                        </div>
                        <h3 className="font-headline text-2xl font-semibold text-green-400">Status: Optimal</h3>
                        <p className="mt-2 text-muted-foreground">
                            A steady green light indicates the internal temperature is perfectly maintained within the safe 2-8°C range. Your vaccines are secure.
                        </p>
                    </div>
                    <div className="flex flex-col items-center p-8 border border-destructive/30 rounded-lg bg-destructive/10">
                        <div className="relative w-24 h-24 flex items-center justify-center mb-4">
                            <div className="absolute w-full h-full bg-destructive rounded-full animate-pulse opacity-75"></div>
                            <div className="w-20 h-20 bg-destructive rounded-full border-4 border-background"></div>
                        </div>
                        <h3 className="font-headline text-2xl font-semibold text-accent">Status: Alert</h3>
                        <p className="mt-2 text-muted-foreground">
                            A flashing red light warns of a temperature deviation or system issue. This immediate alert allows for prompt action to protect the contents.
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
}
