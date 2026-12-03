const section = document.querySelector('.row')

const proyectosDesarrollo = [

    // =========================
    // ALGORITMIA
    // =========================

    {
        titulo: "Actividades de Algoritmia semana 1, 2 y 3",
        categoria: "Algoritmia",
        tipo: "Entregable",
        semana: "Semana 1, 2 y 3",
        imagen: "./images/projects/entrega-IA.png",
        alt: "Ilustración de repositorio de Algoritmia",
        descripcion: "Repositorio con las actividades de la semana 1, 2 y 3.",
        enlace: "https://github.com/kevinyepito/algoritmia-riwi"
    },

    // =========================
    // DESARROLLO - MOODLE RIWI
    // =========================

    {
        titulo: "Moodle día 1, 2 y 3",
        categoria: "Moodle-Riwi",
        tipo: "Entregable",
        semana: "Semana 1",
        imagen: "./images/projects/rueda-libre.png",
        alt: "Ilustración del proyecto Rueda Libre",
        descripcion: "Repositorio en GitHub con una página de perfil personal que usa encabezados, listas, enlaces, imágenes y una tabla. Estructura HTML semántica del proyecto modular (3 páginas enlazadas y formulario de contacto) publicada en GitHub Pages. Hoja de estilos externa aplicada al sitio, con variables CSS y espaciados consistentes en rem.",
        enlace: "https://kevinyepito.github.io/rueda-libre/"
    },

    {
        titulo: "Moodle día 1, 2 y 3",
        categoria: "Moodle-Riwi",
        tipo: "Entregable",
        semana: "Semana 2",
        imagen: "./images/projects/semana-2-repositorio.png",
        alt: "Ilustración de repositorio GitHub",
        descripcion: "Navbar, sección de tarjetas y layout general del sitio adaptados a móvil, tablet y escritorio. Sección del sitio maquetada con la grilla y utilidades de Bootstrap, comparada con la versión en CSS propio. Landing page con navbar, cards, formulario y modal de Bootstrap, personalizada con la paleta del proyecto.",
        enlace: "https://github.com/kevinyepito/entregable-semana-2"
    }

];


proyectosDesarrollo.forEach(proyecto => {
    section.innerHTML = proyectosDesarrollo.map(proyecto => 
        `
    <div class="col-12 col-md-6 col-lg-4 mb-4">
        <div class="card h-100">

            <img src="${proyecto.imagen}" 
                 class="card-img-top"
                 alt="${proyecto.alt}">

            <div class="card-body">
                <h5 class="card-title">${proyecto.titulo}</h5>

                <p class="card-text">
                    ${proyecto.descripcion}
                </p>

                <a href="${proyecto.enlace}"
                   target="_blank"
                   rel="noopener noreferrer"
                   class="btn btn-primary">
                    Ver proyecto
                </a>
            </div>

        </div>
    </div>
`).join('');

    
});