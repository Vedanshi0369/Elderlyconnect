import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowUpRight } from "lucide-react";

const benefits = [
  "Flexible schedule - work when you want",
  "Meaningful work helping seniors",
  "Competitive pay: ₹400-600/hour",
  "Full training and ongoing support",
];

export function BecomeProfessionalSection() {
  return (
    <section className="py-24 md:py-32 bg-primary text-primary-foreground">
      <div className="container mx-auto px-6 lg:px-12">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-primary-foreground/70 mb-4">
              Join Our Team
            </p>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif leading-tight mb-6">
              Become a digital helper
            </h2>
            <p className="text-lg text-primary-foreground/80 leading-relaxed mb-8">
              Make a real difference in seniors&apos; lives while earning competitive pay on your own schedule.
            </p>

            <ul className="space-y-4 mb-10">
              {benefits.map((benefit, index) => (
                <li key={index} className="flex items-center gap-3 text-primary-foreground/90">
                  <div className="w-1.5 h-1.5 bg-primary-foreground rounded-full" />
                  {benefit}
                </li>
              ))}
            </ul>

            <Button
              size="lg"
              variant="secondary"
              className="rounded-full px-8 py-6 group"
              asChild
            >
              <Link href="/apply">
                Apply Now
                <ArrowUpRight className="ml-2 w-5 h-5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </Link>
            </Button>
          </div>

          <div className="relative">
            <div className="aspect-square bg-primary-foreground/10 rounded-full flex items-center justify-center">
              <div className="text-center p-12">
                <p className="text-6xl md:text-7xl font-serif mb-4">₹500</p>
                <p className="text-sm uppercase tracking-widest text-primary-foreground/70">
                  Average Hourly Rate
                </p>
              </div>
            </div>
            <div className="absolute -bottom-8 -right-8 w-32 h-32 border border-primary-foreground/20 rounded-full" />
          </div>
        </div>
      </div>
    </section>
  );
}
