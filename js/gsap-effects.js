(() => {
  if (typeof gsap === "undefined") return;

  const hasScrollTrigger = typeof ScrollTrigger !== "undefined";
  const hasSplitText = typeof SplitText !== "undefined";

  if (hasScrollTrigger) gsap.registerPlugin(ScrollTrigger);
  if (hasSplitText) gsap.registerPlugin(SplitText);

  const initAnimations = () => {
    const mm = gsap.matchMedia();

    // 1. Barra de progreso superior (si existe en el HTML)
    if (hasScrollTrigger && document.querySelector(".scroll-progress")) {
      gsap.to(".scroll-progress", {
        scaleX: 1,
        ease: "none",
        scrollTrigger: {
          trigger: document.body,
          start: "top top",
          end: "bottom bottom",
          scrub: 0.2,
        },
      });
    }

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      // =========================================================
      // EFECTO SPLITTEXT "WORDS" (BASADO EN TU EJEMPLO DE GSAP)
      // =========================================================
      const heroTitle = document.querySelector(".hero-text h1");
      let heroSplit = null;
      let heroWordsAnim = null;

      const playWordsEffect = (words) => {
        return gsap.from(words, {
          y: -100,
          opacity: 0,
          rotation: "random(-80, 80)",
          duration: 0.7,
          ease: "back",
          stagger: 0.15,
          clearProps: "transform",
        });
      };

      if (heroTitle && hasSplitText) {
        heroTitle.classList.add("split-words-target");
        heroSplit = SplitText.create
          ? SplitText.create(heroTitle, { type: "words", wordsClass: "gsap-word" })
          : new SplitText(heroTitle, { type: "words", wordsClass: "gsap-word" });

        // Se ejecuta al cargar la página
        heroWordsAnim = playWordsEffect(heroSplit.words);

        // Si en algún momento agregas un botón con id="words", repite el efecto igual que tu ejemplo
        const wordsTrigger = document.querySelector("#words");
        if (wordsTrigger) {
          wordsTrigger.addEventListener("click", () => {
            heroWordsAnim && heroWordsAnim.revert();
            heroWordsAnim = playWordsEffect(heroSplit.words);
          });
        }
      }

      // SplitText "Words" activado por scroll en cada título H2 de las secciones
      if (hasSplitText && hasScrollTrigger) {
        gsap.utils
          .toArray(".section-header h2, .contact-info h2")
          .forEach((heading) => {
            heading.classList.add("split-words-target");
            const split = SplitText.create
              ? SplitText.create(heading, { type: "words", wordsClass: "gsap-word" })
              : new SplitText(heading, { type: "words", wordsClass: "gsap-word" });

            gsap.from(split.words, {
              y: -100,
              opacity: 0,
              rotation: "random(-80, 80)",
              duration: 0.7,
              ease: "back",
              stagger: 0.15,
              clearProps: "transform",
              scrollTrigger: {
                trigger: heading,
                start: "top 86%",
                once: true,
              },
            });
          });
      }

      // =========================================================
      // ENTRADA DEL HERO (RESTO DE ELEMENTOS + MAQUETAS 3D)
      // =========================================================
      const heroTl = gsap.timeline({
        defaults: { ease: "power3.out", duration: 0.75 },
      });

      heroTl
        .from(".hero .pill-badge", {
          y: 20,
          opacity: 0,
          duration: 0.55,
          clearProps: "transform,opacity",
        })
        .from(
          ".hero-subtitle",
          { y: 24, opacity: 0, clearProps: "transform,opacity" },
          "+=0.25"
        )
        .from(
          ".hero-actions .btn",
          {
            y: 18,
            opacity: 0,
            stagger: 0.12,
            clearProps: "transform,opacity",
          },
          "-=0.45"
        )
        .from(
          ".hero-trust span",
          {
            y: 12,
            opacity: 0,
            stagger: 0.08,
            duration: 0.5,
            clearProps: "transform,opacity",
          },
          "-=0.4"
        )
        .from(
          ".mockup-desktop",
          {
            y: 45,
            opacity: 0,
            duration: 0.9,
            clearProps: "opacity",
          },
          "-=0.85"
        )
        .from(
          ".mockup-mobile",
          {
            y: 65,
            opacity: 0,
            duration: 0.85,
            clearProps: "opacity",
          },
          "-=0.65"
        );

      // Flotación suave del teléfono con GSAP
      gsap.to(".mockup-mobile", {
        y: -10,
        duration: 2.6,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        delay: 1,
      });

      // =========================================================
      // ANIMACIONES AL HACER SCROLL (SCROLLTRIGGER)
      // =========================================================
      if (hasScrollTrigger) {
        // Tarjetas Misión y Visión
        gsap.from(".mv-grid .flip-card", {
          y: 40,
          opacity: 0,
          duration: 0.75,
          stagger: 0.16,
          ease: "power3.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: ".mv-grid",
            start: "top 84%",
            once: true,
          },
        });

        // Tarjetas de Paquetes
        gsap.from(".packages-grid .pkg-card", {
          y: 44,
          opacity: 0,
          duration: 0.72,
          stagger: 0.12,
          ease: "power3.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: ".packages-grid",
            start: "top 82%",
            once: true,
          },
        });

        // Tabla comparativa
        gsap.from(".table-wrapper", {
          y: 34,
          opacity: 0,
          duration: 0.75,
          ease: "power3.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: ".table-wrapper",
            start: "top 85%",
            once: true,
          },
        });

        // Sección de Demos
        gsap.from(".demo-controls, .demo-window", {
          y: 32,
          opacity: 0,
          duration: 0.75,
          stagger: 0.14,
          ease: "power3.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: ".demos-section",
            start: "top 82%",
            once: true,
          },
        });

        // Contacto (Canales y Formulario)
        gsap.from(".direct-channels .channel-card", {
          x: -26,
          opacity: 0,
          duration: 0.65,
          stagger: 0.12,
          ease: "power3.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: ".direct-channels",
            start: "top 85%",
            once: true,
          },
        });

        gsap.from(".contact-form-card", {
          y: 36,
          opacity: 0,
          duration: 0.8,
          ease: "power3.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: ".contact-form-card",
            start: "top 85%",
            once: true,
          },
        });
      }

      // Transición fluida al cambiar de pestaña en las Demos (sin tocar tu script.js)
      document.querySelectorAll(".demo-tab").forEach((tab) => {
        tab.addEventListener("click", () => {
          const content = document.getElementById("demo-content");
          if (!content) return;
          gsap.fromTo(
            content,
            { opacity: 0.25, y: 12 },
            { opacity: 1, y: 0, duration: 0.4, ease: "power2.out", clearProps: "transform" }
          );
        });
      });
    });

    // Microinteracción de botón magnético en escritorio
    mm.add("(min-width: 961px) and (prefers-reduced-motion: no-preference)", () => {
      document.querySelectorAll(".btn-magnetic").forEach((btn) => {
        const xTo = gsap.quickTo(btn, "x", { duration: 0.35, ease: "power3.out" });
        const yTo = gsap.quickTo(btn, "y", { duration: 0.35, ease: "power3.out" });

        btn.addEventListener("mousemove", (e) => {
          const rect = btn.getBoundingClientRect();
          xTo((e.clientX - rect.left - rect.width / 2) * 0.2);
          yTo((e.clientY - rect.top - rect.height / 2) * 0.2);
        });

        btn.addEventListener("mouseleave", () => {
          xTo(0);
          yTo(0);
        });
      });
    });
  };

  // Esperar a que las fuentes de Google terminen de cargar antes de ejecutar SplitText
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(initAnimations);
  } else {
    window.addEventListener("load", initAnimations);
  }
})();