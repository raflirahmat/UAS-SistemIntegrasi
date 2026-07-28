import { requireAdminApiAccess } from "@/src/lib/admin-auth";

export const runtime = "nodejs";

export async function GET() {
  const adminAccess = await requireAdminApiAccess();

  if (adminAccess instanceof Response) {
    return adminAccess;
  }

  try {
    const { getAdminSummary } = await import("@/src/lib/summary");
    const data = await getAdminSummary();
    return Response.json(data);
  } catch (error) {
    console.error("Failed to fetch admin summary:", error);
    return Response.json(
      { message: "Terjadi kesalahan server" },
      { status: 500 }
    );
  }
}
