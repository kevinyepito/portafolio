const section = document.querySelector('.section');

const proyectosIA = [
    {
        titulo: "Actividades de IA semana 1, 2 y 3",
        categoria: "Entregables Moodle",
        tipo: "Entregable",
        semana: "Semana 1, 2 y 3",
        imagen: "../images/projects/entrega-IA.png",
        alt: "Ilustración del repositorio de IA",
        descripcion: "Repositorio con las actividades de la semana 1, 2 y 3.",
        enlace: "https://github.com/kevinyepito/entrega-IA-riwi"
    },
    {
        titulo: "BIBLIOWEB",
        categoria: "Proyecto grupal",
        tipo: "Grupal",
        semana: "Sin especificar",
        imagen: "../images/projects/biblioweb-IA.png",
        alt: "Ilustración del proyecto Biblioweb IA",
        descripcion: "Página hecha con IA, malas prácticas y vibecoding.",
        enlace: "https://bibliowise-reading-companion.lovable.app/",
        repositorio: "https://github.com/c8-orion/biblioweb"
    }
];

function mostrarProyectos(proyectos, seccion) {

    seccion.innerHTML = proyectos.map(proyecto => `
        <div class="col-12 col-md-6 col-lg-4 mb-4">

            <div class="card h-100">

                <img 
                    src="${proyecto.imagen}" 
                    class="card-img-top img-fluid"
                    alt="${proyecto.alt}"
                >

                <div class="card-body d-flex flex-column">

                    <h5 class="card-title">
                        ${proyecto.titulo}
                    </h5>

                    <p class="card-text">
                        ${proyecto.descripcion}
                    </p>

                    <div class="d-flex gap-2 flex-wrap mt-auto">

                        <a 
                            href="${proyecto.enlace}"
                            target="_blank"
                            rel="noopener noreferrer"
                            class="btn btn-primary"
                        >
                            Ver proyecto
                        </a>

                        ${proyecto.repositorio ? `
                            <a 
                                href="${proyecto.repositorio}"
                                target="_blank"
                                rel="noopener noreferrer"
                                class="btn btn-secondary"
                            >
                                Ver repositorio
                            </a>
                        ` : ''}

                    </div>

                </div>

            </div>

        </div>
    `).join("");
}

mostrarProyectos(proyectosIA, section);
