import { useEffect, useState } from "react";
import { api } from "../../lib/api";
import { me, UserMe } from "../../lib/auth";

type Enrollment = {
  id: number;
  full_name: string;
  guardian_email: string;
  grade_requested: string;
  status: "PENDING" | "APPROVED" | "REJECTED";
  created_at: string;
};

export default function AdminDashboard() {
  const [user, setUser] = useState<UserMe | null>(null);
  const [enrollments, setEnrollments] = useState<Enrollment[]>([]);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function load() {
      try {
        const u = await me();
        setUser(u);
        const res = await api.get("/enrollments/");
        setEnrollments(res.data);
      } catch (e) {
        console.error(e);
        setError("Sem autenticação/permite. Faça login como ADMIN.");
      }
    }
    load();
  }, []);

  return (
    <div className="dashboard-columns">
      <section className="card">
        <div className="card-header">
          <div>
            <div className="pill">Painel do Administrador</div>
            <h1 className="card-title" style={{ marginTop: "0.5rem" }}>
              Matrículas e utilizadores
            </h1>
          </div>
          <span className="card-subtitle">{user ? user.username : "..."}</span>
        </div>

        {error && <div className="tag tag-danger">{error}</div>}

        <p className="card-subtitle" style={{ marginBottom: "0.8rem" }}>
          Aqui o administrador aprova pedidos de matrícula, cria contas de professores
          e encarregados e organiza as tarefas institucionais.
        </p>

        <div style={{ marginTop: "0.4rem", marginBottom: "0.8rem" }}>
          <div className="field-label">Matrículas recentes (API)</div>
          <div style={{ display: "grid", gap: "0.6rem", marginTop: "0.4rem" }}>
            {enrollments.map((en) => (
              <div key={en.id} className="card" style={{ padding: "0.8rem 1rem" }}>
                <div className="card-header">
                  <div className="card-title">{en.full_name}</div>
                  <span
                    className={`tag ${
                      en.status === "APPROVED"
                        ? "tag-success"
                        : en.status === "REJECTED"
                        ? "tag-danger"
                        : "tag-pending"
                    }`}
                  >
                    {en.status}
                  </span>
                </div>
                <div className="card-subtitle">
                  {en.grade_requested} · {en.guardian_email}
                </div>
              </div>
            ))}
            {enrollments.length === 0 && (
              <div className="card-subtitle">Sem matrículas ainda.</div>
            )}
          </div>
        </div>

        <ul
          style={{
            listStyle: "none",
            padding: 0,
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
            gap: "0.8rem",
          }}
        >
          <li className="card" style={{ padding: "0.8rem 1rem" }}>
            <div className="field-label">Pedidos de matrícula</div>
            <p className="card-subtitle">
              Filtre por status, aprove ou rejeite e associe o aluno a uma turma.
            </p>
          </li>
          <li className="card" style={{ padding: "0.8rem 1rem" }}>
            <div className="field-label">Gestão de utilizadores</div>
            <p className="card-subtitle">
              Crie perfis de Professor, Encarregado e Estudante com poucos cliques.
            </p>
          </li>
          <li className="card" style={{ padding: "0.8rem 1rem" }}>
            <div className="field-label">Tarefas institucionais</div>
            <p className="card-subtitle">
              Atribua tarefas a equipas específicas e acompanhe o cumprimento.
            </p>
          </li>
        </ul>
      </section>
      <aside className="card">
        <div className="card-header">
          <h2 className="card-title">Próximas ações</h2>
        </div>
        <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
          <li>
            <span className="tag tag-pending">Fluxo real</span>
            <p className="card-subtitle">
              O próximo passo é criar endpoints de aprovação/rejeição e um formulário de
              criação de utilizadores.
            </p>
          </li>
        </ul>
      </aside>
    </div>
  );
}

