const botones = document.querySelectorAll(".boton");

botones.forEach(boton => {
    boton.addEventListener("click", () => {

        botones.forEach(b => {
            b.classList.remove("activo");
        });

        boton.classList.add("activo");
    });
});

const boton = document.getElementById("registro");
const formulario = document.getElementById("formulario");

boton.addEventListener("click", () => {

    if(formulario.style.display === "flex"){

        formulario.style.display = "none";

    } else {

        formulario.style.display = "flex";

    }

});