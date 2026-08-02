//armazenar tarefas cadastradas
let tarefas = [];
let filtroAtual = "todos";

// cadastro de novas tarefas 
function adicionarTarefa() {

    const titulo = prompt("Título:");

    if (!titulo) return;

    const descricao = prompt("Descrição:");

    let categoria = prompt(
        "Categoria (trabalho, estudo, entretenimento, familia):"
    );

    if (!categoria) {
        categoria = "trabalho";
    }

    categoria = categoria.toLowerCase().trim();

//classe css para cor dos cards
    const cores = [
        "card-azul",
        "card-verde",
        "card-rosa"
    ];

    const corAleatoria =
        cores[Math.floor(Math.random() * cores.length)];

//inserir tarefa
    tarefas.push({
        id: Date.now(),
        titulo: titulo,
        descricao: descricao,
        categoria: categoria,
        cor: corAleatoria,
        concluida: false
    });

    filtroAtual = "todos";

    renderizarTarefas();
}

//filtrar tarefas
function filtrarTarefas(categoria) {

    filtroAtual = categoria.toLowerCase();

    renderizarTarefas();
}

/* excluir tarefas */
function excluirTarefa(id) {

    tarefas = tarefas.filter(
        tarefa => tarefa.id !== id
    );

    renderizarTarefas();
}

//concluir tarefa
function concluirTarefa(id) {

    tarefas = tarefas.map(tarefa => {

        if (tarefa.id === id) {

            return {
                ...tarefa,
                concluida: !tarefa.concluida
            };
        }

        return tarefa;
    });

    renderizarTarefas();
}

function adicionarCategoria() {

    const nome = prompt("Nome da nova categoria:");

    if (!nome) return;

    const categoria = nome.toLowerCase().trim();

    const listaCategorias = document.getElementById("categorias");

    const cores = [
        "roxo",
        "azul",
        "vermelho",
        "verde"
    ];

    const corAleatoria =
        cores[Math.floor(Math.random() * cores.length)];

    const item = document.createElement("li");

    item.onclick = function () {
        filtrarTarefas(categoria);
    };

    item.innerHTML = `
        <span class="bolinha ${corAleatoria}"></span>

        <span>${nome}</span>

        <button
            class="botao-remover-categoria"
            onclick="event.stopPropagation(); excluirCategoria(this,'${categoria}')">
            ✖
        </button>
    `;

    listaCategorias.appendChild(item);

}
  
//Excluir categoria
function excluirCategoria(botao, categoria) {

    if (!confirm("Deseja excluir esta categoria?")) {
        return;
    }

    // Remove todas as tarefas da categoria
    tarefas = tarefas.filter(function (tarefa) {
        return tarefa.categoria !== categoria;
    });

    // Remove a categoria da barra lateral
    botao.parentElement.remove();

    // Volta a mostrar todas as tarefas
    filtroAtual = "todos";

    renderizarTarefas();
}
//mostrar tarefas na tela
function renderizarTarefas() {

    const lista =
        document.getElementById("listaTarefas");

    lista.innerHTML = "";

    const tarefasFiltradas = tarefas.filter(tarefa => {

        return (
            filtroAtual === "todos" ||
            tarefa.categoria === filtroAtual
        );

    });

    tarefasFiltradas.forEach(tarefa => {

        //criar cards
        const card = document.createElement("div");

        card.innerHTML = `
        
            <div class="card ${tarefa.cor}">
            
                <h3 style="
                    text-decoration:
                    ${tarefa.concluida ? "line-through" : "none"};
                ">
                    ${tarefa.titulo}
                </h3>

                <p>${tarefa.descricao || ""}</p>

                <small>
                    📂 ${tarefa.categoria}
                </small>

                <br><br>

                <button
                    class="botao-concluir"
                    onclick="concluirTarefa(${tarefa.id})"
                >
                    ${tarefa.concluida
                        ? "Desfazer"
                        : "Concluir"}
                </button>

                <button 
                    class="botao-excluir"
                    onclick="excluirTarefa(${tarefa.id})"
                >
                    Excluir
                </button>

            </div>
        `;
// card na lista de tarefas da tela
        lista.appendChild(card);

    });
}
