//  getElementById - cambiar texto del título
function saludar() {
  const nombre = document.getElementById("entrada").value;
  const titulo = document.getElementById("titulo");
  titulo.textContent = "¡Hola, " + (nombre || "visitante") + "!";
  titulo.style.transition = "color 0.5s ease, transform 0.5s ease";
  titulo.style.color = "#6a0dad";
  titulo.style.transform = "scale(1.1)";
  setTimeout(() => {
    titulo.style.transform = "scale(1)";
    titulo.style.color = "black";
  }, 1000);
}

// getElementsByClassName - cambiar color de todos los párrafos
const botonColor = document.getElementById("botonColor");
botonColor.addEventListener("click", () => {
  const textos = document.getElementsByClassName("texto");
  for (let t of textos) {
    t.style.transition = "color 0.4s ease";
    t.style.color = t.style.color === "red" ? "#333" : "red";
  }
});

// querySelector - manipular un solo elemento (imagen)
const imagen = document.querySelector("#imagen");
imagen.addEventListener("click", () => {
  imagen.style.transform = imagen.style.transform ? "" : "rotate(10deg) scale(1.1)";
});

// querySelectorAll - cambiar estilo a varios elementos
const todosBotones = document.querySelectorAll("button");
todosBotones.forEach(boton => {
  boton.addEventListener("mouseover", () => boton.style.background = "#9333ea");
  boton.addEventListener("mouseout", () => boton.style.background = "#6a0dad");
});

// getElementsByTagName - ocultar o mostrar imagen
const botonOcultar = document.getElementById("botonOcultar");
botonOcultar.addEventListener("click", () => {
  const imgs = document.getElementsByTagName("img");
  for (let img of imgs) {
    img.classList.toggle("oculto");
  }
});