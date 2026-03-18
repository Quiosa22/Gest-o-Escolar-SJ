import type { AppProps } from "next/app";
import "../styles/globals.css";

export default function MyApp({ Component, pageProps }: AppProps) {
  return (
    <div className="app-root">
      <header className="app-header">
        <div className="logo">Gestão Escolar SJ</div>
        <nav className="top-nav">
          <a href="/">Início</a>
          <a href="/login">Entrar</a>
          <a href="/admin/dashboard">Admin</a>
          <a href="/teacher/dashboard">Professor</a>
          <a href="/parent/dashboard">Encarregado</a>
          <a href="/student/dashboard">Estudante</a>
        </nav>
      </header>
      <main className="app-main">
        <Component {...pageProps} />
      </main>
      <footer className="app-footer">
        © {new Date().getFullYear()} Gestão Escolar SJ
      </footer>
    </div>
  );
}

