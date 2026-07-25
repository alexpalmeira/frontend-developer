$(document).ready(function() {

    // 1. Navbar dinâmico com alteração no Scroll
    $(window).on('scroll', function() {
        if ($(window).scrollTop() > 50) {
            $('.navbar').addClass('scrolled');
        } else {
            $('.navbar').removeClass('scrolled');
        }
    });

    // 2. Smooth Scroll nativo e suave com ajuste exato de compensação de altura do menu fixa
    $('a[href^="#"]').on('click', function(e) {
        e.preventDefault();
        
        let targetId = this.getAttribute('href');
        let $target = $(targetId);

        if ($target.length) {
            // Fecha o menu hambúrguer no mobile se estiver aberto antes do scroll
            $('.navbar-collapse').collapse('hide');

            let offsetTop = $target.offset().top - 85;

            $('html, body').stop().animate({
                scrollTop: offsetTop
            }, 600, 'swing');
        }
    });

    // 3. Efeito Dinâmico de Revelação de Seções (Scroll Reveal Eficiente)
    const sections = document.querySelectorAll('.section-reveal');
    
    const revealOptions = {
        threshold: 0.15,
        rootMargin: "0px 0px -50px 0px"
    };

    if ('IntersectionObserver' in window) {
        const sectionObserver = new IntersectionObserver(function(entries, observer) {
            entries.forEach(entry => {
                if (!entry.isIntersecting) return;
                $(entry.target).addClass('visible');
                observer.unobserve(entry.target);
            });
        }, revealOptions);

        sections.forEach(section => {
            sectionObserver.observe(section);
        });
    } else {
        // Fallback para navegadores antigos
        $('.section-reveal').addClass('visible');
    }

});


