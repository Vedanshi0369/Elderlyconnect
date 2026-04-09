import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight, ArrowUpRight } from "lucide-react";

export function HeroSection() {
  return (
    <section className="relative min-h-screen bg-background pt-20 overflow-hidden flex flex-col lg:flex-row items-center">
      <div className="container mx-auto px-6 lg:px-12 py-20 lg:w-1/2 flex items-center h-full relative z-10">
        <div className="max-w-2xl text-left">
          {/* Eyebrow */}
          <div className="animate-fadeInDown mb-8 inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-primary/20 bg-primary/10 text-primary text-sm font-bold tracking-widest uppercase shadow-sm">
            <span className="relative flex h-3 w-3 mr-1">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-accent shadow-[0_0_8px_rgba(var(--accent),0.8)]"></span>
            </span>
            Available Worldwide
          </div>

          {/* Main Headline */}
          <h1 className="animate-fadeInUp animation-delay-100 text-5xl sm:text-6xl md:text-7xl lg:text-7xl font-serif text-foreground leading-[1.1] tracking-tight mb-8">
            Helping seniors stay <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-accent to-primary animate-pulse relative inline-block">digitally connected</span>
          </h1>

          {/* Subheadline */}
          <p className="animate-fadeInUp animation-delay-200 text-lg md:text-xl text-muted-foreground leading-relaxed mb-12 font-medium">
            Book trusted, background-verified professionals to help with phones, tablets, apps, and online services. Patient guidance tailored for elders.
          </p>

          {/* CTA Buttons */}
          <div className="animate-fadeInUp animation-delay-300 flex flex-col sm:flex-row gap-4 items-start sm:items-center">
            <Button
              size="lg"
              className="text-base px-8 py-7 rounded-full shadow-xl shadow-primary/20 hover:shadow-2xl hover:scale-105 transition-all duration-300 bg-primary/95 hover:bg-primary"
              asChild
            >
              <Link href="/book">
                Book a Visit
                <ArrowRight className="ml-2 w-5 h-5" />
              </Link>
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="text-base px-8 py-7 rounded-full group hover:bg-primary hover:text-primary-foreground hover:border-transparent transition-all duration-300"
              asChild
            >
              <Link href="/apply">
                Become a Professional
                <ArrowUpRight className="ml-2 w-5 h-5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </Link>
            </Button>
          </div>
        </div>
      </div>
      
      {/* Right Side Image Container */}
      <div className="w-full lg:w-1/2 h-[50vh] lg:h-screen relative overflow-hidden hidden lg:block">
         {/* Decorative Overlay Gradient */}
         <div className="absolute inset-0 bg-gradient-to-r from-background via-background/20 to-transparent z-10" />
         <img 
            src="https://images.unsplash.com/photo-1511895426328-dc8714191300?q=80&w=2000&auto=format&fit=crop" 
            alt="Elderly using technology" 
            className="w-full h-full object-cover object-center animate-image-zoom rounded-l-[4rem] shadow-2xl relative z-0"
          />
      </div>

      {/* Mobile only image */}
      <div className="w-full h-64 lg:hidden relative overflow-hidden px-6 pb-12">
         <img 
            src="https://images.unsplash.com/photo-1511895426328-dc8714191300?q=80&w=2000&auto=format&fit=crop" 
            alt="Elderly using technology" 
            className="w-full h-full object-cover object-center rounded-3xl shadow-xl animate-image-zoom"
          />
      </div>
    </section>
  );
}
