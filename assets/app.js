(function () {
  const atlas = window.ATLAS_DATA;
  const wiki = window.WIKI_DATA;

  const shotMap = new Map(atlas.shots.map((s) => [s.id, s]));
  const sheetMap = new Map(atlas.sheets.map((s) => [s.id, s]));
  const entryMap = new Map(wiki.entries.map((e) => [e.id, e]));
  const categoryMap = new Map(wiki.categories.map((c) => [c.id, c]));

  const viewHome = document.getElementById("viewHome");
  const viewMap = document.getElementById("viewMap");
  const viewWiki = document.getElementById("viewWiki");
  const viewGallery = document.getElementById("viewGallery");
  const modeTabs = document.getElementById("modeTabs");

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

  const lightbox = document.getElementById("lightbox");
  const lbImg = document.getElementById("lbImg");
  const lbTag = document.getElementById("lbTag");
  const lbTitle = document.getElementById("lbTitle");
  const lbDesc = document.getElementById("lbDesc");
  const lbMapLink = document.getElementById("lbMapLink");

  entryCount.textContent = wiki.entries.length + " 词条";

  // State
  let heroIndex = 0;
  const heroSlides = [
    { img: "media/shots/silver-valley.webp", label: "青堰 · 窗前", kicker: "THE MIST LINE  /  01 · 青堰窗前" },
    { img: "media/shots/river-towers.webp", label: "环桥 · 晚霞", kicker: "THE MIST LINE  /  02 · 环桥塔群" },
    { img: "media/shots/south-rain.webp", label: "南口 · 雨天", kicker: "THE MIST LINE  /  03 · 南口候车" }
  ];

  let mapState = {
    sheetId: "overview",
    pinId: "dam",
    scale: 1,
    tx: 0,
    ty: 0,
    measureMode: false,
    measureA: null,
    measureB: null,
    showRoute: true
  };

  let galleryFilter = "all";
  let currentLbList = atlas.shots;
  let currentLbIndex = 0;

  function esc(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  // ==================== LIGHTBOX ====================
  function openLightbox(shotId, list) {
    currentLbList = list && list.length ? list : atlas.shots;
    const idx = currentLbList.findIndex((s) => s.id === shotId);
    currentLbIndex = idx >= 0 ? idx : 0;
    renderLightbox();
    lightbox.hidden = false;
  }

  function renderLightbox() {
    const s = currentLbList[currentLbIndex];
    if (!s) return;
    lbImg.src = s.file;
    lbImg.alt = s.title;
    lbTag.textContent = s.tag;
    lbTitle.textContent = s.title;
    lbDesc.textContent = s.desc;
    if (s.sheet && s.pin) {
      lbMapLink.href = "#/map?sheet=" + encodeURIComponent(s.sheet) + "&pin=" + encodeURIComponent(s.pin);
      lbMapLink.hidden = false;
    } else {
      lbMapLink.hidden = true;
    }
  }

  function closeLightbox() { lightbox.hidden = true; }

  document.getElementById("lbClose").addEventListener("click", closeLightbox);
  document.getElementById("lbPrev").addEventListener("click", function () {
    currentLbIndex = (currentLbIndex - 1 + currentLbList.length) % currentLbList.length;
    renderLightbox();
  });
  document.getElementById("lbNext").addEventListener("click", function () {
    currentLbIndex = (currentLbIndex + 1) % currentLbList.length;
    renderLightbox();
  });
  lbMapLink.addEventListener("click", closeLightbox);
  lightbox.addEventListener("click", function (e) {
    if (e.target === lightbox) closeLightbox();
  });

  // ==================== HOME VIEW ====================
  function renderHome() {
    const slide = heroSlides[heroIndex];
    const featuredShots = ["west-door", "lake-door", "south-rain", "silver-valley"]
      .map((id) => shotMap.get(id))
      .filter(Boolean);

    const wikiHighlights = ["overview", "geo-transit", "nar-west", "nar-lake", "nar-growth", "nar-walks", "soc-academy", "tec-terminal", "geo-huanqiao", "geo-yanlin", "soc-legacy", "tec-shenbing"]
      .map((id) => entryMap.get(id))
      .filter(Boolean);

    viewHome.innerHTML =
      '<div class="hero-banner">' +
        '<img class="hero-bg" id="heroImg" src="' + slide.img + '" alt="雾过青堰 3D 实景" />' +
        '<div class="hero-scrim"></div>' +
        '<div class="hero-inner">' +
          '<div class="hero-kicker" id="heroKicker">' + esc(slide.kicker) + "</div>" +
          "<h1>雾过青堰 · 巨构世界</h1>" +
          "<p>从西塔的一张上铺，到青堰窗前的胶卷。翻阅巨构世界的生活档案，沿六幅互动地图看两地，也可以从一张实景图开始。</p>" +
          '<div class="hero-actions">' +
            '<a class="btn btn-primary" href="#/map">进入可互动二维地图 →</a>' +
            '<a class="btn btn-ghost" href="#/wiki/overview">浏览世界观 Wiki</a>' +
            '<a class="btn btn-ghost" href="#/gallery">3D 实机影像 (' + atlas.shots.length + ")</a>" +
          "</div>" +
        "</div>" +
        '<div class="hero-switch">' +
          heroSlides
            .map((s, i) => '<button type="button" data-hero="' + i + '" class="' + (i === heroIndex ? "active" : "") + '">' + esc(s.label) + "</button>")
            .join("") +
        "</div>" +
      "</div>" +

      '<div class="hub-section">' +
        '<div class="hub-head"><h2>公开游玩与仓库入口</h2><span>PLAYABLE HTML5 GAMES & GITHUB</span></div>' +
        '<div class="portal-grid">' +
          '<a class="portal-card" href="https://drift.11stert.cv" target="_blank" rel="noopener noreferrer">' +
            "<div>" +
              '<div class="portal-card-top"><span class="chip">HTML5 · DRIVING</span><span class="mono-label">drift.11stert.cv</span></div>' +
              "<h3>Killa Drift</h3>" +
              "<p>Hip-Hop Motor Club 像素公路驾驶与街机漂移游戏，含车库八方位展示、手动/自动巡航与车载电台。</p>" +
            "</div>" +
            '<div class="portal-card-foot"><span>在线游玩</span><span>打开 →</span></div>' +
          "</a>" +
          '<a class="portal-card" href="https://world.11stert.cv" target="_blank" rel="noopener noreferrer">' +
            "<div>" +
              '<div class="portal-card-top"><span class="chip chip-teal">HTML5 · PIXEL RPG</span><span class="mono-label">world.11stert.cv</span></div>' +
              "<h3>OUR LITTLE WORLD《寻回你》</h3>" +
              "<p>Stardough Valley 像素互动叙事小游戏，基于 Phaser 构建，浏览器即开即玩。</p>" +
            "</div>" +
            '<div class="portal-card-foot"><span>在线游玩</span><span>打开 →</span></div>' +
          "</a>" +
          '<a class="portal-card" href="https://github.com/11stert" target="_blank" rel="noopener noreferrer">' +
            "<div>" +
              '<div class="portal-card-top"><span class="chip chip-sky">CODE · REPOS</span><span class="mono-label">gh.11stert.cv</span></div>' +
              "<h3>GitHub (@11stert)</h3>" +
              "<p>公开代码仓库与站点源码托管主页，亦可通过短链 gh.11stert.cv 直达。</p>" +
            "</div>" +
            '<div class="portal-card-foot"><span>github.com/11stert</span><span>访问 →</span></div>' +
          "</a>" +
        "</div>" +
      "</div>" +

      '<div class="hub-section">' +
        '<div class="hub-head"><h2>世界观导航 Wiki 快捷入口</h2><span>V1.1 总纲 · ' + wiki.entries.length + " 篇核心词条</span></div>" +
        '<div class="feature-grid">' +
          wikiHighlights
            .map(
              (e) =>
                '<a class="mini-card" href="#/wiki/' + e.id + '">' +
                  '<span class="mini-card-code">' + esc(e.code) + "</span>" +
                  "<h4>" + esc(e.title) + "</h4>" +
                  "<p>" + esc(e.summary.slice(0, 48)) + (e.summary.length > 48 ? "…" : "") + "</p>" +
                "</a>"
            )
            .join("") +
        "</div>" +
      "</div>" +

      '<div class="hub-section">' +
        '<div class="hub-head"><h2>3D 实机影像精选（仅展示画面）</h2><a href="#/gallery" class="mono-badge">查看全部 ' + atlas.shots.length + " 张 →</a></div>" +
        '<div class="shot-strip">' +
          featuredShots
            .map(
              (s) =>
                '<div class="shot-card" data-open-shot="' + s.id + '">' +
                  '<img loading="lazy" src="' + s.file + '" alt="' + esc(s.title) + '" />' +
                  '<div class="shot-card-meta"><strong>' + esc(s.title) + "</strong><span>" + esc(s.tag) + "</span></div>" +
                "</div>"
            )
            .join("") +
        "</div>" +
      "</div>" +

      '<footer class="site-footer">' +
        "<span>11stert.cv · 公开导航与巨构世界档案</span>" +
        "<span>快捷键 Ctrl + K 检索词条与地标</span>" +
      "</footer>";

    viewHome.querySelectorAll("[data-hero]").forEach((btn) => {
      btn.addEventListener("click", function () {
        heroIndex = Number(btn.getAttribute("data-hero"));
        renderHome();
      });
    });

    viewHome.querySelectorAll("[data-open-shot]").forEach((el) => {
      el.addEventListener("click", function () {
        openLightbox(el.getAttribute("data-open-shot"), atlas.shots);
      });
    });
  }

  // ==================== INTERACTIVE 2D MAP ====================
  function computeBearing(a, b) {
    const dx = b.km[0] - a.km[0];
    const dy = b.km[1] - a.km[1];
    const dist = Math.hypot(dx, dy);
    // Bearing: 0° = North (+y), 90° = East (+x)
    const deg = (Math.atan2(dx, dy) * 180 / Math.PI + 360) % 360;
    const dirs = ["正北", "东北偏北", "东北", "东北偏东", "正东", "东南偏东", "东南", "东南偏南", "正南", "西南偏南", "西南", "西南偏西", "正西", "西北偏西", "西北", "西北偏北"];
    const label = dirs[Math.round(deg / 22.5) % 16];
    return { dist: dist.toFixed(2), deg: Math.round(deg), label: label };
  }

  function renderMapView() {
    const sheet = sheetMap.get(mapState.sheetId) || atlas.sheets[0];
    const pin = sheet.pins.find((p) => p.id === mapState.pinId) || sheet.pins[0];
    mapState.sheetId = sheet.id;
    mapState.pinId = pin.id;

    let measureText = "";
    if (mapState.measureMode && sheet.measurable) {
      if (mapState.measureA && mapState.measureB) {
        const res = computeBearing(mapState.measureA, mapState.measureB);
        measureText =
          "测距　" + esc(mapState.measureA.name) + " → " + esc(mapState.measureB.name) +
          " ｜ 直线 " + res.dist + " km · 方位 " + res.deg + "° (" + res.label + ") · 仅供本图参考";
      } else if (mapState.measureA) {
        measureText = "已选起点「" + esc(mapState.measureA.name) + "」，请点击地图上第二个地标测算本图的方位与直线距离";
      } else {
        measureText = "方位测距模式：依次点击任意两个地标（模拟终端“只给方向与直线距离”）";
      }
    }

    // Build SVG overlay (R2 line or measure sightline)
    let svgLines = "";
    if (sheet.id === "overview" && mapState.showRoute) {
      const r2Ids = ["dam", "zhongxia", "huigu", "nanyuan", "huanqiao"];
      const pts = r2Ids
        .map((id) => sheet.pins.find((p) => p.id === id))
        .filter(Boolean)
        .map((p) => p.x + "," + p.y)
        .join(" ");
      svgLines += '<polyline points="' + pts + '" fill="none" stroke="#e89b5a" stroke-width="0.45" stroke-dasharray="1.1 0.8" opacity="0.88" />';
    }
    if (mapState.measureMode && sheet.measurable && mapState.measureA && mapState.measureB) {
      svgLines +=
        '<line x1="' + mapState.measureA.x + '" y1="' + mapState.measureA.y +
        '" x2="' + mapState.measureB.x + '" y2="' + mapState.measureB.y +
        '" stroke="#58b897" stroke-width="0.55" stroke-dasharray="1.2 0.7" />';
    }

    const pinsHtml = sheet.pins
      .map((p) => {
        const isSel = p.id === pin.id ? " selected" : "";
        const isPicked =
          mapState.measureMode &&
          ((mapState.measureA && mapState.measureA.id === p.id) || (mapState.measureB && mapState.measureB.id === p.id))
            ? " measure-picked"
            : "";
        return (
          '<button type="button" class="map-pin tone-' + p.tone + isSel + isPicked +
          '" style="left:' + p.x + "%;top:" + p.y + '%" data-pin="' + p.id + '" aria-label="' + esc(p.name) + '">' +
            '<span class="pin-tip">' + esc(p.code + " · " + p.name) + "</span>" +
          "</button>"
        );
      })
      .join("");

    const linkedShots = (pin.shots || []).map((id) => shotMap.get(id)).filter(Boolean);
    const linkedWiki = entryMap.get(pin.wiki);

    viewMap.innerHTML =
      '<div class="map-stage-col">' +
        '<div class="map-toolbar">' +
          '<div class="sheet-tabs">' +
            atlas.sheets
              .map((s) => '<button type="button" class="sheet-tab' + (s.id === sheet.id ? " active" : "") + '" data-sheet="' + s.id + '">' + esc(s.short) + "</button>")
              .join("") +
          "</div>" +
          '<div class="map-tools">' +
            (sheet.id === "overview"
              ? '<button type="button" class="tool-btn' + (mapState.showRoute ? " active" : "") + '" id="toggleRoute">环线局部</button>'
              : "") +
            (sheet.measurable
              ? '<button type="button" class="tool-btn' + (mapState.measureMode ? " active" : "") + '" id="toggleMeasure">方位测距</button>'
              : "") +
            '<button type="button" class="tool-btn" id="zoomOut">－</button>' +
            '<button type="button" class="tool-btn" id="zoomReset">适配</button>' +
            '<button type="button" class="tool-btn" id="zoomIn">＋</button>' +
          "</div>" +
        "</div>" +
        '<div class="map-viewport" id="mapViewport">' +
          (measureText ? '<div class="measure-banner">' + measureText + "</div>" : "") +
          '<div class="map-canvas" id="mapCanvas">' +
            '<div class="map-image-wrap" id="mapImageWrap" style="width:' + sheet.width + 'px">' +
              '<img src="' + sheet.image + '" alt="' + esc(sheet.title) + '" draggable="false" />' +
              '<svg class="map-overlay-svg" viewBox="0 0 100 100" preserveAspectRatio="none">' + svgLines + "</svg>" +
              pinsHtml +
            "</div>" +
          "</div>" +
          '<div class="map-hud-bar">' +
            "<span>" + esc(sheet.title) + "</span>" +
            "<span>·</span>" +
            '<span id="zoomLabel">' + Math.round(mapState.scale * 100) + "%</span>" +
            "<span>· 滚轮缩放 / 拖拽平移 / 点击圆点查详情</span>" +
          "</div>" +
        "</div>" +
      "</div>" +

      '<aside class="map-inspector">' +
        '<div class="inspector-head">' +
          '<div class="inspector-badges">' +
            '<span class="entry-code">' + esc(pin.code) + "</span>" +
            '<span class="status-badge ' + (pin.status.indexOf("确认") >= 0 ? "confirmed" : "tentative") + '">' + esc(pin.status) + "</span>" +
          "</div>" +
          "<h2>" + esc(pin.name) + "</h2>" +
          '<div class="inspector-sub">' + esc(sheet.short) + "</div>" +
        "</div>" +

        '<div class="inspector-kv">' +
          '<div class="kv-box"><small>高程 / 尺度</small><strong>' + esc(pin.elev || "—") + "</strong></div>" +
          '<div class="kv-box"><small>图面坐标</small><strong>' + (pin.km ? "(" + pin.km[0] + ", " + pin.km[1] + ") km" : "局部网格") + "</strong></div>" +
        "</div>" +

        '<p class="inspector-desc">' + esc(pin.summary) + "</p>" +
        '<div class="callout" style="margin:0;padding:10px 12px;font-size:12.5px">' + esc(sheet.note) + "</div>" +

        (linkedShots.length
          ? '<div><div class="mono-label" style="margin-bottom:8px">关联 3D 实机影像（点击放大）</div>' +
            '<div class="inspector-shots">' +
              linkedShots
                .map(
                  (s) =>
                    '<div class="inspector-shot" data-map-shot="' + s.id + '">' +
                      '<img loading="lazy" src="' + s.file + '" alt="' + esc(s.title) + '" />' +
                      "<span>" + esc(s.title) + "</span>" +
                    "</div>"
                )
                .join("") +
            "</div></div>"
          : "") +

        '<div class="inspector-actions">' +
          (pin.jumpSheet
            ? '<button type="button" class="inspector-btn primary" data-jump-sheet="' + pin.jumpSheet + '"><span>切入「' + esc(sheetMap.get(pin.jumpSheet).short) + '」细节图</span><span>→</span></button>'
            : "") +
          (linkedWiki
            ? '<a class="inspector-btn" href="#/wiki/' + linkedWiki.id + '"><span>阅读词条：' + esc(linkedWiki.code + " " + linkedWiki.title) + "</span><span>→</span></a>"
            : "") +
          (sheet.id !== "overview"
            ? '<button type="button" class="inspector-btn" data-jump-sheet="overview"><span>返回 01 整体区域平面图</span><span>↩</span></button>'
            : "") +
        "</div>" +

        '<div class="pin-quick-list">' +
          '<div class="mono-label">本图全部节点（' + sheet.pins.length + "）</div>" +
          '<div class="pin-quick-grid">' +
            sheet.pins
              .map((p) => '<button type="button" class="pin-chip' + (p.id === pin.id ? " active" : "") + '" data-quick-pin="' + p.id + '">' + esc(p.code + " " + p.name.replace(/（.*?）/g, "")) + "</button>")
              .join("") +
          "</div>" +
        "</div>" +
      "</aside>";

    bindMapInteractions(sheet);
  }

  function applyMapTransform() {
    const canvas = document.getElementById("mapCanvas");
    const zoomLabel = document.getElementById("zoomLabel");
    if (!canvas) return;
    canvas.style.setProperty("--point-factor", Math.min(4.5, Math.max(0.75, 0.88 / mapState.scale)));
    canvas.style.transform = "translate(" + mapState.tx + "px, " + mapState.ty + "px) scale(" + mapState.scale + ")";
    if (zoomLabel) zoomLabel.textContent = Math.round(mapState.scale * 100) + "%";
  }

  function fitMapToViewport(sheet) {
    const vp = document.getElementById("mapViewport");
    if (!vp) return;
    const rect = vp.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const pad = 42;
    const scale = Math.min((rect.width - pad) / sheet.width, (rect.height - pad) / sheet.height, 1.15);
    mapState.fitFloor = Math.min(0.35, Math.max(0.1, scale));
    mapState.scale = Math.max(mapState.fitFloor, scale);
    mapState.tx = (rect.width - sheet.width * mapState.scale) / 2;
    mapState.ty = (rect.height - sheet.height * mapState.scale) / 2;
    applyMapTransform();
  }

  function bindMapInteractions(sheet) {
    const vp = document.getElementById("mapViewport");
    fitMapToViewport(sheet);

    viewMap.querySelectorAll("[data-sheet]").forEach((btn) => {
      btn.addEventListener("click", function () {
        const nextId = btn.getAttribute("data-sheet");
        const nextSheet = sheetMap.get(nextId);
        mapState.sheetId = nextId;
        mapState.pinId = nextSheet.pins[0].id;
        mapState.measureMode = false;
        mapState.measureA = null;
        mapState.measureB = null;
        renderMapView();
      });
    });

    viewMap.querySelectorAll("[data-jump-sheet]").forEach((btn) => {
      btn.addEventListener("click", function () {
        const nextId = btn.getAttribute("data-jump-sheet");
        const nextSheet = sheetMap.get(nextId);
        mapState.sheetId = nextId;
        mapState.pinId = nextSheet.pins.find((p) => p.id === "r2-" + pin.id)?.id || nextSheet.pins[0].id;
        mapState.measureMode = false;
        mapState.measureA = null;
        mapState.measureB = null;
        renderMapView();
      });
    });

    function selectPin(id) {
      const target = sheet.pins.find((p) => p.id === id);
      if (!target) return;
      mapState.pinId = id;
      if (mapState.measureMode && sheet.measurable) {
        if (!mapState.measureA || (mapState.measureA && mapState.measureB)) {
          mapState.measureA = target;
          mapState.measureB = null;
        } else if (mapState.measureA.id !== target.id) {
          mapState.measureB = target;
        }
      }
      const prevScale = mapState.scale;
      const prevTx = mapState.tx;
      const prevTy = mapState.ty;
      renderMapView();
      mapState.scale = prevScale;
      mapState.tx = prevTx;
      mapState.ty = prevTy;
      applyMapTransform();
    }

    viewMap.querySelectorAll("[data-pin]").forEach((btn) => {
      btn.addEventListener("click", function (e) {
        e.stopPropagation();
        selectPin(btn.getAttribute("data-pin"));
      });
    });

    viewMap.querySelectorAll("[data-quick-pin]").forEach((btn) => {
      btn.addEventListener("click", function () {
        selectPin(btn.getAttribute("data-quick-pin"));
      });
    });

    viewMap.querySelectorAll("[data-map-shot]").forEach((el) => {
      el.addEventListener("click", function () {
        const pin = sheet.pins.find((p) => p.id === mapState.pinId);
        const list = (pin && pin.shots ? pin.shots.map((id) => shotMap.get(id)).filter(Boolean) : atlas.shots);
        openLightbox(el.getAttribute("data-map-shot"), list);
      });
    });

    const toggleRoute = document.getElementById("toggleRoute");
    if (toggleRoute) {
      toggleRoute.addEventListener("click", function () {
        mapState.showRoute = !mapState.showRoute;
        const s = mapState.scale, x = mapState.tx, y = mapState.ty;
        renderMapView();
        mapState.scale = s; mapState.tx = x; mapState.ty = y;
        applyMapTransform();
      });
    }

    const toggleMeasure = document.getElementById("toggleMeasure");
    if (toggleMeasure) {
      toggleMeasure.addEventListener("click", function () {
        mapState.measureMode = !mapState.measureMode;
        mapState.measureA = null;
        mapState.measureB = null;
        const s = mapState.scale, x = mapState.tx, y = mapState.ty;
        renderMapView();
        mapState.scale = s; mapState.tx = x; mapState.ty = y;
        applyMapTransform();
      });
    }

    function zoomBy(factor, cx, cy) {
      const rect = vp.getBoundingClientRect();
      const ox = cx != null ? cx - rect.left : rect.width / 2;
      const oy = cy != null ? cy - rect.top : rect.height / 2;
      const next = Math.min(3.2, Math.max(mapState.fitFloor || 0.1, mapState.scale * factor));
      const ratio = next / mapState.scale;
      mapState.tx = ox - (ox - mapState.tx) * ratio;
      mapState.ty = oy - (oy - mapState.ty) * ratio;
      mapState.scale = next;
      applyMapTransform();
    }

    document.getElementById("zoomIn").addEventListener("click", () => zoomBy(1.22));
    document.getElementById("zoomOut").addEventListener("click", () => zoomBy(0.82));
    document.getElementById("zoomReset").addEventListener("click", () => fitMapToViewport(sheet));

    vp.addEventListener("wheel", function (e) {
      e.preventDefault();
      zoomBy(e.deltaY < 0 ? 1.14 : 0.88, e.clientX, e.clientY);
    }, { passive: false });

    let dragging = false;
    let startX = 0, startY = 0, baseTx = 0, baseTy = 0;

    vp.addEventListener("pointerdown", function (e) {
      if (e.target.closest("button, a")) return;
      dragging = true;
      startX = e.clientX;
      startY = e.clientY;
      baseTx = mapState.tx;
      baseTy = mapState.ty;
      vp.classList.add("dragging");
      vp.setPointerCapture(e.pointerId);
    });

    vp.addEventListener("pointermove", function (e) {
      if (!dragging) return;
      mapState.tx = baseTx + (e.clientX - startX);
      mapState.ty = baseTy + (e.clientY - startY);
      applyMapTransform();
    });

    vp.addEventListener("pointerup", function () {
      dragging = false;
      vp.classList.remove("dragging");
    });
  }

  // ==================== WIKI VIEW ====================
  function renderSidebar(activeId) {
    sidebarNav.innerHTML = wiki.categories
      .map((cat) => {
        const items = wiki.entries.filter((e) => e.category === cat.id);
        if (!items.length) return "";
        return (
          '<div class="nav-group">' +
            '<div class="nav-group-title">' + esc(cat.code + " · " + cat.title) + "</div>" +
            '<div class="nav-group-items">' +
              items
                .map(
                  (item) =>
                    '<a class="nav-link' + (item.id === activeId ? " active" : "") + '" href="#/wiki/' + item.id + '">' +
                      "<span>" + esc(item.title) + "</span>" +
                      '<span class="nav-code">' + esc(item.code) + "</span>" +
                    "</a>"
                )
                .join("") +
            "</div>" +
          "</div>"
        );
      })
      .join("");
  }

  function renderWikiEntry(id) {
    const entry = entryMap.get(id) || wiki.entries[0];
    const cat = categoryMap.get(entry.category);

    renderSidebar(entry.id);
    document.title = entry.title + " — 11stert.cv";

    breadcrumb.innerHTML =
      '<a href="#/home">11stert.cv</a><span>/</span>' +
      '<a href="#/wiki/overview">世界观 Wiki</a><span>/</span>' +
      "<span>" + esc(cat ? cat.title : "") + "</span><span>/</span>" +
      "<span>" + esc(entry.code) + "</span>";

    const tagsHtml = (entry.tags || []).map((t) => '<span class="entry-tag">#' + esc(t) + "</span>").join("");
    const mapBarHtml = entry.mapLink
      ? '<div class="entry-map-bar">' +
          '<a class="crosslink-pill" href="#/map?sheet=' + encodeURIComponent(entry.mapLink.sheet) + "&pin=" + encodeURIComponent(entry.mapLink.pin) + '">⌖ ' + esc(entry.mapLink.label) + " →</a>" +
        "</div>"
      : "";

    const calloutHtml = entry.callout ? '<div class="callout">' + entry.callout + "</div>" : "";

    const sectionsHtml = (entry.sections || [])
      .map((sec) => {
        let inner = "";
        if (sec.callout) inner += '<div class="callout">' + sec.callout + "</div>";
        if (sec.text) inner += "<p>" + esc(sec.text) + "</p>";
        if (sec.table) {
          const ths = sec.table.headers.map((h) => "<th>" + esc(h) + "</th>").join("");
          const trs = sec.table.rows
            .map((r) => "<tr>" + r.map((c) => "<td>" + esc(c) + "</td>").join("") + "</tr>")
            .join("");
          inner += '<table class="spec-table"><thead><tr>' + ths + "</tr></thead><tbody>" + trs + "</tbody></table>";
        }
        if (sec.items) {
          inner += '<ul class="placeholder-list">' + sec.items.map((it) => "<li>" + it + "</li>").join("") + "</ul>";
        }
        if (sec.shots) {
          const list = sec.shots.map((sid) => shotMap.get(sid)).filter(Boolean);
          inner +=
            '<div class="inline-gallery">' +
            list
              .map(
                (s) =>
                  '<div class="shot-card" data-wiki-shot="' + s.id + '">' +
                    '<img loading="lazy" src="' + s.file + '" alt="' + esc(s.title) + '" />' +
                    '<div class="shot-card-meta"><strong>' + esc(s.title) + "</strong><span>" + esc(s.tag) + "</span></div>" +
                  "</div>"
              )
              .join("") +
            "</div>";
        }
        return '<section class="section-block"><h2 id="sec-' + esc(sec.id) + '">' + esc(sec.heading) + "</h2>" + inner + "</section>";
      })
      .join("");

    const relatedEntries = (entry.related || []).map((rid) => entryMap.get(rid)).filter(Boolean);
    const relatedHtml = relatedEntries.length
      ? '<section class="section-block"><h2 id="sec-related">关联词条</h2><div class="crosslinks">' +
        relatedEntries
          .map((r) => '<a class="crosslink-pill" href="#/wiki/' + r.id + '"><span>' + esc(r.code) + "</span><span>" + esc(r.title) + "</span></a>")
          .join("") +
        "</div></section>"
      : "";

    articleView.innerHTML =
      '<div class="entry-header">' +
        '<div class="entry-meta-row">' +
          '<span class="entry-code">' + esc(entry.code) + "</span>" +
          '<span class="status-badge ' + esc(entry.status || "confirmed") + '">' + esc(entry.statusLabel || "已确认") + "</span>" +
          tagsHtml +
        "</div>" +
        "<h1>" + esc(entry.title) + "</h1>" +
        '<p class="entry-summary">' + esc(entry.summary) + "</p>" +
        mapBarHtml +
      "</div>" +
      calloutHtml +
      sectionsHtml +
      relatedHtml;

    articleView.querySelectorAll("[data-wiki-shot]").forEach((el) => {
      el.addEventListener("click", function () {
        openLightbox(el.getAttribute("data-wiki-shot"), atlas.shots);
      });
    });

    const tocItems = (entry.sections || []).map((sec) => ({ target: "sec-" + sec.id, label: sec.heading }));
    if (relatedEntries.length) tocItems.push({ target: "sec-related", label: "关联词条" });
    tocList.innerHTML = tocItems
      .map((t) => '<li><a href="#' + t.target + '" data-toc-target="' + t.target + '">' + esc(t.label) + "</a></li>")
      .join("");

    const idx = wiki.entries.findIndex((e) => e.id === entry.id);
    const prev = idx > 0 ? wiki.entries[idx - 1] : null;
    const next = idx < wiki.entries.length - 1 ? wiki.entries[idx + 1] : null;
    let pagerHtml = "";
    if (prev) {
      pagerHtml +=
        '<a class="pager-btn prev" href="#/wiki/' + prev.id + '">' +
          '<span class="pager-label">← 上一篇</span>' +
          '<span class="pager-title">' + esc(prev.code + " · " + prev.title) + "</span>" +
        "</a>";
    }
    if (next) {
      pagerHtml +=
        '<a class="pager-btn next" href="#/wiki/' + next.id + '">' +
          '<span class="pager-label">下一篇 →</span>' +
          '<span class="pager-title">' + esc(next.code + " · " + next.title) + "</span>" +
        "</a>";
    }
    pagerNav.innerHTML = pagerHtml;
    window.scrollTo({ top: 0, behavior: "instant" });
    closeMobileMenu();
  }

  tocList.addEventListener("click", function (e) {
    const link = e.target.closest("[data-toc-target]");
    if (!link) return;
    e.preventDefault();
    const target = document.getElementById(link.getAttribute("data-toc-target"));
    if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
  });

  // ==================== GALLERY VIEW ====================
  function renderGallery() {
    const filters = [
      { id: "all", label: "全部影像 (" + atlas.shots.length + ")" },
      { id: "dam", label: "青堰坝区" },
      { id: "yanlin", label: "堰林线 (G)" },
      { id: "huanqiao", label: "环桥线 (B)" },
      { id: "transit", label: "环线与日常" }
    ];
    const shown = galleryFilter === "all" ? atlas.shots : atlas.shots.filter((s) => s.region === galleryFilter);

    viewGallery.innerHTML =
      '<div class="hub-head" style="margin-bottom:14px">' +
        "<div><h2>雾过青堰 · 3D 实机影像档案</h2></div>" +
        "<span>仅展示实机画面 · 点击大图灯箱浏览并可在二维地图中定位</span>" +
      "</div>" +
      '<div class="gallery-filters">' +
        filters
          .map((f) => '<button type="button" class="sheet-tab' + (f.id === galleryFilter ? " active" : "") + '" data-gfilter="' + f.id + '">' + esc(f.label) + "</button>")
          .join("") +
      "</div>" +
      '<div class="gallery-grid">' +
        shown
          .map(
            (s) =>
              '<article class="gallery-card' + (s.wide && galleryFilter === "all" ? " wide" : "") + '" data-gshot="' + s.id + '">' +
                '<img loading="lazy" src="' + s.file + '" alt="' + esc(s.title) + '" />' +
                '<div class="gallery-card-body">' +
                  "<div><h3>" + esc(s.title) + "</h3><p>" + esc(s.desc) + "</p></div>" +
                  '<span class="mono-badge">' + esc(s.tag) + "</span>" +
                "</div>" +
              "</article>"
          )
          .join("") +
      "</div>";

    viewGallery.querySelectorAll("[data-gfilter]").forEach((btn) => {
      btn.addEventListener("click", function () {
        galleryFilter = btn.getAttribute("data-gfilter");
        renderGallery();
      });
    });

    viewGallery.querySelectorAll("[data-gshot]").forEach((el) => {
      el.addEventListener("click", function () {
        openLightbox(el.getAttribute("data-gshot"), shown);
      });
    });
  }

  // ==================== ROUTER ====================
  function setActiveMode(mode) {
    viewHome.hidden = mode !== "home";
    viewMap.hidden = mode !== "map";
    viewWiki.hidden = mode !== "wiki";
    viewGallery.hidden = mode !== "gallery";

    modeTabs.querySelectorAll("a[data-mode]").forEach((a) => {
      a.classList.toggle("active", a.getAttribute("data-mode") === mode);
    });
  }

  function route() {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    const raw = window.location.hash || "#/home";
    const [pathPart, queryPart] = raw.replace(/^#\/?/, "").split("?");
    const segments = pathPart.split("/").filter(Boolean);
    const params = new URLSearchParams(queryPart || "");
    const head = segments[0] || "home";

    if (head === "map") {
      if (params.get("sheet") && sheetMap.has(params.get("sheet"))) {
        if (mapState.sheetId !== params.get("sheet")) {
          mapState.measureMode = false;
          mapState.measureA = mapState.measureB = null;
        }
        mapState.sheetId = params.get("sheet");
      }
      if (params.get("pin")) {
        mapState.pinId = params.get("pin");
      }
      setActiveMode("map");
      document.title = "可互动二维地图 — 11stert.cv";
      renderMapView();
    } else if (head === "wiki") {
      setActiveMode("wiki");
      renderWikiEntry(segments[1] || "overview");
    } else if (head === "gallery") {
      setActiveMode("gallery");
      document.title = "3D 实机影像档案 — 11stert.cv";
      renderGallery();
    } else {
      setActiveMode("home");
      document.title = "11stert.cv — 雾过青堰 · 巨构世界观导航 Wiki";
      renderHome();
    }
  }

  // ==================== SEARCH MODAL ====================
  function buildSearchItems() {
    const list = [];
    wiki.entries.forEach((e) => {
      list.push({
        kind: "Wiki",
        code: e.code,
        title: e.title,
        desc: e.summary,
        href: "#/wiki/" + e.id,
        hay: (e.code + " " + e.title + " " + e.summary + " " + (e.tags || []).join(" ")).toLowerCase()
      });
    });
    atlas.sheets.forEach((s) => {
      s.pins.forEach((p) => {
        list.push({
          kind: "地图 · " + s.short,
          code: p.code,
          title: p.name,
          desc: p.summary,
          href: "#/map?sheet=" + encodeURIComponent(s.id) + "&pin=" + encodeURIComponent(p.id),
          hay: (p.code + " " + p.name + " " + p.summary + " " + s.title).toLowerCase()
        });
      });
    });
    atlas.shots.forEach((sh) => {
      list.push({
        kind: "3D 实机图",
        code: sh.tag,
        title: sh.title,
        desc: sh.desc,
        shotId: sh.id,
        hay: (sh.title + " " + sh.tag + " " + sh.desc).toLowerCase()
      });
    });
    return list;
  }

  const allSearchItems = buildSearchItems();

  function renderSearch(q) {
    const needle = q.trim().toLowerCase();
    const matched = (needle ? allSearchItems.filter((it) => it.hay.includes(needle)) : allSearchItems.slice(0, 14)).slice(0, 24);
    if (!matched.length) {
      searchResults.innerHTML = '<div class="search-empty">未找到匹配的词条、地标或实机图</div>';
      return;
    }
    searchResults.innerHTML = matched
      .map((it) => {
        if (it.shotId) {
          return (
            '<a class="search-item" href="#/gallery" data-search-shot="' + it.shotId + '">' +
              '<div class="search-item-head"><span class="search-item-title">' + esc(it.title) + '</span><span class="nav-code">' + esc(it.kind + " · " + it.code) + "</span></div>" +
              '<div class="search-item-desc">' + esc(it.desc) + "</div>" +
            "</a>"
          );
        }
        return (
          '<a class="search-item" href="' + it.href + '" data-close-search="1">' +
            '<div class="search-item-head"><span class="search-item-title">' + esc(it.title) + '</span><span class="nav-code">' + esc(it.kind + " · " + it.code) + "</span></div>" +
            '<div class="search-item-desc">' + esc(it.desc) + "</div>" +
          "</a>"
        );
      })
      .join("");
  }

  function openSearch() {
    searchModal.hidden = false;
    searchInput.value = "";
    renderSearch("");
    setTimeout(() => searchInput.focus(), 10);
  }
  function closeSearch() { searchModal.hidden = true; }

  document.getElementById("searchOpen").addEventListener("click", openSearch);
  document.getElementById("searchClose").addEventListener("click", closeSearch);
  searchInput.addEventListener("input", () => renderSearch(searchInput.value));
  searchModal.addEventListener("click", function (e) {
    const shotEl = e.target.closest("[data-search-shot]");
    if (shotEl) {
      e.preventDefault();
      closeSearch();
      openLightbox(shotEl.getAttribute("data-search-shot"), atlas.shots);
      return;
    }
    if (e.target === searchModal || e.target.closest("[data-close-search]")) closeSearch();
  });

  // Private Portal
  function closePortal() { portalModal.hidden = true; }
  document.getElementById("portalOpen").addEventListener("click", () => { portalModal.hidden = false; });
  document.getElementById("portalClose").addEventListener("click", closePortal);
  portalModal.addEventListener("click", (e) => { if (e.target === portalModal) closePortal(); });

  // Mobile Menu
  function closeMobileMenu() {
    sidebar.classList.remove("open");
    sidebarBackdrop.classList.remove("open");
  }
  document.getElementById("menuToggle").addEventListener("click", function () {
    if (viewWiki.hidden) {
      window.location.hash = "#/wiki/overview";
    }
    sidebar.classList.toggle("open");
    sidebarBackdrop.classList.toggle("open");
  });
  sidebarBackdrop.addEventListener("click", closeMobileMenu);

  // Shortcuts
  document.addEventListener("keydown", function (e) {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      if (searchModal.hidden) openSearch(); else closeSearch();
    } else if (e.key === "Escape") {
      closeSearch();
      closePortal();
      closeLightbox();
      closeMobileMenu();
    } else if (!lightbox.hidden) {
      if (e.key === "ArrowLeft") document.getElementById("lbPrev").click();
      if (e.key === "ArrowRight") document.getElementById("lbNext").click();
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

  window.addEventListener("hashchange", route);
  route();
})();
