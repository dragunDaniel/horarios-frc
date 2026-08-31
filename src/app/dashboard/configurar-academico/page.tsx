import { redirect } from "next/navigation";

export const runtime = "edge";

export default function ConfigurarAcademicoPage() {
  redirect("/dashboard/academico");
}
