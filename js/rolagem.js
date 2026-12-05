const links = document.querySelectorAll(".left a")

function marcarLink(linkEscolhido) {
    links.forEach(function (link) {
        link.classList.remove("clicado")
    });

    linkEscolhido.classList.add("clicado")
}

links.forEach(function (link) {
    link.addEventListener("click", function () {
        marcarLink(link);
    });
});

function atualizarMenu() {
    let linkAtual = links[0];
    const limite = window.innerHeight * 0.3;
    links.forEach(function (link) {
        const destino = link.getAttribute("href");
        if (!destino || !destino.startsWith("#")) {
            return;
        };
        const id = destino.substring(1);
        const secao = document.getElementById(id);
        if (secao) {
            const posicao = secao.getBoundingClientRect().top;
            if (posicao <= limite) {
                linkAtual = link;
            }
        }
    });

    if (linkAtual) {
        marcarLink(linkAtual);
    }
}

window.addEventListener('scroll', atualizarMenu)
window.addEventListener('resize', atualizarMenu)

atualizarMenu()
