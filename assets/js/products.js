/**
 * Alberto Watch Company — Product Catalog & Modal Engine (products.js)
 * Loads external JSON data from assets/data/products.json & categories.json.
 * Powers:
 * - Home page Featured Watches & Product Categories
 * - Products page filtering by Category, Brand, and Search Keyword
 * - Bootstrap 5 Product Detail Modal with full specifications
 * - Complete Watch Price List table (editable sample PKR pricing)
 */

(function () {
  "use strict";

  let allProducts = [];
  let activeCategory = "all";
  let activeBrand = "all";
  let searchQuery = "";

  /**
   * Fetch products and categories JSON files
   */
  async function loadCatalogData() {
    const [productsRes, categoriesRes] = await Promise.all([
      fetch("assets/data/products.json"),
      fetch("assets/data/categories.json")
    ]);

    if (!productsRes.ok) {
      throw new Error("Unable to load products catalog.");
    }

    const productsData = await productsRes.json();
    const categoriesData = categoriesRes.ok ? await categoriesRes.json() : { categories: [] };

    allProducts = productsData.products || [];
    return {
      products: allProducts,
      brands: productsData.brands || [],
      pricingNote: productsData.pricingNote || "",
      categories: categoriesData.categories || []
    };
  }

  /**
   * Build HTML markup for an editorial product card
   */
  function createProductCardHTML(product) {
    const formattedPrice = window.awcFormatPKR(product.pricePKR);
    return (
      '<div class="col-md-6 col-lg-4">' +
      '  <article class="awc-product-card" data-product-id="' + product.id + '">' +
      '    <div class="awc-product-thumb">' +
      '      <img src="' + product.image + '" alt="' + product.brand + " " + product.name + '" loading="lazy" />' +
      "    </div>" +
      '    <div class="awc-product-body">' +
      '      <div class="awc-product-meta">' + product.brand + " · " + product.category + "</div>" +
      '      <h3 class="awc-product-title">' + product.name + "</h3>" +
      '      <p class="awc-product-movement">' + product.movement + "</p>" +
      '      <div class="awc-product-footer">' +
      '        <span class="awc-product-price">' + formattedPrice + "</span>" +
      '        <button type="button" class="btn-awc-outline py-2 px-3 js-view-details" data-product-id="' + product.id + '">View Details</button>' +
      "      </div>" +
      "    </div>" +
      "  </article>" +
      "</div>"
    );
  }

  /**
   * Populate and show the Bootstrap 5 Product Detail Modal
   */
  function openProductModal(productId) {
    const product = allProducts.find(function (item) {
      return item.id === productId;
    });
    if (!product) return;

    const modalEl = document.getElementById("productDetailModal");
    if (!modalEl || typeof bootstrap === "undefined") return;

    document.getElementById("modalProductImage").src = product.image;
    document.getElementById("modalProductImage").alt = product.brand + " " + product.name;
    document.getElementById("modalProductBrand").textContent = product.brand + " · " + product.category;
    document.getElementById("modalProductName").textContent = product.name;
    document.getElementById("modalProductPrice").textContent = window.awcFormatPKR(product.pricePKR);
    document.getElementById("modalProductMovement").textContent =
      product.movement + " — " + product.technologyTag;
    document.getElementById("modalProductDescription").textContent = product.description;

    const specsContainer = document.getElementById("modalProductSpecs");
    const specs = product.specs || {};
    const specRows = [
      ["Reference", specs.reference],
      ["Case Material", specs.caseMaterial],
      ["Case Diameter", specs.caseDiameter],
      ["Dial", specs.dialColor],
      ["Crystal", specs.crystal],
      ["Water Resistance", specs.waterResistance],
      ["Strap / Bracelet", specs.strap],
      ["Power Reserve / Autonomy", specs.powerReserve],
      ["Warranty", specs.warranty],
      ["Availability", product.availability]
    ];

    specsContainer.innerHTML = specRows
      .filter(function (row) {
        return Boolean(row[1]);
      })
      .map(function (row) {
        return (
          '<div class="awc-modal-spec-row">' +
          '  <span class="awc-modal-spec-label">' + row[0] + "</span>" +
          '  <span class="awc-modal-spec-value">' + row[1] + "</span>" +
          "</div>"
        );
      })
      .join("");

    const enquireLink = document.getElementById("modalEnquireLink");
    if (enquireLink) {
      enquireLink.href =
        "contact.html?watch=" + encodeURIComponent(product.brand + " " + product.name + " (" + product.id + ")");
    }

    const modalInstance = bootstrap.Modal.getOrCreateInstance(modalEl);
    modalInstance.show();
  }

  /**
   * Bind click handlers to all "View Details" buttons inside a container
   */
  function bindCardEvents(container) {
    if (!container) return;
    const buttons = container.querySelectorAll(".js-view-details");
    buttons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        openProductModal(btn.getAttribute("data-product-id"));
      });
    });

    const images = container.querySelectorAll("img");
    images.forEach(function (img) {
      window.awcAttachImageFallback(img, img.getAttribute("alt"));
    });
  }

  /**
   * Render Home Page Featured Watches and Categories
   */
  function renderHomeSections(data) {
    const featuredGrid = document.getElementById("featuredWatchesGrid");
    if (featuredGrid) {
      const featured = data.products.filter(function (p) {
        return p.featured;
      }).slice(0, 6);

      featuredGrid.innerHTML = featured.map(createProductCardHTML).join("");
      bindCardEvents(featuredGrid);
    }

    const categoriesGrid = document.getElementById("homeCategoriesGrid");
    if (categoriesGrid && data.categories.length) {
      categoriesGrid.innerHTML = data.categories
        .map(function (cat) {
          return (
            '<div class="col-md-4">' +
            '  <a href="products.html?category=' + cat.id + '" class="awc-category-card text-decoration-none">' +
            '    <div class="awc-category-img">' +
            '      <img src="' + cat.image + '" alt="' + cat.name + '" loading="lazy" />' +
            "    </div>" +
            '    <div class="p-4">' +
            '      <span class="awc-kicker mb-2">' + cat.productCountLabel + "</span>" +
            '      <h3 class="h3 mb-2 text-dark">' + cat.name + "</h3>" +
            '      <p class="small text-secondary mb-3">' + cat.description + "</p>" +
            '      <span class="small fw-semibold text-uppercase text-dark" style="letter-spacing:0.1em;">Explore Collection &rarr;</span>' +
            "    </div>" +
            "  </a>" +
            "</div>"
          );
        })
        .join("");

      categoriesGrid.querySelectorAll("img").forEach(function (img) {
        window.awcAttachImageFallback(img, img.getAttribute("alt"));
      });
    }
  }

  /**
   * Build searchable text index for a product across all key attributes
   */
  function getProductSearchIndex(product) {
    const specs = product.specs || {};
    return [
      product.id,
      product.name,
      product.brand,
      product.category,
      product.movement,
      product.technologyTag,
      product.shortDescription,
      product.description,
      specs.reference,
      specs.caseMaterial,
      specs.dialColor
    ]
      .filter(Boolean)
      .join(" ")
      .toLowerCase();
  }

  /**
   * Filter and render Products Page catalog grid dynamically
   */
  function applyProductsFilter() {
    const grid = document.getElementById("productsCatalogGrid");
    const countLabel = document.getElementById("catalogResultCount");
    const emptyState = document.getElementById("catalogEmptyState");
    const clearSearchBtn = document.getElementById("clearSearchBtn");
    if (!grid) return;

    const trimmedQuery = searchQuery.trim();
    const searchTokens = trimmedQuery
      .toLowerCase()
      .split(/\s+/)
      .filter(Boolean);

    if (clearSearchBtn) {
      clearSearchBtn.classList.toggle("d-none", trimmedQuery.length === 0);
    }

    const filtered = allProducts.filter(function (product) {
      const matchesCategory = activeCategory === "all" || product.categorySlug === activeCategory;
      const matchesBrand = activeBrand === "all" || product.brand === activeBrand;
      if (!matchesCategory || !matchesBrand) return false;

      if (searchTokens.length === 0) return true;

      const haystack = getProductSearchIndex(product);
      return searchTokens.every(function (token) {
        return haystack.indexOf(token) !== -1;
      });
    });

    if (countLabel) {
      let summary = "Showing " + filtered.length + " of " + allProducts.length + " Timepieces";
      if (trimmedQuery) {
        summary += ' matching "' + trimmedQuery + '"';
      }
      countLabel.textContent = summary;
    }

    if (filtered.length === 0) {
      grid.innerHTML = "";
      if (emptyState) emptyState.classList.remove("d-none");
      return;
    }

    if (emptyState) emptyState.classList.add("d-none");
    grid.innerHTML = filtered.map(createProductCardHTML).join("");
    bindCardEvents(grid);
  }

  /**
   * Render Complete Watch Price List Table on products.html
   */
  function renderPriceListTable(products, pricingNote) {
    const tbody = document.getElementById("priceListTableBody");
    const noteEl = document.getElementById("priceListNote");
    if (!tbody) return;

    if (noteEl && pricingNote) {
      noteEl.textContent = pricingNote;
    }

    tbody.innerHTML = products
      .map(function (item) {
        return (
          "<tr>" +
          '  <td class="font-mono-spec small text-secondary">' + item.specs.reference + "</td>" +
          '  <td class="fw-medium text-dark">' + item.name + "</td>" +
          "  <td>" + item.brand + "</td>" +
          "  <td>" + item.category + "</td>" +
          "  <td>" + item.movement + "</td>" +
          '  <td class="text-end fw-semibold tabular-nums">' + window.awcFormatPKR(item.pricePKR) + "</td>" +
          '  <td class="text-end">' +
          '    <button type="button" class="btn-awc-outline py-1 px-2 js-price-view" style="font-size:0.7rem;" data-product-id="' + item.id + '">Details</button>' +
          "  </td>" +
          "</tr>"
        );
      })
      .join("");

    tbody.querySelectorAll(".js-price-view").forEach(function (btn) {
      btn.addEventListener("click", function () {
        openProductModal(btn.getAttribute("data-product-id"));
      });
    });
  }

  /**
   * Initialize Products Page interactive controls
   */
  function initProductsPage(data) {
    const grid = document.getElementById("productsCatalogGrid");
    if (!grid) return;

    // Read optional ?category=, ?brand=, or ?search= query params
    const params = new URLSearchParams(window.location.search);
    const paramCat = params.get("category");
    const paramBrand = params.get("brand");
    const paramSearch = params.get("search");

    if (paramCat && ["luxury", "vintage", "smart"].includes(paramCat)) {
      activeCategory = paramCat;
    }
    if (paramBrand) {
      activeBrand = paramBrand;
    }
    if (paramSearch) {
      searchQuery = paramSearch;
    }

    // Populate brand filter select
    const brandSelect = document.getElementById("brandFilterSelect");
    if (brandSelect && data.brands.length) {
      data.brands.forEach(function (brand) {
        const option = document.createElement("option");
        option.value = brand;
        option.textContent = brand;
        if (brand === activeBrand) {
          option.selected = true;
        }
        brandSelect.appendChild(option);
      });

      brandSelect.addEventListener("change", function () {
        activeBrand = brandSelect.value;
        applyProductsFilter();
      });
    }

    // Category filter buttons
    const catButtons = document.querySelectorAll(".js-category-filter");
    catButtons.forEach(function (btn) {
      const cat = btn.getAttribute("data-category");
      if (cat === activeCategory) {
        btn.classList.add("active");
      } else {
        btn.classList.remove("active");
      }

      btn.addEventListener("click", function () {
        activeCategory = cat;
        catButtons.forEach(function (b) {
          b.classList.toggle("active", b === btn);
        });
        applyProductsFilter();
      });
    });

    // Dynamic search input filter
    const searchInput = document.getElementById("productSearchInput");
    const clearSearchBtn = document.getElementById("clearSearchBtn");
    if (searchInput) {
      if (searchQuery) {
        searchInput.value = searchQuery;
      }

      searchInput.addEventListener("input", function () {
        searchQuery = searchInput.value;
        applyProductsFilter();
      });
    }

    if (clearSearchBtn && searchInput) {
      clearSearchBtn.addEventListener("click", function () {
        searchQuery = "";
        searchInput.value = "";
        applyProductsFilter();
        searchInput.focus();
      });
    }

    function resetAllFilters() {
      activeCategory = "all";
      activeBrand = "all";
      searchQuery = "";
      if (searchInput) searchInput.value = "";
      if (brandSelect) brandSelect.value = "all";
      catButtons.forEach(function (b) {
        b.classList.toggle("active", b.getAttribute("data-category") === "all");
      });
      applyProductsFilter();
    }

    // Reset Filters Buttons
    const resetBtn = document.getElementById("resetCatalogFilters");
    const emptyStateResetBtn = document.getElementById("emptyStateResetBtn");
    if (resetBtn) {
      resetBtn.addEventListener("click", resetAllFilters);
    }
    if (emptyStateResetBtn) {
      emptyStateResetBtn.addEventListener("click", resetAllFilters);
    }

    applyProductsFilter();
    renderPriceListTable(data.products, data.pricingNote);
  }

  document.addEventListener("DOMContentLoaded", async function () {
    const needsCatalog =
      document.getElementById("featuredWatchesGrid") ||
      document.getElementById("productsCatalogGrid");

    if (!needsCatalog) return;

    try {
      const data = await loadCatalogData();
      renderHomeSections(data);
      initProductsPage(data);
    } catch (error) {
      const errorBox = document.getElementById("catalogErrorState");
      if (errorBox) {
        errorBox.classList.remove("d-none");
        errorBox.textContent =
          "Unable to load product data from JSON. Please serve the site over HTTP/HTTPS (e.g., Live Server or Vite).";
      }
    }
  });
})();
