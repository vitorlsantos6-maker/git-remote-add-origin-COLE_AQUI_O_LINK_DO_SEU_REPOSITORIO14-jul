// Array global para simular o armazenamento das tarefas
let tarefas = [];

// Elementos do DOM
const formTarefa = document.getElementById('form-tarefa');
const listaAberto = document.getElementById('lista-aberto');
const listaAndamento = document.getElementById('lista-andamento');
const listaFinalizado = document.getElementById('lista-finalizado');

const qtdBaixa = document.getElementById('qtd-baixa');
const qtdMedia = document.getElementById('qtd-media');
const qtdAlta = document.getElementById('qtd-alta');

// Mapeamento de cores conforme o enunciado do projeto
const coresPrioridade = {
    'Baixa': '#4caf50',  // Verde
    'Média': '#ffc107',  // Amarelo
    'Alta': '#f44336'    // Vermelho
};

// Escuta o envio do formulário
formTarefa.addEventListener('submit', function(event) {
    event.preventDefault();

    // Captura os valores do formulário
    const titulo = document.getElementById('titulo').value;
    const responsavel = document.getElementById('responsavel').value;
    const prioridade = document.getElementById('prioridade').value;
    const data = document.getElementById('data').value;
    const descricao = document.getElementById('descricao').value;

    // Formata a data para padrão brasileiro (DD/MM/AAAA)
    const dataFormatada = data.split('-').reverse().join('/');

    // Cria o objeto da tarefa (Sempre inicia em "aberto")
    const novaTarefa = {
        id: Date.now(), // Gera um ID único simples baseado no timestamp
        titulo,
        responsavel,
        prioridade,
        data: dataFormatada,
        descricao,
        status: 'aberto' 
    };

    // Adiciona no array e reseta o formulário
    tarefas.push(novaTarefa);
    formTarefa.reset();

    // Atualiza a interface
    atualizarInterface();
});

// Função responsável por mudar o status da tarefa
function alterarStatus(id, novoStatus) {
    tarefas = tarefas.map(tarefa => {
        if (tarefa.id === id) {
            tarefa.status = novoStatus;
        }
        return tarefa;
    });
    atualizarInterface();
}

// Função para remover a tarefa do sistema
function excluirTarefa(id) {
    tarefas = tarefas.filter(tarefa => tarefa.id !== id);
    atualizarInterface();
}

// Função que calcula e exibe as quantidades de prioridades atualizadas
function atualizarContadores() {
    let baixa = 0;
    let media = 0;
    let alta = 0;

    tarefas.forEach(tarefa => {
        if (tarefa.prioridade === 'Baixa') baixa++;
        if (tarefa.prioridade === 'Média') media++;
        if (tarefa.prioridade === 'Alta') alta++;
    });

    qtdBaixa.textContent = baixa;
    qtdMedia.textContent = media;
    qtdAlta.textContent = alta;
}

// Renderiza as tarefas nas respectivas colunas
function atualizarInterface() {
    // Limpa as listas atuais antes de renderizar
    listaAberto.innerHTML = '';
    listaAndamento.innerHTML = '';
    listaFinalizado.innerHTML = '';

    tarefas.forEach(tarefa => {
        // Cria a estrutura do card respeitando as tags h3, h2 e p exigidas
        const card = document.createElement('div');
        card.className = 'card';
        card.style.borderLeftColor = coresPrioridade[tarefa.prioridade];

        // Montagem do conteúdo do Card
        card.innerHTML = `
            <h3>${tarefa.titulo}</h3>
            <h2>Responsável: ${tarefa.responsavel}</h2>
            <h2>Data: ${tarefa.data} | Prioridade: ${tarefa.prioridade}</h2>
            <p>${tarefa.descricao}</p>
            <div class="card-links">
                ${gerarLinksAcao(tarefa)}
            </div>
        `;

        // Direciona o card para sua respectiva coluna
        if (tarefa.status === 'aberto') {
            listaAberto.appendChild(card);
        } else if (tarefa.status === 'andamento') {
            listaAndamento.appendChild(card);
        } else if (tarefa.status === 'finalizado') {
            listaFinalizado.appendChild(card);
        }
    });

    // Atualiza os contadores no topo
    atualizarContadores();
}

// Gera os links dinamicamente baseado no status atual do card
function gerarLinksAcao(tarefa) {
    let linksHtml = '';

    if (tarefa.status === 'aberto') {
        linksHtml += `<a class="lnk-andamento" onclick="alterarStatus(${tarefa.id}, 'andamento')">Iniciar</a>`;
        linksHtml += `<a class="lnk-finalizar" onclick="alterarStatus(${tarefa.id}, 'finalizado')">Finalizar</a>`;
    } else if (tarefa.status === 'andamento') {
        linksHtml += `<a class="lnk-reabrir" onclick="alterarStatus(${tarefa.id}, 'aberto')">Reabrir</a>`;
        linksHtml += `<a class="lnk-finalizar" onclick="alterarStatus(${tarefa.id}, 'finalizado')">Finalizar</a>`;
    } else if (tarefa.status === 'finalizado') {
        linksHtml += `<a class="lnk-reabrir" onclick="alterarStatus(${tarefa.id}, 'aberto')">Reabrir</a>`;
    }

    // Opção para excluir tarefas
    linksHtml += `<a class="lnk-excluir" onclick="excluirTarefa(${tarefa.id})">Excluir</a>`;

    return linksHtml;
}