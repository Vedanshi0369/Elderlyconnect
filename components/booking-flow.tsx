"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Smartphone,
  CreditCard,
  Video,
  MessageCircle,
  ShoppingCart,
  Settings,
  Calendar,
  Clock,
  MapPin,
  CheckCircle,
  ArrowLeft,
  ArrowRight,
  DollarSign,
  User,
  Phone,
} from "lucide-react";
import { cn } from "@/lib/utils";

const services = [
  {
    id: "phone-tablet",
    icon: Smartphone,
    title: "Phone & Tablet Setup",
    description: "Learn to navigate your device, manage apps, and adjust settings.",
    pricePerHour: 500,
  },
  {
    id: "banking",
    icon: CreditCard,
    title: "Online Banking & UPI",
    description: "Safe guidance for online banking, UPI payments, and digital transactions.",
    pricePerHour: 600,
  },
  {
    id: "video-calling",
    icon: Video,
    title: "Video Calling",
    description: "Connect with family through FaceTime, Zoom, WhatsApp, and more.",
    pricePerHour: 450,
  },
  {
    id: "messaging",
    icon: MessageCircle,
    title: "Messaging & Social Media",
    description: "Stay in touch through texts, emails, and social media platforms.",
    pricePerHour: 450,
  },
  {
    id: "shopping",
    icon: ShoppingCart,
    title: "Online Shopping",
    description: "Order groceries, medications, and essentials from the comfort of home.",
    pricePerHour: 500,
  },
  {
    id: "troubleshooting",
    icon: Settings,
    title: "Device Troubleshooting",
    description: "Fix common issues, update software, and optimize device performance.",
    pricePerHour: 650,
  },
];

const timeSlots = [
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

const steps = [
  { id: 1, title: "Select Service", icon: Settings },
  { id: 2, title: "Choose Date & Time", icon: Calendar },
  { id: 3, title: "Your Details", icon: MapPin },
  { id: 4, title: "Confirm Booking", icon: CheckCircle },
];

export function BookingFlow() {
  const [currentStep, setCurrentStep] = useState(1);
  const [selectedService, setSelectedService] = useState<string | null>(null);
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [duration, setDuration] = useState(1);
  const [formData, setFormData] = useState({
    fullName: "",
    phone: "",
    address: "",
    city: "",
    pinCode: "",
    notes: "",
  });

  const selectedServiceData = services.find((s) => s.id === selectedService);
  const totalPrice = selectedServiceData ? selectedServiceData.pricePerHour * duration : 0;

  // Generate next 14 days
  const availableDates = Array.from({ length: 14 }, (_, i) => {
    const date = new Date();
    date.setDate(date.getDate() + i + 1);
    return date;
  });

  const handleNext = () => {
    if (currentStep < 4) setCurrentStep(currentStep + 1);
  };

  const handleBack = () => {
    if (currentStep > 1) setCurrentStep(currentStep - 1);
  };

  const canProceed = () => {
    switch (currentStep) {
      case 1:
        return selectedService !== null;
      case 2:
        return selectedDate !== null && selectedTime !== null;
      case 3:
        return (
          formData.fullName &&
          formData.phone &&
          formData.address &&
          formData.city &&
          formData.pinCode
        );
      default:
        return true;
    }
  };

  const formatDate = (date: Date) => {
    return date.toLocaleDateString("en-IN", {
      weekday: "short",
      month: "short",
      day: "numeric",
    });
  };

  return (
    <div className="max-w-4xl mx-auto">
      {/* Progress Steps */}
      <div className="mb-12">
        <div className="flex items-center justify-between">
          {steps.map((step, index) => (
            <div key={step.id} className="flex items-center">
              <div className="flex flex-col items-center">
                <div
                  className={cn(
                    "w-14 h-14 rounded-full flex items-center justify-center transition-all",
                    currentStep >= step.id
                      ? "bg-primary text-primary-foreground"
                      : "bg-muted text-muted-foreground"
                  )}
                >
                  <step.icon className="w-7 h-7" />
                </div>
                <span
                  className={cn(
                    "mt-3 text-base font-medium hidden sm:block",
                    currentStep >= step.id ? "text-foreground" : "text-muted-foreground"
                  )}
                >
                  {step.title}
                </span>
              </div>
              {index < steps.length - 1 && (
                <div
                  className={cn(
                    "h-1 w-12 sm:w-24 mx-2 rounded",
                    currentStep > step.id ? "bg-primary" : "bg-muted"
                  )}
                />
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Step Content */}
      <div className="bg-card rounded-3xl border border-border p-8 md:p-12 shadow-lg">
        {/* Step 1: Select Service */}
        {currentStep === 1 && (
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              What do you need help with?
            </h2>
            <p className="text-xl text-muted-foreground mb-8">
              Select the service that best matches your needs.
            </p>

            <div className="grid md:grid-cols-2 gap-4">
              {services.map((service) => (
                <button
                  key={service.id}
                  onClick={() => setSelectedService(service.id)}
                  className={cn(
                    "p-6 rounded-2xl border-2 text-left transition-all hover:shadow-md",
                    selectedService === service.id
                      ? "border-primary bg-primary/5"
                      : "border-border bg-background hover:border-primary/50"
                  )}
                >
                  <div className="flex items-start gap-4">
                    <div
                      className={cn(
                        "w-14 h-14 rounded-xl flex items-center justify-center flex-shrink-0",
                        selectedService === service.id
                          ? "bg-primary text-primary-foreground"
                          : "bg-primary/10 text-primary"
                      )}
                    >
                      <service.icon className="w-7 h-7" />
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold text-foreground mb-1">
                        {service.title}
                      </h3>
                      <p className="text-base text-muted-foreground mb-2">
                        {service.description}
                      </p>
<p className="text-lg font-bold text-primary">
                                        ₹{service.pricePerHour}/hour
                                      </p>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Step 2: Choose Date & Time */}
        {currentStep === 2 && (
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              When would you like help?
            </h2>
            <p className="text-xl text-muted-foreground mb-8">
              Choose a date and time that works for you.
            </p>

            {/* Date Selection */}
            <div className="mb-10">
              <h3 className="text-xl font-semibold text-foreground mb-4 flex items-center gap-2">
                <Calendar className="w-6 h-6 text-primary" />
                Select Date
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-7 gap-3">
                {availableDates.map((date) => (
                  <button
                    key={date.toISOString()}
                    onClick={() => setSelectedDate(date)}
                    className={cn(
                      "p-4 rounded-xl border-2 text-center transition-all hover:shadow-md",
                      selectedDate?.toDateString() === date.toDateString()
                        ? "border-primary bg-primary/5"
                        : "border-border bg-background hover:border-primary/50"
                    )}
                  >
<p className="text-base font-medium text-muted-foreground">
                                      {date.toLocaleDateString("en-IN", { weekday: "short" })}
                                    </p>
                    <p className="text-2xl font-bold text-foreground">{date.getDate()}</p>
<p className="text-sm text-muted-foreground">
                                      {date.toLocaleDateString("en-IN", { month: "short" })}
                                    </p>
                  </button>
                ))}
              </div>
            </div>

            {/* Time Selection */}
            <div className="mb-10">
              <h3 className="text-xl font-semibold text-foreground mb-4 flex items-center gap-2">
                <Clock className="w-6 h-6 text-primary" />
                Select Time
              </h3>
              <div className="grid grid-cols-3 sm:grid-cols-5 gap-3">
                {timeSlots.map((time) => (
                  <button
                    key={time}
                    onClick={() => setSelectedTime(time)}
                    className={cn(
                      "py-4 px-6 rounded-xl border-2 text-center transition-all hover:shadow-md text-lg font-medium",
                      selectedTime === time
                        ? "border-primary bg-primary text-primary-foreground"
                        : "border-border bg-background text-foreground hover:border-primary/50"
                    )}
                  >
                    {time}
                  </button>
                ))}
              </div>
            </div>

            {/* Duration Selection */}
            <div>
              <h3 className="text-xl font-semibold text-foreground mb-4 flex items-center gap-2">
                <DollarSign className="w-6 h-6 text-primary" />
                Session Duration
              </h3>
              <div className="flex items-center gap-4">
                <button
                  onClick={() => setDuration(Math.max(1, duration - 1))}
                  className="w-14 h-14 rounded-xl border-2 border-border bg-background text-foreground text-2xl font-bold hover:bg-muted transition-colors"
                  disabled={duration <= 1}
                >
                  -
                </button>
                <div className="text-center">
                  <p className="text-4xl font-bold text-foreground">{duration}</p>
                  <p className="text-lg text-muted-foreground">
                    {duration === 1 ? "hour" : "hours"}
                  </p>
                </div>
                <button
                  onClick={() => setDuration(Math.min(4, duration + 1))}
                  className="w-14 h-14 rounded-xl border-2 border-border bg-background text-foreground text-2xl font-bold hover:bg-muted transition-colors"
                  disabled={duration >= 4}
                >
                  +
                </button>
              </div>
              {selectedServiceData && (
                <p className="text-xl text-primary font-semibold mt-4">
                  Estimated total: ₹{totalPrice}
                </p>
              )}
            </div>
          </div>
        )}

        {/* Step 3: Your Details */}
        {currentStep === 3 && (
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Where should we come?
            </h2>
            <p className="text-xl text-muted-foreground mb-8">
              Enter your contact information and address.
            </p>

            <div className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-lg font-medium text-foreground mb-2">
                    <User className="w-5 h-5 inline mr-2 text-primary" />
                    Full Name
                  </label>
                  <input
                    type="text"
                    value={formData.fullName}
                    onChange={(e) =>
                      setFormData({ ...formData, fullName: e.target.value })
                    }
                    className="w-full px-6 py-4 text-lg rounded-xl border-2 border-border bg-background text-foreground focus:border-primary focus:outline-none transition-colors"
                    placeholder="Enter your full name"
                  />
                </div>
                <div>
                  <label className="block text-lg font-medium text-foreground mb-2">
                    <Phone className="w-5 h-5 inline mr-2 text-primary" />
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    value={formData.phone}
                    onChange={(e) =>
                      setFormData({ ...formData, phone: e.target.value })
                    }
                    className="w-full px-6 py-4 text-lg rounded-xl border-2 border-border bg-background text-foreground focus:border-primary focus:outline-none transition-colors"
                    placeholder="Enter your phone number"
                  />
                </div>
              </div>

              <div>
                <label className="block text-lg font-medium text-foreground mb-2">
                  <MapPin className="w-5 h-5 inline mr-2 text-primary" />
                  Street Address
                </label>
                <input
                  type="text"
                  value={formData.address}
                  onChange={(e) =>
                    setFormData({ ...formData, address: e.target.value })
                  }
                  className="w-full px-6 py-4 text-lg rounded-xl border-2 border-border bg-background text-foreground focus:border-primary focus:outline-none transition-colors"
                  placeholder="Enter your street address"
                />
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-lg font-medium text-foreground mb-2">
                    City
                  </label>
                  <input
                    type="text"
                    value={formData.city}
                    onChange={(e) =>
                      setFormData({ ...formData, city: e.target.value })
                    }
                    className="w-full px-6 py-4 text-lg rounded-xl border-2 border-border bg-background text-foreground focus:border-primary focus:outline-none transition-colors"
                    placeholder="Enter your city"
                  />
                </div>
                <div>
                  <label className="block text-lg font-medium text-foreground mb-2">
                    PIN Code
                  </label>
                  <input
                    type="text"
                    value={formData.pinCode}
                    onChange={(e) =>
                      setFormData({ ...formData, pinCode: e.target.value })
                    }
                    className="w-full px-6 py-4 text-lg rounded-xl border-2 border-border bg-background text-foreground focus:border-primary focus:outline-none transition-colors"
                    placeholder="Enter PIN code"
                  />
                </div>
              </div>

              <div>
                <label className="block text-lg font-medium text-foreground mb-2">
                  Additional Notes (Optional)
                </label>
                <textarea
                  value={formData.notes}
                  onChange={(e) =>
                    setFormData({ ...formData, notes: e.target.value })
                  }
                  rows={3}
                  className="w-full px-6 py-4 text-lg rounded-xl border-2 border-border bg-background text-foreground focus:border-primary focus:outline-none transition-colors resize-none"
                  placeholder="Any specific devices or issues you need help with?"
                />
              </div>
            </div>
          </div>
        )}

        {/* Step 4: Confirm Booking */}
        {currentStep === 4 && (
          <div>
            <div className="text-center mb-8">
              <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle className="w-10 h-10 text-primary" />
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                Review Your Booking
              </h2>
              <p className="text-xl text-muted-foreground">
                Please confirm all details are correct.
              </p>
            </div>

            <div className="bg-background rounded-2xl border border-border p-6 md:p-8 space-y-6">
              {/* Service */}
              <div className="flex items-start gap-4 pb-6 border-b border-border">
                <div className="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center flex-shrink-0">
                  {selectedServiceData && (
                    <selectedServiceData.icon className="w-7 h-7 text-primary" />
                  )}
                </div>
                <div>
                  <p className="text-sm text-muted-foreground uppercase tracking-wide">Service</p>
                  <p className="text-xl font-semibold text-foreground">
                    {selectedServiceData?.title}
                  </p>
                </div>
              </div>

              {/* Date & Time */}
              <div className="flex items-start gap-4 pb-6 border-b border-border">
                <div className="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Calendar className="w-7 h-7 text-primary" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground uppercase tracking-wide">
                    Date & Time
                  </p>
                  <p className="text-xl font-semibold text-foreground">
                    {selectedDate && formatDate(selectedDate)} at {selectedTime}
                  </p>
                  <p className="text-lg text-muted-foreground">
                    {duration} {duration === 1 ? "hour" : "hours"} session
                  </p>
                </div>
              </div>

              {/* Location */}
              <div className="flex items-start gap-4 pb-6 border-b border-border">
                <div className="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-7 h-7 text-primary" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground uppercase tracking-wide">Location</p>
                  <p className="text-xl font-semibold text-foreground">{formData.fullName}</p>
<p className="text-lg text-muted-foreground">
                                    {formData.address}
                                    <br />
                                    {formData.city} - {formData.pinCode}
                                  </p>
                  <p className="text-lg text-muted-foreground">{formData.phone}</p>
                </div>
              </div>

              {/* Price */}
              <div className="flex items-center justify-between pt-2">
                <div>
                  <p className="text-sm text-muted-foreground uppercase tracking-wide">
                    Total Price
                  </p>
                  <p className="text-lg text-muted-foreground">
                    ₹{selectedServiceData?.pricePerHour}/hour x {duration}{" "}
                    {duration === 1 ? "hour" : "hours"}
                  </p>
                </div>
                <p className="text-4xl font-bold text-primary">₹{totalPrice}</p>
              </div>
            </div>

            <div className="mt-8 p-6 bg-primary/5 rounded-2xl border border-primary/20">
              <p className="text-lg text-foreground text-center">
                <strong>Payment:</strong> You&apos;ll pay the professional directly after your session. We accept cash, card, and digital payments.
              </p>
            </div>
          </div>
        )}

        {/* Navigation Buttons */}
        <div className="flex justify-between mt-10 pt-8 border-t border-border">
          <Button
            variant="outline"
            size="lg"
            onClick={handleBack}
            disabled={currentStep === 1}
            className="text-lg px-8 py-6 rounded-xl"
          >
            <ArrowLeft className="mr-2 w-5 h-5" />
            Back
          </Button>

          {currentStep < 4 ? (
            <Button
              size="lg"
              onClick={handleNext}
              disabled={!canProceed()}
              className="text-lg px-8 py-6 rounded-xl"
            >
              Continue
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          ) : (
            <Button
              size="lg"
              disabled={!canProceed()}
              className="text-xl px-10 py-6 rounded-xl bg-primary hover:bg-primary/90"
            >
              <CheckCircle className="mr-2 w-6 h-6" />
              Confirm Booking
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
