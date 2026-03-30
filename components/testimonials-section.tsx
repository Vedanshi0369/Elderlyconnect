import { Star } from "lucide-react";

const testimonials = [
  {
    name: "Margaret Thompson",
    location: "Seattle, WA",
    text: "I can finally video call my grandchildren! David was so patient with me and explained everything step by step. Worth every penny.",
    rating: 5,
  },
  {
    name: "Robert Chen",
    location: "San Francisco, CA",
    text: "After my helper showed me how to use online banking, I no longer need to wait in line at the bank. It has changed my life completely.",
    rating: 5,
  },
  {
    name: "Dorothy Williams",
    location: "Austin, TX",
    text: "The professional who came was wonderful. She helped me set up my new phone and now I can text my family with photos!",
    rating: 5,
  },
];

export function TestimonialsSection() {
  return (
    <section id="testimonials" className="py-24 md:py-32 bg-background">
      <div className="container mx-auto px-6 lg:px-12">
        <div className="text-center mb-20">
          <p className="text-sm uppercase tracking-[0.3em] text-muted-foreground mb-4">
            Testimonials
          </p>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif text-foreground leading-tight max-w-3xl mx-auto">
            What our clients say
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8 lg:gap-12">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="border border-border p-8 md:p-10 hover:border-foreground/20 transition-colors duration-300"
            >
              <div className="flex gap-1 mb-6">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star
                    key={i}
                    className="w-4 h-4 fill-foreground text-foreground"
                  />
                ))}
              </div>

              <p className="text-lg text-foreground leading-relaxed mb-8">
                &ldquo;{testimonial.text}&rdquo;
              </p>

              <div className="pt-6 border-t border-border">
                <p className="font-medium text-foreground">
                  {testimonial.name}
                </p>
                <p className="text-sm text-muted-foreground">
                  {testimonial.location}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
