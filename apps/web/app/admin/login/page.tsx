import { Suspense } from "react";
import { LoginForm } from "./login-form";

export default function AdminLogin({ searchParams }: PageProps<"/admin/login">) {
  return (
    <main className="flex flex-1 flex-col items-center justify-center gap-6 p-8">
      <h1 className="text-2xl font-semibold">Đăng nhập quản trị</h1>
      {/* searchParams are request data, so only the form waits for them. */}
      <Suspense fallback={<LoginForm failed={false} />}>
        <FormWithError searchParams={searchParams} />
      </Suspense>
    </main>
  );
}

async function FormWithError({ searchParams }: Pick<PageProps<"/admin/login">, "searchParams">) {
  const { error } = await searchParams;
  return <LoginForm failed={error !== undefined} />;
}
