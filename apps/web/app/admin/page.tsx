import { Suspense } from "react";
import { redirect } from "next/navigation";
import { getAdmin } from "@/lib/admin";
import { Button } from "@/components/ui/button";
import { signOut } from "./actions";

export default function AdminHome() {
  return (
    <main className="mx-auto flex w-full max-w-3xl flex-col gap-6 px-4 py-16">
      <h1 className="text-2xl font-semibold">Quản trị</h1>
      <Suspense fallback={<p className="text-muted-foreground">Đang kiểm tra đăng nhập…</p>}>
        <SignedIn />
      </Suspense>
    </main>
  );
}

// Reads the session cookie, so it renders per request behind Suspense.
async function SignedIn() {
  const admin = await getAdmin();
  if (!admin) redirect("/admin/login");
  return (
    <div className="flex items-center justify-between gap-4">
      <p>
        Đang đăng nhập: <strong>{admin.email}</strong>
      </p>
      <form action={signOut}>
        <Button type="submit" variant="outline">
          Đăng xuất
        </Button>
      </form>
    </div>
  );
}
