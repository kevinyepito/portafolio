const sectionIndividual = document.querySelector('#individual')
const setionGrupal = document.querySelector('#grupal')

const proyectosIndividuales = [

    // =========================
    // INDIVIDUALES - SEMANA 1
    // =========================

    {
        titulo: "Página de eventos",
        categoria: "Actividades TL",
        tipo: "Individual",
        semana: "Semana 1",
        imagen: "../images/projects/conferencia.png",
        alt: "Ilustración de proyecto de eventos",
        descripcion: "Catálogo de conferencistas hecho con HTML y CSS, aplicando una estructura organizada para crear los componentes.",
        enlace: "https://kevinyepito.github.io/conferencia/"
    },

    {
        titulo: "Mi perfil",
        categoria: "Actividades TL",
        tipo: "Individual",
        semana: "Semana 1",
        imagen: "../images/projects/hoja-de-vida.png",
        alt: "Ilustración del proyecto Mi perfil",
        descripcion: "Simple HTML desorganizado hecho con el fin de aprender. Incluye vídeo, imagen, audio, tabla y otros elementos.",
        enlace: "https://kevinyepito.github.io/hoja-de-vida/"
    },

    {
        titulo: "Comandos Linux",
        categoria: "Actividades TL",
        tipo: "Individual",
        semana: "Semana 1",
        imagen: "../images/projects/comandos-linux.png",
        alt: "Ilustración del repositorio Comandos Linux",
        descripcion: "Repositorio con el resultado final de aplicar todos los pasos sugeridos en la terminal.",
        enlace: "https://github.com/kevinyepito/comandos-linux"
    },


    {
        titulo: "Librería de botones",
        categoria: "Actividades TL",
        tipo: "Individual",
        semana: "Semana 2",
        imagen: "../images/projects/botones.png",
        alt: "Ilustración de proyecto Librería de botones",
        descripcion: "100 estilos de botones modificados con CSS para cualquier ocasión.",
        enlace: "https://kevinyepito.github.io/botones/"
    },

    {
        titulo: "Start Bootstrap",
        categoria: "Actividades TL",
        tipo: "Individual",
        semana: "Semana 2",
        imagen: "../images/projects/start-bootstrap.png",
        alt: "Ilustración del proyecto Start Bootstrap",
        descripcion: "Recrear la página de Start Bootstrap haciéndola lo más parecida posible en el aspecto visual.",
        enlace: "https://kevinyepito.github.io/start-bootstrap/"
    },



    {
        titulo: "KFC menú",
        categoria: "Actividades TL",
        tipo: "Individual",
        semana: "Semana 3",
        imagen: "../images/projects/kfc-menu.png",
        alt: "Ilustración del menú de KFC",
        descripcion: "Recrear el menú de KFC y la opción de cambiar de tema claro y oscuro con JavaScript.",
        enlace: "https://kevinyepito.github.io/kfc-menu/"
    }

];

const proyectosGrupales = [
    {
        titulo: "Biblioteca Biblioweb",
        categoria: "Actividades TL",
        tipo: "Grupal",
        semana: "Sin especificar",
        imagen: "../images/projects/biblioweb.png",
        alt: "Ilustración del proyecto Biblioweb",
        descripcion: "Página para visualizar el catálogo de una biblioteca.",
        enlace: "https://c8-orion.github.io/libreria_bootstrap/"
    }
]


proyectosIndividuales.forEach(proyecto => {
    sectionIndividual.innerHTML = proyectosIndividuales.map(proyecto =>
        `<div class="col-12 col-md-6 col-lg-4 mb-4">

            <div class="card h-100">

                <img 
                    src="${proyecto.imagen}" 
                    class="card-img-top img-fluid"
                    alt="${proyecto.alt}"
                >

                <div class="card-body">

                    <h5 class="card-title">
                        ${proyecto.titulo}
                    </h5>

                    <p class="card-text">
                        ${proyecto.descripcion}
                    </p>

                    <a 
                        href="${proyecto.enlace}"
                        target="_blank"
                        rel="noopener noreferrer"
                        class="btn btn-primary"
                    >
                        Ver proyecto
                    </a>

                </div>

            </div>

        </div>
    `
    ).join("")
});

proyectosGrupales.forEach(proyecto => {
    setionGrupal.innerHTML = proyectosGrupales.map(proyecto => `<div class="col-12 col-md-6 col-lg-4 mb-4">

            <div class="card h-100">

                <img 
                    src="${proyecto.imagen}" 
                    class="card-img-top img-fluid"
                    alt="${proyecto.alt}"
                >

                <div class="card-body">

                    <h5 class="card-title">
                        ${proyecto.titulo}
                    </h5>

                    <p class="card-text">
                        ${proyecto.descripcion}
                    </p>

                    <a 
                        href="${proyecto.enlace}"
                        target="_blank"
                        rel="noopener noreferrer"
                        class="btn btn-primary"
                    >
                        Ver proyecto
                    </a>

                </div>

            </div>

        </div>
    `).join("")
})
