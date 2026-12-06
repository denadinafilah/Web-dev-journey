(function () {
  const catalogGrid = document.getElementById("catalogGrid");
  const paceNote = document.getElementById("paceNote");
  const ethicsGrid = document.getElementById("ethicsGrid");
  const serviceSelect = document.getElementById("serviceSelect");
  const consultForm = document.getElementById("consultForm");
  const filterButtons = document.querySelectorAll(".filter-btn");
  const openQuickConsultBtn = document.getElementById("openQuickConsultBtn");

  function escapeAttr(str) {
    return String(str)
      .replace(/&/g, '&')
      .replace(/"/g, '"')
      .replace(/</g, '<')
      .replace(/>/g, '>');
  }

  function highlightPrices(text) {
    return String(text).replace(
      /((?:Start\s*)?(?:\d{1,3}(?:[.,]\d{3})*|\d+)\s*k(?:\s*\/\s*bab|\s*per\s*jam)?)/gi,
      '<span class="price-highlight">$1</span>'
    );
  }

  function renderCatalog(filter = "all") {
    const filtered = filter === "all"
      ? SERVICE_SERIES
      : SERVICE_SERIES.filter((item) => item.category === filter);

    catalogGrid.innerHTML = filtered
      .map((series) => {
        const packagesHtml = series.packages
          .map((pkg) => {
            const contentHtml = pkg.groups
              ? pkg.groups
                  .map(
                    (grp) => `
                      <div class="sub-group">
                        <div class="sub-group-title">${grp.groupLabel}</div>
                        <ul class="package-items">
                          ${grp.rows.map((row) => `<li>${highlightPrices(row)}</li>`).join("")}
                        </ul>
                      </div>
                    `
                  )
                  .join("")
              : `<ul class="package-items">${pkg.items
                  .map((li) => `<li>${highlightPrices(li)}</li>`)
                  .join("")}</ul>`;

            const label = `${series.name} — ${pkg.title}`;
            return `
              <div class="package-box">
                <div class="package-header">
                  <span class="package-name">${pkg.title}</span>
                  <span class="package-tag">${pkg.tag}</span>
                </div>
                ${contentHtml}
                <div class="package-action">
                  <button
                    type="button"
                    class="btn-outline consult-pkg-btn"
                    data-service="${escapeAttr(label)}"
                  >
                    Konsultasi Paket Ini
                  </button>
                </div>
              </div>
            `;
          })
          .join("");

        return `
          <article class="series-card">
            <div>
              <div class="series-top">
                <h3 class="series-title">${series.name}</h3>
                <span class="series-badge">${series.badge}</span>
              </div>
              <p class="series-desc">${series.description}</p>
              <div class="package-list">${packagesHtml}</div>
            </div>
          </article>
        `;
      })
      .join("");

    document.querySelectorAll(".consult-pkg-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const chosen = btn.getAttribute("data-service");
        if (serviceSelect) {
          serviceSelect.value = chosen;
        }
        document.getElementById("kontak").scrollIntoView({ behavior: "smooth" });
        document.getElementById("clientName")?.focus();
      });
    });
  }

  function renderPaceBanner() {
    const chips = SWEET_CONFIG.inrushOptions
      .map((opt) => `<span class="chip">${opt}</span>`)
      .join("");

    paceNote.innerHTML = `
      <div>
        <h3>${SWEET_CONFIG.normalPace}</h3>
        <p>Butuh percepatan waktu? Tersedia opsi Inrush sesuai tenggat yang disepakati bersama CP.</p>
      </div>
      <div class="inrush-chips">${chips}</div>
    `;
  }

  function renderEthics() {
    ethicsGrid.innerHTML = ETHICS_ITEMS.map(
      (item) => `
        <div class="ethics-item">
          <strong>${item.title}</strong>
          <span>${item.desc}</span>
        </div>
      `
    ).join("");
  }

  function populateSelectOptions() {
    const options = [];
    SERVICE_SERIES.forEach((series) => {
      series.packages.forEach((pkg) => {
        options.push(`${series.name} — ${pkg.title}`);
      });
    });
    options.push("Konsultasi / Custom Kebutuhan");

    serviceSelect.innerHTML = options
      .map((opt) => `<option value="${escapeAttr(opt)}">${opt}</option>`)
      .join("");
  }

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterButtons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      renderCatalog(btn.getAttribute("data-filter"));
    });
  });

  openQuickConsultBtn?.addEventListener("click", () => {
    document.getElementById("kontak").scrollIntoView({ behavior: "smooth" });
    document.getElementById("clientName")?.focus();
  });

  consultForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("clientName").value.trim();
    const service = serviceSelect.value;
    const deadline = document.getElementById("clientDeadline").value.trim() || "-";
    const budget = document.getElementById("clientBudget").value.trim() || "-";
    const notes = document.getElementById("clientNotes").value.trim() || "-";

    const message = [
      `Halo ${SWEET_CONFIG.brandName}, saya *${name}* ingin konsultasi layanan.`,
      `• Layanan/Paket: ${service}`,
      `• Target/Urgensi: ${deadline}`,
      `• Estimasi/Catatan Harga: ${budget}`,
      `• Ringkasan Kebutuhan: ${notes}`
    ].join("\n");

    const waUrl = `https://wa.me/${SWEET_CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;
    window.open(waUrl, "_blank", "noopener,noreferrer");
  });

  populateSelectOptions();
  renderCatalog("all");
  renderPaceBanner();
  renderEthics();
})();