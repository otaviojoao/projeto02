const caixaPrincipal = document.querySelector(".caixa-principal");
const caixaPerguntas = document.querySelector(".caixa-perguntas");
const caixaAlternativas = document.querySelector(".caixa-alternativas");
const caixaResultado = document.querySelector(".caixa-resultado");
const textoResultado = document.querySelector(".texto-resultado");

const perguntas = [
    {
        enunciado: "Eis que você está no ultimo ano do ensino médio, isso te assusta ou te tranquiliza?",
        alternativas: [
            {
                texto: "Isso é assustador!",
                afirmacao: "Não faço ideia do que fazer após a Escola!"
            },
            {
                texto: "Isso é maravilhoso!",
                afirmacao: "Estou ansioso em iniciar a faculdade!"
            }
        ]
    },
    {
        enunciado: "Essas perguntas são fundamentais pois à partir disso você decide seu futuro! Seu futuro depende de você e apenas isso!",
        alternativas: [
            {
                texto: "É complicada a escolha!",
                afirmacao: "Tenho medo de escolher, e odiar!"
            },
            {
                texto: "Vão vejo nenhum problema, Já até escolhi o que eu quero!",
                afirmacao: "Já estou decidido! Farei o que amo fazer!"
            }
        ]
    },
    {
        enunciado: "Após essas escolha dificil para a maioria, vamos para mais perguntas! O temivel Vestibular!",
        alternativas: [
            {
                texto: "Estou confiante!",
                afirmacao: "Estou estudando e sei que consigo passar!"
            },
            {
                texto: "Estou inseguro(a)",
                afirmacao: "Estou estudando mas o meu curso é extremamente concorrido nas universidades!"
            }
        ]
    },
    {
        enunciado: "Depois de formado. Vai partir para outra Facul ou já vai atuar?",
        alternativas: [
            {
                texto: "Vou cursar outra coisa!",
                afirmacao: "Tenho mais de um Interesse"
            },
            {
                texto: "Já pretendo atuar!",
                afirmacao: "Carreira dos Sonhos KKKK"
            }
        ]
    },
    {
        enunciado: "Por Fim, Boa sorta na sua carreira!",
        alternativas: [
            {
                texto: "Agradeço!!",
                afirmacao: "Tomara que de certo!"
            },
            {
                texto: "Tamo tentando!",
                afirmacao: "Estudar mais, que vou conseguir!"
            }
        ]
    },
];


let atual = 0;
let perguntaAtual;
let historiaFinal = "";

function mostraPergunta() {
    if (atual >= perguntas.length) {
        mostraResultado();
        return;
    }
    perguntaAtual = perguntas[atual];
    caixaPerguntas.textContent = perguntaAtual.enunciado;
    caixaAlternativas.textContent = "";
    mostraAlternativas();
}

function mostraAlternativas(){
    for(const alternativa of perguntaAtual.alternativas) {
        const botaoAlternativas = document.createElement("button");
        botaoAlternativas.textContent = alternativa.texto;
        botaoAlternativas.addEventListener("click", () => respostaSelecionada(alternativa));
        caixaAlternativas.appendChild(botaoAlternativas);
    }
}

function respostaSelecionada(opcaoSelecionada) {
    const afirmacoes = opcaoSelecionada.afirmacao;
    historiaFinal += afirmacoes + " ";
    atual++;
    mostraPergunta();
}

function mostraResultado() {
    caixaPerguntas.textContent = "Seu futuro depende de você, e é importante para a sociedade!";
    caixaAlternativas.textContent = "Futuros Médicos, Piscologos, Gestores, Farmaceuticos, Especialistas, Pesquisadores, Advogados, Juizes, Policiais e demais Profissões!";
}

mostraPergunta();
