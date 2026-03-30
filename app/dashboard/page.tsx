"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  User,
  Mail,
  Phone,
  MapPin,
  Clock,
  CheckCircle,
  Camera,
  Save,
} from "lucide-react";
import { cn } from "@/lib/utils";

const skillOptions = [
  "Smartphones",
  "Tablets",
  "Video Calling",
  "Online Banking",
  "Email",
  "Social Media",
  "Online Shopping",
  "Device Troubleshooting",
  "Smart Home Devices",
  "Photo Management",
];

const dayOptions = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
  "Sunday",
];

const timeOptions = [
  "9:00 AM",
  "10:00 AM",
  "11:00 AM",
  "12:00 PM",
  "1:00 PM",
  "2:00 PM",
  "3:00 PM",
  "4:00 PM",
  "5:00 PM",
];

export default function ProfilePage() {
  const [profile, setProfile] = useState({
    firstName: "Sarah",
    lastName: "Johnson",
    email: "sarah.johnson@email.com",
    phone: "(555) 123-4567",
    address: "123 Main Street",
    city: "San Francisco",
    zipCode: "94102",
    bio: "Passionate about helping seniors navigate the digital world with patience and care. I specialize in making technology accessible and enjoyable for everyone.",
    hourlyRate: 45,
  });

  const [selectedSkills, setSelectedSkills] = useState<string[]>([
    "Smartphones",
    "Video Calling",
    "Online Banking",
  ]);

  const [availability, setAvailability] = useState<{
    [key: string]: { enabled: boolean; start: string; end: string };
  }>({
    Monday: { enabled: true, start: "9:00 AM", end: "5:00 PM" },
    Tuesday: { enabled: true, start: "9:00 AM", end: "5:00 PM" },
    Wednesday: { enabled: true, start: "9:00 AM", end: "5:00 PM" },
    Thursday: { enabled: true, start: "9:00 AM", end: "5:00 PM" },
    Friday: { enabled: true, start: "9:00 AM", end: "3:00 PM" },
    Saturday: { enabled: false, start: "9:00 AM", end: "5:00 PM" },
    Sunday: { enabled: false, start: "9:00 AM", end: "5:00 PM" },
  });

  const [saved, setSaved] = useState(false);

  const toggleSkill = (skill: string) => {
    setSelectedSkills((prev) =>
      prev.includes(skill) ? prev.filter((s) => s !== skill) : [...prev, skill]
    );
  };

  const toggleDay = (day: string) => {
    setAvailability((prev) => ({
      ...prev,
      [day]: { ...prev[day], enabled: !prev[day].enabled },
    }));
  };

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl lg:text-4xl font-bold text-foreground">
            Profile Setup
          </h1>
          <p className="text-lg text-muted-foreground mt-2">
            Manage your professional profile and availability
          </p>
        </div>
        <Button
          size="lg"
          className="text-lg px-6 py-6 rounded-xl gap-2"
          onClick={handleSave}
        >
          {saved ? (
            <>
              <CheckCircle className="w-5 h-5" />
              Saved!
            </>
          ) : (
            <>
              <Save className="w-5 h-5" />
              Save Changes
            </>
          )}
        </Button>
      </div>

      {/* Profile Photo */}
      <div className="bg-card rounded-2xl border border-border p-6 lg:p-8">
        <h2 className="text-2xl font-bold text-foreground mb-6">
          Profile Photo
        </h2>
        <div className="flex items-center gap-6">
          <div className="relative">
            <div className="w-28 h-28 rounded-full bg-primary/10 flex items-center justify-center text-primary text-4xl font-bold border-4 border-primary/20">
              SJ
            </div>
            <button className="absolute bottom-0 right-0 w-10 h-10 bg-primary rounded-full flex items-center justify-center text-primary-foreground shadow-lg hover:bg-primary/90 transition-colors">
              <Camera className="w-5 h-5" />
            </button>
          </div>
          <div>
            <p className="text-lg text-foreground font-medium">
              Upload a professional photo
            </p>
            <p className="text-muted-foreground">
              This helps build trust with seniors
            </p>
          </div>
        </div>
      </div>

      {/* Personal Information */}
      <div className="bg-card rounded-2xl border border-border p-6 lg:p-8">
        <h2 className="text-2xl font-bold text-foreground mb-6 flex items-center gap-3">
          <User className="w-7 h-7 text-primary" />
          Personal Information
        </h2>

        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <label className="block text-lg font-medium text-foreground mb-2">
              First Name
            </label>
            <input
              type="text"
              value={profile.firstName}
              onChange={(e) =>
                setProfile({ ...profile, firstName: e.target.value })
              }
              className="w-full px-5 py-4 text-lg rounded-xl border-2 border-border bg-background text-foreground focus:border-primary focus:outline-none transition-colors"
            />
          </div>
          <div>
            <label className="block text-lg font-medium text-foreground mb-2">
              Last Name
            </label>
            <input
              type="text"
              value={profile.lastName}
              onChange={(e) =>
                setProfile({ ...profile, lastName: e.target.value })
              }
              className="w-full px-5 py-4 text-lg rounded-xl border-2 border-border bg-background text-foreground focus:border-primary focus:outline-none transition-colors"
            />
          </div>
          <div>
            <label className="block text-lg font-medium text-foreground mb-2">
              <Mail className="w-5 h-5 inline mr-2 text-primary" />
              Email
            </label>
            <input
              type="email"
              value={profile.email}
              onChange={(e) =>
                setProfile({ ...profile, email: e.target.value })
              }
              className="w-full px-5 py-4 text-lg rounded-xl border-2 border-border bg-background text-foreground focus:border-primary focus:outline-none transition-colors"
            />
          </div>
          <div>
            <label className="block text-lg font-medium text-foreground mb-2">
              <Phone className="w-5 h-5 inline mr-2 text-primary" />
              Phone
            </label>
            <input
              type="tel"
              value={profile.phone}
              onChange={(e) =>
                setProfile({ ...profile, phone: e.target.value })
              }
              className="w-full px-5 py-4 text-lg rounded-xl border-2 border-border bg-background text-foreground focus:border-primary focus:outline-none transition-colors"
            />
          </div>
        </div>

        <div className="mt-6">
          <label className="block text-lg font-medium text-foreground mb-2">
            <MapPin className="w-5 h-5 inline mr-2 text-primary" />
            Service Area
          </label>
          <div className="grid md:grid-cols-3 gap-4">
            <input
              type="text"
              value={profile.address}
              onChange={(e) =>
                setProfile({ ...profile, address: e.target.value })
              }
              placeholder="Street Address"
              className="w-full px-5 py-4 text-lg rounded-xl border-2 border-border bg-background text-foreground focus:border-primary focus:outline-none transition-colors"
            />
            <input
              type="text"
              value={profile.city}
              onChange={(e) => setProfile({ ...profile, city: e.target.value })}
              placeholder="City"
              className="w-full px-5 py-4 text-lg rounded-xl border-2 border-border bg-background text-foreground focus:border-primary focus:outline-none transition-colors"
            />
            <input
              type="text"
              value={profile.zipCode}
              onChange={(e) =>
                setProfile({ ...profile, zipCode: e.target.value })
              }
              placeholder="ZIP Code"
              className="w-full px-5 py-4 text-lg rounded-xl border-2 border-border bg-background text-foreground focus:border-primary focus:outline-none transition-colors"
            />
          </div>
        </div>

        <div className="mt-6">
          <label className="block text-lg font-medium text-foreground mb-2">
            About You
          </label>
          <textarea
            value={profile.bio}
            onChange={(e) => setProfile({ ...profile, bio: e.target.value })}
            rows={4}
            className="w-full px-5 py-4 text-lg rounded-xl border-2 border-border bg-background text-foreground focus:border-primary focus:outline-none transition-colors resize-none"
            placeholder="Tell seniors about yourself and your experience..."
          />
        </div>

        <div className="mt-6">
          <label className="block text-lg font-medium text-foreground mb-2">
            Hourly Rate
          </label>
          <div className="flex items-center gap-4">
            <span className="text-3xl font-bold text-primary">$</span>
            <input
              type="number"
              value={profile.hourlyRate}
              onChange={(e) =>
                setProfile({ ...profile, hourlyRate: Number(e.target.value) })
              }
              className="w-32 px-5 py-4 text-2xl font-bold rounded-xl border-2 border-border bg-background text-foreground focus:border-primary focus:outline-none transition-colors text-center"
            />
            <span className="text-lg text-muted-foreground">per hour</span>
          </div>
        </div>
      </div>

      {/* Skills */}
      <div className="bg-card rounded-2xl border border-border p-6 lg:p-8">
        <h2 className="text-2xl font-bold text-foreground mb-4">
          Your Skills
        </h2>
        <p className="text-lg text-muted-foreground mb-6">
          Select all the areas where you can help seniors
        </p>

        <div className="flex flex-wrap gap-3">
          {skillOptions.map((skill) => (
            <button
              key={skill}
              onClick={() => toggleSkill(skill)}
              className={cn(
                "px-5 py-3 rounded-xl text-lg font-medium border-2 transition-all",
                selectedSkills.includes(skill)
                  ? "bg-primary text-primary-foreground border-primary"
                  : "bg-background text-foreground border-border hover:border-primary/50"
              )}
            >
              {selectedSkills.includes(skill) && (
                <CheckCircle className="w-5 h-5 inline mr-2" />
              )}
              {skill}
            </button>
          ))}
        </div>
      </div>

      {/* Availability */}
      <div className="bg-card rounded-2xl border border-border p-6 lg:p-8">
        <h2 className="text-2xl font-bold text-foreground mb-4 flex items-center gap-3">
          <Clock className="w-7 h-7 text-primary" />
          Weekly Availability
        </h2>
        <p className="text-lg text-muted-foreground mb-6">
          Set your available hours for each day
        </p>

        <div className="space-y-4">
          {dayOptions.map((day) => (
            <div
              key={day}
              className={cn(
                "flex flex-col sm:flex-row sm:items-center gap-4 p-4 rounded-xl border-2 transition-all",
                availability[day].enabled
                  ? "border-primary/30 bg-primary/5"
                  : "border-border bg-muted/30"
              )}
            >
              <button
                onClick={() => toggleDay(day)}
                className={cn(
                  "flex items-center gap-3 min-w-[140px]",
                  availability[day].enabled
                    ? "text-foreground"
                    : "text-muted-foreground"
                )}
              >
                <div
                  className={cn(
                    "w-6 h-6 rounded-md border-2 flex items-center justify-center transition-colors",
                    availability[day].enabled
                      ? "bg-primary border-primary"
                      : "border-border"
                  )}
                >
                  {availability[day].enabled && (
                    <CheckCircle className="w-4 h-4 text-primary-foreground" />
                  )}
                </div>
                <span className="text-lg font-medium">{day}</span>
              </button>

              {availability[day].enabled && (
                <div className="flex items-center gap-3 sm:ml-auto">
                  <select
                    value={availability[day].start}
                    onChange={(e) =>
                      setAvailability((prev) => ({
                        ...prev,
                        [day]: { ...prev[day], start: e.target.value },
                      }))
                    }
                    className="px-4 py-3 text-lg rounded-xl border-2 border-border bg-background text-foreground focus:border-primary focus:outline-none"
                  >
                    {timeOptions.map((time) => (
                      <option key={time} value={time}>
                        {time}
                      </option>
                    ))}
                  </select>
                  <span className="text-lg text-muted-foreground">to</span>
                  <select
                    value={availability[day].end}
                    onChange={(e) =>
                      setAvailability((prev) => ({
                        ...prev,
                        [day]: { ...prev[day], end: e.target.value },
                      }))
                    }
                    className="px-4 py-3 text-lg rounded-xl border-2 border-border bg-background text-foreground focus:border-primary focus:outline-none"
                  >
                    {timeOptions.map((time) => (
                      <option key={time} value={time}>
                        {time}
                      </option>
                    ))}
                  </select>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
