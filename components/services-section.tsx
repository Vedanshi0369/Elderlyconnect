import { Smartphone, CreditCard, MessageCircle, Video, ShoppingCart, Settings } from "lucide-react";

const services = [
  {
    icon: Smartphone,
    number: "01",
    title: "Phone & Tablet Setup",
    description: "Navigate your device, manage apps, and customize settings for easier daily use.",
  },
  {
    icon: CreditCard,
    number: "02",
    title: "Online Banking",
    description: "Safe guidance for banking apps, bill payments, and secure transactions.",
  },
  {
    icon: Video,
    number: "03",
    title: "Video Calling",
    description: "Connect face-to-face with family through FaceTime, Zoom, or WhatsApp.",
  },
  {
    icon: MessageCircle,
    number: "04",
    title: "Messaging & Email",
    description: "Stay in touch through texts, emails, and social platforms with confidence.",
  },
  {
    icon: ShoppingCart,
    number: "05",
    title: "Online Shopping",
    description: "Order groceries, medications, and essentials delivered to your door.",
  },
  {
    icon: Settings,
    number: "06",
    title: "Troubleshooting",
    description: "Fix common issues, update software, and keep your devices running smoothly.",
  },
];

export function ServicesSection() {
  return (
    <section id="services" className="py-24 md:py-32 bg-background">
      <div className="container mx-auto px-6 lg:px-12">
        <div className="grid lg:grid-cols-2 gap-16 items-start mb-20">
          <div className="animate-fadeInDown">
            <p className="text-sm uppercase tracking-[0.3em] text-muted-foreground mb-4">
              Our Services
            </p>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif text-foreground leading-tight">
              Expert help with all your digital needs
            </h2>
          </div>
          <div className="lg:pt-8 animate-fadeInUp animation-delay-200">
            <p className="text-lg text-muted-foreground leading-relaxed">
              Our trained professionals provide patient, in-home assistance with any digital task. Simple hourly rates, no hidden fees, and always at your own pace.
            </p>
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-px bg-border">
          {services.map((service, index) => (
            <div
              key={service.number}
              className="bg-background p-8 md:p-10 group hover:bg-secondary transition-all duration-500 animate-fadeInUp"
              style={{ animationDelay: `${index * 150}ms` }}
            >
              <div className="flex items-start justify-between mb-8 transition-transform duration-500 group-hover:-translate-y-2">
                <service.icon className="w-8 h-8 text-foreground group-hover:text-primary transition-colors duration-300" strokeWidth={1.5} />
                <span className="text-sm text-muted-foreground font-mono group-hover:text-primary transition-colors duration-300">{service.number}</span>
              </div>
              <h3 className="text-2xl font-serif text-foreground mb-4 transition-transform duration-500 group-hover:translate-x-2">
                {service.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed transition-opacity duration-300 group-hover:opacity-90">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
