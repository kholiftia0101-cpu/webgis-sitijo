
import Header from "@/components/layout/header";
import PasswordInput from "./PasswordInput";
import "./signin.css";

type SigninPageProps = {
  searchParams: Promise<{
    error?: string;
    redirect?: string;
  }>;
};

const errorMessages: Record<string, string> = {
  empty: "Username dan password harus diisi.",
  username: "Username tidak ditemukan.",
  password: "Password salah.",
  database: "Terjadi kesalahan saat mengakses database.",
  server: "Terjadi kesalahan pada server.",
};

export default async function SigninPage({
  searchParams,
}: SigninPageProps) {
  const params = await searchParams;

  const error = params.error
    ? errorMessages[params.error]
    : undefined;

  const redirectTo =
    params.redirect?.startsWith("/") &&
    !params.redirect.startsWith("//")
      ? params.redirect
      : "/";

  return (
    <>
      {/* Header SITIJO asli */}
      <Header />

      <main className="page-signin">
        <div className="login-container">
          <div className="login-box">

            {/* Heading */}
            <div className="login-heading">
              <div className="login-icon">
                <span>✦</span>
              </div>

              <h1>Selamat Datang</h1>

              <p>
                Silakan masuk untuk mengakses
                Sistem Informasi Infrastruktur
                Kota Yogyakarta
              </p>
            </div>

            {/* Pesan error */}
            {error && (
              <div className="login-error" role="alert">
                <span className="error-icon">!</span>
                <span>{error}</span>
              </div>
            )}

            {/* Form login */}
            <form
              action="/api/auth/cek_signin"
              method="POST"
              className="login-form"
            >
              <input
                type="hidden"
                name="redirect"
                value={redirectTo}
              />

              {/* Username */}
              <div className="login-field">
                <label htmlFor="username">
                  Username
                </label>

                <div className="input-wrapper">
                  <span className="input-icon">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <circle cx="12" cy="8" r="4" />
                      <path d="M4 21c0-4.2 3.6-7 8-7s8 2.8 8 7" />
                    </svg>
                  </span>

                  <input
                    type="text"
                    id="username"
                    name="username"
                    placeholder="Masukkan username"
                    autoComplete="username"
                    required
                  />
                </div>
              </div>

              {/* Password */}
              <div className="login-field">
                <label htmlFor="password">
                  Password
                </label>

                <PasswordInput />
              </div>

              {/* Remember me */}
              <div className="remember">
                <input
                  type="checkbox"
                  id="remember"
                  name="remember"
                />

                <label htmlFor="remember">
                  Remember me
                </label>
              </div>

              {/* Tombol masuk */}
              <button
                type="submit"
                className="login-button"
              >
                <span>Masuk</span>
                <span className="button-arrow">→</span>
              </button>
            </form>

            {/* Footer */}
            <div className="login-footer">
              <span className="footer-line"></span>

              <p>
                Sistem Informasi Infrastruktur
                Kota Yogyakarta
              </p>
            </div>

          </div>
        </div>
      </main>
    </>
  );
}
