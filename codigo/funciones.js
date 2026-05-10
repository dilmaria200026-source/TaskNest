const bloque = document.querySelectorAll('.bloque')
const h3     = document.querySelectorAll('.h3')

// Cuando CLICK en h3,
   //Quitar la clase activo de TODOS los bloque
   //vamos a añadir la clase activo al BLOQUE con la POSICION del h3

h3.forEach( ( cadaH3 , i )=>{
    h3[i].addEventListener('click' , ()=>{

        bloque.forEach( ( cadaBloque , i )=>{
            bloque[i].classList.remove('activo')
        })
        bloque[i].classList.add('activo')
    })
})

const nav = document.querySelector("#nav");
const abrir = document.querySelector("#abrir");
const cerrar = document.querySelector("#cerrar");

abrir.addEventListener("click", () => {
    nav.classList.add("visible")
});

cerrar.addEventListener("click", () => {
    nav.classList.remove("visible")
});
