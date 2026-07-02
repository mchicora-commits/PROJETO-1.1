document.addEventListener("DOMContentLoaded", () => {
    
    /* ==========================================================================
       1. GESTÃO DE DADOS (Injeção dinâmica de Cards)
       ========================================================================== */
    const dadosFrutas = [
        {
            nome: "Morangos Deliciosos",
            tipo: "Morango (Fragaria ananassa)",
            DicaCultivo: "Necessita de alta incidência de luz solar direta. Perfeito para vasos verticais e jardineiras suspensas, protegendo os frutos do contato direto com a terra.",
            acessibilidadeAlt: "Card informativo sobre cultivo de morangos."
        },
        {
            nome: "Mirtilos Nutritivos",
            tipo: "Mirtilo (Vaccinium myrtillus)",
            DicaCultivo: "Exige solo com pH ácido e boa drenagem. Vasos grandes de cerâmica ajudam a reter a umidade ideal e protegem as raízes das variações bruscas de temperatura.",
            acessibilidadeAlt: "Card informativo sobre cultivo de mirtilos."
        }
    ];

    const gridFrutas = document.getElementById("grid-frutas");

    function renderizarCards() {
        dadosFrutas.forEach(fruta => {
            const article = document.createElement("article");
            article.classList.add("card-fruta");
            article.setAttribute("aria-label", fruta.acessibilidadeAlt);

            article.innerHTML = `
                <h3>${fruta.nome}</h3>
                <p><strong>Variedade:</strong> ${fruta.tipo}</p>
                <p>${fruta.DicaCultivo}</p>
            `;
            gridFrutas.appendChild(article);
        });
    }
    renderizarCards();


    /* ==========================================================================
       2. ACESSIBILIDADE (Controle Global de Fonte e Contraste)
       ========================================================================== */
    // Tamanho da Fonte
    let currentFontSize = 100;
    const btnIncrease = document.getElementById("btn-font-increase");
    const btnDecrease = document.getElementById("btn-font-decrease");

    btnIncrease.addEventListener("click", () => {
        currentFontSize += 10;
        document.documentElement.style.fontSize = `${currentFontSize}%`;
    });

    btnDecrease.addEventListener("click", () => {
        if (currentFontSize > 80) {
            currentFontSize -= 10;
            document.documentElement.style.fontSize = `${currentFontSize}%`;
        }
    });

    // Alternador de Alto Contraste
    const btnContrast = document.getElementById("btn-contrast");
    btnContrast.addEventListener("click", () => {
        document.body.classList.toggle("high-contrast");
    });


    /* ==========================================================================
       3. COMPONENTE: CARROSSEL FUNCIONAL (Acessível)
       ========================================================================== */
    const slides = document.querySelectorAll(".carousel-slide");
    const btnPrev = document.getElementById("btn-prev");
    const btnNext = document.getElementById("btn-next");
    let currentSlide = 0;

    function updateCarousel(index) {
        slides.forEach((slide, i) => {
            if (i === index) {
                slide.classList.add("active");
                slide.setAttribute("aria-hidden", "false");
            } else {
                slide.classList.remove("active");
                slide.setAttribute("aria-hidden", "true");
            }
        });
    }

    btnNext.addEventListener("click", () => {
        currentSlide = (currentSlide + 1) % slides.length;
        updateCarousel(currentSlide);
    });

    btnPrev.addEventListener("click", () => {
        currentSlide = (currentSlide - 1 + slides.length) % slides.length;
        updateCarousel(currentSlide);
    });


    /* ==========================================================================
       4. COMPONENTE: ACORDEÃO (Expandables)
       ========================================================================== */
    const accordionHeaders = document.querySelectorAll(".accordion-header");

    accordionHeaders.forEach(header => {
        header.addEventListener("click", () => {
            const isExpanded = header.getAttribute("aria-expanded") === "true";
            const contentId = header.getAttribute("aria-controls");
            const content = document.getElementById(contentId);

            // Alterna estado do Header
            header.setAttribute("aria-expanded", !isExpanded);
            
            // Alterna visibilidade do conteúdo
            if (isExpanded) {
                content.setAttribute("hidden", "");
            } else {
                content.removeAttribute("hidden");
            }
        });
    });


    /* ==========================================================================
       5. INTERSECTION OBSERVER (Scroll Reveal)
       ========================================================================== */
    const animatedElements = document.querySelectorAll(".reveal");

    const options = {
        root: null,
        threshold: 0.15, // Gatilho dispara quando 15% do elemento surge na tela
        rootMargin: "0px"
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
                observer.unobserve(entry.target); // Deixa de observar após animar
            }
        });
    }, options);

    animatedElements.forEach(element => {
        observer.observe(element);
    });
});