"use client";

import { useActionState } from "react";
import { sendMagicLink, type LoginState } from "../actions";
import { Button } from "@/components/ui/button";

const messages: Record<LoginState["status"], string> = {
  idle: "",
  sent: "Nếu email hợp lệ, link đăng nhập đã được gửi. Hãy mở thư trên trình duyệt này.",
  invalid: "Email không hợp lệ.",
};

export function LoginForm({ failed }: { failed: boolean }) {
  const [state, action, pending] = useActionState<LoginState, FormData>(sendMagicLink, {
    status: "idle",
  });
  const message =
    state.status === "idle" && failed
      ? "Link đã hết hạn hoặc không hợp lệ, hãy gửi lại."
      : messages[state.status];

  return (
    <form action={action} className="flex w-full max-w-sm flex-col gap-3">
      <label htmlFor="email" className="text-sm font-medium">
        Email quản trị
      </label>
      <input
        id="email"
        name="email"
        type="email"
        required
        autoComplete="email"
        className="h-9 rounded-md border border-input bg-transparent px-3 text-sm outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
      />
      <Button type="submit" disabled={pending}>
        {pending ? "Đang gửi…" : "Gửi link đăng nhập"}
      </Button>
      <p role="status" className="min-h-5 text-sm text-muted-foreground">
        {message}
      </p>
    </form>
  );
}
