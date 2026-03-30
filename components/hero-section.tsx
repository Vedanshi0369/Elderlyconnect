import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight, ArrowUpRight } from "lucide-react";

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center bg-background pt-20">
      <div className="container mx-auto px-6 lg:px-12 py-20">
        <div className="max-w-5xl mx-auto text-center">
          {/* Eyebrow */}
          <p className="text-sm uppercase tracking-[0.3em] text-muted-foreground mb-8">
            Digital Assistance for Seniors
          </p>

          {/* Main Headline */}
          <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-serif text-foreground leading-[0.95] tracking-tight mb-8 text-balance">
            Helping seniors stay digitally connected
          </h1>

          {/* Subheadline */}
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed mb-12">
            Book trained professionals who visit your home to help with phones, tablets, apps, and online services. Patient guidance at simple hourly rates.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button
              size="lg"
              className="text-base px-8 py-6 rounded-full"
              asChild
            >
              <Link href="/book">
                Book a Visit
                <ArrowRight className="ml-2 w-5 h-5" />
              </Link>
            </Button>
            <Button
              size="lg"
              variant="ghost"
              className="text-base px-8 py-6 rounded-full group"
              asChild
            >
              <Link href="/apply">
                Become a Professional
                <ArrowUpRight className="ml-2 w-5 h-5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </Link>
            </Button>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
          <span className="text-xs uppercase tracking-widest text-muted-foreground">Scroll</span>
          <div className="w-px h-12 bg-border" />
        </div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute top-1/4 left-12 w-24 h-24 border border-border rounded-full opacity-20 hidden lg:block" />
      <div className="absolute bottom-1/4 right-12 w-16 h-16 border border-border rounded-full opacity-20 hidden lg:block" />
    </section>
  );
}
