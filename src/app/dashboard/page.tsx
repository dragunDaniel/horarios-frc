import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import StudentHub from "@/components/features/StudentHub";

export const runtime = "edge";

export default async function DashboardPage() {
  const cookieStore = await cookies();
  const sessionToken = cookieStore.get("session_token");

  if (!sessionToken) {
    redirect("/");
  }

  return (
    <main className="min-h-[calc(100dvh-64px)] lg:min-h-screen font-body-md overflow-y-auto">
      <StudentHub />
    </main>
  );
}
