import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Star, Clock, MapPin, BadgeCheck, Award } from "lucide-react";

export interface Professional {
  id: string;
  name: string;
  photo: string;
  rating: number;
  reviewCount: number;
  experience: string;
  location: string;
  specialties: string[];
  hourlyRate: number;
  verified: boolean;
  bio: string;
}

interface ProfessionalCardProps {
  professional: Professional;
}

export function ProfessionalCard({ professional }: ProfessionalCardProps) {
  return (
    <div className="bg-card rounded-2xl border border-border p-6 shadow-sm hover:border-primary/50 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 transform cursor-pointer">
      <div className="flex flex-col sm:flex-row gap-6">
        {/* Photo */}
        <div className="flex-shrink-0">
          <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-full bg-primary/10 flex items-center justify-center text-primary text-3xl font-bold border-4 border-primary/20">
            {professional.name.split(" ").map((n) => n[0]).join("")}
          </div>
        </div>

        {/* Info */}
        <div className="flex-1 min-w-0">
          <div className="flex flex-wrap items-center gap-2 mb-2">
            <h3 className="text-xl sm:text-2xl font-bold text-foreground">
              {professional.name}
            </h3>
            {professional.verified && (
              <span className="inline-flex items-center gap-1 bg-primary/10 text-primary px-2 py-1 rounded-full text-sm font-medium">
                <BadgeCheck className="w-4 h-4" />
                Verified
              </span>
            )}
          </div>

          {/* Rating */}
          <div className="flex items-center gap-2 mb-3">
            <div className="flex items-center gap-1">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className={`w-5 h-5 ${
                    i < Math.floor(professional.rating)
                      ? "fill-accent text-accent"
                      : "fill-muted text-muted"
                  }`}
                />
              ))}
            </div>
            <span className="text-lg font-semibold text-foreground">
              {professional.rating.toFixed(1)}
            </span>
            <span className="text-muted-foreground">
              ({professional.reviewCount} reviews)
            </span>
          </div>

          {/* Experience & Location */}
          <div className="flex flex-wrap gap-4 mb-4 text-muted-foreground">
            <div className="flex items-center gap-2">
              <Award className="w-5 h-5 text-primary" />
              <span className="text-lg">{professional.experience} experience</span>
            </div>
            <div className="flex items-center gap-2">
              <MapPin className="w-5 h-5 text-primary" />
              <span className="text-lg">{professional.location}</span>
            </div>
          </div>

          {/* Bio */}
          <p className="text-muted-foreground text-lg leading-relaxed mb-4 line-clamp-2">
            {professional.bio}
          </p>

          {/* Specialties */}
          <div className="flex flex-wrap gap-2 mb-4">
            {professional.specialties.slice(0, 4).map((specialty, index) => (
              <span
                key={index}
                className="bg-secondary text-secondary-foreground px-3 py-1 rounded-full text-sm font-medium"
              >
                {specialty}
              </span>
            ))}
          </div>
        </div>

        {/* Price & Book */}
        <div className="flex flex-row sm:flex-col items-center sm:items-end justify-between sm:justify-center gap-4 pt-4 sm:pt-0 border-t sm:border-t-0 sm:border-l border-border sm:pl-6">
          <div className="text-center sm:text-right">
            <div className="flex items-center gap-1 text-muted-foreground mb-1">
              <Clock className="w-4 h-4" />
              <span className="text-sm">per hour</span>
            </div>
            <p className="text-3xl font-bold text-primary">
              ₹{professional.hourlyRate}
            </p>
          </div>
          <Button
            size="lg"
            className="text-lg px-8 py-6 rounded-xl whitespace-nowrap"
            asChild
          >
            <Link href={`/book?professional=${professional.id}`}>
              Book Now
            </Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
