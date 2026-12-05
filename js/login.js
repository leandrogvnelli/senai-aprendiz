
const painel = document.querySelector(".login-cadastrar");
const mascara = document.querySelector(".mascara");

const formularios = document.querySelectorAll(".entrar form");
const botoes = document.querySelectorAll(".mascara .conta");

const titulo = document.getElementById("titulo-formulario");
const textoMascara = document.getElementById("texto-mascara");

let animando = false;

function mostrarFormulario(id) {
    // n deixa outra troca antes de terminar
    if (animando) {
        return;
    }

    animando = true;

    const login = id === "form-login";
    const escolhido = document.getElementById(id);

    // começa o fade dos textos do azul
    mascara.classList.add("trocando");

    // começa a movimentação dos dois lados
    if (login) {
        painel.classList.remove("trocado");
    } else {
        painel.classList.add("trocado");
    }

    // troca o formulário no meio do caminho
    setTimeout(function () {
        formularios.forEach(function (formulario) {
            formulario.hidden = formulario.id !== id;
        });

        titulo.textContent = escolhido.dataset.titulo;

        if (login) {
            textoMascara.textContent = "Ainda não tem uma conta?";
        } else {
            textoMascara.textContent = "Já tem uma conta? Entre no portal.";
        }

        botoes.forEach(function (botao) {
            const botaoVoltar =
                botao.dataset.formulario === "form-login";

            botao.hidden = login ? botaoVoltar : !botaoVoltar;
        });

        // prepara os novos botões ainda transparentes
        requestAnimationFrame(function () {
            requestAnimationFrame(function () {
                mascara.classList.remove("trocando");
            });
        });
    }, 500);

    // libera os cliques quando termina
    setTimeout(function () {
        animando = false;
    }, 1000);
}

botoes.forEach(function (botao) {
    botao.addEventListener("click", function () {
        mostrarFormulario(botao.dataset.formulario);
    });
});

const parametros = new URLSearchParams(window.location.search);
const tipo = parametros.get("tipo");

// só abre cadastro se a URL pedir aluno ou empresa
if (tipo === "aluno" || tipo === "empresa") {
    const id = tipo === "aluno" ? "form-aluno" : "form-empresa";
    const escolhido = document.getElementById(id);

    // coloca os lados na posição de cadastro sem deslizar
    painel.classList.add("sem-animacao", "trocado");

    formularios.forEach(function (formulario) {
        formulario.hidden = formulario.id !== id;
    });

    titulo.textContent = escolhido.dataset.titulo;
    textoMascara.textContent = "Já tem uma conta? Entre no portal.";

    // deixa só o botão de voltar aparecendo
    botoes.forEach(function (botao) {
        botao.hidden = botao.dataset.formulario !== "form-login";
    });

    // faz o navegador calcular a posição antes de liberar a animação
    painel.getBoundingClientRect();

    painel.classList.remove("sem-animacao");
}