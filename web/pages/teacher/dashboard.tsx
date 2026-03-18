import { useEffect, useState } from "react";
import { api } from "../../lib/api";
import { me, UserMe } from "../../lib/auth";

type TaskItem = {
  id: number;
  title: string;
  description: string;
  completed: boolean;
};

export default function TeacherDashboard() {
  const [user, setUser] = useState<UserMe | null>(null);
  const [tasks, setTasks] = useState<TaskItem[]>([]);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function load() {
      try {
        const u = await me();
        setUser(u);
        const res = await api.get("/tasks/");
        setTasks(res.data);
      } catch (e) {
        console.error(e);
        setError("Sem autenticação. Faça login como TEACHER.");
      }
    }
    load();
  }, []);

  return (
    <div className="dashboard-columns">
      <section className="card">
        <div className="card-header">
          <div>
            <div className="pill">Painel do Professor</div>
            <h1 className="card-title" style={{ marginTop: "0.5rem" }}>
              Turma, avaliações e tarefas
            </h1>
          </div>
          <span className="card-subtitle">{user ? user.username : "..."}</span>
        </div>
        {error && <div className="tag tag-danger">{error}</div>}
        <p className="card-subtitle" style={{ marginBottom: "0.8rem" }}>
          Planeie aulas, registe notas e acompanhe o progresso dos estudantes num único
          ecrã.
        </p>
        <div style={{ marginBottom: "0.8rem" }}>
          <div className="field-label">Tarefas (API)</div>
          <div style={{ display: "grid", gap: "0.6rem", marginTop: "0.4rem" }}>
            {tasks.map((t) => (
              <div key={t.id} className="card" style={{ padding: "0.8rem 1rem" }}>
                <div className="card-header">
                  <div className="card-title">{t.title}</div>
                  <span className={`tag ${t.completed ? "tag-success" : "tag-pending"}`}>
                    {t.completed ? "Concluída" : "Pendente"}
                  </span>
                </div>
                <div className="card-subtitle">{t.description}</div>
              </div>
            ))}
            {tasks.length === 0 && (
              <div className="card-subtitle">Sem tarefas atribuídas.</div>
            )}
          </div>
        </div>
        <ul
          style={{
            listStyle: "none",
            padding: 0,
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
            gap: "0.8rem",
          }}
        >
          <li className="card" style={{ padding: "0.8rem 1rem" }}>
            <div className="field-label">Lançamento de notas</div>
            <p className="card-subtitle">
              Use a API `/api/records/` para criar e atualizar avaliações por disciplina
              e trimestre.
            </p>
          </li>
          <li className="card" style={{ padding: "0.8rem 1rem" }}>
            <div className="field-label">Tarefas para estudantes</div>
            <p className="card-subtitle">
              Crie tarefas direccionadas à turma ou a alunos específicos via
              `/api/tasks/`.
            </p>
          </li>
        </ul>
      </section>
      <aside className="card">
        <div className="card-header">
          <h2 className="card-title">Sugestão de fluxo</h2>
        </div>
        <p className="card-subtitle">
          No login, utilize o `role` do utilizador autenticado para redirecionar
          automaticamente para este painel quando o perfil for `TEACHER`.
        </p>
      </aside>
    </div>
  );
}

