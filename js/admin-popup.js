// O botão informa qual das três janelas deve abrir.
document.querySelectorAll("[data-editar]").forEach(function (botao) {
    botao.addEventListener("click", function () {
        const popup = document.getElementById(botao.dataset.editar);
        document.body.classList.add("popup-aberto");
        popup.showModal();
    });
});

document.querySelectorAll(".popup").forEach(function (popup) {
    popup.querySelectorAll("[data-fechar]").forEach(function (botao) {
        botao.addEventListener("click", function () {
            popup.close();
        });
    });

    // O Esc também fecha a janela e libera a rolagem.
    popup.addEventListener("close", function () {
        document.body.classList.remove("popup-aberto");
    });

    // Fecha quando clicar no fundo escuro.
    popup.addEventListener("click", function (evento) {
        const caixa = popup.getBoundingClientRect();
        const fora = evento.clientX < caixa.left || evento.clientX > caixa.right ||
            evento.clientY < caixa.top || evento.clientY > caixa.bottom;

        if (evento.target === popup && fora) {
            popup.close();
        }
    });
});
