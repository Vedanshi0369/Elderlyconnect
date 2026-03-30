"use client";

import { useState } from "react";
import {
  DollarSign,
  TrendingUp,
  Calendar,
  Clock,
  ArrowUpRight,
  Download,
  CreditCard,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface EarningsData {
  period: string;
  amount: number;
  sessions: number;
  hours: number;
}

const monthlyData: EarningsData[] = [
  { period: "March 2026", amount: 42000, sessions: 42, hours: 48 },
  { period: "February 2026", amount: 38000, sessions: 36, hours: 42 },
  { period: "January 2026", amount: 34000, sessions: 32, hours: 38 },
  { period: "December 2025", amount: 22000, sessions: 22, hours: 26 },
  { period: "November 2025", amount: 28000, sessions: 28, hours: 32 },
  { period: "October 2025", amount: 36000, sessions: 34, hours: 40 },
];

interface Transaction {
  id: string;
  date: string;
  client: string;
  service: string;
  hours: number;
  amount: number;
  status: "paid" | "pending" | "processing";
}

const recentTransactions: Transaction[] = [
  {
    id: "1",
    date: "Mar 28, 2026",
    client: "Sunita Devi",
    service: "Video Calling",
    hours: 2,
    amount: 900,
    status: "paid",
  },
  {
    id: "2",
    date: "Mar 25, 2026",
    client: "Ramesh Gupta",
    service: "Phone Setup",
    hours: 3,
    amount: 1500,
    status: "paid",
  },
  {
    id: "3",
    date: "Mar 22, 2026",
    client: "Lakshmi Iyer",
    service: "Online Banking",
    hours: 1,
    amount: 600,
    status: "paid",
  },
  {
    id: "4",
    date: "Mar 20, 2026",
    client: "Suresh Reddy",
    service: "Device Troubleshooting",
    hours: 2,
    amount: 1300,
    status: "paid",
  },
  {
    id: "5",
    date: "Mar 18, 2026",
    client: "Kamala Nair",
    service: "Messaging Apps",
    hours: 1,
    amount: 450,
    status: "paid",
  },
];

const statusStyles = {
  paid: "bg-green-100 text-green-800",
  pending: "bg-amber-100 text-amber-800",
  processing: "bg-blue-100 text-blue-800",
};

export default function EarningsPage() {
  const [selectedPeriod, setSelectedPeriod] = useState("month");

  const currentMonth = monthlyData[0];
  const previousMonth = monthlyData[1];
  const percentChange =
    ((currentMonth.amount - previousMonth.amount) / previousMonth.amount) * 100;

  const totalEarnings = monthlyData.reduce((sum, m) => sum + m.amount, 0);
  const totalSessions = monthlyData.reduce((sum, m) => sum + m.sessions, 0);
  const totalHours = monthlyData.reduce((sum, m) => sum + m.hours, 0);
  const avgPerSession = Math.round(totalEarnings / totalSessions);

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl lg:text-4xl font-bold text-foreground">
            Earnings
          </h1>
          <p className="text-lg text-muted-foreground mt-2">
            Track your income and payment history
          </p>
        </div>
        <Button
          size="lg"
          variant="outline"
          className="text-lg px-6 py-5 rounded-xl gap-2"
        >
          <Download className="w-5 h-5" />
          Export Report
        </Button>
      </div>

      {/* Summary Cards */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-card rounded-2xl border border-border p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center">
              <span className="text-primary font-bold text-xl">₹</span>
            </div>
            <div
              className={cn(
                "flex items-center gap-1 text-sm font-medium px-2 py-1 rounded-full",
                percentChange >= 0
                  ? "bg-green-100 text-green-800"
                  : "bg-red-100 text-red-800"
              )}
            >
              <ArrowUpRight
                className={cn("w-4 h-4", percentChange < 0 && "rotate-90")}
              />
              {Math.abs(percentChange).toFixed(1)}%
            </div>
          </div>
          <p className="text-muted-foreground text-base">This Month</p>
          <p className="text-4xl font-bold text-foreground mt-1">
            ₹{currentMonth.amount.toLocaleString("en-IN")}
          </p>
        </div>

        <div className="bg-card rounded-2xl border border-border p-6">
          <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mb-4">
            <TrendingUp className="w-6 h-6 text-primary" />
          </div>
          <p className="text-muted-foreground text-base">Total Earnings</p>
          <p className="text-4xl font-bold text-foreground mt-1">
            ₹{totalEarnings.toLocaleString("en-IN")}
          </p>
        </div>

        <div className="bg-card rounded-2xl border border-border p-6">
          <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mb-4">
            <Calendar className="w-6 h-6 text-primary" />
          </div>
          <p className="text-muted-foreground text-base">Sessions Completed</p>
          <p className="text-4xl font-bold text-foreground mt-1">
            {totalSessions}
          </p>
        </div>

        <div className="bg-card rounded-2xl border border-border p-6">
          <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mb-4">
            <Clock className="w-6 h-6 text-primary" />
          </div>
          <p className="text-muted-foreground text-base">Total Hours</p>
          <p className="text-4xl font-bold text-foreground mt-1">
            {totalHours}h
          </p>
        </div>
      </div>

      {/* Earnings Chart */}
      <div className="bg-card rounded-2xl border border-border p-6 lg:p-8">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
          <h2 className="text-2xl font-bold text-foreground">
            Earnings Overview
          </h2>
          <div className="flex gap-2">
            {["week", "month", "year"].map((period) => (
              <button
                key={period}
                onClick={() => setSelectedPeriod(period)}
                className={cn(
                  "px-4 py-2 rounded-lg text-base font-medium transition-all capitalize",
                  selectedPeriod === period
                    ? "bg-primary text-primary-foreground"
                    : "bg-muted text-muted-foreground hover:text-foreground"
                )}
              >
                {period}
              </button>
            ))}
          </div>
        </div>

        {/* Simple Bar Chart */}
        <div className="space-y-4">
          {monthlyData.slice(0, 6).map((month, index) => (
            <div key={month.period} className="flex items-center gap-4">
              <div className="w-28 text-base text-muted-foreground flex-shrink-0">
                {month.period.split(" ")[0].substring(0, 3)}
              </div>
              <div className="flex-1 h-10 bg-muted rounded-lg overflow-hidden">
                <div
                  className={cn(
                    "h-full rounded-lg transition-all duration-500",
                    index === 0 ? "bg-primary" : "bg-primary/60"
                  )}
                  style={{
                    width: `${(month.amount / Math.max(...monthlyData.map((m) => m.amount))) * 100}%`,
                  }}
                />
              </div>
              <div className="w-24 text-right text-lg font-bold text-foreground">
                ₹{month.amount.toLocaleString("en-IN")}
              </div>
            </div>
          ))}
        </div>

        {/* Stats */}
        <div className="grid sm:grid-cols-3 gap-6 mt-8 pt-8 border-t border-border">
          <div className="text-center">
            <p className="text-muted-foreground text-base">
              Avg. per Session
            </p>
            <p className="text-3xl font-bold text-primary mt-1">
              ₹{avgPerSession.toLocaleString("en-IN")}
            </p>
          </div>
          <div className="text-center">
            <p className="text-muted-foreground text-base">Sessions/Month</p>
            <p className="text-3xl font-bold text-primary mt-1">
              {Math.round(totalSessions / monthlyData.length)}
            </p>
          </div>
          <div className="text-center">
            <p className="text-muted-foreground text-base">Hours/Month</p>
            <p className="text-3xl font-bold text-primary mt-1">
              {Math.round(totalHours / monthlyData.length)}h
            </p>
          </div>
        </div>
      </div>

      {/* Recent Transactions */}
      <div className="bg-card rounded-2xl border border-border p-6 lg:p-8">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-foreground flex items-center gap-3">
            <CreditCard className="w-7 h-7 text-primary" />
            Recent Transactions
          </h2>
          <Button variant="ghost" className="text-primary text-lg">
            View All
          </Button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left py-4 px-2 text-base font-semibold text-muted-foreground">
                  Date
                </th>
                <th className="text-left py-4 px-2 text-base font-semibold text-muted-foreground">
                  Client
                </th>
                <th className="text-left py-4 px-2 text-base font-semibold text-muted-foreground hidden sm:table-cell">
                  Service
                </th>
                <th className="text-left py-4 px-2 text-base font-semibold text-muted-foreground hidden md:table-cell">
                  Hours
                </th>
                <th className="text-left py-4 px-2 text-base font-semibold text-muted-foreground">
                  Status
                </th>
                <th className="text-right py-4 px-2 text-base font-semibold text-muted-foreground">
                  Amount
                </th>
              </tr>
            </thead>
            <tbody>
              {recentTransactions.map((tx) => (
                <tr
                  key={tx.id}
                  className="border-b border-border/50 hover:bg-muted/30 transition-colors"
                >
                  <td className="py-4 px-2 text-base text-muted-foreground">
                    {tx.date}
                  </td>
                  <td className="py-4 px-2 text-lg font-medium text-foreground">
                    {tx.client}
                  </td>
                  <td className="py-4 px-2 text-base text-muted-foreground hidden sm:table-cell">
                    {tx.service}
                  </td>
                  <td className="py-4 px-2 text-base text-muted-foreground hidden md:table-cell">
                    {tx.hours}h
                  </td>
                  <td className="py-4 px-2">
                    <span
                      className={cn(
                        "px-3 py-1 rounded-full text-sm font-medium capitalize",
                        statusStyles[tx.status]
                      )}
                    >
                      {tx.status}
                    </span>
                  </td>
                  <td className="py-4 px-2 text-right text-xl font-bold text-primary">
                    ₹{tx.amount.toLocaleString("en-IN")}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Payout Info */}
      <div className="bg-primary/5 rounded-2xl border border-primary/20 p-6 lg:p-8">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
          <div>
            <h3 className="text-2xl font-bold text-foreground mb-2">
              Next Payout
            </h3>
            <p className="text-lg text-muted-foreground">
              Your earnings are automatically deposited every Friday
            </p>
          </div>
          <div className="text-center lg:text-right">
            <p className="text-muted-foreground text-base">Scheduled for</p>
            <p className="text-xl font-semibold text-foreground">
              April 4, 2026
            </p>
            <p className="text-3xl font-bold text-primary mt-2">₹8,500</p>
          </div>
        </div>
      </div>
    </div>
  );
}
