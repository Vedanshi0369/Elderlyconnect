"use client";

import { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  User,
  Mail,
  Phone,
  MapPin,
  Clock,
  CheckCircle,
  ArrowRight,
  Briefcase,
  GraduationCap,
  Heart,
  Shield,
  ArrowLeft,
} from "lucide-react";
import { cn } from "@/lib/utils";

const skillOptions = [
  { id: "smartphones", label: "Smartphones & Tablets" },
  { id: "video-calling", label: "Video Calling (Zoom, FaceTime)" },
  { id: "online-banking", label: "Online Banking & Payments" },
  { id: "email", label: "Email & Messaging" },
  { id: "social-media", label: "Social Media" },
  { id: "online-shopping", label: "Online Shopping" },
  { id: "troubleshooting", label: "Device Troubleshooting" },
  { id: "smart-home", label: "Smart Home Devices" },
  { id: "photo-management", label: "Photos & Cloud Storage" },
  { id: "streaming", label: "Streaming Services (Netflix, etc.)" },
];

const experienceOptions = [
  { value: "none", label: "No prior experience" },
  { value: "1-2", label: "1-2 years" },
  { value: "3-5", label: "3-5 years" },
  { value: "5+", label: "5+ years" },
];

const dayOptions = [
  { id: "monday", label: "Monday" },
  { id: "tuesday", label: "Tuesday" },
  { id: "wednesday", label: "Wednesday" },
  { id: "thursday", label: "Thursday" },
  { id: "friday", label: "Friday" },
  { id: "saturday", label: "Saturday" },
  { id: "sunday", label: "Sunday" },
];

const timePreferences = [
  { id: "morning", label: "Morning (9AM - 12PM)" },
  { id: "afternoon", label: "Afternoon (12PM - 5PM)" },
  { id: "evening", label: "Evening (5PM - 8PM)" },
];

const benefits = [
  {
    icon: Clock,
    title: "Flexible Schedule",
    description: "Work when it suits you",
  },
  {
    icon: Heart,
    title: "Meaningful Work",
    description: "Help seniors stay connected",
  },
  {
    icon: Briefcase,
    title: "Competitive Pay",
    description: "₹200-350 per hour",
  },
  {
    icon: Shield,
    title: "Full Support",
    description: "Training & resources provided",
  },
];

export default function ApplyPage() {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    city: "",
    zipCode: "",
    experience: "",
    experienceDescription: "",
    whyJoin: "",
  });

  const [selectedSkills, setSelectedSkills] = useState<string[]>([]);
  const [selectedDays, setSelectedDays] = useState<string[]>([]);
  const [selectedTimes, setSelectedTimes] = useState<string[]>([]);
  const [agreedToTerms, setAgreedToTerms] = useState(false);
  const [agreedToBackground, setAgreedToBackground] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const toggleSkill = (skillId: string) => {
    setSelectedSkills((prev) =>
      prev.includes(skillId)
        ? prev.filter((s) => s !== skillId)
        : [...prev, skillId]
    );
  };

  const toggleDay = (dayId: string) => {
    setSelectedDays((prev) =>
      prev.includes(dayId) ? prev.filter((d) => d !== dayId) : [...prev, dayId]
    );
  };

  const toggleTime = (timeId: string) => {
    setSelectedTimes((prev) =>
      prev.includes(timeId)
        ? prev.filter((t) => t !== timeId)
        : [...prev, timeId]
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const isFormValid =
    formData.firstName &&
    formData.lastName &&
    formData.email &&
    formData.phone &&
    formData.city &&
    formData.experience &&
    selectedSkills.length > 0 &&
    selectedDays.length > 0 &&
    selectedTimes.length > 0 &&
    agreedToTerms &&
    agreedToBackground;

  if (submitted) {
    return (
      <div className="min-h-screen bg-background">
        {/* Header */}
        <header className="bg-card border-b border-border">
          <div className="container mx-auto px-6 py-4">
            <Link href="/" className="flex items-center gap-3">
              <div className="w-12 h-12 bg-primary rounded-xl flex items-center justify-center">
                <Heart className="w-7 h-7 text-primary-foreground" />
              </div>
              <span className="text-2xl font-bold text-foreground">
                Elderly Connect
              </span>
            </Link>
          </div>
        </header>

        <main className="container mx-auto px-6 py-16">
          <div className="max-w-2xl mx-auto text-center">
            <div className="w-24 h-24 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-8">
              <CheckCircle className="w-14 h-14 text-primary" />
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
              Application Submitted!
            </h1>
            <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
              Thank you for applying to join Elderly Connect. We&apos;ll review
              your application and get back to you within 2-3 business days.
            </p>
            <div className="bg-card rounded-2xl border border-border p-8 mb-8">
              <h2 className="text-2xl font-bold text-foreground mb-4">
                What happens next?
              </h2>
              <ol className="text-left space-y-4">
                <li className="flex items-start gap-4">
                  <span className="w-8 h-8 bg-primary text-primary-foreground rounded-full flex items-center justify-center font-bold flex-shrink-0">
                    1
                  </span>
                  <span className="text-lg text-foreground">
                    Our team will review your application
                  </span>
                </li>
                <li className="flex items-start gap-4">
                  <span className="w-8 h-8 bg-primary text-primary-foreground rounded-full flex items-center justify-center font-bold flex-shrink-0">
                    2
                  </span>
                  <span className="text-lg text-foreground">
                    You&apos;ll receive an email to schedule an interview
                  </span>
                </li>
                <li className="flex items-start gap-4">
                  <span className="w-8 h-8 bg-primary text-primary-foreground rounded-full flex items-center justify-center font-bold flex-shrink-0">
                    3
                  </span>
                  <span className="text-lg text-foreground">
                    Complete background check and training
                  </span>
                </li>
                <li className="flex items-start gap-4">
                  <span className="w-8 h-8 bg-primary text-primary-foreground rounded-full flex items-center justify-center font-bold flex-shrink-0">
                    4
                  </span>
                  <span className="text-lg text-foreground">
                    Start helping seniors in your community!
                  </span>
                </li>
              </ol>
            </div>
            <Button size="lg" className="text-xl px-10 py-7 rounded-xl" asChild>
              <Link href="/">
                <ArrowLeft className="mr-2 w-6 h-6" />
                Return to Homepage
              </Link>
            </Button>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-card border-b border-border sticky top-0 z-50">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <Link href="/" className="flex items-center gap-3">
              <div className="w-12 h-12 bg-primary rounded-xl flex items-center justify-center">
                <Heart className="w-7 h-7 text-primary-foreground" />
              </div>
              <span className="text-2xl font-bold text-foreground">
                Elderly Connect
              </span>
            </Link>
            <Link
              href="/"
              className="text-lg text-muted-foreground hover:text-foreground transition-colors flex items-center gap-2"
            >
              <ArrowLeft className="w-5 h-5" />
              Back to Home
            </Link>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-6 py-12">
        {/* Hero Section */}
        <div className="max-w-4xl mx-auto text-center mb-12">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6 text-balance">
            Join Our Team of Helpers
          </h1>
          <p className="text-xl md:text-2xl text-muted-foreground leading-relaxed max-w-2xl mx-auto">
            Make a real difference in seniors&apos; lives while earning
            competitive pay with flexible hours
          </p>
        </div>

        {/* Benefits */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto mb-16">
          {benefits.map((benefit, index) => (
            <div
              key={index}
              className="bg-card rounded-2xl border border-border p-6 text-center"
            >
              <div className="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center mx-auto mb-4">
                <benefit.icon className="w-7 h-7 text-primary" />
              </div>
              <h3 className="text-lg font-bold text-foreground mb-1">
                {benefit.title}
              </h3>
              <p className="text-muted-foreground">{benefit.description}</p>
            </div>
          ))}
        </div>

        {/* Application Form */}
        <form onSubmit={handleSubmit} className="max-w-3xl mx-auto space-y-8">
          {/* Personal Information */}
          <div className="bg-card rounded-2xl border border-border p-6 lg:p-8">
            <h2 className="text-2xl font-bold text-foreground mb-6 flex items-center gap-3">
              <User className="w-7 h-7 text-primary" />
              Personal Information
            </h2>

            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-lg font-medium text-foreground mb-2">
                  First Name <span className="text-destructive">*</span>
                </label>
                <input
                  type="text"
                  value={formData.firstName}
                  onChange={(e) =>
                    setFormData({ ...formData, firstName: e.target.value })
                  }
                  className="w-full px-5 py-4 text-lg rounded-xl border-2 border-border bg-background text-foreground focus:border-primary focus:outline-none transition-colors"
                  placeholder="Enter your first name"
                  required
                />
              </div>
              <div>
                <label className="block text-lg font-medium text-foreground mb-2">
                  Last Name <span className="text-destructive">*</span>
                </label>
                <input
                  type="text"
                  value={formData.lastName}
                  onChange={(e) =>
                    setFormData({ ...formData, lastName: e.target.value })
                  }
                  className="w-full px-5 py-4 text-lg rounded-xl border-2 border-border bg-background text-foreground focus:border-primary focus:outline-none transition-colors"
                  placeholder="Enter your last name"
                  required
                />
              </div>
              <div>
                <label className="block text-lg font-medium text-foreground mb-2">
                  <Mail className="w-5 h-5 inline mr-2 text-primary" />
                  Email <span className="text-destructive">*</span>
                </label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) =>
                    setFormData({ ...formData, email: e.target.value })
                  }
                  className="w-full px-5 py-4 text-lg rounded-xl border-2 border-border bg-background text-foreground focus:border-primary focus:outline-none transition-colors"
                  placeholder="your@email.com"
                  required
                />
              </div>
              <div>
                <label className="block text-lg font-medium text-foreground mb-2">
                  <Phone className="w-5 h-5 inline mr-2 text-primary" />
                  Phone <span className="text-destructive">*</span>
                </label>
                <input
                  type="tel"
                  value={formData.phone}
                  onChange={(e) =>
                    setFormData({ ...formData, phone: e.target.value })
                  }
                  className="w-full px-5 py-4 text-lg rounded-xl border-2 border-border bg-background text-foreground focus:border-primary focus:outline-none transition-colors"
                  placeholder="(555) 123-4567"
                  required
                />
              </div>
              <div>
                <label className="block text-lg font-medium text-foreground mb-2">
                  <MapPin className="w-5 h-5 inline mr-2 text-primary" />
                  City <span className="text-destructive">*</span>
                </label>
                <input
                  type="text"
                  value={formData.city}
                  onChange={(e) =>
                    setFormData({ ...formData, city: e.target.value })
                  }
                  className="w-full px-5 py-4 text-lg rounded-xl border-2 border-border bg-background text-foreground focus:border-primary focus:outline-none transition-colors"
                  placeholder="Your city"
                  required
                />
              </div>
              <div>
                <label className="block text-lg font-medium text-foreground mb-2">
                  ZIP Code
                </label>
                <input
                  type="text"
                  value={formData.zipCode}
                  onChange={(e) =>
                    setFormData({ ...formData, zipCode: e.target.value })
                  }
                  className="w-full px-5 py-4 text-lg rounded-xl border-2 border-border bg-background text-foreground focus:border-primary focus:outline-none transition-colors"
                  placeholder="12345"
                />
              </div>
            </div>
          </div>

          {/* Skills */}
          <div className="bg-card rounded-2xl border border-border p-6 lg:p-8">
            <h2 className="text-2xl font-bold text-foreground mb-2 flex items-center gap-3">
              <GraduationCap className="w-7 h-7 text-primary" />
              Skills <span className="text-destructive">*</span>
            </h2>
            <p className="text-lg text-muted-foreground mb-6">
              Select all the areas where you can help seniors (choose at least
              one)
            </p>

            <div className="flex flex-wrap gap-3">
              {skillOptions.map((skill) => (
                <button
                  key={skill.id}
                  type="button"
                  onClick={() => toggleSkill(skill.id)}
                  className={cn(
                    "px-5 py-3 rounded-xl text-lg font-medium border-2 transition-all",
                    selectedSkills.includes(skill.id)
                      ? "bg-primary text-primary-foreground border-primary"
                      : "bg-background text-foreground border-border hover:border-primary/50"
                  )}
                >
                  {selectedSkills.includes(skill.id) && (
                    <CheckCircle className="w-5 h-5 inline mr-2" />
                  )}
                  {skill.label}
                </button>
              ))}
            </div>
          </div>

          {/* Experience */}
          <div className="bg-card rounded-2xl border border-border p-6 lg:p-8">
            <h2 className="text-2xl font-bold text-foreground mb-2 flex items-center gap-3">
              <Briefcase className="w-7 h-7 text-primary" />
              Experience <span className="text-destructive">*</span>
            </h2>
            <p className="text-lg text-muted-foreground mb-6">
              Tell us about your experience helping others with technology
            </p>

            <div className="space-y-6">
              <div>
                <label className="block text-lg font-medium text-foreground mb-3">
                  Years of relevant experience
                </label>
                <div className="flex flex-wrap gap-3">
                  {experienceOptions.map((option) => (
                    <button
                      key={option.value}
                      type="button"
                      onClick={() =>
                        setFormData({ ...formData, experience: option.value })
                      }
                      className={cn(
                        "px-6 py-4 rounded-xl text-lg font-medium border-2 transition-all",
                        formData.experience === option.value
                          ? "bg-primary text-primary-foreground border-primary"
                          : "bg-background text-foreground border-border hover:border-primary/50"
                      )}
                    >
                      {option.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-lg font-medium text-foreground mb-2">
                  Describe your experience (optional)
                </label>
                <textarea
                  value={formData.experienceDescription}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      experienceDescription: e.target.value,
                    })
                  }
                  rows={4}
                  className="w-full px-5 py-4 text-lg rounded-xl border-2 border-border bg-background text-foreground focus:border-primary focus:outline-none transition-colors resize-none"
                  placeholder="Share any relevant experience you have helping others with technology, teaching, or caregiving..."
                />
              </div>

              <div>
                <label className="block text-lg font-medium text-foreground mb-2">
                  Why do you want to join Elderly Connect? (optional)
                </label>
                <textarea
                  value={formData.whyJoin}
                  onChange={(e) =>
                    setFormData({ ...formData, whyJoin: e.target.value })
                  }
                  rows={3}
                  className="w-full px-5 py-4 text-lg rounded-xl border-2 border-border bg-background text-foreground focus:border-primary focus:outline-none transition-colors resize-none"
                  placeholder="Tell us what motivates you to help seniors..."
                />
              </div>
            </div>
          </div>

          {/* Availability */}
          <div className="bg-card rounded-2xl border border-border p-6 lg:p-8">
            <h2 className="text-2xl font-bold text-foreground mb-2 flex items-center gap-3">
              <Clock className="w-7 h-7 text-primary" />
              Availability <span className="text-destructive">*</span>
            </h2>
            <p className="text-lg text-muted-foreground mb-6">
              Select the days and times you&apos;re typically available
            </p>

            <div className="space-y-6">
              <div>
                <label className="block text-lg font-medium text-foreground mb-3">
                  Available Days
                </label>
                <div className="flex flex-wrap gap-3">
                  {dayOptions.map((day) => (
                    <button
                      key={day.id}
                      type="button"
                      onClick={() => toggleDay(day.id)}
                      className={cn(
                        "px-5 py-3 rounded-xl text-lg font-medium border-2 transition-all",
                        selectedDays.includes(day.id)
                          ? "bg-primary text-primary-foreground border-primary"
                          : "bg-background text-foreground border-border hover:border-primary/50"
                      )}
                    >
                      {selectedDays.includes(day.id) && (
                        <CheckCircle className="w-5 h-5 inline mr-2" />
                      )}
                      {day.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-lg font-medium text-foreground mb-3">
                  Preferred Times
                </label>
                <div className="flex flex-wrap gap-3">
                  {timePreferences.map((time) => (
                    <button
                      key={time.id}
                      type="button"
                      onClick={() => toggleTime(time.id)}
                      className={cn(
                        "px-5 py-3 rounded-xl text-lg font-medium border-2 transition-all",
                        selectedTimes.includes(time.id)
                          ? "bg-primary text-primary-foreground border-primary"
                          : "bg-background text-foreground border-border hover:border-primary/50"
                      )}
                    >
                      {selectedTimes.includes(time.id) && (
                        <CheckCircle className="w-5 h-5 inline mr-2" />
                      )}
                      {time.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Agreements */}
          <div className="bg-card rounded-2xl border border-border p-6 lg:p-8">
            <h2 className="text-2xl font-bold text-foreground mb-6">
              Agreements
            </h2>

            <div className="space-y-4">
              <label className="flex items-start gap-4 cursor-pointer">
                <div
                  onClick={() => setAgreedToTerms(!agreedToTerms)}
                  className={cn(
                    "w-7 h-7 rounded-lg border-2 flex items-center justify-center flex-shrink-0 mt-0.5 transition-colors",
                    agreedToTerms
                      ? "bg-primary border-primary"
                      : "border-border bg-background"
                  )}
                >
                  {agreedToTerms && (
                    <CheckCircle className="w-5 h-5 text-primary-foreground" />
                  )}
                </div>
                <span className="text-lg text-foreground">
                  I agree to the{" "}
                  <Link href="#" className="text-primary underline">
                    Terms of Service
                  </Link>{" "}
                  and{" "}
                  <Link href="#" className="text-primary underline">
                    Privacy Policy
                  </Link>{" "}
                  <span className="text-destructive">*</span>
                </span>
              </label>

              <label className="flex items-start gap-4 cursor-pointer">
                <div
                  onClick={() => setAgreedToBackground(!agreedToBackground)}
                  className={cn(
                    "w-7 h-7 rounded-lg border-2 flex items-center justify-center flex-shrink-0 mt-0.5 transition-colors",
                    agreedToBackground
                      ? "bg-primary border-primary"
                      : "border-border bg-background"
                  )}
                >
                  {agreedToBackground && (
                    <CheckCircle className="w-5 h-5 text-primary-foreground" />
                  )}
                </div>
                <span className="text-lg text-foreground">
                  I understand that a background check is required before I can
                  start working with seniors{" "}
                  <span className="text-destructive">*</span>
                </span>
              </label>
            </div>
          </div>

          {/* Submit Button */}
          <div className="flex flex-col items-center gap-4 pt-4">
            <Button
              type="submit"
              size="lg"
              className="text-xl px-12 py-7 rounded-xl w-full sm:w-auto"
              disabled={!isFormValid}
            >
              Submit Application
              <ArrowRight className="ml-2 w-6 h-6" />
            </Button>
            <p className="text-muted-foreground text-center">
              We&apos;ll review your application and get back to you within 2-3
              business days
            </p>
          </div>
        </form>
      </main>

      {/* Footer */}
      <footer className="bg-card border-t border-border mt-16 py-8">
        <div className="container mx-auto px-6 text-center">
          <p className="text-muted-foreground">
            Questions about applying?{" "}
            <Link href="tel:+91-1800-123-4567" className="text-primary font-medium">
              Call us at +91 1800 123 4567
            </Link>
          </p>
        </div>
      </footer>
    </div>
  );
}
