import { useEffect, useState } from "react";
import { api } from "../../lib/api";
import { me, UserMe } from "../../lib/auth";

type StudentItem = {
  id: number;
  full_name: string;
  grade: string;
};

type TaskItem = {
  id: number;
  title: string;
  description: string;
  completed: boolean;
};

export default function ParentDashboard() {
  const [user, setUser] = useState<UserMe | null>(null);
  const [students, setStudents] = useState<StudentItem[]>([]);
  const [tasks, setTasks] = useState<TaskItem[]>([]);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function load() {
      try {
        const u = await me();
        setUser(u);
        const [studentsRes, tasksRes] = await Promise.all([
          api.get("/students/"),
          api.get("/tasks/"),
        ]);
        setStudents(studentsRes.data);
        setTasks(tasksRes.data);
      } catch (e) {
        console.error(e);
        setError("Sem autenticação. Faça login como PARENT.");
      }
    }
    load();
  }, []);

  return (
    <div className="dashboard-columns">
      <section className="card">
        <div className="card-header">
          <div>
            <div className="pill">Painel do Encarregado</div>
            <h1 className="card-title" style={{ marginTop: "0.5rem" }}>
              Acompanhamento académico
            </h1>
          </div>
          <span className="card-subtitle">{user ? user.username : "..."}</span>
        </div>
        {error && <div className="tag tag-danger">{error}</div>}
        <p className="card-subtitle" style={{ marginBottom: "0.8rem" }}>
          Consulte notas, tarefas e avisos importantes dos seus educandos numa
          experiência pensada para mobile e desktop.
        </p>
        <div style={{ display: "grid", gap: "0.6rem", marginBottom: "0.8rem" }}>
          <div>
            <div className="field-label">Educandos (API)</div>
            <div style={{ display: "grid", gap: "0.6rem", marginTop: "0.4rem" }}>
              {students.map((s) => (
                <div key={s.id} className="card" style={{ padding: "0.8rem 1rem" }}>
                  <div className="card-header">
                    <div className="card-title">{s.full_name}</div>
                    <span className="tag tag-success">{s.grade}</span>
                  </div>
                </div>
              ))}
              {students.length === 0 && (
                <div className="card-subtitle">Sem educandos associados ainda.</div>
              )}
            </div>
          </div>
        </div>
        <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: "0.8rem" }}>
          <li className="card" style={{ padding: "0.8rem 1rem" }}>
            <div className="field-label">Notas e presenças</div>
            <p className="card-subtitle">
              Use `/api/students/` e `/api/records/` para mostrar o histórico académico
              de cada filho associado.
            </p>
          </li>
          <li className="card" style={{ padding: "0.8rem 1rem" }}>
            <div className="field-label">Tarefas pendentes</div>
            <p className="card-subtitle">
              Mostre as tarefas atribuídas ao educando e o respetivo estado de
              conclusão usando `/api/tasks/`.
            </p>
          </li>
        </ul>
      </section>
      <aside className="card">
        <div className="card-header">
          <h2 className="card-title">Experiência mobile-first</h2>
        </div>
        <div style={{ display: "grid", gap: "0.6rem", marginBottom: "0.8rem" }}>
          <div className="field-label">Tarefas (API)</div>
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
        <p className="card-subtitle">
          Os mesmos dados exibidos aqui podem ser consumidos pela app mobile Expo para
          garantir continuidade da experiência em qualquer dispositivo.
        </p>
      </aside>
    </div>
  );
}

