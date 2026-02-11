import { redirect } from "next/navigation";
import { isAdmin } from "@/lib/auth";
import AdminLoginForm from "./AdminLoginForm";

export default async function AdminPage() {
  const admin = await isAdmin();
  if (admin) {
    redirect("/admin/dashboard");
  }
  return (
    <div className="flex min-h-screen items-center justify-center px-4">
      <div className="w-full max-w-md rounded-2xl border border-stone-200 bg-white p-8 shadow-lg">
        <div className="mb-6 text-center">
          <h1 className="text-2xl font-bold text-stone-900">Owner Login</h1>
          <p className="mt-1 text-sm text-stone-600">Ailfreak Mess Admin</p>
        </div>
        <AdminLoginForm />
      </div>
    </div>
  );
}
