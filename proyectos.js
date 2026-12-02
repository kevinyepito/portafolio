const proyectos = [
    {
        titulo: "KFC - Menú",
        categoria: "desarrollo", // Sirve para el filtro
        etiqueta: "Semana 3 • Individual", // Muestra el contexto sin esconder la tarjeta
        descripcion: "Recreación del menú de KFC con cambio de tema claro y oscuro usando JS.",
        imagen: "./images/projects/kfc-menu.png",
        alt: "Ilustración de menú de KFC",
        url: "https://kevinyepito.github.io/kfc-menu/"
    },
    {
        titulo: "BIBLIOWEB",
        categoria: "ia",
        etiqueta: "Proyecto Grupal",
        descripcion: "Página web de biblioteca desarrollada con apoyo de herramientas de IA.",
        imagen: "./images/projects/biblioweb-IA.png",
        alt: "Ilustración de proyecto Biblioweb",
        url: "https://bibliowise-reading-companion.lovable.app/"
    },
    {
        titulo: "Actividades de Algoritmia",
        categoria: "algoritmia",
        etiqueta: "Moodle • Semanas 1-3",
        descripcion: "Repositorio con la resolución de los ejercicios de lógica y algoritmia.",
        imagen: "./images/projects/entrega-IA.png",
        alt: "Ilustración de repositorio de Algoritmia",
        url: "https://github.com/kevinyepito/algoritmia-riwi"
    }
    // <-- Para agregar una tarea nueva, solo pegas un bloque igual aquí
];

const grid = document.getElementById("grid-proyectos");
const botones = document.querySelectorAll(".btn-filtro");

// Función para dibujar las tarjetas
function renderizarProyectos(filtro = "todos") {
    grid.innerHTML = ""; // Limpia el contenedor

    const filtrados = filtro === "todos"
        ? proyectos
        : proyectos.filter(p => p.categoria === filtro);

    filtrados.forEach(proyecto => {
        grid.innerHTML += `
            <article class="card">
                <img src="${proyecto.imagen}" class="card-img-top" alt="${proyecto.alt}">
                <div class="card-body">
                    <span class="badge">${proyecto.etiqueta}</span>
                    <h5 class="card-title">${proyecto.titulo}</h5>
                    <p class="card-text">${proyecto.descripcion}</p>
                    <a href="${proyecto.url}" target="_blank" rel="noopener noreferrer" class="ver-proyecto">
                        Ver en vivo
                    </a>
                </div>
            </article>
        `;
    });
}

// Eventos para los botones de filtro
botones.forEach(boton => {
    boton.addEventListener("click", () => {
        document.querySelector(".btn-filtro.active").classList.remove("active");
        boton.classList.add("active");
        renderizarProyectos(boton.dataset.categoria);
    });
});

// Carga inicial
renderizarProyectos();