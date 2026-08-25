import Sidebar from "@/components/ui/Sidebar";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen bg-surface text-on-surface">
      <Sidebar />
      <div className="flex-1 ml-[260px]">
        {/* Espacio para header superior si fuera necesario, sino renderizamos directo */}
        {children}
      </div>
    </div>
  );
}
