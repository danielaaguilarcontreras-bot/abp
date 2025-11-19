document.addEventListener('DOMContentLoaded', function() {
    // Datos de la línea del tiempo
    const timelineEvents = [
        {
            year: "1969",
            title: "ARPANET",
            description: "Se establece ARPANET, la precursora de Internet, con la conexión de las primeras cuatro universidades estadounidenses.",
            details: "ARPANET (Advanced Research Projects Agency Network) fue una red de computadoras creada por el Departamento de Defensa de los Estados Unidos. Las primeras cuatro universidades conectadas fueron UCLA, Stanford, UC Santa Barbara y la Universidad de Utah. Este proyecto sentó las bases técnicas para lo que eventualmente se convertiría en Internet."
        },
        {
            year: "1971",
            title: "Primer email",
            description: "Ray Tomlinson envía el primer correo electrónico y elige el símbolo @ para separar el nombre del usuario del servidor.",
            details: "Ray Tomlinson, un ingeniero de Bolt Beranek and Newman, envió el primer mensaje de correo electrónico entre dos computadoras. Eligió el símbolo @ para indicar que el usuario estaba 'en' otro host. El primer mensaje fue 'QWERTYUIOP' y se envió entre dos máquinas que estaban una al lado de la otra."
        },
        {
            year: "1983",
            title: "Protocolo TCP/IP",
            description: "ARPANET adopta el protocolo TCP/IP, estableciendo el estándar para la comunicación en Internet.",
            details: "El 1 de enero de 1983, ARPANET cambió oficialmente del protocolo NCP (Network Control Protocol) al TCP/IP (Transmission Control Protocol/Internet Protocol). Este cambio permitió la interconexión de diferentes redes, creando efectivamente lo que conocemos como Internet. TCP/IP se convirtió en el estándar para todas las comunicaciones en Internet."
        },
        {
            year: "1989",
            title: "Propuesta de la WWW",
            description: "Tim Berners-Lee propone el concepto de World Wide Web mientras trabajaba en el CERN.",
            details: "Tim Berners-Lee, un científico británico del CERN, presentó una propuesta para un sistema de gestión de información que utilizaba hipertexto. Su documento 'Information Management: A Proposal' describía lo que eventualmente se convertiría en la World Wide Web. Inicialmente, su supervisor calificó la propuesta como 'vaga pero emocionante'."
        },
        {
            year: "1991",
            title: "Primer sitio web",
            description: "Se publica el primer sitio web, creado por Tim Berners-Lee, explicando qué era la World Wide Web.",
            details: "El primer sitio web, info.cern.ch, fue alojado en una computadora NeXT en el CERN. Explicaba los conceptos básicos de la Web, cómo acceder a documentos de otras personas y cómo configurar tu propio servidor. El sitio todavía existe hoy como una recreación de su versión original."
        },
        {
            year: "1993",
            title: "Navegador Mosaic",
            description: "Se lanza Mosaic, el primer navegador web gráfico popular que hizo la web accesible al público general.",
            details: "Mosaic fue desarrollado en el National Center for Supercomputing Applications (NCSA) por un equipo dirigido por Marc Andreessen. Fue el primer navegador en mostrar imágenes en línea con texto, en lugar de en una ventana separada. Su interfaz fácil de usar contribuyó significativamente a la popularización de la Web."
        },
        {
            year: "1995",
            title: "JavaScript y Amazon",
            description: "Nace JavaScript como lenguaje de scripting para web y se funda Amazon, marcando el inicio del comercio electrónico.",
            details: "JavaScript fue creado por Brendan Eich en Netscape en solo 10 días. Inicialmente se llamó Mocha, luego LiveScript, antes de adoptar el nombre JavaScript. Mientras tanto, Jeff Bezos fundó Amazon.com como una librería en línea desde su garaje, revolucionando el comercio minorista."
        },
        {
            year: "1998",
            title: "Google",
            description: "Larry Page y Sergey Brin fundan Google, revolucionando la forma de buscar información en Internet.",
            details: "Google comenzó como un proyecto de investigación en la Universidad de Stanford llamado 'BackRub'. El algoritmo PageRank de Google, que clasificaba los sitios web en función de su importancia, proporcionó resultados de búsqueda notablemente superiores a los de la competencia. La compañía se estableció oficialmente el 4 de septiembre de 1998."
        },
        {
            year: "2004",
            title: "Web 2.0",
            description: "Surge el concepto de Web 2.0, con sitios interactivos y centrados en el usuario como Facebook y YouTube.",
            details: "El término Web 2.0 fue popularizado por Tim O'Reilly y Dale Dougherty para describir la evolución de la web hacia plataformas más interactivas y colaborativas. Este período vio el surgimiento de redes sociales (Facebook), contenido generado por usuarios (YouTube), blogs y wikis (Wikipedia), cambiando fundamentalmente cómo las personas interactuaban en línea."
        },
        {
            year: "2007",
            title: "iPhone y móviles",
            description: "Apple lanza el iPhone, acelerando la adopción de Internet móvil y cambiando para siempre cómo interactuamos con la web.",
            details: "Steve Jobs presentó el primer iPhone el 9 de enero de 2007, llamándolo 'un iPod, un teléfono y un dispositivo de comunicación por Internet'. Su pantalla táctil, navegador Safari y App Store crearon una nueva forma de acceder a Internet, haciendo que la web estuviera disponible en cualquier momento y lugar."
        },
        {
            year: "2010",
            title: "Computación en la nube",
            description: "Se popularizan servicios en la nube como AWS, Dropbox y Google Drive, cambiando el paradigma de almacenamiento.",
            details: "Amazon Web Services (AWS), lanzado en 2006, se convirtió en un servicio dominante, mientras que Dropbox (2007) y Google Drive (2012) popularizaron el almacenamiento en la nube para consumidores. Esto marcó un cambio fundamental de software local a servicios basados en la nube, permitiendo acceso a datos y aplicaciones desde cualquier dispositivo."
        },
        {
            year: "2020",
            title: "Internet de las cosas",
            description: "La conectividad se expande a dispositivos cotidianos, con más de 50 mil millones de dispositivos conectados a Internet.",
            details: "La Internet de las cosas (IoT) conectó dispositivos cotidianos como termostatos, electrodomésticos, vehículos y wearables a Internet. Esto permitió la recopilación y el intercambio de datos, automatización del hogar, ciudades inteligentes y avances en salud digital. La pandemia de COVID-19 aceleró aún más la dependencia de las tecnologías conectadas."
        }
    ];

    const timeline = document.getElementById('timeline');
    const zoomInBtn = document.getElementById('zoom-in');
    const zoomOutBtn = document.getElementById('zoom-out');
    const zoomLevel = document.querySelector('.zoom-level');
    const indicatorMarker = document.querySelector('.indicator-marker');
    const searchInput = document.getElementById('search-input');
    const searchBtn = document.getElementById('search-btn');
    
    let currentZoom = 100;
    let filteredEvents = [...timelineEvents];

    // Inicializar partículas
    particlesJS('particles-js', {
        particles: {
            number: {
                value: 80,
                density: {
                    enable: true,
                    value_area: 800
                }
            },
            color: {
                value: ["#00ffff", "#ffff00", "#0066ff"]
            },
            shape: {
                type: "circle",
                stroke: {
                    width: 0,
                    color: "#000000"
                }
            },
            opacity: {
                value: 0.5,
                random: true,
                anim: {
                    enable: true,
                    speed: 1,
                    opacity_min: 0.1,
                    sync: false
                }
            },
            size: {
                value: 3,
                random: true,
                anim: {
                    enable: true,
                    speed: 2,
                    size_min: 0.1,
                    sync: false
                }
            },
            line_linked: {
                enable: true,
                distance: 150,
                color: "#00ccff",
                opacity: 0.4,
                width: 1
            },
            move: {
                enable: true,
                speed: 1,
                direction: "none",
                random: true,
                straight: false,
                out_mode: "out",
                bounce: false,
                attract: {
                    enable: false,
                    rotateX: 600,
                    rotateY: 1200
                }
            }
        },
        interactivity: {
            detect_on: "canvas",
            events: {
                onhover: {
                    enable: true,
                    mode: "grab"
                },
                onclick: {
                    enable: true,
                    mode: "push"
                },
                resize: true
            },
            modes: {
                grab: {
                    distance: 140,
                    line_linked: {
                        opacity: 1
                    }
                },
                push: {
                    particles_nb: 4
                }
            }
        },
        retina_detect: true
    });

    // Generar eventos de la línea del tiempo
    function generateTimelineEvents(events = filteredEvents) {
        timeline.innerHTML = '';
        
        if (events.length === 0) {
            timeline.innerHTML = '<div class="no-results">No se encontraron resultados para tu búsqueda</div>';
            return;
        }
        
        events.forEach((event, index) => {
            const eventElement = document.createElement('div');
            eventElement.className = 'timeline-event';
            eventElement.innerHTML = `
                <div class="event-year">${event.year}</div>
                <h2 class="event-title">${event.title}</h2>
                <p class="event-description">${event.description}</p>
                <div class="event-details">${event.details}</div>
                <button class="expand-btn">Más información <span>▼</span></button>
            `;
            timeline.appendChild(eventElement);
            
            // Añadir evento para expandir/contraer detalles
            const expandBtn = eventElement.querySelector('.expand-btn');
            const details = eventElement.querySelector('.event-details');
            
            expandBtn.addEventListener('click', function(e) {
                e.stopPropagation();
                details.classList.toggle('active');
                expandBtn.querySelector('span').textContent = 
                    details.classList.contains('active') ? '▲' : '▼';
            });
        });
    }

    // Función de búsqueda
    function performSearch() {
        const searchTerm = searchInput.value.toLowerCase().trim();
        
        if (searchTerm === '') {
            filteredEvents = [...timelineEvents];
        } else {
            filteredEvents = timelineEvents.filter(event => 
                event.year.toLowerCase().includes(searchTerm) ||
                event.title.toLowerCase().includes(searchTerm) ||
                event.description.toLowerCase().includes(searchTerm) ||
                event.details.toLowerCase().includes(searchTerm)
            );
        }
        
        generateTimelineEvents();
        highlightSearchTerms(searchTerm);
    }

    // Resaltar términos de búsqueda
    function highlightSearchTerms(term) {
        if (term === '') return;
        
        const events = document.querySelectorAll('.timeline-event');
        const regex = new RegExp(`(${term})`, 'gi');
        
        events.forEach(event => {
            const elements = event.querySelectorAll('.event-year, .event-title, .event-description, .event-details');
            
            elements.forEach(element => {
                const originalText = element.getAttribute('data-original') || element.innerHTML;
                element.setAttribute('data-original', originalText);
                
                const highlightedText = originalText.replace(regex, '<span class="highlight">$1</span>');
                element.innerHTML = highlightedText;
            });
        });
    }

    // Actualizar el indicador de posición
    function updateIndicator() {
        const timelineRect = timeline.getBoundingClientRect();
        const timelineTop = timelineRect.top;
        const timelineHeight = timelineRect.height;
        const viewportHeight = window.innerHeight;
        
        // Calcular la posición del marcador basado en el scroll
        const scrollPosition = window.scrollY;
        const scrollPercentage = Math.min(Math.max((scrollPosition - timelineTop + viewportHeight / 2) / timelineHeight, 0), 1);
        
        // Posicionar el marcador
        const indicatorTop = scrollPercentage * 100;
        indicatorMarker.style.top = `${indicatorTop}%`;
    }

    // Funciones de zoom
    function zoomIn() {
        if (currentZoom < 200) {
            currentZoom += 10;
            updateZoom();
        }
    }

    function zoomOut() {
        if (currentZoom > 50) {
            currentZoom -= 10;
            updateZoom();
        }
    }

    function updateZoom() {
        timeline.style.transform = `scale(${currentZoom / 100})`;
        zoomLevel.textContent = `${currentZoom}%`;
    }

    // Inicializar
    generateTimelineEvents();
    
    // Event listeners
    zoomInBtn.addEventListener('click', zoomIn);
    zoomOutBtn.addEventListener('click', zoomOut);
    searchBtn.addEventListener('click', performSearch);
    searchInput.addEventListener('keyup', function(e) {
        if (e.key === 'Enter') {
            performSearch();
        }
    });
    
    // Actualizar indicador al hacer scroll
    window.addEventListener('scroll', updateIndicator);
    window.addEventListener('resize', updateIndicator);
    
    // Inicializar posición del indicador
    updateIndicator();
});