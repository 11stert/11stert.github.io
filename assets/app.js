(function () {
  const data = window.WIKI_DATA;
  const entries = data.entries;
  const entryMap = new Map(entries.map((e) => [e.id, e]));
  const categoryMap = new Map(data.categories.map((c) => [c.id, c]));

  const sidebar = document.getElementById("sidebar");
  const sidebarBackdrop = document.getElementById("sidebarBackdrop");
  const sidebarNav = document.getElementById("sidebarNav");
  const entryCount = document.getElementById("entryCount");
  const breadcrumb = document.getElementById("breadcrumb");
  const articleView = document.getElementById("articleView");
  const pagerNav = document.getElementById("pagerNav");
  const tocList = document.getElementById("tocList");

  const searchModal = document.getElementById("searchModal");
  const searchInput = document.getElementById("searchInput");
  const searchResults = document.getElementById("searchResults");
  const portalModal = document.getElementById("portalModal");

  entryCount.textContent = entries.length + " 模板页";

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function renderSidebar(activeId) {
    sidebarNav.innerHTML = data.categories
      .map((cat) => {
        const items = entries.filter((e) => e.category === cat.id);
        if (!items.length) return "";
        const links = items
          .map((item) => {
            const active = item.id === activeId ? " active" : "";
            return (
              '<a class="nav-link' + active + '" href="#/' + item.id + '">' +
                "<span>" + escapeHtml(item.title) + "</span>" +
                '<span class="nav-code">' + escapeHtml(item.code) + "</span>" +
              "</a>"
            );
          })
          .join("");

        return (
          '<div class="nav-group">' +
            '<div class="nav-group-title">' +
              "<span>" + escapeHtml(cat.code + " · " + cat.title) + "</span>" +
            "</div>" +
            '<div class="nav-group-items">' + links + "</div>" +
          "</div>"
        );
      })
      .join("");
  }

  function renderArticle(id) {
    const entry = entryMap.get(id) || entries[0];
    const cat = categoryMap.get(entry.category);

    renderSidebar(entry.id);
    document.title = entry.title + " — 11stert.cv";

    breadcrumb.innerHTML =
      '<a href="#/overview">11stert.cv</a>' +
      '<span class="sep">/</span>' +
      "<span>" + escapeHtml(cat ? cat.title : "") + "</span>" +
      '<span class="sep">/</span>' +
      "<span>" + escapeHtml(entry.code) + "</span>";

    const tagsHtml = (entry.tags || [])
      .map((t) => '<span class="entry-tag">#' + escapeHtml(t) + "</span>")
      .join("");

    const calloutHtml = entry.callout
      ? '<div class="callout">' + entry.callout + "</div>"
      : "";

    const sectionsHtml = (entry.sections || [])
      .map((sec) => {
        let inner = "";
        if (sec.text) {
          inner += "<p>" + escapeHtml(sec.text) + "</p>";
        }
        if (sec.cards) {
          inner +=
            '<div class="card-grid">' +
            sec.cards
              .map(
                (c) =>
                  '<a class="wiki-card" href="#/' + c.target + '">' +
                    '<div class="wiki-card-top"><span>' + escapeHtml(c.code) + "</span><span>→</span></div>" +
                    "<h3>" + escapeHtml(c.title) + "</h3>" +
                    "<p>" + escapeHtml(c.desc) + "</p>" +
                  "</a>"
              )
              .join("") +
            "</div>";
        }
        if (sec.table) {
          const ths = sec.table.headers.map((h) => "<th>" + escapeHtml(h) + "</th>").join("");
          const trs = sec.table.rows
            .map(
              (row) =>
                "<tr>" + row.map((cell) => "<td>" + escapeHtml(cell) + "</td>").join("") + "</tr>"
            )
            .join("");
          inner += '<table class="spec-table"><thead><tr>' + ths + "</tr></thead><tbody>" + trs + "</tbody></table>";
        }
        if (sec.items) {
          inner +=
            '<ul class="placeholder-list">' +
            sec.items.map((item) => "<li>" + item + "</li>").join("") +
            "</ul>";
        }
        return (
          '<section class="section-block">' +
            '<h2 id="sec-' + escapeHtml(sec.id) + '">' + escapeHtml(sec.heading) + "</h2>" +
            inner +
          "</section>"
        );
      })
      .join("");

    const relatedEntries = (entry.related || [])
      .map((rid) => entryMap.get(rid))
      .filter(Boolean);

    const relatedHtml = relatedEntries.length
      ? '<section class="section-block">' +
          '<h2 id="sec-related">关联词条</h2>' +
          '<div class="crosslinks">' +
          relatedEntries
            .map(
              (r) =>
                '<a class="crosslink-pill" href="#/' + r.id + '">' +
                  "<span>" + escapeHtml(r.code) + "</span>" +
                  "<span>" + escapeHtml(r.title) + "</span>" +
                "</a>"
            )
            .join("") +
          "</div>" +
        "</section>"
      : "";

    articleView.innerHTML =
      '<div class="entry-header">' +
        '<div class="entry-meta-row">' +
          '<span class="entry-code">' + escapeHtml(entry.code) + "</span>" +
          tagsHtml +
        "</div>" +
        "<h1>" + escapeHtml(entry.title) + "</h1>" +
        '<p class="entry-summary">' + escapeHtml(entry.summary) + "</p>" +
      "</div>" +
      calloutHtml +
      sectionsHtml +
      relatedHtml;

    // Right TOC
    const tocItems = (entry.sections || []).map((sec) => ({
      href: "#sec-" + sec.id,
      label: sec.heading
    }));
    if (relatedEntries.length) {
      tocItems.push({ href: "#sec-related", label: "关联词条" });
    }
    tocList.innerHTML = tocItems
      .map((t) => '<li><a href="' + t.href + '" data-toc-target="' + t.href.slice(1) + '">' + escapeHtml(t.label) + "</a></li>")
      .join("");

    // Prev / Next pager
    const idx = entries.findIndex((e) => e.id === entry.id);
    const prev = idx > 0 ? entries[idx - 1] : null;
    const next = idx < entries.length - 1 ? entries[idx + 1] : null;
    let pagerHtml = "";
    if (prev) {
      pagerHtml +=
        '<a class="pager-btn prev" href="#/' + prev.id + '">' +
          '<span class="pager-label">← 上一页</span>' +
          '<span class="pager-title">' + escapeHtml(prev.code + " · " + prev.title) + "</span>" +
        "</a>";
    }
    if (next) {
      pagerHtml +=
        '<a class="pager-btn next" href="#/' + next.id + '">' +
          '<span class="pager-label">下一页 →</span>' +
          '<span class="pager-title">' + escapeHtml(next.code + " · " + next.title) + "</span>" +
        "</a>";
    }
    pagerNav.innerHTML = pagerHtml;

    window.scrollTo({ top: 0, behavior: "instant" });
    closeMobileMenu();
  }

  function currentRouteId() {
    const hash = window.location.hash || "#/overview";
    if (!hash.startsWith("#/")) return null;
    return hash.slice(2).split("?")[0] || "overview";
  }

  function syncRoute() {
    const id = currentRouteId();
    if (id !== null) {
      renderArticle(id);
    }
  }

  tocList.addEventListener("click", function (e) {
    const link = e.target.closest("[data-toc-target]");
    if (!link) return;
    e.preventDefault();
    const target = document.getElementById(link.getAttribute("data-toc-target"));
    if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
  });

  // Mobile sidebar drawer
  function closeMobileMenu() {
    sidebar.classList.remove("open");
    sidebarBackdrop.classList.remove("open");
  }

  document.getElementById("menuToggle").addEventListener("click", function () {
    sidebar.classList.toggle("open");
    sidebarBackdrop.classList.toggle("open");
  });
  sidebarBackdrop.addEventListener("click", closeMobileMenu);

  // Search Modal
  function renderSearch(query) {
    const q = query.trim().toLowerCase();
    const matched = entries.filter((e) => {
      if (!q) return true;
      const haystack = [
        e.code,
        e.title,
        e.summary,
        ...(e.tags || []),
        ...(e.sections || []).map((s) => s.heading + " " + (s.text || ""))
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(q);
    });

    if (!matched.length) {
      searchResults.innerHTML = '<div class="search-empty">未找到匹配词条</div>';
      return;
    }

    searchResults.innerHTML = matched
      .map(
        (e) =>
          '<a class="search-item" href="#/' + e.id + '" data-close-search="1">' +
            '<div class="search-item-head">' +
              '<span class="search-item-title">' + escapeHtml(e.title) + "</span>" +
              '<span class="nav-code">' + escapeHtml(e.code) + "</span>" +
            "</div>" +
            '<div class="search-item-desc">' + escapeHtml(e.summary) + "</div>" +
          "</a>"
      )
      .join("");
  }

  function openSearch() {
    searchModal.hidden = false;
    searchInput.value = "";
    renderSearch("");
    setTimeout(() => searchInput.focus(), 10);
  }

  function closeSearch() {
    searchModal.hidden = true;
  }

  document.getElementById("searchOpen").addEventListener("click", openSearch);
  document.getElementById("searchClose").addEventListener("click", closeSearch);
  searchModal.addEventListener("click", function (e) {
    if (e.target === searchModal || e.target.closest("[data-close-search]")) {
      closeSearch();
    }
  });
  searchInput.addEventListener("input", function () {
    renderSearch(searchInput.value);
  });

  // Private Portal Modal
  function openPortal() {
    portalModal.hidden = false;
  }

  function closePortal() {
    portalModal.hidden = true;
  }

  document.getElementById("portalOpen").addEventListener("click", openPortal);
  document.getElementById("portalClose").addEventListener("click", closePortal);
  portalModal.addEventListener("click", function (e) {
    if (e.target === portalModal) closePortal();
  });

  // Keyboard shortcuts
  document.addEventListener("keydown", function (e) {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      if (searchModal.hidden) openSearch();
      else closeSearch();
    } else if (e.key === "Escape") {
      closeSearch();
      closePortal();
      closeMobileMenu();
    }
  });

  // Theme Toggle
  const root = document.documentElement;
  const themeBtn = document.getElementById("themeToggle");
  const savedTheme = localStorage.getItem("theme");
  const prefersLight = window.matchMedia && window.matchMedia("(prefers-color-scheme: light)").matches;

  function applyTheme(theme) {
    root.setAttribute("data-theme", theme);
    themeBtn.textContent = theme === "light" ? "Dark" : "Light";
  }

  applyTheme(savedTheme || (prefersLight ? "light" : "dark"));
  themeBtn.addEventListener("click", function () {
    const next = root.getAttribute("data-theme") === "light" ? "dark" : "light";
    localStorage.setItem("theme", next);
    applyTheme(next);
  });

  window.addEventListener("hashchange", syncRoute);
  if (!window.location.hash) {
    window.location.replace("#/overview");
  }
  renderArticle(currentRouteId() || "overview");
})();
