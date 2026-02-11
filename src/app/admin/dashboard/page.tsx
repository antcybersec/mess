import { redirect } from "next/navigation";
import { isAdmin } from "@/lib/auth";
import AdminDashboard from "./AdminDashboard";

export default async function AdminDashboardPage() {
  const admin = await isAdmin();
  if (!admin) {
    redirect("/admin");
  }
  return <AdminDashboard />;
}
