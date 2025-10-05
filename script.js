// Seleciona a nossa ul com a lista de tarefas no HTML
const tarefas = document.getElementById("listaTarefas");
// Faz uma requisição GET para a API externa para buscar todas as tarefas
fetch("https://crudcrud.com/api/b991c05c8e4f480bb860e1d7dcf337f0/tarefas")
.then(resposta => resposta.json()) // Converte o corpo da resposta em JSON
.then((listaDeTarefas) => {
    // Itera sobre cada tarefa da array
    listaDeTarefas.forEach(tarefa => {
        // Cria um novo elemento de lista (<li>) para cada tarefa
        const item = document.createElement("li");
        item.dataset.id = tarefa._id; // 👈 armazena o ID no <li>

        const texto = document.createElement("span");
        texto.textContent = tarefa.descricao;

        const botao = document.createElement("button");
        botao.textContent = "X";
        botao.setAttribute("data-action", "delete"); // 👈 marca que é botão de excluir

        item.appendChild(texto);
        item.appendChild(botao);
        //Adiciona o novo item à lista de tarefas no HTML
        tarefas.appendChild(item);   
    }); 
    });
// Adiciona um ouvinte de evento de click no botão "adicionar"
document.getElementById("add").addEventListener("click", ()=>{
    // Pega a descriçao que o usuário adicionou no input com ID tarefa
    const descricao = document.getElementById("tarefa").value;
    
    // Faz uma requisição POST para a API externa para criar a tarefa
    fetch("https://crudcrud.com/api/b991c05c8e4f480bb860e1d7dcf337f0/tarefas", {
        // Definido como POST, mas podemos usar GET, POST, UPDATE e DELETE
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        // Convertemos um objeto JS para um string JSON e passamos no corpo
        body: JSON.stringify({descricao: descricao})
    })
    .then(resposta => resposta.json())
    .then((tarefa) =>{
        // Cria um novo elemento de lista (<li>) para cada tarefa
          const item = document.createElement("li");
        item.dataset.id = tarefa._id; // 👈 armazena o ID no <li>

        const texto = document.createElement("span");
        texto.textContent = tarefa.descricao;

        const botao = document.createElement("button");
        botao.textContent = "X";
        botao.setAttribute("data-action", "delete"); // 👈 marca que é botão de excluir

        item.appendChild(texto);
        item.appendChild(botao);
        //Adiciona o novo item à lista de tarefas no HTML
        tarefas.appendChild(item);   
    }); 
    });

const API_BASE = "https://crudcrud.com/api/b991c05c8e4f480bb860e1d7dcf337f0/tarefas";
const ulTarefas = document.getElementById("listaTarefas");
ulTarefas.addEventListener("click", async (e) => {
    const btn = e.target;
    if (!(btn instanceof HTMLButtonElement)) return;
    if (btn.getAttribute("data-action") !== "delete") return;

    const li = btn.closest("li");
    const id = li?.dataset.id;
    if (!id) return;

    // (Opcional) confirmação
  const ok = confirm("Excluir esta tarefa?");
  if (!ok) return;

  btn.disabled = true;
  try {
    const resp = await fetch(`${API_BASE}/${encodeURIComponent(id)}`, { method: "DELETE" });
    // 200/204 = ok; 404 = já não existe (pode remover da UI mesmo assim)
    if (!resp.ok && resp.status !== 404) throw new Error(`DELETE ${resp.status}`);
    li.remove();
  } catch (err) {
    console.error(err);
    btn.disabled = false;
    alert("Não foi possível excluir. Tente novamente.");
  }
});
