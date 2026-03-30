"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Calendar,
  Clock,
  MapPin,
  User,
  Phone,
  CheckCircle,
  XCircle,
  MessageSquare,
  Smartphone,
  CreditCard,
  Video,
} from "lucide-react";
import { cn } from "@/lib/utils";

type BookingStatus = "pending" | "accepted" | "completed" | "cancelled";

interface Booking {
  id: string;
  clientName: string;
  clientPhone: string;
  service: string;
  serviceIcon: React.ElementType;
  date: string;
  time: string;
  duration: number;
  address: string;
  notes: string;
  status: BookingStatus;
  earnings: number;
}

const mockBookings: Booking[] = [
  {
    id: "1",
    clientName: "Padma Krishnan",
    clientPhone: "+91 98765 43210",
    service: "Phone & Tablet Setup",
    serviceIcon: Smartphone,
    date: "April 1, 2026",
    time: "10:00 AM",
    duration: 2,
    address: "45 MG Road, Andheri West, Mumbai 400058",
    notes: "New iPhone 15, needs help setting up email and contacts.",
    status: "pending",
    earnings: 1000,
  },
  {
    id: "2",
    clientName: "Mohan Sharma",
    clientPhone: "+91 87654 32109",
    service: "Online Banking & UPI",
    serviceIcon: CreditCard,
    date: "April 2, 2026",
    time: "2:00 PM",
    duration: 1,
    address: "78 Linking Road, Bandra, Mumbai 400050",
    notes: "Help with setting up UPI and mobile banking app.",
    status: "pending",
    earnings: 600,
  },
  {
    id: "3",
    clientName: "Sunita Devi",
    clientPhone: "+91 76543 21098",
    service: "Video Calling",
    serviceIcon: Video,
    date: "March 28, 2026",
    time: "11:00 AM",
    duration: 2,
    address: "32 Juhu Scheme, Juhu, Mumbai 400049",
    notes: "Wants to learn Zoom to connect with grandchildren.",
    status: "accepted",
    earnings: 900,
  },
  {
    id: "4",
    clientName: "Ramesh Gupta",
    clientPhone: "+91 65432 10987",
    service: "Phone & Tablet Setup",
    serviceIcon: Smartphone,
    date: "March 25, 2026",
    time: "9:00 AM",
    duration: 3,
    address: "65 Carter Road, Bandra, Mumbai 400050",
    notes: "iPad setup and tutorial.",
    status: "completed",
    earnings: 1500,
  },
];

const statusConfig = {
  pending: {
    label: "Pending",
    color: "bg-amber-100 text-amber-800",
    dotColor: "bg-amber-500",
  },
  accepted: {
    label: "Accepted",
    color: "bg-primary/10 text-primary",
    dotColor: "bg-primary",
  },
  completed: {
    label: "Completed",
    color: "bg-green-100 text-green-800",
    dotColor: "bg-green-500",
  },
  cancelled: {
    label: "Cancelled",
    color: "bg-red-100 text-red-800",
    dotColor: "bg-red-500",
  },
};

export default function BookingsPage() {
  const [bookings, setBookings] = useState<Booking[]>(mockBookings);
  const [filter, setFilter] = useState<BookingStatus | "all">("all");

  const filteredBookings =
    filter === "all" ? bookings : bookings.filter((b) => b.status === filter);

  const handleAccept = (id: string) => {
    setBookings((prev) =>
      prev.map((b) => (b.id === id ? { ...b, status: "accepted" as const } : b))
    );
  };

  const handleReject = (id: string) => {
    setBookings((prev) =>
      prev.map((b) =>
        b.id === id ? { ...b, status: "cancelled" as const } : b
      )
    );
  };

  const pendingCount = bookings.filter((b) => b.status === "pending").length;

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div>
        <h1 className="text-3xl lg:text-4xl font-bold text-foreground">
          Bookings
        </h1>
        <p className="text-lg text-muted-foreground mt-2">
          Manage your incoming and upcoming appointments
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: "Pending", value: pendingCount, color: "text-amber-600" },
          {
            label: "Upcoming",
            value: bookings.filter((b) => b.status === "accepted").length,
            color: "text-primary",
          },
          {
            label: "Completed",
            value: bookings.filter((b) => b.status === "completed").length,
            color: "text-green-600",
          },
          {
            label: "Total Earnings",
            value: `₹${bookings.filter((b) => b.status === "completed").reduce((sum, b) => sum + b.earnings, 0).toLocaleString("en-IN")}`,
            color: "text-foreground",
          },
        ].map((stat) => (
          <div
            key={stat.label}
            className="bg-card rounded-xl border border-border p-4 lg:p-6"
          >
            <p className="text-muted-foreground text-base">{stat.label}</p>
            <p className={cn("text-3xl font-bold mt-1", stat.color)}>
              {stat.value}
            </p>
          </div>
        ))}
      </div>

      {/* Filter Tabs */}
      <div className="flex flex-wrap gap-2">
        {(["all", "pending", "accepted", "completed", "cancelled"] as const).map(
          (status) => (
            <button
              key={status}
              onClick={() => setFilter(status)}
              className={cn(
                "px-5 py-3 rounded-xl text-lg font-medium transition-all",
                filter === status
                  ? "bg-primary text-primary-foreground"
                  : "bg-card border border-border text-foreground hover:bg-muted"
              )}
            >
              {status === "all" ? "All Bookings" : statusConfig[status].label}
              {status === "pending" && pendingCount > 0 && (
                <span className="ml-2 px-2 py-0.5 bg-amber-500 text-white rounded-full text-sm">
                  {pendingCount}
                </span>
              )}
            </button>
          )
        )}
      </div>

      {/* Bookings List */}
      <div className="space-y-4">
        {filteredBookings.length === 0 ? (
          <div className="bg-card rounded-2xl border border-border p-12 text-center">
            <Calendar className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
            <p className="text-xl text-muted-foreground">No bookings found</p>
          </div>
        ) : (
          filteredBookings.map((booking) => (
            <div
              key={booking.id}
              className="bg-card rounded-2xl border border-border p-6 lg:p-8"
            >
              <div className="flex flex-col lg:flex-row gap-6">
                {/* Service Icon */}
                <div className="flex-shrink-0">
                  <div className="w-16 h-16 bg-primary/10 rounded-xl flex items-center justify-center">
                    <booking.serviceIcon className="w-8 h-8 text-primary" />
                  </div>
                </div>

                {/* Booking Details */}
                <div className="flex-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-3 mb-3">
                    <h3 className="text-xl lg:text-2xl font-bold text-foreground">
                      {booking.service}
                    </h3>
                    <span
                      className={cn(
                        "inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-sm font-medium",
                        statusConfig[booking.status].color
                      )}
                    >
                      <span
                        className={cn(
                          "w-2 h-2 rounded-full",
                          statusConfig[booking.status].dotColor
                        )}
                      />
                      {statusConfig[booking.status].label}
                    </span>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4 mb-4">
                    <div className="flex items-center gap-3 text-lg text-muted-foreground">
                      <User className="w-5 h-5 text-primary" />
                      <span className="text-foreground font-medium">
                        {booking.clientName}
                      </span>
                    </div>
                    <div className="flex items-center gap-3 text-lg text-muted-foreground">
                      <Phone className="w-5 h-5 text-primary" />
                      <span>{booking.clientPhone}</span>
                    </div>
                    <div className="flex items-center gap-3 text-lg text-muted-foreground">
                      <Calendar className="w-5 h-5 text-primary" />
                      <span>
                        {booking.date} at {booking.time}
                      </span>
                    </div>
                    <div className="flex items-center gap-3 text-lg text-muted-foreground">
                      <Clock className="w-5 h-5 text-primary" />
                      <span>
                        {booking.duration} {booking.duration === 1 ? "hour" : "hours"}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 text-lg text-muted-foreground mb-4">
                    <MapPin className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                    <span>{booking.address}</span>
                  </div>

                  {booking.notes && (
                    <div className="flex items-start gap-3 text-lg bg-muted/50 rounded-xl p-4">
                      <MessageSquare className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                      <span className="text-foreground">{booking.notes}</span>
                    </div>
                  )}
                </div>

                {/* Actions & Earnings */}
                <div className="flex flex-row lg:flex-col items-center lg:items-end justify-between lg:justify-start gap-4 pt-4 lg:pt-0 border-t lg:border-t-0 lg:border-l border-border lg:pl-6">
                  <div className="text-right">
                    <p className="text-sm text-muted-foreground">Earnings</p>
                    <p className="text-3xl font-bold text-primary">
                      ₹{booking.earnings.toLocaleString("en-IN")}
                    </p>
                  </div>

                  {booking.status === "pending" && (
                    <div className="flex gap-2">
                      <Button
                        size="lg"
                        className="text-lg px-6 py-5 rounded-xl gap-2"
                        onClick={() => handleAccept(booking.id)}
                      >
                        <CheckCircle className="w-5 h-5" />
                        Accept
                      </Button>
                      <Button
                        size="lg"
                        variant="outline"
                        className="text-lg px-6 py-5 rounded-xl gap-2 text-destructive border-destructive hover:bg-destructive/10"
                        onClick={() => handleReject(booking.id)}
                      >
                        <XCircle className="w-5 h-5" />
                        Decline
                      </Button>
                    </div>
                  )}

                  {booking.status === "accepted" && (
                    <Button
                      size="lg"
                      variant="outline"
                      className="text-lg px-6 py-5 rounded-xl"
                    >
                      View Details
                    </Button>
                  )}
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
