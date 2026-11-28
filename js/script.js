
document.addEventListener('DOMContentLoaded', () => {

    /* =========================================
       ELEMENTOS PRINCIPALES
    ========================================= */

    const navLinks = document.querySelectorAll('.navbar a');

    const logoLink = document.querySelector('.logo');

    const sections = document.querySelectorAll(
        '.main-content-container > section'
    );

    const animationDuration = 500;

    let navigationTimeout = null;


    /* =========================================
       NAVEGACIÓN SPA
    ========================================= */

    function showSection(targetId) {

        const targetSection = document.getElementById(targetId);

        // Verificar que la sección exista
        if (!targetSection || !targetSection.matches(
            '.main-content-container > section'
        )) {
            console.warn(`No se encontró la sección: ${targetId}`);
            return;
        }

        const currentSection = document.querySelector(
            '.main-content-container > .active-section'
        );

        // Si ya estamos en la sección solicitada, no hacer nada
        if (currentSection === targetSection) {
            return;
        }

        // Cancelar una transición anterior
        if (navigationTimeout !== null) {
            clearTimeout(navigationTimeout);
            navigationTimeout = null;
        }

        /* =====================================
   REDES SOCIALES DINÁMICAS
===================================== */

        const socialLinks = document.querySelector('.home-sci');

        if (socialLinks) {

            if (targetId === 'seccion-inicio') {
                socialLinks.classList.remove('social-compact');
            } else {
                socialLinks.classList.add('social-compact');
            }

        }

        /* =====================================
           LIMPIAR TRANSICIONES ANTERIORES
        ===================================== */

        sections.forEach(section => {

            if (
                section !== currentSection &&
                section !== targetSection
            ) {
                section.classList.remove(
                    'active-section',
                    'is-entering',
                    'is-leaving'
                );

                section.classList.add('hidden-section');
            }

        });


        /* =====================================
           ANIMACIÓN DE SALIDA
        ===================================== */

        if (currentSection) {

            currentSection.classList.remove(
                'active-section',
                'is-entering'
            );

            currentSection.classList.add('is-leaving');

        }


        /* =====================================
           ANIMACIÓN DE ENTRADA
        ===================================== */

        targetSection.classList.remove(
            'hidden-section',
            'is-leaving'
        );

        // Forzar un nuevo ciclo de animación
        void targetSection.offsetWidth;

        targetSection.classList.add(
            'active-section',
            'is-entering'
        );


        /* =====================================
           FINALIZAR TRANSICIÓN
        ===================================== */

        navigationTimeout = setTimeout(() => {

            sections.forEach(section => {

                if (section !== targetSection) {

                    section.classList.remove(
                        'active-section',
                        'is-entering',
                        'is-leaving'
                    );

                    section.classList.add('hidden-section');

                }

            });

            targetSection.classList.remove(
                'is-entering',
                'is-leaving'
            );

            navigationTimeout = null;

        }, animationDuration);


        /* =====================================
           ACTUALIZAR NAVBAR
        ===================================== */

        navLinks.forEach(link => {

            const isActive =
                link.getAttribute('data-target') === targetId;

            link.classList.toggle('active', isActive);

            if (isActive) {
                link.setAttribute('aria-current', 'page');
            } else {
                link.removeAttribute('aria-current');
            }

        });


        // Regresar al inicio del documento
        window.scrollTo({
            top: 0,
            behavior: 'instant'
        });

    }


    /* =========================================
       EVENTOS DEL NAVBAR
    ========================================= */

    navLinks.forEach(link => {

        link.addEventListener('click', event => {

            event.preventDefault();

            const targetId = link.dataset.target;

            showSection(targetId);

        });

    });


    /* =========================================
       EVENTO DEL LOGO
    ========================================= */

    if (logoLink) {

        logoLink.addEventListener('click', event => {

            event.preventDefault();

            showSection('seccion-inicio');

        });

    }


    /* =========================================
       INICIALIZACIÓN
    ========================================= */

    function initializeNavigation() {

        sections.forEach(section => {

            section.classList.remove(
                'active-section',
                'is-entering',
                'is-leaving'
            );

            section.classList.add('hidden-section');

        });

        const initialSection = document.getElementById(
            'seccion-inicio'
        );

        if (initialSection) {

            initialSection.classList.remove('hidden-section');

            initialSection.classList.add('active-section');

        }

    }

    initializeNavigation();


    /* =========================================
       SISTEMA DE PROYECTOS
    ========================================= */

    const projectsGrid = document.getElementById('projects-grid');

    const projectView = document.getElementById('project-view');

    const projectContent = document.getElementById('project-content');

    const closeProjectBtn = document.getElementById('close-project');


    /* =========================================
       ABRIR PROYECTO
    ========================================= */

    function openProject(projectUrl) {

        if (
            !projectsGrid ||
            !projectView ||
            !projectContent
        ) {
            console.error('No se encontraron los elementos de proyectos.');
            return;
        }

        if (!projectUrl) {
            console.error('No se especificó la ruta del proyecto.');
            return;
        }

        // Evitar rutas externas inesperadas
        const projectPath = new URL(projectUrl, window.location.href);

        if (projectPath.origin !== window.location.origin) {
            console.error('La ruta del proyecto debe ser local.');
            return;
        }

        // Ocultar la cuadrícula
        projectsGrid.hidden = true;

        // Mostrar la vista individual
        projectView.hidden = false;

        // Crear iframe
        const iframe = document.createElement('iframe');

        iframe.src = projectPath.href;

        iframe.title = 'Proyecto seleccionado';

        iframe.loading = 'lazy';

        iframe.setAttribute(
            'allow',
            'fullscreen'
        );

        projectContent.replaceChildren(iframe);

        // Desplazarse hasta la vista del proyecto
        projectView.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });

    }


    /* =========================================
       CERRAR PROYECTO
    ========================================= */

    function closeProject() {

        if (!projectsGrid || !projectView || !projectContent) {
            return;
        }

        // Eliminar iframe y detener su ejecución
        projectContent.replaceChildren();

        // Ocultar vista individual
        projectView.hidden = true;

        // Restaurar cuadrícula
        projectsGrid.hidden = false;

        // Regresar a la cuadrícula
        projectsGrid.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });

    }


    /* =========================================
       EVENTOS DE TARJETAS
    ========================================= */

    if (projectsGrid) {

        projectsGrid.addEventListener('click', event => {

            const projectButton = event.target.closest(
                '[data-project-src]'
            );

            if (!projectButton) {
                return;
            }

            const projectUrl = projectButton.dataset.projectSrc;

            openProject(projectUrl);

        });

    }


    /* =========================================
       EVENTO BOTÓN VOLVER
    ========================================= */

    if (closeProjectBtn) {

        closeProjectBtn.addEventListener(
            'click',
            closeProject
        );

    }


    /* =========================================
       EXPONER FUNCIONES PARA DEBUGGING
    ========================================= */

    window.portfolio = {
        showSection,
        openProject,
        closeProject
    };


    console.log('Portfolio de Fernando Arana inicializado correctamente.');

});
