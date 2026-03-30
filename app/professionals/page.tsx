import { Metadata } from "next";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { ProfessionalCard, Professional } from "@/components/professional-card";
import { Search, Filter, Star } from "lucide-react";

export const metadata: Metadata = {
  title: "Our Professionals - Elderly Connect",
  description:
    "Browse our verified tech helpers ready to assist seniors with digital devices and technology.",
};

const professionals: Professional[] = [
  {
    id: "1",
    name: "Priya Sharma",
    photo: "",
    rating: 4.9,
    reviewCount: 127,
    experience: "5 years",
    location: "Mumbai, Maharashtra",
    specialties: ["Smartphones", "Video Calling", "Social Media", "Photos"],
    hourlyRate: 500,
    verified: true,
    bio: "Former IT teacher with a passion for helping seniors stay connected with their families through technology. Patient and thorough in all my sessions.",
  },
  {
    id: "2",
    name: "Rajesh Kumar",
    photo: "",
    rating: 5.0,
    reviewCount: 89,
    experience: "3 years",
    location: "Delhi, NCR",
    specialties: ["Online Banking", "UPI Payments", "Security", "Apps"],
    hourlyRate: 600,
    verified: true,
    bio: "Cybersecurity background with expertise in keeping seniors safe online. I specialize in secure banking, UPI, and fraud prevention education.",
  },
  {
    id: "3",
    name: "Anjali Patel",
    photo: "",
    rating: 4.8,
    reviewCount: 203,
    experience: "7 years",
    location: "Ahmedabad, Gujarat",
    specialties: ["Tablets", "E-readers", "Email", "Shopping"],
    hourlyRate: 450,
    verified: true,
    bio: "Retired librarian who loves introducing seniors to the world of digital books, online shopping, and staying in touch via email.",
  },
  {
    id: "4",
    name: "Vikram Singh",
    photo: "",
    rating: 4.7,
    reviewCount: 156,
    experience: "4 years",
    location: "Bengaluru, Karnataka",
    specialties: ["Smart Home", "Voice Assistants", "TV Streaming", "WiFi"],
    hourlyRate: 650,
    verified: true,
    bio: "Smart home specialist who can help set up voice assistants, streaming services, and connected devices for easier daily living.",
  },
  {
    id: "5",
    name: "Meera Iyer",
    photo: "",
    rating: 4.9,
    reviewCount: 178,
    experience: "6 years",
    location: "Chennai, Tamil Nadu",
    specialties: ["iPhones", "iPads", "FaceTime", "iCloud"],
    hourlyRate: 500,
    verified: true,
    bio: "Apple certified with deep knowledge of iOS devices. I make FaceTime calls with grandchildren and photo sharing simple and fun.",
  },
  {
    id: "6",
    name: "Amit Deshmukh",
    photo: "",
    rating: 4.6,
    reviewCount: 94,
    experience: "2 years",
    location: "Pune, Maharashtra",
    specialties: ["Android", "Google Apps", "WhatsApp", "Zoom"],
    hourlyRate: 450,
    verified: true,
    bio: "Android specialist focused on Google ecosystem and video calling apps. Patient approach with step-by-step written instructions.",
  },
];

export default function ProfessionalsPage() {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Header />

      <main className="flex-1 pt-20">
        {/* Page Header */}
        <section className="bg-primary/5 py-12 md:py-16 border-b border-border">
          <div className="container mx-auto px-6">
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4 text-balance">
              Our Trusted Professionals
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl">
              All our helpers are background-checked, trained, and passionate
              about helping seniors embrace technology.
            </p>
          </div>
        </section>

        {/* Search & Filters */}
        <section className="py-8 bg-card border-b border-border">
          <div className="container mx-auto px-6">
            <div className="flex flex-col md:flex-row gap-4">
              {/* Search Bar */}
              <div className="flex-1 relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-6 h-6 text-muted-foreground" />
                <input
                  type="text"
                  placeholder="Search by name, specialty, or location..."
                  className="w-full pl-14 pr-6 py-4 text-lg rounded-xl border border-input bg-background focus:outline-none focus:ring-2 focus:ring-ring"
                />
              </div>

              {/* Filter Buttons */}
              <div className="flex gap-3 flex-wrap">
                <button className="flex items-center gap-2 px-5 py-4 text-lg rounded-xl border border-input bg-background hover:bg-secondary transition-colors">
                  <Filter className="w-5 h-5" />
                  All Specialties
                </button>
                <button className="flex items-center gap-2 px-5 py-4 text-lg rounded-xl border border-input bg-background hover:bg-secondary transition-colors">
                  <Star className="w-5 h-5" />
                  Top Rated
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Results Count */}
        <section className="py-6 bg-background">
          <div className="container mx-auto px-6">
            <p className="text-lg text-muted-foreground">
              Showing{" "}
              <span className="font-semibold text-foreground">
                {professionals.length} professionals
              </span>{" "}
              in your area
            </p>
          </div>
        </section>

        {/* Professionals Grid */}
        <section className="py-8 pb-16 bg-background">
          <div className="container mx-auto px-6">
            <div className="flex flex-col gap-6">
              {professionals.map((professional) => (
                <ProfessionalCard
                  key={professional.id}
                  professional={professional}
                />
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
