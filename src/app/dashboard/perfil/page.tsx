import { redirect } from "next/navigation";

export const runtime = "edge";

export default function PerfilPage() {
  // Redirigir temporalmente a la carga de datos ya que no hay pantalla de perfil aún
  redirect("/dashboard/configurar-horario");
}
