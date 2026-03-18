import { FormEvent, useState } from "react";
import { login, me, roleToPath } from "../lib/auth";

export default function LoginPage() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const username = (form.elements.namedItem("username") as HTMLInputElement).value;
    const password = (form.elements.namedItem("password") as HTMLInputElement).value;

    setLoading(true);
    setError(null);
    try {
      await login(username, password);
      const user = await me();
      window.location.href = roleToPath(user.role);
    } catch (err) {
      console.error(err);
      setError("Login inválido. Verifique utilizador e palavra-passe.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="layout-grid">
      <section className="card">
        <div className="card-header">
          <div>
            <div className="pill">Autenticação</div>
            <h1 className="card-title" style={{ marginTop: "0.5rem" }}>
              Entrar na plataforma
            </h1>
          </div>
          <span className="card-subtitle">JWT · perfis por função</span>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="two-column">
            <div className="field-group">
              <label className="field-label">Utilizador</label>
              <input
                className="field-input"
                name="username"
                placeholder="ex: admin"
                required
              />
            </div>
            <div className="field-group">
              <label className="field-label">Palavra-passe</label>
              <input
                className="field-input"
                name="password"
                type="password"
                placeholder="********"
                required
              />
            </div>
          </div>

          <div style={{ display: "flex", gap: "0.8rem", marginTop: "1rem" }}>
            <button className="primary-button" disabled={loading}>
              {loading ? "Entrando..." : "Entrar"}
            </button>
            {error && <span className="tag tag-danger">{error}</span>}
          </div>

          <div style={{ marginTop: "1rem" }}>
            <div className="card-subtitle">
              Dica (demo): use as contas criadas pelo comando do backend{" "}
              <code>python manage.py seed_demo</code>.
            </div>
          </div>
        </form>
      </section>

      <aside className="card">
        <div className="card-header">
          <h2 className="card-title">Contas demo</h2>
          <span className="card-subtitle">para teste local</span>
        </div>
        <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
          <li className="card-subtitle">
            <strong>admin</strong> / Admin12345
          </li>
          <li className="card-subtitle">
            <strong>teacher</strong> / Teacher12345
          </li>
          <li className="card-subtitle">
            <strong>parent</strong> / Parent12345
          </li>
          <li className="card-subtitle">
            <strong>student</strong> / Student12345
          </li>
        </ul>
      </aside>
    </div>
  );
}

