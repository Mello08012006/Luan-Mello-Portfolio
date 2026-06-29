console.log("JavaScript carregado com sucesso!");

document.addEventListener("DOMContentLoaded", function() {
    
    const themeBtn = document.getElementById("theme-toggle");
    
    if (themeBtn) {
        themeBtn.addEventListener("click", function() {
            document.body.classList.toggle("dark-mode");
        });
    }

    const modal = document.getElementById("meuModal");
    const spanFechar = document.querySelector(".fechar-modal");
    const tituloModal = document.getElementById("titulo-modal");
    const textoModal = document.getElementById("texto-modal");

    function mostrarModal(titulo, mensagem) {
        if (tituloModal && textoModal && modal) {
            tituloModal.innerText = titulo;
            textoModal.innerText = mensagem;
            modal.style.display = "block";
        }
    }

    if (spanFechar) {
        spanFechar.addEventListener("click", function() {
            modal.style.display = "none";
        });
    }

    window.addEventListener("click", function(event) {
        if (event.target === modal) {
            modal.style.display = "none";
        }
    });

    const formContato = document.getElementById("form-contato");

    if (formContato) {
        formContato.addEventListener("submit", function(event) {
            event.preventDefault(); 

            const nome = document.getElementById("nome").value.trim();
            const email = document.getElementById("email").value.trim();
            const mensagem = document.getElementById("mensagem").value.trim();
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

            if (nome === "" || email === "" || mensagem === "") {
                mostrarModal("Ops!", "Por favor, preencha todos os campos do formulário.");
                return;
            }

            if (!emailRegex.test(email)) {
                mostrarModal("E-mail Inválido", "Por favor, insira um endereço de e-mail válido.");
                return;
            }

            mostrarModal("Mensagem Enviada!", "Obrigado pelo contato, " + nome + ". Retornaremos em breve.");
            
            formContato.reset();
        });
    }
});