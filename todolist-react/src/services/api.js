const API_URL = "https://localhost:7004";

async function api(path, options = {}) {
    const token = localStorage.getItem("token");

    const res = await fetch(`${API_URL}${path}`, {
        ...options,
        headers: {
            "Content-Type": "application/json",
            ...(token ? { Authorization: `Bearer ${token}` } : {}),
            ...(options.headers || {}),
        },
        body: options.body ? JSON.stringify(options.body) : undefined,
    });

    if (res.status === 204) return null;

    const data = await res.json().catch(() => null);
    if (!res.ok) throw new Error(data?.message || `Erro ${res.status}`);
    return data;
}

// ── Auth ─────────────────────────────────────
export const authService = {
    // POST /api/auth/login → { token, usuario }
    login: (email, senha) =>
        api("/api/auth/login", { method: "POST", body: { email, senha } }),

    // POST /api/auth/register → usuario criado
    register: (nome, email, senha) =>
        api("/api/auth/register", { method: "POST", body: { nome, email, senha } }),
};

// ── Tarefas ───────────────────────────────────
export const tarefaService = {
    // GET /api/tarefa → lista as tarefas do usuário logado
    listar: () => api("/api/tarefa"),

    // POST /api/tarefa → cria uma nova tarefa
    criar: (titulo, descricao) =>
        api("/api/tarefa", { method: "POST", body: { titulo, descricao } }),

    // PUT /api/tarefa/{id} → atualiza título, descrição ou status
    atualizar: (id, dados) =>
        api(`/api/tarefa/${id}`, { method: "PUT", body: dados }),

    // DELETE /api/tarefa/{id} → remove a tarefa
    deletar: (id) => api(`/api/tarefa/${id}`, { method: "DELETE" }),
};

// ── Comentários ───────────────────────────────
export const comentarioService = {
    // GET /api/tarefas/{tarefaId}/comentarios
    listar: (tarefaId) => api(`/api/tarefas/${tarefaId}/comentarios`),

    // POST /api/tarefas/{tarefaId}/comentarios
    criar: (tarefaId, conteudo) =>
        api(`/api/tarefas/${tarefaId}/comentarios`, {
            method: "POST",
            body: { conteudo },
        }),

    // DELETE /api/tarefas/{tarefaId}/comentarios/{id}
    deletar: (tarefaId, id) =>
        api(`/api/tarefas/${tarefaId}/comentarios/${id}`, { method: "DELETE" }),
};
// Services/api.js
// Será responsável por todas as chamadas da sua API