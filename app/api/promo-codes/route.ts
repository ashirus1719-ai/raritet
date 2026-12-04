import { prisma } from "@/lib/prisma";

export async function POST(request: Request) {
  const data: unknown = await request.json().catch(() => null);
  const code = data && typeof data === "object" && typeof (data as { code?: unknown }).code === "string" ? (data as { code: string }).code.trim().toUpperCase() : "";
  if (!/^[A-Z0-9_-]{3,32}$/.test(code)) return Response.json({ error: "invalid" }, { status: 400 });
  const promo = await prisma.raritetPromoCode.findUnique({ where: { code }, select: { percent: true, active: true } });
  if (!promo?.active) return Response.json({ error: "invalid" }, { status: 404 });
  return Response.json({ percent: promo.percent }, { headers: { "Cache-Control": "no-store" } });
}
