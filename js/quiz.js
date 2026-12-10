
const perguntas = [
    {
        pergunta: "O que você gostaria de descobrir sobre si mesmo?",
        opcoes: [
            "Minha personalidade",
            "Meus sentimentos",
            "Meus talentos",
            "Meus objetivos"
        ]
    },
    {
        pergunta: "Como você costuma lidar com desafios?",
        opcoes: [
            "Enfrento com confiança",
            "Fico inseguro",
            "Peço ajuda",
            "Tento novamente"
        ]
    },
    {
        pergunta: "O que mais motiva você?",
        opcoes: [
            "Meus sonhos",
            "Minha família",
            "Novos aprendizados",
            "Superar limites"
        ]
    },
    {
        pergunta: "Qual característica você gostaria de desenvolver?",
        opcoes: [
            "Autoconfiança",
            "Paciência",
            "Comunicação",
            "Disciplina"
        ]
    },
    {
        pergunta: "Como você imagina seu futuro?",
        opcoes: [
            "Realizando meus sonhos",
            "Crescendo pessoalmente",
            "Conquistando objetivos",
            "Descobrindo possibilidades"
        ]
    }
];

let perguntaAtual = 0;

const perguntaElemento = document.getElementById("pergunta");
const opcoesElemento = document.getElementById("opcoes");
const numeroElemento = document.getElementById("numero-pergunta");
const botaoProximo = document.getElementById("proximo");

function carregarPergunta() {

    const atual = perguntas[perguntaAtual];

    perguntaElemento.textContent = atual.pergunta;

    numeroElemento.textContent =
        `Pergunta ${perguntaAtual + 1} de 5`;

    opcoesElemento.innerHTML = "";

    atual.opcoes.forEach(opcao => {

        const botao = document.createElement("button");

        botao.className = "opcao";
        botao.textContent = opcao;

        botao.addEventListener("click", () => {

            document.querySelectorAll(".opcao").forEach(item => {
                item.classList.remove("selecionada");
            });

            botao.classList.add("selecionada");

        });

        opcoesElemento.appendChild(botao);

    });

    botaoProximo.textContent =
        perguntaAtual === 4 ? "Continuar" : "Próxima pergunta";

}

botaoProximo.addEventListener("click", () => {

    if (perguntaAtual < 4) {

        perguntaAtual++;
        carregarPergunta();

    } else {

        window.location.href = "../sofia/carrosel.html";

    }

});

carregarPergunta();
