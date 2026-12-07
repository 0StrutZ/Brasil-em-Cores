const regioes = {

    norte: {
        icone: "🌿",
        nome: "REGIÃO NORTE",
        titulo: "Norte",

        descricao:
            "A região Norte possui forte presença de culturas indígenas e manifestações relacionadas à Amazônia. Também possui festas, músicas e culinária muito diversas.",

        tags: [
            "Amazônia",
            "Parintins",
            "Açaí",
            "Carimbó"
        ]
    },


    nordeste: {
        icone: "☀️",
        nome: "REGIÃO NORDESTE",
        titulo: "Nordeste",

        descricao:
            "O Nordeste possui uma enorme diversidade cultural, com diferentes ritmos, festas, manifestações populares e uma culinária muito característica.",

        tags: [
            "Forró",
            "Frevo",
            "São João",
            "Cordel"
        ]
    },


    centro: {
        icone: "🌾",
        nome: "REGIÃO CENTRO-OESTE",
        titulo: "Centro-Oeste",

        descricao:
            "A região Centro-Oeste reúne influências indígenas, sertanejas e de diferentes comunidades. O Cerrado e o Pantanal também fazem parte da identidade cultural regional.",

        tags: [
            "Cerrado",
            "Pantanal",
            "Viola",
            "Cultura sertaneja"
        ]
    },


    sudeste: {
        icone: "🎭",
        nome: "REGIÃO SUDESTE",
        titulo: "Sudeste",

        descricao:
            "O Sudeste é marcado pela diversidade de povos e comunidades. Samba, congada, festas populares e diferentes tradições fazem parte da cultura regional.",

        tags: [
            "Samba",
            "Congado",
            "Carnaval",
            "Cultura popular"
        ]
    },


    sul: {
        icone: "🧉",
        nome: "REGIÃO SUL",
        titulo: "Sul",

        descricao:
            "A região Sul possui manifestações culturais formadas por diferentes povos e comunidades, incluindo tradições indígenas, afro-brasileiras e de grupos de imigração.",

        tags: [
            "Chimarrão",
            "Fandango",
            "Tradições",
            "Festas"
        ]
    }

};


function mostrarRegiao(regiao) {

    const dados = regioes[regiao];

    document.getElementById("icone").textContent =
        dados.icone;

    document.getElementById("nomeRegiao").textContent =
        dados.nome;

    document.getElementById("tituloRegiao").textContent =
        dados.titulo;

    document.getElementById("descricaoRegiao").textContent =
        dados.descricao;


    const tags = document.getElementById("tags");

    tags.innerHTML = "";


    dados.tags.forEach(function(tag) {

        const span = document.createElement("span");

        span.textContent = tag;

        tags.appendChild(span);

    });

}


/* =========================
       QUIZ
========================= */


const perguntas = [

    {
        pergunta:
            "Qual manifestação cultural é tradicionalmente associada ao Pará?",

        respostas: [
            "Carimbó",
            "Frevo",
            "Fandango",
            "Congado"
        ],

        correta: 0
    },


    {
        pergunta:
            "O frevo é especialmente associado a qual estado?",

        respostas: [
            "Pernambuco",
            "Amazonas",
            "Paraná",
            "Goiás"
        ],

        correta: 0
    },


    {
        pergunta:
            "Em qual cidade acontece o famoso festival dos bois Caprichoso e Garantido?",

        respostas: [
            "Parintins",
            "Olinda",
            "Brasília",
            "Curitiba"
        ],

        correta: 0
    },


    {
        pergunta:
            "Qual bebida é muito presente nas tradições culturais do Sul?",

        respostas: [
            "Chimarrão",
            "Açaí",
            "Guaraná",
            "Café"
        ],

        correta: 0
    },


    {
        pergunta:
            "A cultura brasileira foi formada por diferentes povos e comunidades. Essa afirmação é:",

        respostas: [
            "Verdadeira",
            "Falsa",
            "Verdadeira apenas no Nordeste",
            "Verdadeira apenas no Sul"
        ],

        correta: 0
    }

];


let perguntaAtual = 0;
let pontuacao = 0;
let respondeu = false;


function iniciarQuiz() {

    perguntaAtual = 0;

    pontuacao = 0;

    document.querySelector(".quiz-area").style.display =
        "block";

    document.getElementById("resultado").textContent = "";

    mostrarPergunta();

}


function mostrarPergunta() {

    respondeu = false;

    const pergunta = perguntas[perguntaAtual];


    document.getElementById("numeroPergunta").textContent =
        `PERGUNTA ${perguntaAtual + 1} DE ${perguntas.length}`;


    document.getElementById("pergunta").textContent =
        pergunta.pergunta;


    const respostas =
        document.getElementById("respostas");

    respostas.innerHTML = "";


    pergunta.respostas.forEach(function(resposta, indice) {

        const botao =
            document.createElement("button");

        botao.textContent = resposta;

        botao.classList.add("resposta");

        botao.onclick = function() {

            verificarResposta(
                indice,
                botao
            );

        };

        respostas.appendChild(botao);

    });


    document
        .getElementById("proxima")
        .classList.add("escondido");

}


function verificarResposta(indice, botao) {

    if (respondeu) {
        return;
    }

    respondeu = true;


    const pergunta =
        perguntas[perguntaAtual];


    const botoes =
        document.querySelectorAll(".resposta");


    botoes[pergunta.correta]
        .classList.add("correta");


    if (indice === pergunta.correta) {

        pontuacao++;

    } else {

        botao.classList.add("errada");

    }


    document
        .getElementById("proxima")
        .classList.remove("escondido");

}


function proximaPergunta() {

    perguntaAtual++;


    if (perguntaAtual < perguntas.length) {

        mostrarPergunta();

    } else {

        finalizarQuiz();

    }

}


function finalizarQuiz() {

    document.querySelector(".quiz-area")
        .style.display = "none";


    document.getElementById("resultado").innerHTML =
        `Você acertou ${pontuacao} de ${perguntas.length} perguntas!`;

}