/**
 * Alberto Watch Company — Gallery & JavaScript Lightbox (gallery.js)
 * Powers category filtering and full-screen Previous/Next Lightbox on gallery.html
 */

(function () {
  "use strict";

  const GALLERY_ITEMS = [
    {
      src: "assets/images/banners/hero-watch.jpg",
      title: "Monochrome Basalt Study",
      category: "timepieces",
      caption: "Swiss automatic stainless steel silhouette photographed on raw black basalt."
    },
    {
      src: "assets/images/watches/rolex-submariner.jpg",
      title: "Submariner Oystersteel Noir",
      category: "timepieces",
      caption: "300-meter diver reference resting on architectural white stone."
    },
    {
      src: "assets/images/banners/movement-macro.jpg",
      title: "Calibre 3135 Gear Train",
      category: "movements",
      caption: "Macro study of brushed steel bridges, jewel bearings, and regulating balance."
    },
    {
      src: "assets/images/gallery/watchmaker-atelier.jpg",
      title: "Master Watchmaker Atelier",
      category: "atelier",
      caption: "Hand assembly and microscopic inspection inside our restoration workbench."
    },
    {
      src: "assets/images/watches/vintage-chronograph.jpg",
      title: "1966 Panda Bi-Compax",
      category: "timepieces",
      caption: "Twin-register vintage chronograph with high-contrast monochrome dial."
    },
    {
      src: "assets/images/watches/alberto-classic.jpg",
      title: "Geneva Ultra-Thin Profile",
      category: "timepieces",
      caption: "Radial silver sunray dial paired with hand-stitched alligator leather."
    },
    {
      src: "assets/images/watches/vintage-tank.jpg",
      title: "1962 Rectangular Heritage",
      category: "timepieces",
      caption: "Authenticated rectangular vintage dress timepiece with aged Roman numeral dial."
    },
    {
      src: "assets/images/watches/citizen-ecodrive.jpg",
      title: "Super Titanium Eco-Drive",
      category: "movements",
      caption: "Light-powered solar technology housed in brushed Super Titanium."
    },
    {
      src: "assets/images/watches/smart-amoled-square.jpg",
      title: "Horizon Edge OLED Smart",
      category: "timepieces",
      caption: "Brushed charcoal titanium smartwatch with live biometric monochrome OLED face."
    },
    {
      src: "assets/images/watches/smart-hybrid-steel.jpg",
      title: "CZ Smart Telemetry Steel",
      category: "timepieces",
      caption: "Integrated titanium smartwatch with digital chronograph telemetry rings."
    }
  ];

  let visibleItems = GALLERY_ITEMS.slice();
  let currentIndex = 0;

  function renderGalleryGrid(filter) {
    const grid = document.getElementById("awcGalleryGrid");
    if (!grid) return;

    visibleItems =
      filter === "all"
        ? GALLERY_ITEMS.slice()
        : GALLERY_ITEMS.filter(function (item) {
            return item.category === filter;
          });

    grid.innerHTML = visibleItems
      .map(function (item, idx) {
        return (
          '<div class="col-sm-6 col-lg-4">' +
          '  <figure class="awc-gallery-item mb-0" tabindex="0" role="button" aria-label="Open ' + item.title + ' in lightbox" data-index="' + idx + '">' +
          '    <img src="' + item.src + '" alt="' + item.title + '" loading="lazy" />' +
          '    <figcaption class="awc-gallery-caption">' +
          '      <div class="small text-uppercase opacity-75" style="letter-spacing:0.1em;font-size:0.7rem;">' + item.category + "</div>" +
          '      <div class="font-serif fs-5">' + item.title + "</div>" +
          "    </figcaption>" +
          "  </figure>" +
          "</div>"
        );
      })
      .join("");

    grid.querySelectorAll(".awc-gallery-item").forEach(function (card) {
      const idx = parseInt(card.getAttribute("data-index"), 10);
      card.addEventListener("click", function () {
        openLightbox(idx);
      });
      card.addEventListener("keydown", function (e) {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          openLightbox(idx);
        }
      });

      const img = card.querySelector("img");
      window.awcAttachImageFallback(img, img.getAttribute("alt"));
    });
  }

  function updateLightboxView() {
    const item = visibleItems[currentIndex];
    if (!item) return;

    document.getElementById("lightboxImage").src = item.src;
    document.getElementById("lightboxImage").alt = item.title;
    document.getElementById("lightboxTitle").textContent = item.title;
    document.getElementById("lightboxCaption").textContent = item.caption;
    document.getElementById("lightboxCounter").textContent =
      String(currentIndex + 1).padStart(2, "0") +
      " / " +
      String(visibleItems.length).padStart(2, "0");
  }

  function openLightbox(index) {
    const lightbox = document.getElementById("awcLightbox");
    if (!lightbox) return;
    currentIndex = index;
    updateLightboxView();
    lightbox.classList.add("open");
    lightbox.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function closeLightbox() {
    const lightbox = document.getElementById("awcLightbox");
    if (!lightbox) return;
    lightbox.classList.remove("open");
    lightbox.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  function showNext() {
    if (!visibleItems.length) return;
    currentIndex = (currentIndex + 1) % visibleItems.length;
    updateLightboxView();
  }

  function showPrev() {
    if (!visibleItems.length) return;
    currentIndex = (currentIndex - 1 + visibleItems.length) % visibleItems.length;
    updateLightboxView();
  }

  document.addEventListener("DOMContentLoaded", function () {
    const grid = document.getElementById("awcGalleryGrid");
    if (!grid) return;

    renderGalleryGrid("all");

    const filterBtns = document.querySelectorAll(".js-gallery-filter");
    filterBtns.forEach(function (btn) {
      btn.addEventListener("click", function () {
        const filter = btn.getAttribute("data-filter");
        filterBtns.forEach(function (b) {
          b.classList.toggle("active", b === btn);
        });
        renderGalleryGrid(filter);
      });
    });

    const closeBtn = document.getElementById("lightboxCloseBtn");
    const prevBtn = document.getElementById("lightboxPrevBtn");
    const nextBtn = document.getElementById("lightboxNextBtn");
    const lightbox = document.getElementById("awcLightbox");

    if (closeBtn) closeBtn.addEventListener("click", closeLightbox);
    if (prevBtn) prevBtn.addEventListener("click", showPrev);
    if (nextBtn) nextBtn.addEventListener("click", showNext);

    if (lightbox) {
      lightbox.addEventListener("click", function (e) {
        if (e.target === lightbox) {
          closeLightbox();
        }
      });
    }

    document.addEventListener("keydown", function (e) {
      if (!lightbox || !lightbox.classList.contains("open")) return;
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowRight") showNext();
      if (e.key === "ArrowLeft") showPrev();
    });
  });
})();
