/* =========================================================
   MARTIN PACEY — PORTFOLIO · interactions
   ========================================================= */
(function () {
  "use strict";

  /* =======================================================
     DONNÉES DES ÉVÉNEMENTS
     Pour ajouter un événement (Padel, Game Changers...) :
     1) déposer les photos optimisées dans assets/web/<slug>/<slug>-NN.jpg
     2) ajouter un objet ci-dessous (la photo "-01" sert de couverture)
     ======================================================= */
  const EVENTS = [
    {
      slug: "gp-explorer",
      title: "GP Explorer 3, The Last Race",
      tag: "Événement automobile",
      count: 11,
      wide: true,
      short: "Coordination avec les agences partenaires sur l'un des plus grands événements automobiles du moment.",
      long: [
        "Le GP Explorer, c'est le rendez-vous automobile et créateurs de contenu de l'année. Pour cette 3ᵉ édition, The Last Race, j'ai participé activement à la coordination avec les agences partenaires.",
        "Préparation, logistique terrain et présence de la marque sur un événement hors normes, suivi par des centaines de milliers de spectateurs.",
      ],
    },
    {
      slug: "cupra-raval",
      title: "Lancement CUPRA Raval",
      tag: "Lancement produit",
      count: 3,
      short: "Organisation et scénarisation du reveal du nouveau modèle 100 % électrique.",
      long: [
        "Organisation globale et scénarisation événementielle pour le reveal très attendu de la CUPRA Raval, le nouveau modèle 100 % électrique de la marque.",
        "De la mise en scène à la coordination des intervenants, l'objectif : créer un moment fort, à la hauteur du lancement.",
      ],
    },
    {
      slug: "running-club",
      title: "CUPRA Running Club",
      tag: "Influence · Communauté",
      count: 3,
      short: "Un format running immersif pour fédérer et engager la communauté d'influenceurs.",
      long: [
        "Création et gestion du CUPRA Running Club, un nouveau format running immersif pensé pour fédérer et engager la communauté d'influenceurs autour de la marque.",
        "Un rendez-vous qui mêle sport, lifestyle et esprit de communauté.",
      ],
    },
    {
      slug: "road-trip",
      title: "Road Trip Influence, Allemagne",
      tag: "Influence · International",
      count: 10,
      short: "Activations, accompagnement des créateurs de contenu et logistique d'un road trip international.",
      long: [
        "Gestion des activations et accompagnement privilégié des créateurs de contenu lors d'un road trip influence à l'international, en Allemagne.",
        "Logistique, coordination et expérience créateurs au service d'une opération d'influence d'envergure.",
      ],
    },
    {
      slug: "reseau-b2b",
      title: "Événements Réseau",
      tag: "B2B · Partenariats",
      count: 6,
      short: "Des événements B2B sur-mesure pour engager et fidéliser le réseau de partenaires.",
      long: [
        "Conception, planification et animation d'événements B2B sur-mesure, pensés pour engager, stimuler et fidéliser le réseau de partenaires de la marque.",
      ],
    },
  ];

  const imgPath = (slug, n) =>
    `assets/web/${slug}/${slug}-${String(n).padStart(2, "0")}.jpg`;
  const imagesOf = (ev) =>
    Array.from({ length: ev.count }, (_, i) => imgPath(ev.slug, i + 1));

  /* =======================================================
     HEADER : style au scroll
     ======================================================= */
  const nav = document.getElementById("nav");
  const toTop = document.getElementById("to-top");
  const onScroll = () => {
    nav.classList.toggle("is-scrolled", window.scrollY > 24);
    if (toTop) toTop.classList.toggle("is-visible", window.scrollY > 600);
  };
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  if (toTop) {
    toTop.addEventListener("click", () => window.scrollTo(0, 0));
  }

  /* =======================================================
     MODALE CV : porte de téléchargement + capture Formspree
     >>> À ACTIVER : remplacer l'ID ci-dessous par votre identifiant
         Formspree (https://formspree.io -> New form -> copier l'ID
         qui ressemble à "xyzabcd"). Tant que ce n'est pas fait, le CV
         se télécharge mais vous ne recevez PAS les coordonnées.
     ======================================================= */
  const CV_FORMSPREE_ID = "xojzoepr";
  const CV_FILE = "assets/CV_Martin_Pacey.pdf";

  const cvModal = document.getElementById("cv-modal");
  if (cvModal) {
    const cvOpen = document.getElementById("cv-open");
    const cvClose = document.getElementById("cv-close");
    const cvForm = document.getElementById("cv-form");
    const cvStatus = document.getElementById("cv-status");
    let cvLastFocused = null;

    const openCv = () => {
      cvLastFocused = document.activeElement;
      cvModal.classList.add("is-open");
      cvModal.setAttribute("aria-hidden", "false");
      document.body.style.overflow = "hidden";
      requestAnimationFrame(() => {
        const first = cvForm.querySelector("input");
        if (first) first.focus();
      });
    };
    const closeCv = () => {
      cvModal.classList.remove("is-open");
      cvModal.setAttribute("aria-hidden", "true");
      if (!modal.classList.contains("is-open")) document.body.style.overflow = "";
      if (cvLastFocused) cvLastFocused.focus();
    };

    const downloadCv = () => {
      const a = document.createElement("a");
      a.href = CV_FILE;
      a.download = "CV_Martin_Pacey.pdf";
      document.body.appendChild(a);
      a.click();
      a.remove();
    };

    if (cvOpen) cvOpen.addEventListener("click", openCv);
    const cvOpenNav = document.getElementById("cv-open-nav");
    if (cvOpenNav) cvOpenNav.addEventListener("click", openCv);
    if (cvClose) cvClose.addEventListener("click", closeCv);
    cvModal.querySelectorAll("[data-cv-close]").forEach((el) =>
      el.addEventListener("click", closeCv)
    );
    document.addEventListener("keydown", (e) => {
      if (cvModal.classList.contains("is-open") && e.key === "Escape") closeCv();
    });

    cvForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      if (!cvForm.checkValidity()) {
        cvForm.reportValidity();
        return;
      }
      cvStatus.textContent = "Préparation du téléchargement…";
      const data = new FormData(cvForm);
      if (!CV_FORMSPREE_ID.startsWith("VOTRE_ID")) {
        try {
          await fetch("https://formspree.io/f/" + CV_FORMSPREE_ID, {
            method: "POST",
            body: data,
            headers: { Accept: "application/json" },
          });
        } catch (err) {
          /* on télécharge quand même */
        }
      }
      downloadCv();
      cvStatus.textContent = "Merci ! Le téléchargement a démarré.";
      cvForm.reset();
    });

    const cvCopy = document.getElementById("cv-li-copy");
    const cvMsg = document.getElementById("cv-li-msg");
    if (cvCopy && cvMsg) {
      cvCopy.addEventListener("click", async () => {
        try {
          await navigator.clipboard.writeText(cvMsg.value);
        } catch (err) {
          cvMsg.select();
          document.execCommand("copy");
        }
        const original = cvCopy.textContent;
        cvCopy.textContent = "Message copié ✓";
        setTimeout(() => (cvCopy.textContent = original), 2000);
      });
    }
  }

  /* =======================================================
     BASCULE DE VUE  (Professionnel / Créatif)
     ======================================================= */
  const viewPro = document.getElementById("view-pro");
  const viewCreatif = document.getElementById("view-creatif");
  const switchEl = document.querySelector(".switch");
  const switchBtns = Array.from(document.querySelectorAll(".switch__btn"));
  const thumb = document.querySelector(".switch__thumb");

  function updateThumb() {
    const active = switchEl.querySelector(".switch__btn.is-active");
    if (!active) return;
    thumb.style.left = active.offsetLeft + "px";
    thumb.style.width = active.offsetWidth + "px";
  }

  function setView(view, opts) {
    opts = opts || {};
    const creatif = view === "creatif";
    document.body.classList.toggle("is-creatif", creatif);
    viewPro.classList.toggle("is-active", !creatif);
    viewCreatif.classList.toggle("is-active", creatif);
    switchBtns.forEach((b) => {
      const on = b.dataset.view === view;
      b.classList.toggle("is-active", on);
      b.setAttribute("aria-selected", String(on));
    });
    updateThumb();

    if (!opts.initial) {
      // on révèle directement le contenu de la vue affichée
      const active = creatif ? viewCreatif : viewPro;
      active.querySelectorAll(".reveal").forEach((el) => el.classList.add("is-visible"));
      window.scrollTo({ top: 0, behavior: "smooth" });
      history.replaceState(null, "", "#" + (creatif ? "creatif" : "professionnel"));
    }
  }

  switchBtns.forEach((b) =>
    b.addEventListener("click", () => setView(b.dataset.view))
  );
  window.addEventListener("resize", updateThumb);
  window.addEventListener("load", updateThumb);

  // Vue initiale selon l'ancre (#creatif / #professionnel)
  const initialView = location.hash === "#creatif" ? "creatif" : "pro";
  setView(initialView, { initial: true });

  // Logo : retour en haut de la vue courante
  const brand = document.getElementById("brand");
  if (brand)
    brand.addEventListener("click", (e) => {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: "smooth" });
    });

  /* =======================================================
     RENDU DES CARTES RÉALISATIONS
     ======================================================= */
  const grid = document.getElementById("work-grid");
  if (grid) {
    EVENTS.forEach((ev) => {
      const card = document.createElement("article");
      card.className = "work__card reveal" + (ev.wide ? " work__card--wide" : "");
      card.tabIndex = 0;
      card.setAttribute("role", "button");
      card.setAttribute("aria-label", "Ouvrir : " + ev.title);
      card.dataset.slug = ev.slug;
      card.innerHTML = `
        <div class="work__media">
          <img class="work__img" src="${imgPath(ev.slug, 1)}" alt="${ev.title}" loading="lazy" />
          <span class="work__count">${ev.count} photos</span>
          <span class="work__open">Voir la galerie →</span>
        </div>
        <div class="work__info">
          <span class="work__tag">${ev.tag}</span>
          <h3 class="work__title">${ev.title}</h3>
          <p class="work__desc">${ev.short}</p>
        </div>`;
      const open = () => openModal(ev.slug);
      card.addEventListener("click", open);
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          open();
        }
      });
      grid.appendChild(card);
    });
  }

  /* =======================================================
     GALERIE TAPAS NOCTURNE (vue créative)
     ======================================================= */
  const TAPAS_COUNT = 5;
  const TAPAS_PHOTOS = Array.from(
    { length: TAPAS_COUNT },
    (_, i) => `assets/web/tapas/tapas-${String(i + 1).padStart(2, "0")}.jpg`
  );
  const tapasGrid = document.getElementById("tapas-gallery");
  if (tapasGrid) {
    tapasGrid.innerHTML = TAPAS_PHOTOS.map(
      (src, i) =>
        `<button class="tapas__shot" data-index="${i}" aria-label="Agrandir la photo ${i + 1}">
           <img src="${src}" alt="Tapas Nocturne, photo ${i + 1}" loading="lazy" />
         </button>`
    ).join("");
    tapasGrid.addEventListener("click", (e) => {
      const btn = e.target.closest(".tapas__shot");
      if (!btn) return;
      currentImages = TAPAS_PHOTOS;
      openLightbox(parseInt(btn.dataset.index, 10));
    });
  }

  /* =======================================================
     MODALE ÉVÉNEMENT
     ======================================================= */
  const modal = document.getElementById("modal");
  const modalTag = document.getElementById("modal-tag");
  const modalTitle = document.getElementById("modal-title");
  const modalDesc = document.getElementById("modal-desc");
  const modalGallery = document.getElementById("modal-gallery");
  const modalScroll = modal.querySelector(".modal__scroll");
  let lastFocused = null;
  let currentImages = [];

  const lockScroll = (lock) => {
    document.body.style.overflow = lock ? "hidden" : "";
  };

  function openModal(slug) {
    const ev = EVENTS.find((e) => e.slug === slug);
    if (!ev) return;
    lastFocused = document.activeElement;
    currentImages = imagesOf(ev);

    modalTag.textContent = ev.tag;
    modalTitle.textContent = ev.title;
    modalDesc.innerHTML = ev.long.map((p) => `<p>${p}</p>`).join("");

    modalGallery.innerHTML = currentImages
      .map(
        (src, i) =>
          `<button class="modal__shot${i === 0 ? " modal__shot--lead" : ""}" data-index="${i}" aria-label="Agrandir la photo ${i + 1}">
             <img src="${src}" alt="${ev.title}, photo ${i + 1}" loading="lazy" />
           </button>`
      )
      .join("");

    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
    lockScroll(true);
    if (modalScroll) modalScroll.scrollTop = 0;
    requestAnimationFrame(() => document.getElementById("modal-close").focus());
  }

  function closeModal() {
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
    if (!lightbox.classList.contains("is-open")) lockScroll(false);
    if (lastFocused) lastFocused.focus();
  }

  document.getElementById("modal-close").addEventListener("click", closeModal);
  modal.querySelectorAll("[data-close]").forEach((el) =>
    el.addEventListener("click", closeModal)
  );
  modalGallery.addEventListener("click", (e) => {
    const btn = e.target.closest(".modal__shot");
    if (btn) openLightbox(parseInt(btn.dataset.index, 10));
  });

  /* =======================================================
     VISIONNEUSE (lightbox)
     ======================================================= */
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxCounter = document.getElementById("lightbox-counter");
  let lbIndex = 0;

  function showLightbox(i) {
    if (!currentImages.length) return;
    lbIndex = (i + currentImages.length) % currentImages.length;
    lightboxImg.src = currentImages[lbIndex];
    lightboxCounter.textContent = `${lbIndex + 1} / ${currentImages.length}`;
  }
  function openLightbox(i) {
    showLightbox(i);
    lightbox.classList.add("is-open");
    lightbox.setAttribute("aria-hidden", "false");
    lockScroll(true);
  }
  function closeLightbox() {
    lightbox.classList.remove("is-open");
    lightbox.setAttribute("aria-hidden", "true");
    if (!modal.classList.contains("is-open")) lockScroll(false);
  }

  document.getElementById("lightbox-close").addEventListener("click", closeLightbox);
  document.getElementById("lightbox-prev").addEventListener("click", () => showLightbox(lbIndex - 1));
  document.getElementById("lightbox-next").addEventListener("click", () => showLightbox(lbIndex + 1));
  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) closeLightbox();
  });

  /* ---- Clavier ---- */
  document.addEventListener("keydown", (e) => {
    if (lightbox.classList.contains("is-open")) {
      if (e.key === "Escape") closeLightbox();
      else if (e.key === "ArrowRight") showLightbox(lbIndex + 1);
      else if (e.key === "ArrowLeft") showLightbox(lbIndex - 1);
      return;
    }
    if (modal.classList.contains("is-open") && e.key === "Escape") closeModal();
  });

  /* =======================================================
     ANIMATIONS D'APPARITION (reveal)
     ======================================================= */
  const revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry, i) => {
          if (entry.isIntersecting) {
            const delay = entry.target.dataset.delay || (i % 4) * 80;
            setTimeout(() => entry.target.classList.add("is-visible"), delay);
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" }
    );
    revealEls.forEach((el) => io.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("is-visible"));
  }

  /* =======================================================
     FINITIONS PREMIUM
     ======================================================= */
  /* Barre de progression de défilement */
  const scrollbar = document.getElementById("scrollbar");
  if (scrollbar) {
    const updateBar = () => {
      const h = document.documentElement.scrollHeight - window.innerHeight;
      scrollbar.style.width = (h > 0 ? (window.scrollY / h) * 100 : 0) + "%";
    };
    updateBar();
    window.addEventListener("scroll", updateBar, { passive: true });
    window.addEventListener("resize", updateBar);
  }

  /* Boutons magnétiques + léger tilt de carte (pointeur fin uniquement) */
  const finePointer = window.matchMedia("(pointer: fine)").matches;
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (finePointer && !reduceMotion) {
    document.querySelectorAll("[data-magnetic]").forEach((el) => {
      el.addEventListener("mousemove", (e) => {
        const r = el.getBoundingClientRect();
        const x = (e.clientX - r.left - r.width / 2) * 0.3;
        const y = (e.clientY - r.top - r.height / 2) * 0.3;
        el.style.transform = `translate(${x}px, ${y}px)`;
      });
      el.addEventListener("mouseleave", () => { el.style.transform = ""; });
    });
    document.querySelectorAll("[data-tilt]").forEach((el) => {
      el.addEventListener("mousemove", (e) => {
        const r = el.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width - 0.5;
        const py = (e.clientY - r.top) / r.height - 0.5;
        el.style.transform = `perspective(900px) rotateY(${px * 4}deg) rotateX(${-py * 4}deg)`;
      });
      el.addEventListener("mouseleave", () => { el.style.transform = ""; });
    });
  }

  /* Blur-in : on découpe le nom du hero en lettres animées */
  (function () {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let idx = 0;
    document.querySelectorAll(".lede__name .bt").forEach((el) => {
      const text = el.textContent;
      el.textContent = "";
      for (const ch of text) {
        const s = document.createElement("span");
        s.className = "bt__l";
        s.textContent = ch;
        if (reduce) {
          s.style.animation = "none";
          s.style.opacity = "1";
          s.style.filter = "none";
          s.style.transform = "none";
        } else {
          s.style.animationDelay = idx * 55 + 120 + "ms";
        }
        el.appendChild(s);
        idx++;
      }
    });
  })();

  /* Hero épinglé : le scroll fait sortir MARTIN ← / PACEY → avant de poursuivre */
  (function () {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const lede = document.querySelector(".lede");
    const lines = document.querySelectorAll(".lede__name .bt");
    const portrait = document.querySelector(".lede__portrait");
    if (reduce || !lede || lines.length < 2) return;
    let ticking = false;
    const apply = () => {
      const vh = window.innerHeight || 1;
      const travel = lede.offsetHeight - vh;        // distance "épinglée"
      const p = travel > 0
        ? Math.min(Math.max(-lede.getBoundingClientRect().top / travel, 0), 1)
        : 0;
      const shift = p * 80;                          // vw : les mots sortent des bords
      const op = Math.max(0, 1 - p * 1.25);          // ils s'estompent en fin de course
      lines[0].style.transform = "translateX(" + -shift + "vw)";
      lines[1].style.transform = "translateX(" + shift + "vw)";
      lines[0].style.opacity = op;
      lines[1].style.opacity = op;
      if (portrait) portrait.style.transform = "translate(-50%, -50%) scale(" + (1 + p * 0.5) + ")";
      ticking = false;
    };
    const onScroll = () => {
      if (!ticking) { ticking = true; requestAnimationFrame(apply); }
    };
    apply();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
  })();

  /* ---- Année du footer ---- */
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();
})();
