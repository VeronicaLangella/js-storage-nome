# Esercizio
Salva il nome inserito dall'utente e mostralo in pagina al ricaricamento.

## Codifica
``` js
document.addEventListener("DOMContentLoaded", () => {

    localStorage.setItem("nome", "Marco");
    nome.textContent = localStorage.getItem("nome")

});
```

