
document.addEventListener('DOMContentLoaded', () => {

    /* =========================================
       ELEMENTOS PRINCIPALES
    ========================================= */

    const navLinks = document.querySelectorAll('.navbar a');

    const logoLink = document.querySelector('.logo');

    const sections = document.querySelectorAll(
        '.main-content-container > section'
    );

    const socialLinks = document.querySelector('.home-sci');

    const animationDuration = 500;

    let navigationTimeout = null;


    /* =========================================
       ELEMENTOS DEL SISTEMA DE PROYECTOS
    ========================================= */

    const projectsGrid = document.getElementById('projects-grid');

    const projectView = document.getElementById('project-view');

    const projectContent = document.getElementById('project-content');

    const closeProjectBtn = document.getElementById('close-project');

    const desktopMode = window.matchMedia(
        '(min-width: 800px) and (min-height: 620px)'
    );

    let activeFrame = null;

    let frameObserver = null;

    let containerObserver = null;

    let resizeRequest = 0;

    let lastProjectButton = null;

    let previousWidth = 0;

    let previousHeight = 0;


    /* =========================================
       NAVEGACIÓN SPA
    ========================================= */

    function showSection(targetId) {

        const targetSection = document.getElementById(targetId);

        if (
            !targetSection ||
            !targetSection.matches(
                '.main-content-container > section'
            )
        ) {

            console.warn(
                `No se encontró la sección: ${targetId}`
            );

            return;

        }

        const currentSection = document.querySelector(
            '.main-content-container > .active-section'
        );


        /* REGRESAR A LA GRILLA SI YA ESTAMOS EN PROYECTOS */

        if (currentSection === targetSection) {

            if (
                targetId === 'seccion-proyectos' &&
                projectView &&
                !projectView.hidden
            ) {

                closeProject();

            }

            return;

        }


        /* CANCELAR TRANSICIONES ANTERIORES */

        if (navigationTimeout !== null) {

            clearTimeout(navigationTimeout);

            navigationTimeout = null;

        }


        /* =====================================
           REDES SOCIALES DINÁMICAS
        ===================================== */

        if (socialLinks) {

            socialLinks.classList.toggle(
                'social-compact',
                targetId !== 'seccion-inicio'
            );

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

            if (
                targetId === 'seccion-proyectos' &&
                activeFrame
            ) {

                scheduleFit(activeFrame);

            }

        }, animationDuration);


        /* =====================================
           ACTUALIZAR NAVBAR
        ===================================== */

        navLinks.forEach(link => {

            const isActive =
                link.dataset.target === targetId;

            link.classList.toggle(
                'active',
                isActive
            );

            if (isActive) {

                link.setAttribute(
                    'aria-current',
                    'page'
                );

            } else {

                link.removeAttribute('aria-current');

            }

        });


        /* CAMBIO DE SECCIÓN SIN SCROLL ANIMADO */

        window.scrollTo({
            top: 0,
            left: 0,
            behavior: 'instant'
        });

    }


    /* =========================================
       EVENTOS DEL NAVBAR
    ========================================= */

    navLinks.forEach(link => {

        link.addEventListener('click', event => {

            event.preventDefault();

            showSection(link.dataset.target);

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
       LIMPIAR OBSERVADORES DEL PROYECTO
    ========================================= */

    function disconnectFrame() {

        if (frameObserver) {

            frameObserver.disconnect();

        }

        if (containerObserver) {

            containerObserver.disconnect();

        }

        frameObserver = null;

        containerObserver = null;

        cancelAnimationFrame(resizeRequest);

        resizeRequest = 0;

        activeFrame = null;

        previousWidth = 0;

        previousHeight = 0;

    }


    /* =========================================
       AJUSTAR PROYECTO AL ESPACIO DISPONIBLE
    ========================================= */

    function fitFrame(iframe) {

        if (
            activeFrame !== iframe ||
            !iframe.isConnected ||
            projectView.hidden
        ) {

            return;

        }

        const width = projectContent.clientWidth;

        if (!width) {

            return;

        }

        try {

            const doc = iframe.contentDocument;

            if (!doc || !doc.body) {

                return;

            }


            /* ELIMINAR ESCALADO ANTERIOR */

            iframe.style.transform = 'none';

            iframe.style.width = '100%';


            /* CONTENEDOR NATURAL DEL PROYECTO */

            const natural = doc.querySelector(
                '[data-embed-content]'
            );

            let contentHeight = 0;


            /* =================================
               SENTINEL Y PROYECTOS ADAPTABLES
            ================================= */

            if (natural) {

                contentHeight = Math.ceil(
                    natural.getBoundingClientRect().height
                );

            } else {


                /* =============================
                   COMPATIBILIDAD CON CALCULADORA
                ============================= */

                const baseHeight =
                    width <= 650 ? 440 : 500;

                iframe.style.height =
                    `${baseHeight}px`;

                contentHeight = Math.ceil(

                    Math.max(
                        baseHeight,
                        doc.body.scrollHeight,
                        doc.documentElement.scrollHeight
                    )

                );

            }


            if (
                !Number.isFinite(contentHeight) ||
                contentHeight <= 0
            ) {

                return;

            }


            /* =================================
               ESTABLECER ALTURA REAL
            ================================= */

            iframe.style.height =
                `${contentHeight}px`;


            /* =================================
               ESCRITORIO: AJUSTAR SIN SCROLL
            ================================= */

            if (desktopMode.matches) {

                const availableHeight =
                    projectContent.clientHeight;

                if (availableHeight <= 0) {

                    return;

                }

                const scale = Math.min(
                    1,
                    availableHeight / contentHeight
                );

                iframe.style.transformOrigin =
                    'top center';

                iframe.style.transform =
                    `scale(${scale})`;

            } else {


                /* =============================
                   MÓVILES: CONSERVAR LEGIBILIDAD
                ============================= */

                iframe.style.transform = 'none';

            }

        } catch (error) {

            console.warn(
                'No se pudo ajustar el proyecto:',
                error
            );

        }

    }


    /* =========================================
       PROGRAMAR AJUSTE DE TAMAÑO
    ========================================= */

    function scheduleFit(iframe) {

        if (
            !iframe ||
            activeFrame !== iframe
        ) {

            return;

        }

        cancelAnimationFrame(resizeRequest);

        resizeRequest = requestAnimationFrame(() => {

            fitFrame(iframe);

        });

    }


    /* =========================================
       ABRIR PROYECTO
    ========================================= */

    function openProject(projectUrl, trigger = null) {

        if (
            !projectsGrid ||
            !projectView ||
            !projectContent ||
            !projectUrl
        ) {

            return;

        }


        /* VALIDAR RUTA DEL PROYECTO */

        let projectPath;

        try {

            projectPath = new URL(
                projectUrl,
                window.location.href
            );

        } catch (error) {

            console.error(
                'Ruta de proyecto incorrecta.',
                error
            );

            return;

        }

        const projectsRoot = new URL(
            './projects/',
            window.location.href
        );


        /* PERMITIR ÚNICAMENTE PROYECTOS LOCALES */

        if (
            projectPath.origin !== window.location.origin ||
            !projectPath.pathname.startsWith(
                projectsRoot.pathname
            )
        ) {

            console.error(
                'La ruta debe pertenecer al portafolio.'
            );

            return;

        }


        /* LIMPIAR PROYECTO ANTERIOR */

        disconnectFrame();

        lastProjectButton = trigger;


        /* =====================================
           CREAR IFRAME INTEGRADO
        ===================================== */

        const iframe = document.createElement('iframe');

        const title = trigger
            ?.closest('.project-card')
            ?.querySelector('h3')
            ?.textContent;

        iframe.title =
            title?.trim() || 'Proyecto seleccionado';

        iframe.loading = 'eager';


        /* =====================================
           MODO INTEGRADO DE SENTINEL
        ===================================== */

        if (
            projectPath.pathname.endsWith(
                '/Red-Team/sentinel/index.html'
            )
        ) {

            projectPath.searchParams.set(
                'embed',
                '1'
            );

        }


        /* =====================================
           CUANDO EL PROYECTO TERMINE DE CARGAR
        ===================================== */

        iframe.addEventListener('load', () => {

            if (activeFrame !== iframe) {

                return;

            }

            if (frameObserver) {

                frameObserver.disconnect();

            }

            try {

                const doc = iframe.contentDocument;

                if (!doc || !doc.body) {

                    return;

                }


                /* ELIMINAR SCROLL INTERNO */

                doc.documentElement.style.overflow =
                    'hidden';

                doc.body.style.overflow =
                    'hidden';


                /* DETECTAR CAMBIOS DE CONTENIDO */

                if (
                    typeof ResizeObserver !== 'undefined'
                ) {

                    frameObserver = new ResizeObserver(() => {

                        scheduleFit(iframe);

                    });

                    const natural = doc.querySelector(
                        '[data-embed-content]'
                    );

                    if (natural) {

                        frameObserver.observe(natural);

                    } else {

                        Array.from(
                            doc.body.children
                        ).forEach(child => {

                            frameObserver.observe(child);

                        });

                    }

                }


                /* AJUSTAR CUANDO CARGUEN LAS FUENTES */

                if (doc.fonts) {

                    doc.fonts.ready.then(() => {

                        if (activeFrame === iframe) {

                            scheduleFit(iframe);

                        }

                    });

                }

                scheduleFit(iframe);

            } catch (error) {

                console.warn(
                    'Error al cargar el proyecto:',
                    error
                );

            }

        });


        /* =====================================
           REEMPLAZAR LA GRILLA DE PROYECTOS
        ===================================== */

        iframe.src = projectPath.href;

        projectsGrid.hidden = true;

        projectView.hidden = false;

        activeFrame = iframe;

        projectContent.replaceChildren(iframe);


        /* =====================================
           EVITAR CONSERVAR EL SCROLL ANTERIOR
        ===================================== */

        if (window.scrollY > 0) {

            window.scrollTo({

                top: 0,

                left: 0,

                behavior: 'instant'

            });

        }


        /* =====================================
           OBSERVAR EL ESPACIO DISPONIBLE
        ===================================== */

        previousWidth = projectContent.clientWidth;

        previousHeight = projectContent.clientHeight;

        if (
            typeof ResizeObserver !== 'undefined'
        ) {

            containerObserver = new ResizeObserver(() => {

                const width =
                    projectContent.clientWidth;

                const height =
                    projectContent.clientHeight;

                const widthChanged =
                    width !== previousWidth;

                const heightChanged =
                    desktopMode.matches &&
                    height !== previousHeight;

                previousWidth = width;

                previousHeight = height;

                if (
                    width > 0 &&
                    (widthChanged || heightChanged)
                ) {

                    scheduleFit(iframe);

                }

            });

            containerObserver.observe(
                projectContent
            );

        }


        /* MANTENER EL FOCO SIN DESPLAZAMIENTO */

        if (closeProjectBtn) {

            closeProjectBtn.focus({

                preventScroll: true

            });

        }

        scheduleFit(iframe);

    }


    /* =========================================
       CERRAR PROYECTO
    ========================================= */

    function closeProject() {

        if (
            !projectsGrid ||
            !projectView ||
            !projectContent
        ) {

            return;

        }


        /* DETENER OBSERVADORES */

        disconnectFrame();


        /* ELIMINAR PROYECTO ACTUAL */

        projectContent.replaceChildren();


        /* OCULTAR VISTA INDIVIDUAL */

        projectView.hidden = true;


        /* RESTAURAR GRILLA */

        projectsGrid.hidden = false;


        /* RECUPERAR FOCO SIN SCROLL */

        if (lastProjectButton) {

            lastProjectButton.focus({

                preventScroll: true

            });

        }

        lastProjectButton = null;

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

            event.preventDefault();

            openProject(

                projectButton.dataset.projectSrc,

                projectButton

            );

        });

    }


    /* =========================================
       BOTÓN VOLVER A LOS PROYECTOS
    ========================================= */

    if (closeProjectBtn) {

        closeProjectBtn.addEventListener(

            'click',

            closeProject

        );

    }


    /* =========================================
       AJUSTE AL REDIMENSIONAR LA VENTANA
    ========================================= */

    window.addEventListener('resize', () => {

        if (activeFrame) {

            scheduleFit(activeFrame);

        }

    });


    /* CAMBIO ENTRE ESCRITORIO Y MÓVIL */

    desktopMode.addEventListener('change', () => {

        if (activeFrame) {

            scheduleFit(activeFrame);

        }

    });


    /* =========================================
       CERRAR PROYECTO CON ESCAPE
    ========================================= */

    document.addEventListener('keydown', event => {

        if (
            event.key === 'Escape' &&
            projectView &&
            !projectView.hidden &&
            document.getElementById(
                'seccion-proyectos'
            )?.classList.contains('active-section')
        ) {

            closeProject();

        }

    });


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

            initialSection.classList.remove(
                'hidden-section'
            );

            initialSection.classList.add(
                'active-section'
            );

        }

        if (projectsGrid) {

            projectsGrid.hidden = false;

        }

        if (projectView) {

            projectView.hidden = true;

        }

        if (socialLinks) {

            socialLinks.classList.remove(
                'social-compact'
            );

        }

    }

    initializeNavigation();


    /* =========================================
       FUNCIONES PARA DEBUGGING
    ========================================= */

    window.portfolio = {

        showSection,

        openProject,

        closeProject

    };


    console.log(
        'Portfolio de Fernando Arana inicializado correctamente.'
    );

});
