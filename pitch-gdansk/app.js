(() => {
  const params = new URLSearchParams(window.location.search);
  const agencyOverride = (params.get("agency") || "").trim();
  const AGENCY_NAME = agencyOverride ? agencyOverride.toUpperCase() : "ZEN HOME";

  let lang = params.get("lang") === "en" ? "en" : "pl";
  let currentRoom = "salon";
  let viewer = null;
  let walkthroughTimer = null;
  let walkthroughIndex = 0;

  const I18N = {
    pl: {
      pitchBadge: `KONCEPCJA PREZENTACJI 360° · DEMO DLA ${AGENCY_NAME}`,
      sourceLink: "Oryginalne ogłoszenie ↗",
      propertyTitle: "Angielska Grobla · ul. Świętej Barbary",
      specDistrict: "Gdańsk Śródmieście",
      specRooms: "3 pokoje",
      specFloor: "1. piętro · 2020",
      specPrice: "4 300 zł/mies.",
      playWalkthrough: "Auto-spacer",
      stopWalkthrough: "Zatrzymaj",
      mp4Reel: "Wideo MP4",
      otodomEmbed: "Otodom / Embed",
      floorplanTitle: "PLAN MIESZKANIA · 74 m²",
      floorplanHint: "Kliknij pomieszczenie · Przeciągnij, aby się rozejrzeć",
      stop: "Zatrzymaj",
      conceptNote: "Wizualizacja koncepcyjna 360° oparta na publicznych parametrach oferty (Trojmiasto.pl #ogl66594982) · Open-source Pannellum · 0 zł/mies.",
      videoKicker: "ROLKA WIDEO MP4 · REELS / TIKTOK / YOUTUBE / OTODOM",
      videoTitle: "Spacer wideo 16 s — Angielska Grobla (74 m²)",
      videoNote: "Wyrenderowane w FFmpeg (0 zł opłat SaaS) — gotowe do publikacji na YouTube (akceptowane przez API Otodom/OLX), Instagram Reels, TikTok oraz dla najemców zdalnych.",
      downloadMp4: "Pobierz MP4 (2,5 MB)",
      embedKicker: "ZERO ABONAMENTU · WHITE-LABEL DLA BIURA",
      embedTitle: "Wklej do ogłoszenia lub na zenhome.com.pl",
      directLinkLabel: "Bezpośredni link HTTPS (Trojmiasto.pl, Otodom, OLX, WhatsApp dla najemców zdalnych)",
      iframeLabel: "Kod <iframe> na stronę biura (WordPress / zenhome.com.pl)",
      copy: "Kopiuj",
      copied: "Skopiowano!",
      ben1Title: "0 zł / mies.",
      ben1Desc: "Brak abonamentu Matterport/Kuula i brak znaków wodnych.",
      ben2Title: "PL + EN dla ekspatów",
      ben2Desc: "Idealne dla klientów korporacyjnych wynajmujących zdalnie przed przylotem.",
      ben3Title: "Gotowe w 24h",
      ben3Desc: "Wystarczą ujęcia 360° lub zdjęcia z telefonu z prawdziwego mieszkania.",
      wtPrefix: "Auto-spacer · ",
      fpLabels: {
        balkon: "BALKON · PARK",
        salon: "SALON + KUCHNIA",
        sypialnia: "SYPIALNIA",
        lazienka: "ŁAZIENKA"
      }
    },
    en: {
      pitchBadge: `360° PITCH PREVIEW · DEMO FOR ${AGENCY_NAME}`,
      sourceLink: "Original listing ↗",
      propertyTitle: "Angielska Grobla · Świętej Barbary St.",
      specDistrict: "Gdańsk City Centre",
      specRooms: "3 rooms (2 bed)",
      specFloor: "1st floor · 2020",
      specPrice: "4,300 PLN/mo",
      playWalkthrough: "Auto-Walk",
      stopWalkthrough: "Stop Tour",
      mp4Reel: "MP4 Reel",
      otodomEmbed: "Otodom / Embed",
      floorplanTitle: "FLOOR PLAN · 74 m²",
      floorplanHint: "Click any room · Drag to look around 360°",
      stop: "Stop",
      conceptNote: "360° concept visualization based on verified public listing specs (Trojmiasto.pl #ogl66594982) · Open-source Pannellum · 0 PLN/mo.",
      videoKicker: "MP4 WALKTHROUGH REEL · REELS / TIKTOK / YOUTUBE / OTODOM",
      videoTitle: "16s Video Walkthrough — Angielska Grobla (74 m²)",
      videoNote: "Rendered with open-source FFmpeg (0 PLN SaaS fees) — ready for YouTube (accepted by Otodom/OLX CRM API), Instagram Reels, TikTok, and remote expat relocations.",
      downloadMp4: "Download MP4 (2.5 MB)",
      embedKicker: "ZERO SUBSCRIPTION · WHITE-LABEL FOR AGENCY",
      embedTitle: "Paste into portals or zenhome.com.pl",
      directLinkLabel: "Direct HTTPS link (Trojmiasto.pl, Otodom, OLX, WhatsApp for remote tenants)",
      iframeLabel: "<iframe> embed code for agency website (WordPress / zenhome.com.pl)",
      copy: "Copy",
      copied: "Copied!",
      ben1Title: "0 PLN / month",
      ben1Desc: "No Matterport or Kuula recurring fees and zero watermarks.",
      ben2Title: "PL + EN for expats",
      ben2Desc: "Built for corporate tenants choosing a Gdańsk flat remotely before arrival.",
      ben3Title: "24h turnaround",
      ben3Desc: "Just shoot 360° frames or phone panoramas on-site and we swap them straight in.",
      wtPrefix: "Auto-Walk · ",
      fpLabels: {
        balkon: "PARK BALCONY",
        salon: "LIVING + KITCHEN",
        sypialnia: "BEDROOM",
        lazienka: "BATHROOM"
      }
    }
  };

  const ROOMS = {
    salon: {
      num: "01",
      pano: "./assets/pano-salon.jpg",
      thumb: "./assets/thumb-salon.jpg",
      coords: [140, 86],
      yawOffset: 0,
      name: { pl: "Salon z kuchnią", en: "Living & Kitchen" },
      nav: [
        { target: "balkon", pitch: -2, yaw: 14, label: { pl: "Wyjdź na balkon (Park)", en: "Step onto Park Balcony" } },
        { target: "sypialnia", pitch: -4, yaw: -115, label: { pl: "Przejdź do sypialni", en: "Enter Bedroom" } },
        { target: "lazienka", pitch: -5, yaw: 122, label: { pl: "Przejdź do łazienki", en: "Enter Bathroom" } }
      ],
      info: [
        {
          pitch: 6,
          yaw: -36,
          title: { pl: "Loftowy charakter · 74 m²", en: "Loft-Inspired Interior · 74 m²" },
          body: {
            pl: "Jasne wnętrza połączone z ciemnymi meblami i dekoracyjną cegłą. Przestronna strefa wypoczynkowa z narożnikiem oraz częścią jadalnianą.",
            en: "Bright finishes paired with dark furnishings and decorative brick accents. Spacious living zone with corner sofa and dining area."
          }
        },
        {
          pitch: -2,
          yaw: 68,
          title: { pl: "Otwarta kuchnia z zabudową AGD", en: "Open-Plan Fitted Kitchen" },
          body: {
            pl: "Pełna zabudowa kuchenna z płytą grzewczą, piekarnikiem, okapem i miejscem do przechowywania. Mieszkanie gotowe do wprowadzenia od stycznia 2027.",
            en: "Fitted kitchen with hob, oven, extractor hood, and ample storage. Ready for move-in from January 2027."
          }
        }
      ]
    },
    sypialnia: {
      num: "02",
      pano: "./assets/pano-sypialnia.jpg",
      thumb: "./assets/thumb-sypialnia.jpg",
      coords: [88, 152],
      yawOffset: 180,
      name: { pl: "Sypialnia", en: "Bedroom" },
      nav: [
        { target: "salon", pitch: -3, yaw: 28, label: { pl: "Wróć do salonu", en: "Back to Living Room" } },
        { target: "lazienka", pitch: -4, yaw: 108, label: { pl: "Przejdź do łazienki", en: "Go to Bathroom" } }
      ],
      info: [
        {
          pitch: 4,
          yaw: -40,
          title: { pl: "2 oddzielne sypialnie", en: "2 Separate Bedrooms" },
          body: {
            pl: "W pełni umeblowany układ 3-pokojowy idealny dla pary, rodziny lub relokowanego menedżera pracującego zdalnie. W cenie dostęp do internetu i TV.",
            en: "Fully furnished 2-bedroom layout ideal for a couple, family, or relocating corporate expat. Internet and TV included in the apartment setup."
          }
        }
      ]
    },
    lazienka: {
      num: "03",
      pano: "./assets/pano-lazienka.jpg",
      thumb: "./assets/thumb-lazienka.jpg",
      coords: [214, 152],
      yawOffset: 90,
      name: { pl: "Łazienka", en: "Bathroom" },
      nav: [
        { target: "salon", pitch: -4, yaw: -115, label: { pl: "Wróć do salonu", en: "Back to Living Room" } },
        { target: "sypialnia", pitch: -4, yaw: -160, label: { pl: "Przejdź do sypialni", en: "Go to Bedroom" } }
      ],
      info: [
        {
          pitch: 2,
          yaw: 18,
          title: { pl: "2 łazienki — prysznic i wanna", en: "2 Bathrooms — Shower & Bathtub" },
          body: {
            pl: "Mieszkanie posiada dwie pełne łazienki z WC i umywalką: jedną z prysznicem, drugą z wanną. Ogrzewanie gazowe ze wspólnej kotłowni (rozliczane indywidualnie).",
            en: "Two full bathrooms with WC and washbasin: one with a walk-in shower and one with a soaking bathtub. Shared gas boiler with individual metering."
          }
        }
      ]
    },
    balkon: {
      num: "04",
      pano: "./assets/pano-balkon.jpg",
      thumb: "./assets/thumb-balkon.jpg",
      coords: [140, 34],
      yawOffset: 0,
      name: { pl: "Balkon (Park)", en: "Park Balcony" },
      nav: [
        { target: "salon", pitch: -5, yaw: 175, label: { pl: "Wejdź do salonu", en: "Step inside Living Room" } }
      ],
      info: [
        {
          pitch: 4,
          yaw: -15,
          title: { pl: "Widok na Park im. św. Barbary", en: "Overlooking St. Barbara's Park" },
          body: {
            pl: "1. piętro w budynku z 2020 r. z windą na Angielskiej Grobli. 145 m do Długich Ogrodów, 456 m do Żurawia i nabrzeża Motławy.",
            en: "1st floor in a 2020 elevator building at Angielska Grobla. 145 m to Długie Ogrody, 456 m to the Crane & Motława waterfront."
          }
        },
        {
          pitch: -2,
          yaw: 48,
          title: { pl: "Czynsz i opłaty (zweryfikowane)", en: "Verified Rent & Fees" },
          body: {
            pl: "4 300 zł/mies. czynsz najmu + 1 000 zł opłaty administracyjne i media (rozliczane wg zużycia). Kaucja zwrotna: 4 300 zł.",
            en: "4,300 PLN/mo rent + 1,000 PLN admin fees & utilities (consumption-based). Refundable deposit: 4,300 PLN."
          }
        }
      ]
    }
  };

  const ROOM_ORDER = ["salon", "sypialnia", "lazienka", "balkon"];

  function createNavHotspot(hotSpotDiv, args) {
    hotSpotDiv.classList.add("hs-nav");
    const lbl = document.createElement("span");
    lbl.className = "hs-label";
    lbl.textContent = args.label[lang];
    hotSpotDiv.appendChild(lbl);
    hotSpotDiv.addEventListener("click", (e) => {
      e.stopPropagation();
      stopWalkthrough();
      goToRoom(args.target);
    });
  }

  function createInfoHotspot(hotSpotDiv, args) {
    hotSpotDiv.classList.add("hs-info");
    hotSpotDiv.textContent = "i";
    hotSpotDiv.title = args.title[lang];
    hotSpotDiv.addEventListener("click", (e) => {
      e.stopPropagation();
      showInfoToast(args.title[lang], args.body[lang]);
    });
  }

  function showInfoToast(title, body) {
    document.getElementById("infoToastTitle").textContent = title;
    document.getElementById("infoToastBody").textContent = body;
    document.getElementById("infoToast").classList.remove("hidden");
  }

  function hideInfoToast() {
    document.getElementById("infoToast").classList.add("hidden");
  }

  function buildScenes() {
    const scenes = {};
    for (const id of ROOM_ORDER) {
      const r = ROOMS[id];
      const hotSpots = [
        ...r.nav.map((n) => ({
          pitch: n.pitch,
          yaw: n.yaw,
          type: "custom",
          createTooltipFunc: createNavHotspot,
          createTooltipArgs: n
        })),
        ...r.info.map((inf) => ({
          pitch: inf.pitch,
          yaw: inf.yaw,
          type: "custom",
          createTooltipFunc: createInfoHotspot,
          createTooltipArgs: inf
        }))
      ];
      scenes[id] = {
        type: "equirectangular",
        panorama: r.pano,
        autoLoad: true,
        hfov: 102,
        minHfov: 60,
        maxHfov: 120,
        pitch: -2,
        yaw: 0,
        hotSpots
      };
    }
    return scenes;
  }

  function initViewer() {
    if (viewer) {
      try { viewer.destroy(); } catch (_) {}
    }
    viewer = pannellum.viewer("panorama", {
      default: {
        firstScene: currentRoom,
        sceneFadeDuration: 650,
        autoLoad: true,
        showControls: false,
        compass: false,
        mouseZoom: true
      },
      scenes: buildScenes()
    });

    viewer.on("scenechange", (sceneId) => {
      currentRoom = sceneId;
      hideInfoToast();
      syncActiveUI();
    });
  }

  function goToRoom(roomId) {
    if (!ROOMS[roomId] || !viewer) return;
    currentRoom = roomId;
    viewer.loadScene(roomId);
    syncActiveUI();
  }

  function renderDock() {
    const dock = document.getElementById("roomDock");
    dock.innerHTML = "";
    for (const id of ROOM_ORDER) {
      const r = ROOMS[id];
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "dock-item" + (id === currentRoom ? " active" : "");
      btn.dataset.room = id;
      btn.setAttribute("role", "tab");
      btn.setAttribute("aria-selected", String(id === currentRoom));
      btn.innerHTML = `
        <img class="dock-thumb" src="${r.thumb}" alt="${r.name[lang]}" loading="eager" />
        <span class="dock-text">
          <span class="dock-num">${r.num}</span>
          <span class="dock-name">${r.name[lang]}</span>
        </span>
      `;
      btn.addEventListener("click", () => {
        stopWalkthrough();
        goToRoom(id);
      });
      dock.appendChild(btn);
    }
  }

  function syncActiveUI() {
    document.querySelectorAll(".dock-item").forEach((el) => {
      const active = el.dataset.room === currentRoom;
      el.classList.toggle("active", active);
      el.setAttribute("aria-selected", String(active));
    });
    document.querySelectorAll(".fp-room").forEach((el) => {
      el.classList.toggle("active", el.dataset.room === currentRoom);
    });
    const [cx, cy] = ROOMS[currentRoom].coords;
    document.getElementById("radarGroup").setAttribute("transform", `translate(${cx}, ${cy})`);
  }

  function updateRadarLoop() {
    if (viewer) {
      try {
        const yaw = viewer.getYaw() + (ROOMS[currentRoom].yawOffset || 0);
        document.getElementById("radarCone").setAttribute("transform", `rotate(${yaw.toFixed(1)})`);
      } catch (_) {}
    }
    requestAnimationFrame(updateRadarLoop);
  }

  function startWalkthrough() {
    stopWalkthrough();
    walkthroughIndex = ROOM_ORDER.indexOf(currentRoom);
    const banner = document.getElementById("walkthroughBanner");
    banner.classList.remove("hidden");
    const runStep = () => {
      const id = ROOM_ORDER[walkthroughIndex % ROOM_ORDER.length];
      if (id !== currentRoom) goToRoom(id);
      document.getElementById("wtStatusText").textContent = I18N[lang].wtPrefix + ROOMS[id].name[lang];
      try { viewer.startAutoRotate(-9); } catch (_) {}
      walkthroughIndex++;
    };
    runStep();
    walkthroughTimer = setInterval(runStep, 5200);
    document.querySelector("#btnWalkthrough span").textContent = I18N[lang].stopWalkthrough;
  }

  function stopWalkthrough() {
    if (walkthroughTimer) {
      clearInterval(walkthroughTimer);
      walkthroughTimer = null;
    }
    if (viewer) {
      try { viewer.stopAutoRotate(); } catch (_) {}
    }
    document.getElementById("walkthroughBanner").classList.add("hidden");
    document.querySelector("#btnWalkthrough span").textContent = I18N[lang].playWalkthrough;
  }

  function applyI18n() {
    document.documentElement.lang = lang;
    const dict = I18N[lang];
    document.getElementById("agencyBrandName").textContent = AGENCY_NAME;
    document.getElementById("langLabel").textContent = lang === "pl" ? "EN" : "PL";
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (dict[key]) el.textContent = dict[key];
    });
    document.querySelectorAll("[data-fp-label]").forEach((el) => {
      const key = el.getAttribute("data-fp-label");
      if (dict.fpLabels[key]) el.textContent = dict.fpLabels[key];
    });
    renderDock();
    syncActiveUI();
    updateEmbedInputs();
  }

  function updateEmbedInputs() {
    const cleanUrl = window.location.origin + window.location.pathname + (lang === "en" ? "?lang=en" : "");
    document.getElementById("directLinkInput").value = cleanUrl;
    document.getElementById("iframeInput").value = `<iframe src="${cleanUrl}" width="100%" height="580" style="border:0;border-radius:12px;" allowfullscreen loading="lazy" title="Spacer 360° — ${AGENCY_NAME}"></iframe>`;
  }

  function bindEvents() {
    document.getElementById("btnWalkthrough").addEventListener("click", () => {
      if (walkthroughTimer) stopWalkthrough();
      else startWalkthrough();
    });
    document.getElementById("wtStopBtn").addEventListener("click", stopWalkthrough);
    document.getElementById("infoToastClose").addEventListener("click", hideInfoToast);

    document.getElementById("btnLang").addEventListener("click", () => {
      lang = lang === "pl" ? "en" : "pl";
      applyI18n();
      initViewer();
    });

    document.getElementById("btnFullscreen").addEventListener("click", () => {
      if (!document.fullscreenElement) document.documentElement.requestFullscreen?.();
      else document.exitFullscreen?.();
    });

    // Floorplan clicks & collapse
    document.querySelectorAll(".fp-room").forEach((el) => {
      const activate = () => { stopWalkthrough(); goToRoom(el.dataset.room); };
      el.addEventListener("click", activate);
      el.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); activate(); } });
    });

    const fpPanel = document.getElementById("floorplanPanel");
    const fpBtn = document.getElementById("fpCollapseBtn");
    const setCollapsed = (c) => {
      fpPanel.classList.toggle("collapsed", c);
      fpBtn.textContent = c ? "+" : "−";
    };
    if (window.innerWidth <= 780) setCollapsed(true);
    fpBtn.addEventListener("click", () => setCollapsed(!fpPanel.classList.contains("collapsed")));

    // Modals
    document.getElementById("btnVideo").addEventListener("click", () => {
      stopWalkthrough();
      document.getElementById("videoModal").classList.remove("hidden");
    });
    document.getElementById("btnEmbed").addEventListener("click", () => {
      updateEmbedInputs();
      document.getElementById("embedModal").classList.remove("hidden");
    });
    document.querySelectorAll("[data-close-modal]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.getAttribute("data-close-modal");
        document.getElementById(id).classList.add("hidden");
        if (id === "videoModal") document.getElementById("reelVideo").pause();
      });
    });
    document.querySelectorAll(".modal-backdrop").forEach((bg) => {
      bg.addEventListener("click", (e) => {
        if (e.target === bg) {
          bg.classList.add("hidden");
          if (bg.id === "videoModal") document.getElementById("reelVideo").pause();
        }
      });
    });

    const wireCopy = (btnId, inputId) => {
      document.getElementById(btnId).addEventListener("click", async () => {
        const inp = document.getElementById(inputId);
        try { await navigator.clipboard.writeText(inp.value); } catch (_) { inp.select(); document.execCommand("copy"); }
        const btn = document.getElementById(btnId);
        btn.textContent = I18N[lang].copied;
        setTimeout(() => { btn.textContent = I18N[lang].copy; }, 1600);
      });
    };
    wireCopy("copyDirectBtn", "directLinkInput");
    wireCopy("copyIframeBtn", "iframeInput");
  }

  applyI18n();
  bindEvents();
  initViewer();
  requestAnimationFrame(updateRadarLoop);
})();
