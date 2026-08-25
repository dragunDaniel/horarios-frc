import { cookies } from "next/headers";
import { redirect } from "next/navigation";

import ScheduleGrid from "@/components/features/ScheduleGrid";

export const runtime = "edge";

export default async function DashboardPage() {
  const cookieStore = await cookies();
  const sessionToken = cookieStore.get("session_token");

  if (!sessionToken) {
    redirect("/");
  }

  return (
    <main className="p-10 max-w-7xl mx-auto font-body-md">
      <ScheduleGrid />

      <div className="mt-8 p-4 bg-primary/10 text-primary rounded-md border border-primary/20">
        Debug Token de sesión actual: {sessionToken.value}
      </div>
    </main>
  );
}
