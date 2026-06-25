const nome = document.querySelector("#nome");

document.addEventListener("DOMContentLoaded", () => {

    localStorage.setItem("nome", "Marco");
    nome.textContent = localStorage.getItem("nome")

});




