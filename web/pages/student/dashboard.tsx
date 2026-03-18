import { useEffect, useState } from "react";
import { me, UserMe } from "../../lib/auth";
import { api } from "../../lib/api";

type RecordItem = {
  id: number;
  subject: string;
  term: string;
  score: string;
};

type TaskItem = {
  id: number;
  title: string;
  description: string;
  completed: boolean;
};

export default function StudentDashboard() {
  const [user, setUser] = useState<UserMe | null>(null);
  const [records, setRecords] = useState<RecordItem[]>([]);
  const [tasks, setTasks] = useState<TaskItem[]>([]);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function load() {
      try {
        const u = await me();
        setUser(u);
        const [recordsRes, tasksRes] = await Promise.all([
          api.get("/records/"),
          api.get("/tasks/"),
        ]);
        setRecords(recordsRes.data);
        setTasks(tasksRes.data);
      } catch (e) {
        console.error(e);
        setError("Sem autenticação. Faça login primeiro.");
      }
    }
    load();
  }, []);

  return (
    <div className="dashboard-columns">
      <section className="card">
        <div className="card-header">
          <div>
            <div className="pill">Painel do Estudante</div>
            <h1 className="card-title" style={{ marginTop: "0.5rem" }}>
              Notas e tarefas
            </h1>
          </div>
          <span className="card-subtitle">{user ? user.username : "..."}</span>
        </div>

        {error && <div className="tag tag-danger">{error}</div>}

        <div style={{ marginTop: "1rem" }}>
          <div className="field-label">Notas</div>
          <div style={{ display: "grid", gap: "0.6rem", marginTop: "0.4rem" }}>
            {records.map((r) => (
              <div key={r.id} className="card" style={{ padding: "0.8rem 1rem" }}>
                <div className="card-header">
                  <div className="card-title">{r.subject}</div>
                  <span className="tag tag-success">{r.score}</span>
                </div>
                <div className="card-subtitle">{r.term}</div>
              </div>
            ))}
            {records.length === 0 && (
              <div className="card-subtitle">Sem registos ainda.</div>
            )}
          </div>
        </div>
      </section>

      <aside className="card">
        <div className="card-header">
          <h2 className="card-title">Tarefas</h2>
          <span className="card-subtitle">pendentes</span>
        </div>
        <div style={{ display: "grid", gap: "0.6rem" }}>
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
      </aside>
    </div>
  );
}

