import { FormEvent, useState } from "react";
import { api } from "../lib/api";

export default function Home() {
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = {
      full_name: (form.elements.namedItem("full_name") as HTMLInputElement).value,
      guardian_name: (form.elements.namedItem("guardian_name") as HTMLInputElement)
        .value,
      guardian_email: (form.elements.namedItem("guardian_email") as HTMLInputElement)
        .value,
      grade_requested: (form.elements.namedItem("grade_requested") as HTMLInputElement)
        .value,
      notes: (form.elements.namedItem("notes") as HTMLTextAreaElement).value,
    };
    setSubmitting(true);
    setSuccess(null);
    setError(null);
    try {
      await api.post(`/enrollments/`, data);
      setSuccess("Pedido de matrícula enviado com sucesso!");
      form.reset();
    } catch (err) {
      console.error(err);
      setError("Não foi possível enviar o pedido. Verifique os dados e tente novamente.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="layout-grid">
      <section className="card">
        <div className="card-header">
          <div>
            <div className="pill">Inscrições e Matrículas</div>
            <h1 className="card-title" style={{ marginTop: "0.5rem" }}>
              Plataforma moderna de gestão escolar
            </h1>
          </div>
          <span className="card-subtitle">
            Admin · Professores · Encarregados · Estudantes
          </span>
        </div>
        <p className="card-subtitle" style={{ marginBottom: "1rem" }}>
          Centralize matrículas, informações académicas e tarefas numa interface única,
          responsiva e optimizada para o dia-a-dia escolar.
        </p>
        <form onSubmit={handleSubmit}>
          <div className="two-column">
            <div className="field-group">
              <label className="field-label">Nome completo do estudante</label>
              <input
                name="full_name"
                required
                className="field-input"
                placeholder="Nome do aluno"
              />
            </div>
            <div className="field-group">
              <label className="field-label">Classe / Série pretendida</label>
              <input
                name="grade_requested"
                required
                className="field-input"
                placeholder="Ex: 7ª Classe"
              />
            </div>
          </div>
          <div className="two-column" style={{ marginTop: "0.6rem" }}>
            <div className="field-group">
              <label className="field-label">Nome do encarregado</label>
              <input
                name="guardian_name"
                required
                className="field-input"
                placeholder="Nome completo"
              />
            </div>
            <div className="field-group">
              <label className="field-label">Email do encarregado</label>
              <input
                type="email"
                name="guardian_email"
                required
                className="field-input"
                placeholder="email@exemplo.com"
              />
            </div>
          </div>
          <div style={{ marginTop: "0.6rem" }}>
            <div className="field-group">
              <label className="field-label">Observações adicionais</label>
              <textarea
                name="notes"
                className="field-textarea"
                placeholder="Informações médicas, necessidades especiais, transferência, etc."
              />
            </div>
          </div>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginTop: "1rem",
            }}
          >
            <button className="primary-button" disabled={submitting}>
              {submitting ? "Enviando..." : "Enviar pedido de matrícula"}
            </button>
            {success && <span className="tag tag-success">{success}</span>}
            {error && <span className="tag tag-danger">{error}</span>}
          </div>
        </form>
      </section>

      <aside className="card">
        <div className="card-header">
          <h2 className="card-title">Visão geral rápida</h2>
        </div>
        <ul
          style={{
            listStyle: "none",
            padding: 0,
            margin: 0,
            display: "flex",
            flexDirection: "column",
            gap: "0.8rem",
          }}
        >
          <li>
            <div className="field-label">Admin</div>
            <div className="card-subtitle">
              Aprovação de matrículas, gestão de utilizadores e tarefas globais.
            </div>
          </li>
          <li>
            <div className="field-label">Professor</div>
            <div className="card-subtitle">
              Lançamento de notas, acompanhamento da turma e tarefas pedagógicas.
            </div>
          </li>
          <li>
            <div className="field-label">Encarregado</div>
            <div className="card-subtitle">
              Consulta de desempenho, tarefas do educando e comunicação com a escola.
            </div>
          </li>
        </ul>
      </aside>
    </div>
  );
}

