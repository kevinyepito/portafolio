
const sectionIndividual = document.querySelector('#individual');
const sectionGrupal = document.querySelector('#grupal');

const proyectosIndividuales = [
    {
        titulo: "Página de eventos",
        categoria: "Actividades TL",
        tipo: "Individual",
        imagen: "../images/projects/conferencia.png",
        alt: "Ilustración de proyecto de eventos",
        descripcion: "Catálogo de conferencistas hecho con HTML y CSS, aplicando una estructura organizada para crear los componentes.",
        enlace: "https://kevinyepito.github.io/conferencia/",
        repositorio: "https://github.com/kevinyepito/conferencia"
    },
    {
        titulo: "Mi perfil",
        categoria: "Actividades TL",
        tipo: "Individual",
        imagen: "../images/projects/hoja-de-vida.png",
        alt: "Ilustración del proyecto Mi perfil",
        descripcion: "Simple HTML desorganizado hecho con el fin de aprender. Incluye vídeo, imagen, audio, tabla y otros elementos.",
        enlace: "https://kevinyepito.github.io/hoja-de-vida/",
        repositorio: "https://github.com/kevinyepito/hoja-de-vida"
    },
    {
        titulo: "Comandos Linux",
        categoria: "Actividades TL",
        tipo: "Individual",
        imagen: "../images/projects/comandos-linux.png",
        alt: "Ilustración del repositorio Comandos Linux",
        descripcion: "Repositorio con el resultado final de aplicar todos los pasos sugeridos en la terminal.",
        enlace: "https://github.com/kevinyepito/comandos-linux",
        repositorio: "https://github.com/kevinyepito/comandos-linux"
    },
    {
        titulo: "Librería de botones",
        categoria: "Actividades TL",
        tipo: "Individual",
        imagen: "../images/projects/botones.png",
        alt: "Ilustración de proyecto Librería de botones",
        descripcion: "100 estilos de botones modificados con CSS para cualquier ocasión.",
        enlace: "https://kevinyepito.github.io/botones/",
        repositorio: "https://github.com/kevinyepito/botones"
    },
    {
        titulo: "Start Bootstrap",
        categoria: "Actividades TL",
        tipo: "Individual",
        imagen: "../images/projects/start-bootstrap.png",
        alt: "Ilustración del proyecto Start Bootstrap",
        descripcion: "Recrear la página de Start Bootstrap haciéndola lo más parecida posible en el aspecto visual.",
        enlace: "https://kevinyepito.github.io/start-bootstrap/",
        repositorio: "https://github.com/kevinyepito/start-bootstrap"
    },
    {
        titulo: "KFC menú",
        categoria: "Actividades TL",
        tipo: "Individual",
        imagen: "../images/projects/kfc-menu.png",
        alt: "Ilustración del menú de KFC",
        descripcion: "Recrear el menú de KFC y la opción de cambiar de tema claro y oscuro con JavaScript.",
        enlace: "https://kevinyepito.github.io/kfc-menu/",
        repositorio: "https://github.com/kevinyepito/kfc-menu"
    },
    {
        titulo: "Actividad DOM",
        categoria: "Actividades TL",
        tipo: "Individual",
        imagen: "../images/projects/actividad-dom.png",
        alt: "Ilustración de la página principal",
        descripcion: "15 ejercicios de manipulación de DOM.",
        enlace: "https://kevinyepito.github.io/actividad-dom/",
        repositorio: "https://github.com/kevinyepito/actividad-dom"
    }
];

const proyectosGrupales = [
    {
        titulo: "Biblioteca Biblioweb",
        categoria: "Actividades TL",
        tipo: "Grupal",
        imagen: "../images/projects/biblioweb.png",
        alt: "Ilustración del proyecto Biblioweb",
        descripcion: "Página para visualizar el catálogo de una biblioteca.",
        enlace: "https://c8-orion.github.io/libreria_bootstrap/",
        repositorio: "https://github.com/c8-orion/libreria_bootstrap"
    }
];

// FUNCIÓN PARA GENERAR LAS TARJETAS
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

// MOSTRAR PROYECTOS
mostrarProyectos(proyectosIndividuales, sectionIndividual);
mostrarProyectos(proyectosGrupales, sectionGrupal);
