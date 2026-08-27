import Sidebar from "@/components/ui/Sidebar";
import MobileNav from "@/components/ui/MobileNav";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col lg:flex-row min-h-screen bg-surface text-on-surface">
      <Sidebar />
      <MobileNav />
      <div className="flex-1 lg:ml-[260px] w-full max-w-[100vw] overflow-x-hidden">
        {/* Espacio para header superior si fuera necesario, sino renderizamos directo */}
        {children}
      </div>
    </div>
  );
}
