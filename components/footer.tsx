import Link from "next/link";

export function Footer() {
  return (
    <footer className="py-20 bg-background border-t border-border">
      <div className="container mx-auto px-6 lg:px-12">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link href="/" className="text-2xl font-serif text-foreground">
              Elderly Connect
            </Link>
            <p className="mt-4 text-muted-foreground leading-relaxed">
              Helping seniors embrace digital life with patience, expertise, and care.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-xs uppercase tracking-widest text-muted-foreground mb-6">Navigation</h3>
            <ul className="space-y-3">
              <li>
                <Link href="#services" className="text-foreground hover:text-muted-foreground transition-colors">
                  Services
                </Link>
              </li>
              <li>
                <Link href="/professionals" className="text-foreground hover:text-muted-foreground transition-colors">
                  Professionals
                </Link>
              </li>
              <li>
                <Link href="#how-it-works" className="text-foreground hover:text-muted-foreground transition-colors">
                  How It Works
                </Link>
              </li>
              <li>
                <Link href="/apply" className="text-foreground hover:text-muted-foreground transition-colors">
                  Join Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-xs uppercase tracking-widest text-muted-foreground mb-6">Contact</h3>
            <ul className="space-y-3 text-foreground">
              <li>+91 1800 123 4567</li>
              <li>help@elderlyconnect.in</li>
              <li>
                Plot 42, Sector 15<br />
                Mumbai, Maharashtra 400053
              </li>
            </ul>
          </div>

          {/* Hours */}
          <div>
            <h3 className="text-xs uppercase tracking-widest text-muted-foreground mb-6">Hours</h3>
            <ul className="space-y-3 text-foreground">
              <li>
                <span className="text-muted-foreground">Phone:</span><br />
                Mon-Fri: 8am - 8pm
              </li>
              <li>
                <span className="text-muted-foreground">Visits:</span><br />
                7 Days, 8am - 6pm
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-border flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-muted-foreground">
            &copy; 2026 Elderly Connect. All rights reserved.
          </p>
          <div className="flex gap-8">
            <Link href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              Privacy
            </Link>
            <Link href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              Terms
            </Link>
            <Link href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              Accessibility
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
