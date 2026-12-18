import { redirect } from "next/navigation";

// Sign-in lives at /admin. This keeps older bookmarks working.
export default function AdminLoginRedirect() {
  redirect("/admin");
}
