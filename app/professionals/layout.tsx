import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Our Professionals - Elderly Connect",
  description:
    "Browse our verified tech helpers ready to assist seniors with digital devices and technology.",
};

export default function ProfessionalsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
