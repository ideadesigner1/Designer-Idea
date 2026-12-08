document.addEventListener("DOMContentLoaded", () => {
  /* -------------------------------------------------------
     1. NAVBAR DINÁMICA & MENÚ MÓVIL
     ------------------------------------------------------- */
  const navbar = document.getElementById("navbar");
  const menuToggle = document.getElementById("menu-toggle");
  const navLinks = document.getElementById("nav-links");

  window.addEventListener("scroll", () => {
    if (window.scrollY > 40) {
      navbar.classList.add("scrolled");
    } else {
      navbar.classList.remove("scrolled");
    }
  });

  menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("open");
  });

  /* -------------------------------------------------------
     2. ANIMACIÓN REVEAL SUAVE AL HACER SCROLL
     ------------------------------------------------------- */
  const revealElements = document.querySelectorAll(".reveal");
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  revealElements.forEach((el) => observer.observe(el));

  /* -------------------------------------------------------
     3. EFECTO 3D TILT INTERACTIVO EN TARJETAS Y MAQUETAS
     ------------------------------------------------------- */
  const tiltCards = document.querySelectorAll("[data-tilt]");

  tiltCards.forEach((card) => {
    card.addEventListener("mousemove", (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;

      const rotateX = ((y - centerY) / centerY) * -4;
      const rotateY = ((x - centerX) / centerX) * 4;

      card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.01)`;
    });

    card.addEventListener("mouseleave", () => {
      card.style.transform = "";
    });
  });

  /* -------------------------------------------------------
     4. DEMOS INTERACTIVOS (FLORERÍA ORGÁNICA & CAFETERÍA)
     ------------------------------------------------------- */
  const plantSVGs = {
    monstera: `
      <svg viewBox="0 0 200 200" width="210" height="210">
        <defs>
          <linearGradient id="potTerra" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#e07a38"/>
            <stop offset="100%" stop-color="#a84a16"/>
          </linearGradient>
          <linearGradient id="leafGreen1" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#34d399"/>
            <stop offset="100%" stop-color="#059669"/>
          </linearGradient>
          <linearGradient id="leafGreen2" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#10b981"/>
            <stop offset="100%" stop-color="#065f46"/>
          </linearGradient>
        </defs>
        <path d="M100 115 C65 75, 25 85, 22 118 C48 112, 75 112, 100 122 Z" fill="url(#leafGreen2)"/>
        <path d="M100 115 C135 75, 175 85, 178 118 C152 112, 125 112, 100 122 Z" fill="url(#leafGreen2)"/>
        <path d="M100 112 C55 45, 32 52, 42 88 C62 82, 82 95, 100 118 Z" fill="url(#leafGreen1)"/>
        <path d="M100 112 C145 45, 168 52, 158 88 C138 82, 118 95, 100 118 Z" fill="url(#leafGreen1)"/>
        <path d="M100 115 C82 32, 118 32, 100 115 Z" fill="#34d399"/>
        <path d="M100 118 C72 62, 128 62, 100 118 Z" fill="#10b981"/>
        <path d="M62 118 L138 118 L128 176 C127 181, 122 184, 116 184 L84 184 C78 184, 73 181, 72 176 Z" fill="url(#potTerra)"/>
        <rect x="57" y="110" width="86" height="13" rx="6" fill="#c96224"/>
      </svg>
    `,
    sansevieria: `
      <svg viewBox="0 0 200 200" width="210" height="210">
        <defs>
          <linearGradient id="potGray" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#94a3b8"/>
            <stop offset="100%" stop-color="#475569"/>
          </linearGradient>
        </defs>
        <path d="M84 120 Q72 55 82 36 Q94 58 92 120 Z" fill="#15803d"/>
        <path d="M100 120 Q100 40 110 28 Q118 52 108 120 Z" fill="#22c55e"/>
        <path d="M114 120 Q126 60 134 45 Q138 68 122 120 Z" fill="#16a34a"/>
        <path d="M72 120 Q56 72 62 58 Q74 75 82 120 Z" fill="#4ade80"/>
        <path d="M66 118 L134 118 L125 180 L75 180 Z" fill="url(#potGray)"/>
        <rect x="62" y="112" width="76" height="10" rx="5" fill="#64748b"/>
      </svg>
    `,
    lirio: `
      <svg viewBox="0 0 200 200" width="210" height="210">
        <defs>
          <linearGradient id="potWhite" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#ffffff"/>
            <stop offset="100%" stop-color="#cbd5e1"/>
          </linearGradient>
        </defs>
        <path d="M100 116 C60 88, 36 98, 44 118 C64 114, 82 115, 100 120 Z" fill="#166534"/>
        <path d="M100 116 C140 88, 164 98, 156 118 C136 114, 118 115, 100 120 Z" fill="#15803d"/>
        <path d="M100 114 C75 62, 54 70, 68 96 Z" fill="#22c55e"/>
        <path d="M100 114 C125 62, 146 70, 132 96 Z" fill="#22c55e"/>
        <path d="M100 112 L100 56" stroke="#16a34a" stroke-width="4"/>
        <ellipse cx="100" cy="48" rx="11" ry="18" fill="#ffffff" stroke="#e2e8f0" stroke-width="2"/>
        <ellipse cx="100" cy="50" rx="3" ry="9" fill="#facc15"/>
        <path d="M65 116 L135 116 L126 180 L74 180 Z" fill="url(#potWhite)" stroke="#e2e8f0"/>
      </svg>
    `
  };

  const plantsCatalog = {
    monstera: { name: "PLANTA ORGÁNICA", price: "$99", svg: plantSVGs.monstera },
    sansevieria: { name: "ESPADA VERDE", price: "$65", svg: plantSVGs.sansevieria },
    lirio: { name: "LIRIO DE PAZ", price: "$85", svg: plantSVGs.lirio }
  };

  const demosData = {
    floreria: {
      url: "https://floreriabellavista.github.io",
      html: `
        <div class="organic-demo">
          <div class="organic-nav">
            <div class="organic-logo">🌿 BellaVista Orgánica</div>
            <div class="organic-links">
              <span>Inicio</span>
              <span>Catálogo</span>
              <span>Nosotros</span>
              <span>Contacto</span>
              <button type="button" class="organic-btn-sm">Pedir ahora</button>
            </div>
          </div>

          <div class="organic-hero">
            <div>
              <span class="organic-kicker">COLECCIÓN NATURAL</span>
              <h3 class="organic-title" id="org-main-title">PLANTA ORGÁNICA</h3>
              <p class="organic-desc">
                Plantas naturales seleccionadas y arreglos frescos listos para dar vida a tu hogar u oficina. Reserva directo por WhatsApp con entrega hoy mismo.
              </p>
              <div class="organic-price" id="org-main-price">$99</div>
              <div class="organic-cta-row">
                <a href="#contacto" class="organic-order-btn">Reservar por WhatsApp</a>
                <span class="organic-video-link">
                  <span class="play-circle">▶</span> Ver cuidados básicos
                </span>
              </div>
            </div>

            <div class="organic-visual">
              <div class="main-plant-stage" id="org-main-stage">
                ${plantSVGs.monstera}
              </div>
              <div class="plant-thumbs">
                <div class="plant-thumb active" data-plant="monstera">
                  <div style="transform:scale(0.24); height:38px; display:flex; align-items:center; justify-content:center;">
                    ${plantSVGs.monstera}
                  </div>
                  <span>Maceta Barro</span>
                </div>
                <div class="plant-thumb" data-plant="sansevieria">
                  <div style="transform:scale(0.24); height:38px; display:flex; align-items:center; justify-content:center;">
                    ${plantSVGs.sansevieria}
                  </div>
                  <span>Espada Verde</span>
                </div>
                <div class="plant-thumb" data-plant="lirio">
                  <div style="transform:scale(0.24); height:38px; display:flex; align-items:center; justify-content:center;">
                    ${plantSVGs.lirio}
                  </div>
                  <span>Lirio Blanco</span>
                </div>
              </div>
            </div>
          </div>

          <div class="organic-catalog">
            <h4>Elige tu planta favorita</h4>
            <p>Selecciona cualquier maceta para reservarla al instante</p>
            <div class="organic-cards-grid">
              <div class="organic-card">
                <div class="organic-card-art">
                  <div style="transform:scale(0.52);">${plantSVGs.sansevieria}</div>
                </div>
                <h5>Planta en Maceta Gris</h5>
                <div class="organic-stars">★★★★★</div>
                <span class="organic-card-price">$50.00</span>
                <a href="#contacto" class="organic-card-btn">Pedir por WhatsApp</a>
              </div>

              <div class="organic-card">
                <div class="organic-card-art">
                  <div style="transform:scale(0.52);">${plantSVGs.monstera}</div>
                </div>
                <h5>Arreglo Hoja Tropical</h5>
                <div class="organic-stars">★★★★★</div>
                <span class="organic-card-price">$65.00</span>
                <a href="#contacto" class="organic-card-btn">Pedir por WhatsApp</a>
              </div>

              <div class="organic-card">
                <div class="organic-card-art">
                  <div style="transform:scale(0.52);">${plantSVGs.lirio}</div>
                </div>
                <h5>Lirio en Cerámica</h5>
                <div class="organic-stars">★★★★★</div>
                <span class="organic-card-price">$80.00</span>
                <a href="#contacto" class="organic-card-btn">Pedir por WhatsApp</a>
              </div>
            </div>
          </div>
        </div>
      `
    },
    cafeteria: {
      url: "https://cafelapalma.github.io",
      html: `
        <div class="editorial-cafe-wrap">
          <div class="editorial-frame">
            <div class="editorial-aura"></div>
            <div class="editorial-inner">
              <div class="editorial-top">
                <div class="editorial-mark">☕</div>
                <div class="editorial-hero-head">
                  <h3>Café La Palma</h3>
                  <p>Cafetería de especialidad, pan recién horneado y reservas rápidas por WhatsApp.</p>
                </div>
              </div>

              <div class="editorial-grid">
                <div class="editorial-col">
                  <div>
                    <span class="editorial-tag">MENÚ DEL DÍA</span>
                    <h4>Explora nuestro café y desayunos artesanales.</h4>
                    <p>Revisa opciones de temporada, precios claros y horarios de atención sin salir de tu celular.</p>
                  </div>
                  <a href="#contacto" class="editorial-diag-arrow" title="Ver menú">↗</a>
                </div>

                <div style="display:flex; flex-direction:column; border-right:1.5px solid #262626;">
                  <div class="editorial-mid-top">
                    <span class="editorial-tag">PEDIDOS RÁPIDOS</span>
                    <h4>Reserva tu mesa o pide para llevar.</h4>
                    <p>Envía tu pedido directo al WhatsApp del local y recógelo sin filas.</p>
                  </div>
                  <div class="editorial-mid-bottom">
                    <a href="#contacto" class="editorial-chip">WhatsApp</a>
                    <a href="#contacto" class="editorial-chip">Instagram</a>
                    <a href="#contacto" class="editorial-chip">Mapa</a>
                  </div>
                </div>

                <div class="editorial-col">
                  <div class="editorial-right-top">
                    <span class="editorial-tag">DESTACADOS</span>
                    <h4>Pide tu combo favorito hoy mismo.</h4>
                  </div>
                  <div class="editorial-right-bottom">
                    <div class="editorial-mini-box">
                      <strong>☕ Latte</strong>
                      <a href="#contacto">Pedir ↗</a>
                    </div>
                    <div class="editorial-mini-box">
                      <strong>🥐 Croissant</strong>
                      <a href="#contacto">Pedir ↗</a>
                    </div>
                    <div class="editorial-mini-box">
                      <strong>🍰 Tarta</strong>
                      <a href="#contacto">Pedir ↗</a>
                    </div>
                  </div>
                </div>
              </div>

              <div class="editorial-footer">
                <span>Café La Palma • Lun a Dom 7:00 AM – 8:00 PM</span>
                <div class="editorial-footer-links">
                  <a href="#contacto">WhatsApp</a>
                  <a href="#contacto">Instagram</a>
                  <a href="#contacto">Ubicación</a>
                </div>
              </div>
            </div>
          </div>
        </div>
      `
    }
  };

  const demoTabs = document.querySelectorAll(".demo-tab");
  const demoContent = document.getElementById("demo-content");
  const demoUrl = document.getElementById("demo-url");

  function attachPlantSelector() {
    const thumbs = document.querySelectorAll(".plant-thumb");
    const mainStage = document.getElementById("org-main-stage");
    const mainTitle = document.getElementById("org-main-title");
    const mainPrice = document.getElementById("org-main-price");

    if (!thumbs.length) return;

    thumbs.forEach((thumb) => {
      thumb.addEventListener("click", () => {
        thumbs.forEach((t) => t.classList.remove("active"));
        thumb.classList.add("active");
        const item = plantsCatalog[thumb.dataset.plant];
        if (item && mainStage) {
          mainStage.style.transform = "scale(0.92)";
          setTimeout(() => {
            mainStage.innerHTML = item.svg;
            mainTitle.textContent = item.name;
            mainPrice.textContent = item.price;
            mainStage.style.transform = "scale(1)";
          }, 140);
        }
      });
    });
  }

  function renderDemo(key) {
    const data = demosData[key];
    demoContent.style.opacity = "0";
    setTimeout(() => {
      demoUrl.textContent = data.url;
      demoContent.innerHTML = data.html;
      demoContent.style.opacity = "1";
      attachPlantSelector();
    }, 180);
  }

  renderDemo("floreria");

  demoTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      demoTabs.forEach((t) => t.classList.remove("active"));
      tab.classList.add("active");
      renderDemo(tab.dataset.demo);
    });
  });

  /* -------------------------------------------------------
     5. SELECCIÓN DIRECTA DE PAQUETE AL FORMULARIO
     ------------------------------------------------------- */
  const selectButtons = document.querySelectorAll(".select-pkg");
  const pkgSelect = document.getElementById("pkg-select");

  selectButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const chosenPkg = btn.dataset.pkg;
      if (pkgSelect && chosenPkg) {
        pkgSelect.value = chosenPkg;
      }
    });
  });

  /* -------------------------------------------------------
     6. ENVÍO DE FORMULARIO POR CORREO ELECTRÓNICO (MAILTO)
     ------------------------------------------------------- */
  const contactForm = document.getElementById("contact-form");
  const formFeedback = document.getElementById("form-feedback");

  contactForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const name = document.getElementById("client-name").value.trim();
    const business = document.getElementById("business-name").value.trim();
    const email = document.getElementById("client-email").value.trim();
    const pkg = document.getElementById("pkg-select").value;
    const message = document.getElementById("client-msg").value.trim();

    const myEmail = "ideadesigner17@gmail.com";
    const subject = encodeURIComponent(`Consulta Web - ${business} (${pkg})`);
    const body = encodeURIComponent(
      `Hola, me gustaría información sobre una página web.\n\n` +
      `• Nombre: ${name}\n` +
      `• Negocio: ${business}\n` +
      `• Correo de contacto: ${email}\n` +
      `• Paquete de interés: ${pkg}\n` +
      `• Detalles: ${message || "Sin detalles adicionales"}`
    );

    formFeedback.textContent = "¡Listo! Abriendo tu aplicación de correo para enviar la consulta...";
    window.location.href = `mailto:${myEmail}?subject=${subject}&body=${body}`;
  });
});


// Seccion de Funcion de animacion de Mision y Vision
document.addEventListener("DOMContentLoaded", () => {
  const flipCards = document.querySelectorAll(".flip-card");

  flipCards.forEach((card) => {
    const toggleFlip = () => {
      card.classList.toggle("is-flipped");
    };

    card.addEventListener("click", toggleFlip);

    card.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        toggleFlip();
      }
    });
  });
});