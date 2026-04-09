import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

const steps = [
  {
    number: "01",
    title: "Book Online or Call",
    description: "Choose a time that works for you through our simple booking form or call our friendly team.",
  },
  {
    number: "02",
    title: "Get Matched",
    description: "We pair you with a vetted professional based on your needs, location, and preferences.",
  },
  {
    number: "03",
    title: "In-Home Visit",
    description: "Your professional arrives at your doorstep with patience, expertise, and a smile.",
  },
  {
    number: "04",
    title: "Learn at Your Pace",
    description: "Get hands-on guidance tailored to you. Pay only for the time you need.",
  },
];

export function HowItWorksSection() {
  return (
    <section id="how-it-works" className="py-24 md:py-32 bg-secondary">
      <div className="container mx-auto px-6 lg:px-12">
        <div className="text-center mb-20">
          <p className="text-sm uppercase tracking-[0.3em] text-muted-foreground mb-4">
            The Process
          </p>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif text-foreground leading-tight max-w-3xl mx-auto">
            Getting help is simple
          </h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 mb-16">
          {steps.map((step, index) => (
            <div key={index} className="relative animate-fadeInUp" style={{ animationDelay: `${index * 150}ms` }}>
              {/* Connector Line */}
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-6 left-[calc(100%+1rem)] w-[calc(100%-2rem)] h-px bg-border" />
              )}

              <div className="mb-6">
                <span className="text-6xl md:text-7xl font-serif text-foreground/10">
                  {step.number}
                </span>
              </div>

              <h3 className="text-xl font-serif text-foreground mb-3">
                {step.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                {step.description}
              </p>
            </div>
          ))}
        </div>

        <div className="text-center">
          <Button size="lg" className="rounded-full px-8 py-6" asChild>
            <Link href="/book">
              Start Booking
              <ArrowRight className="ml-2 w-5 h-5" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
