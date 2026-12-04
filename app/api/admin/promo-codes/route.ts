import { prisma } from "@/lib/prisma";
import { isAdmin } from "@/lib/admin-auth";

export async function GET() {
  if (!(await isAdmin())) return Response.json({ error: "Unauthorized" }, { status: 401 });
  const promos = await prisma.raritetPromoCode.findMany({ orderBy: { createdAt: "desc" } });
  return Response.json({ promos }, { headers: { "Cache-Control": "no-store" } });
}

export async function POST(request: Request) {
  if (!(await isAdmin())) return Response.json({ error: "Unauthorized" }, { status: 401 });
  const data: unknown = await request.json().catch(() => null);
  const body = data as { code?: unknown; percent?: unknown } | null;
  const code = typeof body?.code === "string" ? body.code.trim().toUpperCase() : "";
  const percent = Number(body?.percent);
  if (!/^[A-Z0-9_-]{3,32}$/.test(code) || !Number.isInteger(percent) || percent < 1 || percent > 90) return Response.json({ error: "Invalid promo" }, { status: 400 });
  try {
    const promo = await prisma.raritetPromoCode.create({ data: { code, percent } });
    return Response.json({ promo }, { status: 201 });
  } catch {
    return Response.json({ error: "Code already exists" }, { status: 409 });
  }
}

export async function PATCH(request: Request) {
  if (!(await isAdmin())) return Response.json({ error: "Unauthorized" }, { status: 401 });
  const data: unknown = await request.json().catch(() => null);
  const body = data as { id?: unknown; active?: unknown } | null;
  if (typeof body?.id !== "string" || typeof body.active !== "boolean") return Response.json({ error: "Invalid request" }, { status: 400 });
  const promo = await prisma.raritetPromoCode.update({ where: { id: body.id }, data: { active: body.active } });
  return Response.json({ promo });
}

export async function DELETE(request: Request) {
  if (!(await isAdmin())) return Response.json({ error: "Unauthorized" }, { status: 401 });
  const id = new URL(request.url).searchParams.get("id");
  if (!id) return Response.json({ error: "Required" }, { status: 400 });
  await prisma.raritetPromoCode.delete({ where: { id } });
  return Response.json({ success: true });
}
