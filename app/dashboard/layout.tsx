import { DashboardSidebar } from "@/components/dashboard/sidebar";

export const metadata = {
  title: "Professional Dashboard - Elderly Connect",
  description: "Manage your profile, bookings, schedule, and earnings.",
};

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-background flex">
      <DashboardSidebar />
      <main className="flex-1 lg:ml-0">
        <div className="p-4 lg:p-8 pt-20 lg:pt-8">{children}</div>
      </main>
    </div>
  );
}
