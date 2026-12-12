
const formulario = document.querySelector("#formContato");
const listaContatos = document.querySelector("#listaContatos");
const mensagemVazia = document.querySelector("#mensagemVazia");

const botaoEnviar = document.querySelector("#btnEnviar");
const botaoCancelar = document.querySelector("#btnCancelar");

const contatos = [];

// Guarda a posição do contato que está sendo editado
let indiceEmEdicao = null;


// Cadastrar ou atualizar contato
formulario.addEventListener("submit", function(event) {

    event.preventDefault();

    const nome = document.querySelector("#nome").value.trim();
    const numero = document.querySelector("#numero").value.trim();

    // Validar nome
    if (!/^[A-Za-zÀ-ÿ\s]+$/.test(nome)) {
        alert("Digite um nome válido.");
        return;
    }

    // Remover caracteres que não sejam números
    const numeroLimpo = numero.replace(/\D/g, "");

    // Validar telefone
    if (!/^\d{10,11}$/.test(numeroLimpo)) {
        alert("O telefone deve possuir 10 ou 11 dígitos.");
        return;
    }

    const contato = {
        nome: nome,
        numero: numeroLimpo
    };

    // Verificar se está editando ou cadastrando
    if (indiceEmEdicao !== null) {

        contatos[indiceEmEdicao] = contato;

        alert("Contato atualizado com sucesso!");

    } else {

        contatos.push(contato);

        alert("Contato adicionado com sucesso!");

    }

    // Finalizar operação
    mostrarContatos();

    formulario.reset();

    indiceEmEdicao = null;

    botaoEnviar.textContent = "Adicionar";
    botaoCancelar.hidden = true;

});


// Mostrar os contatos
function mostrarContatos() {

    listaContatos.innerHTML = "";

    if (contatos.length === 0) {
        mensagemVazia.style.display = "block";
        return;
    }

    mensagemVazia.style.display = "none";

    contatos.forEach(function(contato, indice) {

        const coluna = document.createElement("div");
        coluna.classList.add("col-12", "col-sm-6", "col-md-4");

        const card = document.createElement("div");
        card.classList.add("card-contato");

        const titulo = document.createElement("h3");
        titulo.textContent = contato.nome;

        const telefone = document.createElement("p");
        telefone.textContent = "Telefone: " + contato.numero;

        // Botão editar
        const botaoEditar = document.createElement("button");
        botaoEditar.textContent = "Editar";
        botaoEditar.classList.add("btn", "btn-primary", "btn-sm");

        botaoEditar.addEventListener("click", function() {

            editarContato(indice);

        });

        
            card.appendChild(titulo);
            card.appendChild(telefone);
            card.appendChild(botaoEditar);

            // Criar botão excluir
            const botaoExcluir = document.createElement("button");

            botaoExcluir.textContent = "Excluir";

            botaoExcluir.classList.add(
                "btn",
                "btn-danger",
                "btn-sm",
                "ms-2"
            );

            // Detectar clique no botão
            botaoExcluir.addEventListener("click", function() {
        excluirContato(indice);
});

        card.appendChild(botaoExcluir);

        coluna.appendChild(card);

        listaContatos.appendChild(coluna);

    });

}


// Editar contato
function editarContato(indice) {

    const contato = contatos[indice];

    // Preencher os campos com os dados atuais
    document.querySelector("#nome").value = contato.nome;
    document.querySelector("#numero").value = contato.numero;

    // Guardar qual contato está sendo editado
    indiceEmEdicao = indice;

    // Alterar o botão principal
    botaoEnviar.textContent = "Salvar alterações";

    // Mostrar botão cancelar
    botaoCancelar.hidden = false;

    // Levar o usuário até o formulário
    formulario.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });

}


// Cancelar edição
botaoCancelar.addEventListener("click", function() {

    formulario.reset();

    indiceEmEdicao = null;

    botaoEnviar.textContent = "Adicionar";

    botaoCancelar.hidden = true;

});

// Excluir contato
function excluirContato(indice) {

    // Confirmar exclusão
    const confirmar = confirm(
        "Tem certeza que deseja excluir este contato?"
    );

    if (confirmar) {

        // Remover contato do vetor
        contatos.splice(indice, 1);

        // Verificar se o contato excluído estava sendo editado
        if (indiceEmEdicao === indice) {

            formulario.reset();

            indiceEmEdicao = null;

            botaoEnviar.textContent = "Adicionar";

            botaoCancelar.hidden = true;

        } else if (indiceEmEdicao !== null && indice < indiceEmEdicao) {

            indiceEmEdicao--;

        }

        // Atualizar os cards
        mostrarContatos();

        alert("Contato excluído com sucesso!");

    }

}

