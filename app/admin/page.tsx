import { auth, signOut } from "@/auth";
import { isAdminEmail } from "@/src/lib/admin-auth";
import Link from "next/link";
import { redirect } from "next/navigation";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export default async function AdminPage() {
  const session = await auth();
  const user = session?.user;

  if (!user?.email) {
    redirect("/login");
  }

  if (!isAdminEmail(user.email)) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-slate-50 px-4 py-10">
        <div className="w-full max-w-lg rounded-2xl bg-white p-8 text-center shadow-sm ring-1 ring-slate-100">
          <h1 className="text-2xl font-bold text-slate-900">Akses Ditolak</h1>
          <p className="mt-3 text-slate-700">
            Akun Anda tidak memiliki akses sebagai admin.
          </p>
          <Link
            href="/"
            className="mt-6 inline-flex items-center justify-center rounded-xl bg-slate-900 px-4 py-2 text-sm font-medium text-white transition hover:bg-slate-700"
          >
            Kembali ke kuesioner
          </Link>
        </div>
      </main>
    );
  }

  const { getAdminSummary } = await import("@/src/lib/summary");
  const data = await getAdminSummary();

  return (
    <main className="min-h-screen bg-slate-50 p-6">
      <div className="mx-auto max-w-6xl space-y-6">
        <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-100">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <h1 className="text-2xl font-bold text-slate-900">Dashboard Admin</h1>
              <p className="mt-2 text-slate-600">
                Total pengirim masukan: <strong>{data.totalRespondents}</strong>
              </p>
              <div className="mt-4 rounded-xl bg-slate-50 px-4 py-3 text-sm text-slate-700">
                <p>
                  Login sebagai <strong>{user.name ?? "Admin"}</strong>
                </p>
                <p className="mt-1 break-all text-slate-500">{user.email}</p>
              </div>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row">
              <a
                href="/api/admin/export"
                className="inline-flex items-center justify-center rounded-xl bg-emerald-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-emerald-700"
              >
                Download Hasil Kuesioner
              </a>
              <form
                action={async () => {
                  "use server";

                  await signOut({ redirectTo: "/login" });
                }}
              >
                <button
                  type="submit"
                  className="inline-flex w-full items-center justify-center rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-50"
                >
                  Logout
                </button>
              </form>
            </div>
          </div>
        </div>

        <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-100">
          <h2 className="mb-4 text-xl font-bold text-slate-900">
            Masukan Terbaru
          </h2>

          <div className="space-y-4">
            {data.recentSubmissions.map((submission) => (
              <div
                key={submission.id}
                className="rounded-xl border border-slate-200 p-4"
              >
                <div className="flex flex-col gap-1 md:flex-row md:items-center md:justify-between">
                  <p className="font-semibold text-slate-900">{submission.name}</p>
                  <p className="text-sm text-slate-500">
                    {new Date(submission.createdAt).toLocaleString("id-ID")}
                  </p>
                </div>
                <p className="mt-3 whitespace-pre-wrap text-sm text-slate-700">
                  {submission.feedback}
                </p>

                <div className="mt-4 grid gap-4 md:grid-cols-2">
                  <div className="space-y-2">
                    <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                      Gambar
                    </p>
                    {submission.imageUrl ? (
                      <a href={submission.imageUrl} target="_blank" rel="noreferrer">
                        <img
                          src={submission.imageUrl}
                          alt="Lampiran gambar"
                          className="max-h-64 w-full rounded-lg border border-slate-200 object-contain"
                        />
                      </a>
                    ) : (
                      <p className="text-sm text-slate-500">Tidak ada gambar.</p>
                    )}
                  </div>

                  <div className="space-y-2">
                    <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                      Screenshot
                    </p>
                    {submission.screenshotUrl ? (
                      <a
                        href={submission.screenshotUrl}
                        target="_blank"
                        rel="noreferrer"
                      >
                        <img
                          src={submission.screenshotUrl}
                          alt="Lampiran screenshot"
                          className="max-h-64 w-full rounded-lg border border-slate-200 object-contain"
                        />
                      </a>
                    ) : (
                      <p className="text-sm text-slate-500">Tidak ada screenshot.</p>
                    )}
                  </div>
                </div>
              </div>
            ))}

            {data.recentSubmissions.length === 0 && (
              <div className="rounded-xl bg-slate-50 p-4 text-sm text-slate-600">
                Belum ada masukan yang masuk.
              </div>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}
