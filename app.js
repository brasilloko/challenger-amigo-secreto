//O princ// Variáveis globais
let listaAmigos = [];

// Função para adicionar um amigo à lista
function adicionarAmigo() {
    const inputAmigo = document.getElementById('amigo');
    const nomeAmigo = inputAmigo.value.trim();

    // Validação: campo vazio
    if (nomeAmigo === '') {
        alert('Por favor, digite um nome antes de adicionar!');
        return;
    }

    // Validação: nome repetido
    if (listaAmigos.includes(nomeAmigo)) {
        alert('Este nome já foi adicionado!');
        return;
    }

    // Adiciona o nome à lista
    listaAmigos.push(nomeAmigo);
    atualizarListaAmigos();
    inputAmigo.value = ''; // Limpa o input
}

// Função para atualizar a lista exibida na tela
function atualizarListaAmigos() {
    const listaHTML = document.getElementById('listaAmigos');
    listaHTML.innerHTML = '';

    listaAmigos.forEach(amigo => {
        const itemLista = document.createElement('li');
        itemLista.textContent = amigo;
        listaHTML.appendChild(itemLista);
    });
}

// Função para sortear os amigos secretos
function sortearAmigo() {
    // Validação: mínimo de 2 nomes
    if (listaAmigos.length < 2) {
        alert('Adicione pelo menos 2 nomes para sortear!');
        return;
    }

    // Embaralha a lista (algoritmo Fisher-Yates)
    const listaEmbaralhada = [...listaAmigos];
    for (let i = listaEmbaralhada.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [listaEmbaralhada[i], listaEmbaralhada[j]] = [listaEmbaralhada[j], listaEmbaralhada[i]];
    }

    // Exibe os resultados
    const resultadoHTML = document.getElementById('resultado');
    resultadoHTML.innerHTML = '';

    for (let i = 0; i < listaAmigos.length; i++) {
        const amigoAtual = listaAmigos[i];
        const amigoSorteado = listaEmbaralhada[i];

        // Validação: não pode tirar a si mesmo
        if (amigoAtual === amigoSorteado) {
            // Troca com o próximo (ou anterior, se for o último)
            const proximoIndice = (i + 1) % listaAmigos.length;
            [listaEmbaralhada[i], listaEmbaralhada[proximoIndice]] = [listaEmbaralhada[proximoIndice], listaEmbaralhada[i]];
        }

        const itemResultado = document.createElement('li');
        itemResultado.textContent = `${amigoAtual} tirou ${listaEmbaralhada[i]}`;
        resultadoHTML.appendChild(itemResultado);
    }
}