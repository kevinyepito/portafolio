const section = document.querySelector('.section')
const proyectosIA = [

    // =========================
    // ENTREGABLES MOODLE
    // =========================

    {
        titulo: "Actividades de IA semana 1, 2 y 3",
        categoria: "Entregables Moodle",
        tipo: "Entregable",
        semana: "Semana 1, 2 y 3",
        imagen: "./images/projects/entrega-IA.png",
        alt: "Ilustración del repositorio de IA",
        descripcion: "Repositorio con las actividades de la semana 1, 2 y 3.",
        enlace: "https://github.com/kevinyepito/entrega-IA-riwi"
    },

    // =========================
    // PROYECTO GRUPAL
    // =========================

    {
        titulo: "BIBLIOWEB",
        categoria: "Proyecto grupal",
        tipo: "Grupal",
        semana: "Sin especificar",
        imagen: "./images/projects/biblioweb-IA.png",
        alt: "Ilustración del proyecto Biblioweb IA",
        descripcion: "Página hecha con IA, malas prácticas y vibecoding.",
        enlace: "https://bibliowise-reading-companion.lovable.app/"
    }

];


proyectosIA.forEach(proyecto => {

    section.innerHTML += `
    <div class="card">
                                        <img src="${proyecto.imagen}" class="card-img-top image-fluid"
                                            alt="${proyecto.alt}">
                                        <div class="card-body">
                                            <h5 class="card-title">${proyecto.titulo}</h5>
                                            <p class="card-text">R${proyecto.descripcion}
                                            </p>
                                            <button class="ver-proyecto"><a
                                                    href="${proyecto.enlace}"
                                                    target="_blank">Ver en
                                                    vivo</a></button>

                                        </div>
    `

});