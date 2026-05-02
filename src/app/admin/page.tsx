import { redirect } from "next/navigation";

// Admin area version marker
export const ADMIN_VERSION = "0.23";

export default function AdminPage() {
  redirect("/admin/panel");
}
