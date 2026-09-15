import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import DualAcademicoView from "@/components/features/DualAcademicoView";

export const runtime = "edge";

export default async function AcademicProgressPage() {
  const cookieStore = await cookies();
  const sessionToken = cookieStore.get("session_token");

  if (!sessionToken) {
    redirect("/");
  }

  return (
    <main className="flex flex-col h-[calc(100dvh-64px)] landscape:h-[calc(100dvh-44px)] lg:h-screen overflow-hidden">
      <DualAcademicoView />
    </main>
  );
}
