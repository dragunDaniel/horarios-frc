import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import ScheduleGrid from "@/components/features/ScheduleGrid";

export const runtime = "edge";

export default async function HorarioPage() {
  const cookieStore = await cookies();
  const sessionToken = cookieStore.get("session_token");

  if (!sessionToken) {
    redirect("/");
  }

  return (
    <main className="p-0 lg:p-10 lg:max-w-7xl mx-auto font-body-md h-[calc(100dvh-64px)] landscape:h-[calc(100dvh-44px)] lg:h-screen flex flex-col">
      <ScheduleGrid />
    </main>
  );
}
