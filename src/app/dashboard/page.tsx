import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Dashboard | DevHub",
  description: "Your developer knowledge workspace.",
};

export default function DashboardPage() {
  return (
    <>
      <h1 className="sr-only">Dashboard</h1>
      <h2 className="text-lg font-semibold tracking-tight">Main</h2>
    </>
  );
}
