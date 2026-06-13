// 1. Rolagem suave ao clicar nos links do menu
document.querySelectorAll('.menu a').forEach(link => {
    link.addEventListener('click', function(e) {
        e.preventDefault();
        const destino = document.querySelector(this.getAttribute('href'));
        destino.scrollIntoView({
            behavior: 'smooth'
        });
    });
});

// 2. Lógica Interativa do Quiz
function verificarResposta(correta) {
    const resultado = document.getElementById("resultado-quiz");
    
    if (correta) {
        resultado.textContent = "✨ Resposta Correta! A rotação de culturas mantém o solo fértil e saudável.";
        resultado.style.color = "#2e7d32"; // Verde principal
    } else {
        resultado.textContent = "Poxa, não é essa. Tente novamente!";
        resultado.style.color = "#005a8d"; // Azul destaque (Sem usar vermelho escuro ou preto)
    }
}

// 3. Interatividade do Formulário de Contato
const formContato = document.getElementById("form-contato");

formContato.addEventListener("submit", function(evento) {
    evento.preventDefault(); // Impede o recarregamento da página
    
    // Altera o texto do botão temporariamente para dar feedback ao usuário
    const botaoSubmit = this.querySelector('button[type="submit"]');
    const textoOriginal = botaoSubmit.textContent;
    
    botaoSubmit.textContent = "Enviando...";
    botaoSubmit.style.backgroundColor = "#4caf50"; // Muda para verde claro
    botaoSubmit.style.color = "#ffffff";
    
    // Simula um tempo de envio (2 segundos)
    setTimeout(() => {
        alert("Sua mensagem verde foi enviada com sucesso! 🌿");
        formContato.reset(); // Limpa os campos
        
        // Restaura o botão
        botaoSubmit.textContent = textoOriginal;
        botaoSubmit.style.backgroundColor = "#ffd600";
        botaoSubmit.style.color = "#005a8d";
    }, 1500);
});
