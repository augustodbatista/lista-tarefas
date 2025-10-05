// ==================== CONFIG ====================
const API_BASE = "https://crudcrud.com/api/d8559895f79c4a5d9f3899b9807dc87c/clientes"; 


// ==================== ELEMENTOS =================
const form = document.getElementById("formCliente");
const nomeInput = document.getElementById("nome");
const emailInput = document.getElementById("email");
const tbody = document.getElementById("tabelaClientes");
const btnRecarregar = document.getElementById("btnRecarregar");
const estadoVazio = document.getElementById("estadoVazio");
const toast = document.getElementById("toast");

// ==================== HELPERS ===================
function mostrarToast(msg) {
  toast.textContent = msg;
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 1800);
}

function criarLinhaDOM(cliente) {
  const tr = document.createElement("tr");
  tr.dataset.id = cliente._id;

  const tdNome = document.createElement("td");
  tdNome.textContent = cliente.nome ?? "";

  const tdEmail = document.createElement("td");
  tdEmail.textContent = cliente.email ?? "";

  const tdAcoes = document.createElement("td");
  tdAcoes.className = "col-acoes";

  const btnExcluir = document.createElement("button");
  btnExcluir.type = "button";
  btnExcluir.className = "btn-danger";
  btnExcluir.textContent = "Excluir";
  btnExcluir.setAttribute("data-action", "delete");

  tdAcoes.appendChild(btnExcluir);
  tr.appendChild(tdNome);
  tr.appendChild(tdEmail);
  tr.appendChild(tdAcoes);

  return tr;
}

function renderLista(lista) {
  tbody.innerHTML = "";
  if (!lista || lista.length === 0) {
    estadoVazio.hidden = false;
    return;
  }
  estadoVazio.hidden = true;
  lista.forEach((cli) => tbody.appendChild(criarLinhaDOM(cli)));
}

// ==================== API =======================
async function carregarClientes() {
  try {
    const resp = await fetch(API_BASE);
    if (!resp.ok) throw new Error(`GET ${resp.status}`);
    const dados = await resp.json();
    renderLista(dados);
  } catch (e) {
    console.error(e);
    mostrarToast("Falha ao carregar clientes.");
  }
}

async function salvarCliente({ nome, email }) {
  const payload = { nome, email };
  const resp = await fetch(API_BASE, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  if (!resp.ok) throw new Error(`POST ${resp.status}`);
  return resp.json(); // retorna o objeto criado (com _id)
}

async function excluirCliente(id) {
  const resp = await fetch(`${API_BASE}/${encodeURIComponent(id)}`, {
    method: "DELETE",
  });
  if (!resp.ok && resp.status !== 404) {
    throw new Error(`DELETE ${resp.status}`);
  }
}

// ==================== EVENTOS ===================
form.addEventListener("submit", async (e) => {
  e.preventDefault();
  const nome = (nomeInput.value || "").trim();
  const email = (emailInput.value || "").trim();

  if (!nome || !email) {
    mostrarToast("Preencha nome e e-mail.");
    return;
  }

  try {
    const criado = await salvarCliente({ nome, email });
    tbody.appendChild(criarLinhaDOM(criado));
    estadoVazio.hidden = true;
    form.reset();
    nomeInput.focus();
    mostrarToast("Cliente cadastrado!");
  } catch (e) {
    console.error(e);
    mostrarToast("Falha ao salvar.");
  }
});

btnRecarregar.addEventListener("click", carregarClientes);

// Delegação: clique no botão Excluir
tbody.addEventListener("click", async (e) => {
  const btn = e.target;
  if (!(btn instanceof HTMLButtonElement)) return;
  if (btn.getAttribute("data-action") !== "delete") return;

  const tr = btn.closest("tr");
  const id = tr?.dataset.id;
  if (!id) return;

  const ok = confirm("Excluir este cliente?");
  if (!ok) return;

  btn.disabled = true;
  try {
    await excluirCliente(id);
    tr.remove();
    if (tbody.children.length === 0) estadoVazio.hidden = false;
    mostrarToast("Cliente excluído.");
  } catch (e2) {
    console.error(e2);
    btn.disabled = false;
    mostrarToast("Falha ao excluir.");
  }
});

// ==================== INICIALIZAÇÃO =============
carregarClientes();
