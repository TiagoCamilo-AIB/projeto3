/* 
   Ficheiro: script.js
   Descrição: Demonstração do papel do JavaScript (comportamento)
              ligado externamente a uma página HTML.
   Funcionalidades:
     1. Exibe uma mensagem de boas-vindas ao carregar a página.
     2. Altera o texto do título quando o utilizador clica no botão.
*/

// Mensagem inicial
alert("Bem-vindo! (JS Externo)");

/* O que o JS faz ao clicar no botão /*
function mudar() {
    document.getElementById("texto").textContent = "Mudámos este texto através de JavaScript!";
}