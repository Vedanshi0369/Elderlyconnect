import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { BookingFlow } from "@/components/booking-flow";
import { Shield, Clock, Phone } from "lucide-react";

export const metadata = {
  title: "Book Help - Elderly Connect",
  description:
    "Book a trained professional to help you with your digital devices. Simple hourly rates, patient guidance.",
};

export default function BookPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="pt-20">
        {/* Page Header */}
        <section className="bg-card border-b border-border py-12 md:py-16">
          <div className="container mx-auto px-6">
            <div className="text-center max-w-3xl mx-auto">
              <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4 text-balance">
                Book Your In-Home Tech Help
              </h1>
              <p className="text-xl text-muted-foreground">
                A friendly professional will visit you at home and help you with your digital needs.
              </p>
            </div>

            {/* Trust indicators */}
            <div className="flex flex-wrap justify-center gap-8 mt-8">
              <div className="flex items-center gap-2 text-muted-foreground">
                <Shield className="w-6 h-6 text-primary" />
                <span className="text-lg">Background Checked</span>
              </div>
              <div className="flex items-center gap-2 text-muted-foreground">
                <Clock className="w-6 h-6 text-primary" />
                <span className="text-lg">Flexible Scheduling</span>
              </div>
              <div className="flex items-center gap-2 text-muted-foreground">
                <Phone className="w-6 h-6 text-primary" />
                <span className="text-lg">24/7 Support</span>
              </div>
            </div>
          </div>
        </section>

        {/* Booking Flow */}
        <section className="py-12 md:py-16">
          <div className="container mx-auto px-6">
            <BookingFlow />
          </div>
        </section>

        {/* Help Section */}
        <section className="bg-card border-t border-border py-12">
          <div className="container mx-auto px-6 text-center">
            <h2 className="text-2xl font-semibold text-foreground mb-4">
              Need Help Booking?
            </h2>
            <p className="text-xl text-muted-foreground mb-6">
              Call us and we&apos;ll help you book over the phone.
            </p>
            <a
              href="tel:1800-123-4567"
              className="inline-flex items-center gap-3 text-2xl font-bold text-primary hover:text-primary/80 transition-colors"
            >
              <Phone className="w-8 h-8" />
              1800-123-4567
            </a>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
