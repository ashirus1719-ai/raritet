import { prisma } from "@/lib/prisma";
import { isAdmin } from "@/lib/admin-auth";

export async function GET() {
  try {
    const row = await prisma.raritetStoreSetting.findUnique({ where: { settingKey: "holiday_snow" } });
    return Response.json({ forceSnow: row?.settingValue && typeof row.settingValue === "object" && "enabled" in row.settingValue ? Boolean((row.settingValue as { enabled?: unknown }).enabled) : false }, { headers: { "Cache-Control": "no-store" } });
  } catch {
    return Response.json({ forceSnow: false }, { headers: { "Cache-Control": "no-store" } });
  }
}

export async function PUT(request: Request) {
  if (!(await isAdmin())) return Response.json({ error: "Unauthorized" }, { status: 401 });
  const data: unknown = await request.json().catch(() => null);
  if (!data || typeof data !== "object" || typeof (data as { enabled?: unknown }).enabled !== "boolean") return Response.json({ error: "Invalid request" }, { status: 400 });
  await prisma.raritetStoreSetting.upsert({ where: { settingKey: "holiday_snow" }, create: { settingKey: "holiday_snow", settingValue: { enabled: (data as { enabled: boolean }).enabled } }, update: { settingValue: { enabled: (data as { enabled: boolean }).enabled } } });
  return Response.json({ success: true });
}
