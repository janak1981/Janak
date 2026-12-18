import type { Metadata } from "next";
import { connection } from "next/server";
import { isPasswordConfigured, isSignedIn, MIN_PASSWORD_LENGTH } from "@/lib/session";
import { isStorageConfigured, readContent } from "@/lib/storage";
import { AdminApp } from "./admin-app";
import { AdminLogin } from "./admin-login";

export const metadata: Metadata = { title: "Site admin", robots: { index: false, follow: false } };

export default async function AdminPage() {
  await connection();
  if (!(await isSignedIn())) {
    return <AdminLogin passwordConfigured={isPasswordConfigured()} minLength={MIN_PASSWORD_LENGTH} />;
  }
  let content;
  try {
    content = await readContent();
  } catch (error) {
    console.error("The admin could not load content:", error);
    return (
      <main className="simple-screen">
        <h1>Your content couldn’t be loaded</h1>
        <p>Nothing has been changed. The editor stays closed until your saved text can be read, so it can’t be overwritten. Reload this page in a minute.</p>
      </main>
    );
  }
  return <AdminApp initialContent={content} storageConfigured={isStorageConfigured()} />;
}
