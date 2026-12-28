import { revalidateTag } from "next/cache";
import { isAuthorized } from "@/lib/revalidate";

// POST with `Authorization: Bearer $REVALIDATE_SECRET` → pages using getCv() refresh on their next visit.
export async function POST(request: Request) {
  if (!isAuthorized(request.headers.get("authorization"), process.env.REVALIDATE_SECRET)) {
    return Response.json({ error: "unauthorized" }, { status: 401 });
  }
  revalidateTag("cv", "max");
  return Response.json({ revalidated: true });
}
