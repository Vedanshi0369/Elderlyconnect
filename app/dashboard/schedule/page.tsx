"use client";

import { useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Clock,
  MapPin,
  User,
  Smartphone,
  CreditCard,
  Video,
} from "lucide-react";
import { cn } from "@/lib/utils";

interface ScheduleEvent {
  id: string;
  clientName: string;
  service: string;
  serviceIcon: React.ElementType;
  time: string;
  duration: number;
  address: string;
}

// Generate schedule data for the week
const generateWeekSchedule = (): { [key: string]: ScheduleEvent[] } => {
  const today = new Date();
  const schedule: { [key: string]: ScheduleEvent[] } = {};

  // Add some sample events
  const sampleEvents: ScheduleEvent[] = [
    {
      id: "1",
      clientName: "Dorothy Miller",
      service: "Video Calling",
      serviceIcon: Video,
      time: "11:00 AM",
      duration: 2,
      address: "321 Elm Street",
    },
    {
      id: "2",
      clientName: "Robert Chen",
      service: "Online Banking",
      serviceIcon: CreditCard,
      time: "2:00 PM",
      duration: 1,
      address: "789 Pine Street",
    },
    {
      id: "3",
      clientName: "Margaret Williams",
      service: "Phone Setup",
      serviceIcon: Smartphone,
      time: "10:00 AM",
      duration: 2,
      address: "456 Oak Avenue",
    },
  ];

  // Assign events to different days
  for (let i = 0; i < 7; i++) {
    const date = new Date(today);
    date.setDate(today.getDate() + i);
    const dateKey = date.toISOString().split("T")[0];

    if (i === 0) {
      schedule[dateKey] = [sampleEvents[0]];
    } else if (i === 1) {
      schedule[dateKey] = [sampleEvents[1], sampleEvents[2]];
    } else if (i === 3) {
      schedule[dateKey] = [sampleEvents[0], sampleEvents[1]];
    }
  }

  return schedule;
};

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

export default function SchedulePage() {
  const [weekOffset, setWeekOffset] = useState(0);
  const [selectedDate, setSelectedDate] = useState<string | null>(null);
  const schedule = generateWeekSchedule();

  // Generate week days
  const getWeekDays = () => {
    const today = new Date();
    const startOfWeek = new Date(today);
    startOfWeek.setDate(today.getDate() + weekOffset * 7);

    return Array.from({ length: 7 }, (_, i) => {
      const date = new Date(startOfWeek);
      date.setDate(startOfWeek.getDate() + i);
      return date;
    });
  };

  const weekDays = getWeekDays();
  const todayStr = new Date().toISOString().split("T")[0];

  const formatDateKey = (date: Date) => date.toISOString().split("T")[0];

  const getEventsForDate = (date: Date) => {
    const dateKey = formatDateKey(date);
    return schedule[dateKey] || [];
  };

  const selectedDateObj = selectedDate ? new Date(selectedDate) : null;
  const selectedEvents = selectedDateObj
    ? getEventsForDate(selectedDateObj)
    : [];

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      <div>
        <h1 className="text-3xl lg:text-4xl font-bold text-foreground">
          Schedule
        </h1>
        <p className="text-lg text-muted-foreground mt-2">
          View and manage your upcoming appointments
        </p>
      </div>

      {/* Week Navigation */}
      <div className="bg-card rounded-2xl border border-border p-6">
        <div className="flex items-center justify-between mb-6">
          <button
            onClick={() => setWeekOffset(weekOffset - 1)}
            className="p-3 rounded-xl border border-border hover:bg-muted transition-colors"
          >
            <ChevronLeft className="w-6 h-6 text-foreground" />
          </button>

          <div className="text-center">
            <h2 className="text-2xl font-bold text-foreground">
              {weekDays[0].toLocaleDateString("en-US", {
                month: "long",
                year: "numeric",
              })}
            </h2>
            <p className="text-muted-foreground mt-1">
              {weekDays[0].toLocaleDateString("en-US", {
                month: "short",
                day: "numeric",
              })}{" "}
              -{" "}
              {weekDays[6].toLocaleDateString("en-US", {
                month: "short",
                day: "numeric",
              })}
            </p>
          </div>

          <button
            onClick={() => setWeekOffset(weekOffset + 1)}
            className="p-3 rounded-xl border border-border hover:bg-muted transition-colors"
          >
            <ChevronRight className="w-6 h-6 text-foreground" />
          </button>
        </div>

        {/* Week Grid */}
        <div className="grid grid-cols-7 gap-2 lg:gap-4">
          {weekDays.map((date) => {
            const dateKey = formatDateKey(date);
            const isToday = dateKey === todayStr;
            const isSelected = dateKey === selectedDate;
            const events = getEventsForDate(date);
            const hasEvents = events.length > 0;

            return (
              <button
                key={dateKey}
                onClick={() => setSelectedDate(dateKey)}
                className={cn(
                  "p-3 lg:p-4 rounded-xl border-2 text-center transition-all",
                  isSelected
                    ? "border-primary bg-primary/5"
                    : isToday
                      ? "border-primary/50 bg-primary/5"
                      : "border-border hover:border-primary/30"
                )}
              >
                <p className="text-sm text-muted-foreground">
                  {date.toLocaleDateString("en-US", { weekday: "short" })}
                </p>
                <p
                  className={cn(
                    "text-2xl lg:text-3xl font-bold mt-1",
                    isToday ? "text-primary" : "text-foreground"
                  )}
                >
                  {date.getDate()}
                </p>
                {hasEvents && (
                  <div className="flex justify-center gap-1 mt-2">
                    {events.slice(0, 3).map((_, i) => (
                      <div
                        key={i}
                        className="w-2 h-2 rounded-full bg-primary"
                      />
                    ))}
                  </div>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Day Schedule */}
      <div className="bg-card rounded-2xl border border-border p-6 lg:p-8">
        <h2 className="text-2xl font-bold text-foreground mb-6 flex items-center gap-3">
          <Clock className="w-7 h-7 text-primary" />
          {selectedDateObj
            ? selectedDateObj.toLocaleDateString("en-US", {
                weekday: "long",
                month: "long",
                day: "numeric",
              })
            : "Select a date to view schedule"}
        </h2>

        {!selectedDate ? (
          <div className="text-center py-12">
            <Clock className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
            <p className="text-xl text-muted-foreground">
              Click on a date above to view your schedule
            </p>
          </div>
        ) : selectedEvents.length === 0 ? (
          <div className="text-center py-12">
            <Clock className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
            <p className="text-xl text-muted-foreground">
              No appointments scheduled for this day
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {/* Time slots with events */}
            {timeSlots.map((slot) => {
              const event = selectedEvents.find((e) => e.time === slot);

              return (
                <div
                  key={slot}
                  className={cn(
                    "flex items-stretch gap-4 rounded-xl transition-all",
                    event ? "bg-primary/5 border border-primary/20" : ""
                  )}
                >
                  <div
                    className={cn(
                      "w-28 flex-shrink-0 p-4 text-lg font-medium",
                      event ? "text-primary" : "text-muted-foreground"
                    )}
                  >
                    {slot}
                  </div>

                  {event ? (
                    <div className="flex-1 p-4 flex flex-col sm:flex-row gap-4">
                      <div className="flex items-center gap-4 flex-1">
                        <div className="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center flex-shrink-0">
                          <event.serviceIcon className="w-7 h-7 text-primary" />
                        </div>
                        <div>
                          <h4 className="text-xl font-bold text-foreground">
                            {event.service}
                          </h4>
                          <div className="flex flex-wrap items-center gap-4 mt-1 text-muted-foreground">
                            <span className="flex items-center gap-1.5">
                              <User className="w-4 h-4" />
                              {event.clientName}
                            </span>
                            <span className="flex items-center gap-1.5">
                              <Clock className="w-4 h-4" />
                              {event.duration}h
                            </span>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center text-muted-foreground">
                        <MapPin className="w-4 h-4 mr-1.5" />
                        <span className="text-base">{event.address}</span>
                      </div>
                    </div>
                  ) : (
                    <div className="flex-1 p-4 border-b border-border/50">
                      <span className="text-muted-foreground">Available</span>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
