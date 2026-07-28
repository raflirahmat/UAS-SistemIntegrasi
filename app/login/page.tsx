import { AuthError } from "next-auth";
import Link from "next/link";
import { redirect } from "next/navigation";

import { auth, signIn } from "@/auth";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

type LoginPageProps = {
  searchParams: Promise<{
    error?: string | string[];
  }>;
};

function getLoginErrorMessage(error: string | string[] | undefined): string | null {
  const code = Array.isArray(error) ? error[0] : error;

  if (!code) {
    return null;
  }

  if (code === "AccessDenied") {
    return "Login ditolak. Pastikan Anda memilih akun Google yang benar.";
  }

  if (code === "OAuthCallback" || code === "OAuthSignin") {
    return "Login dengan Google gagal. Coba lagi atau periksa konfigurasi OAuth.";
  }

  return "Login gagal. Silakan coba lagi.";
}

export default async function LoginPage({ searchParams }: LoginPageProps) {
  const session = await auth();

  if (session?.user?.email) {
    redirect("/admin");
  }

  const message = getLoginErrorMessage((await searchParams).error);

  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-50 px-4 py-10">
      <div className="w-full max-w-md rounded-2xl bg-white p-8 shadow-sm ring-1 ring-slate-100">
        <div className="space-y-2">
          <h1 className="text-2xl font-bold text-slate-900">Login Admin</h1>
          <p className="text-sm text-slate-600">
            Masuk dengan akun Google yang terdaftar sebagai admin.
          </p>
        </div>

        {message ? (
          <div className="mt-6 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
            {message}
          </div>
        ) : null}

        <form
          className="mt-6"
          action={async () => {
            "use server";

            try {
              await signIn("google", { redirectTo: "/admin" });
            } catch (error) {
              if (error instanceof AuthError) {
                redirect(`/login?error=${encodeURIComponent(error.type)}`);
              }

              throw error;
            }
          }}
        >
          <button
            type="submit"
            className="flex w-full items-center justify-center gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-800 transition hover:bg-slate-50"
          >
            <span className="grid h-5 w-5 place-items-center rounded-full bg-blue-600 text-xs font-bold text-white">
              G
            </span>
            Login dengan Google
          </button>
        </form>

        <Link
          href="/"
          className="mt-5 block text-center text-sm font-medium text-slate-600 hover:text-slate-900"
        >
          Kembali ke kuesioner
        </Link>
      </div>
    </main>
  );
}
