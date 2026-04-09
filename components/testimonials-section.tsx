import { Star } from "lucide-react";

const testimonials = [
  {
    name: "Rohan Sharma",
    location: "Canada",
    text: "My mother can finally video call us in Canada! Priya was so patient with her and explained everything step by step. It brings us so much peace of mind.",
    rating: 5,
  },
  {
    name: "Kavita Gupta",
    location: "USA",
    text: "Since I moved to the USA, my dad felt disconnected. After his helper showed him how to use WhatsApp, we talk every day. It has changed his life completely.",
    rating: 4,
  },
  {
    name: "Arun Patel",
    location: "UK",
    text: "The professional who came was wonderful. She helped my mom in Bangalore set up her new phone so we can share photos. Now my daughter in the UK gets to see her grandmother's daily updates!",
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
              className="border border-border p-8 md:p-10 hover:border-primary/50 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 bg-card rounded-2xl animate-fadeInUp"
              style={{ animationDelay: `${index * 150}ms` }}
            >
              <div className="flex gap-1 mb-6">
                {[...Array(testimonial.rating)].map((_, i) => (
                   <Star
                    key={i}
                    className="w-5 h-5 fill-primary text-primary"
                  />
                ))}
              </div>

              <p className="text-lg text-foreground leading-relaxed mb-8 italic">
                &ldquo;{testimonial.text}&rdquo;
              </p>

              <div className="pt-6 border-t border-border flex items-center justify-between">
                <div>
                  <p className="font-bold text-foreground">
                    {testimonial.name}
                  </p>
                  <p className="text-sm font-medium text-primary">
                    Living in {testimonial.location}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
