/**
 * Alberto Watch Company — Store Locator & Distance Helper (location.js)
 * Renders clearly marked sample flagship boutiques with Google Maps links
 * and optional HTML5 Geolocation distance calculation.
 */

(function () {
  "use strict";

  const SAMPLE_STORES = [
    {
      id: "KHI-01",
      city: "Karachi",
      name: "Alberto Watch Company — Clifton Flagship Boutique (Sample)",
      address: "Plot 14-C, Block 4, Clifton Main Boulevard, Karachi 75600",
      phone: "+92 (21) 3583-0412 (Sample)",
      email: "clifton@albertowatch.example",
      hours: "Monday – Saturday: 11:00 AM – 9:00 PM | Sunday: By Appointment",
      services: "Luxury Sales · Certified Watch Repair · Master Appraisal",
      lat: 24.8138,
      lon: 67.0299
    },
    {
      id: "LHE-01",
      city: "Lahore",
      name: "Alberto Watch Company — Gulberg Galleria Salon (Sample)",
      address: "Suite 08, Main Boulevard, Gulberg III, Lahore 54660",
      phone: "+92 (42) 3578-9104 (Sample)",
      email: "lahore@albertowatch.example",
      hours: "Monday – Saturday: 11:30 AM – 9:30 PM | Sunday: Closed",
      services: "Luxury & Vintage Sales · Eco-Drive & Quartz Servicing",
      lat: 31.5112,
      lon: 74.3441
    },
    {
      id: "ISB-01",
      city: "Islamabad",
      name: "Alberto Watch Company — Kohsar Horology Lounge (Sample)",
      address: "Street 10, Sector F-6/3, Kohsar Market District, Islamabad 44000",
      phone: "+92 (51) 2824-7720 (Sample)",
      email: "islamabad@albertowatch.example",
      hours: "Monday – Saturday: 11:00 AM – 8:30 PM | Sunday: Closed",
      services: "Private Viewing · Appraisal Desk · Smart Watch Support",
      lat: 33.7294,
      lon: 73.0767
    }
  ];

  let userCoords = null;

  /**
   * Calculate Haversine distance in kilometers
   */
  function calculateDistanceKm(lat1, lon1, lat2, lon2) {
    const toRad = function (deg) {
      return (deg * Math.PI) / 180;
    };
    const R = 6371;
    const dLat = toRad(lat2 - lat1);
    const dLon = toRad(lon2 - lon1);
    const a =
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLon / 2) * Math.sin(dLon / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return Math.round(R * c);
  }

  function renderStores(cityFilter) {
    const container = document.getElementById("storeCardsGrid");
    if (!container) return;

    const filtered =
      cityFilter === "all"
        ? SAMPLE_STORES
        : SAMPLE_STORES.filter(function (s) {
            return s.city.toLowerCase() === cityFilter.toLowerCase();
          });

    container.innerHTML = filtered
      .map(function (store) {
        const mapsUrl =
          "https://www.google.com/maps/dir/?api=1&destination=" +
          encodeURIComponent(store.lat + "," + store.lon);

        const distanceText = userCoords
          ? " · Approx. " +
            calculateDistanceKm(userCoords.lat, userCoords.lon, store.lat, store.lon).toLocaleString("en-PK") +
            " km away"
          : "";

        return (
          '<div class="col-lg-4">' +
          '  <article class="border p-4 h-100 d-flex flex-column bg-white awc-hover-card">' +
          '    <div class="small text-uppercase text-secondary mb-2" style="letter-spacing:0.1em;">' +
          store.city +
          distanceText +
          "    </div>" +
          '    <h2 class="h3 mb-3">' + store.name + "</h2>" +
          '    <p class="small text-secondary mb-3">' + store.services + "</p>" +
          '    <div class="border-top pt-3 mb-4 small">' +
          '      <div class="mb-2"><strong class="text-dark d-block">Address</strong>' + store.address + "</div>" +
          '      <div class="mb-2"><strong class="text-dark d-block">Telephone</strong><span class="tabular-nums">' + store.phone + "</span></div>" +
          '      <div class="mb-2"><strong class="text-dark d-block">Email</strong>' + store.email + "</div>" +
          '      <div><strong class="text-dark d-block">Opening Hours</strong>' + store.hours + "</div>" +
          "    </div>" +
          '    <div class="mt-auto">' +
          '      <a href="' + mapsUrl + '" target="_blank" rel="noopener noreferrer" class="btn-awc-primary w-100">Get Google Maps Directions</a>' +
          "    </div>" +
          "  </article>" +
          "</div>"
        );
      })
      .join("");
  }

  document.addEventListener("DOMContentLoaded", function () {
    const container = document.getElementById("storeCardsGrid");
    if (!container) return;

    renderStores("all");

    const cityBtns = document.querySelectorAll(".js-store-city-filter");
    cityBtns.forEach(function (btn) {
      btn.addEventListener("click", function () {
        const city = btn.getAttribute("data-city");
        cityBtns.forEach(function (b) {
          b.classList.toggle("active", b === btn);
        });
        renderStores(city);
      });
    });

    const locateBtn = document.getElementById("findNearestStoreBtn");
    const statusText = document.getElementById("storeGeoStatus");

    if (locateBtn) {
      locateBtn.addEventListener("click", function () {
        if (!("geolocation" in navigator)) {
          if (statusText) statusText.textContent = "Geolocation is not supported by this browser.";
          return;
        }
        if (statusText) statusText.textContent = "Checking your coordinates...";
        navigator.geolocation.getCurrentPosition(
          function (pos) {
            userCoords = { lat: pos.coords.latitude, lon: pos.coords.longitude };
            if (statusText) {
              statusText.textContent =
                "Location detected (" +
                userCoords.lat.toFixed(2) +
                "°, " +
                userCoords.lon.toFixed(2) +
                "°). Approximate distances shown below.";
            }
            const activeBtn = document.querySelector(".js-store-city-filter.active");
            renderStores(activeBtn ? activeBtn.getAttribute("data-city") : "all");
          },
          function () {
            if (statusText) {
              statusText.textContent = "Location permission denied — Location unavailable.";
            }
          }
        );
      });
    }
  });
})();
