let listaDeAmigos = [];

exibirMensagemInicial();

function exibirMensagemInicial() {
    exibirTextoNaTela("h2", "Digite o nome dos seus amigos");
}

function exibirTextoNaTela(tag, texto) {
    let elemento = document.querySelector(tag);
    elemento.innerHTML = texto;

    if ('speechSynthesis' in window) {
        let fala = new SpeechSynthesisUtterance(texto);
        fala.lang = 'pt-BR';
        fala.rate = 1.2;
        window.speechSynthesis.speak(fala);
    }
}

function adicionarAmigo() {
    const campoInput = document.getElementById('amigo');
    const nomeAmigo = campoInput.value.trim();

    if (nomeAmigo === '') {
        alert('Por favor, digite um nome antes de adicionar!');
        return;
    }

    if (listaDeAmigos.includes(nomeAmigo)) {
        alert('Este nome já foi adicionado!');
        return;
    }

    listaDeAmigos.push(nomeAmigo);
    atualizarListaNaTela();
    campoInput.value = '';
}

function atualizarListaNaTela() {
    const listaHTML = document.getElementById('listaAmigos');
    listaHTML.innerHTML = '';

    listaDeAmigos.forEach(amigo => {
        const item = document.createElement('li');
        item.textContent = amigo;
        listaHTML.appendChild(item);
    });
}

function sortearAmigo() {
    if (listaDeAmigos.length < 2) {
        alert('Adicione pelo menos 2 nomes para sortear!');
        return;
    }

    const listaSorteada = [...listaDeAmigos];

    // Embaralha 
    for (let pos = listaSorteada.length - 1; pos > 0; pos--) {
        const posAleatoria = Math.floor(Math.random() * (pos + 1));
        [listaSorteada[pos], listaSorteada[posAleatoria]] = [listaSorteada[posAleatoria], listaSorteada[pos]];
    }

    // Garante que ninguém tire a si mesmo
    for (let indice = 0; indice < listaDeAmigos.length; indice++) {
        if (listaDeAmigos[indice] === listaSorteada[indice]) {
            const proximo = (indice + 1) % listaDeAmigos.length;
            [listaSorteada[indice], listaSorteada[proximo]] = [listaSorteada[proximo], listaSorteada[indice]];
        }
    }

    mostrarResultado(listaSorteada);
}

function mostrarResultado(listaSorteada) {
    const campoResultado = document.getElementById('resultado');
    campoResultado.innerHTML = '';

    for (let indice = 0; indice < listaDeAmigos.length; indice++) {
        const amigo = listaDeAmigos[indice];
        const sorteado = listaSorteada[indice];

        const item = document.createElement('li');
        item.textContent = `${amigo} tirou ${sorteado}`;
        campoResultado.appendChild(item);
    }
}
