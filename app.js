(() => {
  "use strict";

  const I18N = {
    en: {
      demoBadge: "DEMO SHOWCASE · SAMPLE PROPERTY",
      propertyTitle: "Motława Loft Residence",
      propertyMeta: "Gdańsk Śródmieście · 86 m² · 5 Rooms · 360° Interactive",
      playWalkthrough: "Play Walkthrough",
      pauseWalkthrough: "Stop Walkthrough",
      mp4Reel: "MP4 Reel",
      agencyMode: "Agency Mode",
      bookViewing: "Book Viewing",
      guidedActive: "GUIDED TOUR",
      stop: "Stop",
      floorPlan: "Floor Plan",
      fpHint: "Tap any room to jump · Live camera cone",
      whiteLabelEyebrow: "WHITE-LABEL PITCH MODE · 0 PLN SAAS",
      agencyDrawerTitle: "Agency Branding & Otodom Embed",
      agencyLabel: "Live Agency / Landlord Brand Name",
      accentLabel: "Brand Accent Theme",
      otodomLinkLabel: "Direct HTTPS Link (Otodom Editor · OLX · Airbnb · Booking)",
      embedCodeLabel: "Responsive Website <iframe> Embed Code",
      copy: "Copy",
      copyEmbed: "Copy Embed Code",
      copied: "Copied to clipboard",
      zeroSaasTitle: "100% Open-Source & Self-Hosted · 0 PLN / Month",
      zeroSaasBody: "Powered by MIT-licensed Pannellum hosted locally with zero Matterport, Kuula, or SaaS subscriptions, zero watermarks, and unlimited views on GitHub Pages or your own domain.",
      videoEyebrow: "0 PLN FFMPEG WALKTHROUGH REEL",
      videoTitle: "Social & Portal Walkthrough Video (MP4)",
      videoNote: "Rendered locally from room photos with FFmpeg — ready for YouTube (accepted by Otodom CRM API), Instagram Reels, and TikTok at 0 PLN.",
      downloadMp4: "Download MP4",
      leadEyebrow: "DEMO LEAD CAPTURE · NO REAL SUBMISSION",
      bookTitle: "Book a Private Viewing",
      leadName: "Full Name",
      leadContact: "Phone or Email",
      leadDate: "Preferred Viewing Day",
      leadNote: "Notes (optional)",
      leadSubmit: "Request Viewing (Demo)",
      leadDisclaimer: "Client-side demo form for agency pitches — no data is sent to any server.",
      leadThanksTitle: "Demo Request Captured",
      leadAnother: "Reset Demo Form",
      leadConfirmText: (name, brand) => `Thank you, ${name}. In a live deployment, this inquiry would go straight to ${brand}'s agent inbox or CRM.`,
      gyroUnavailable: "Gyroscope works on mobile phones with motion sensors",
      gyroOn: "Gyroscope enabled",
      gyroOff: "Gyroscope disabled",
      rooms: {
        living: "Living Room",
        kitchen: "Kitchen",
        bedroom: "Bedroom",
        bathroom: "Bathroom",
        balcony: "Terrace"
      },
      fpLabels: {
        living: "LIVING",
        kitchen: "KITCHEN",
        bedroom: "BEDROOM",
        bathroom: "BATHROOM",
        balcony: "TERRACE"
      },
      walkTo: (name) => `Walk to ${name}`,
      captions: {
        living: "Open-plan living room with 3.4 m ceilings, oak herringbone parquet & Motława river light",
        kitchen: "Sculptural honed travertine island, brushed brass fixtures & integrated espresso bar",
        bedroom: "Serene master suite with custom fluted oak headboard and golden Baltic morning light",
        bathroom: "Nordic spa bathroom featuring freestanding soaking tub, travertine stone & rain shower",
        balcony: "Private waterfront terrace overlooking historic Gdańsk Old Town brick roofs & Motława canal"
      },
      infoTag: "ARCHITECTURAL DETAIL",
      info: {
        living_windows: {
          title: "3.4 m Loft Ceilings & River Light",
          body: "Black-framed architectural loft windows frame direct daylight views across Gdańsk Old Town gabled brick roofs and the Motława riverfront."
        },
        living_floor: {
          title: "Natural Oak Herringbone Parquet",
          body: "Continuous brushed honey-oak herringbone flooring runs seamlessly throughout the open-plan living, dining, and bedroom suites."
        },
        kitchen_island: {
          title: "Honed Travertine Stone Island",
          body: "Monolithic travertine countertop paired with a fluted oak base, brushed brass fittings, and three bouclé breakfast barstools."
        },
        kitchen_espresso: {
          title: "Integrated Espresso & Dining Bar",
          body: "Dedicated coffee station beside a six-seat solid oak dining zone — ideal for high-yield executive rentals or family living."
        },
        bedroom_headboard: {
          title: "Custom Fluted Oak Headboard",
          body: "Wall-to-wall acoustic oak panelling with warm alabaster bedside sconces and Belgian linen bedding."
        },
        bedroom_light: {
          title: "Baltic Morning Exposure",
          body: "Quiet east-facing arched window brings soft natural light without street noise, maximising short-term rental guest ratings."
        },
        bathroom_tub: {
          title: "Freestanding Soaking Tub & Rain Shower",
          body: "Sculptural matte-white soaking tub paired with a frameless glass walk-in rain shower and brushed brass thermostatic mixers."
        },
        bathroom_stone: {
          title: "Large-Format Travertine Stone",
          body: "Floor-to-ceiling honed travertine tiles with a floating fluted oak double vanity and warm backlit LED mirror."
        },
        balcony_view: {
          title: "Motława Canal & Old Town Panorama",
          body: "Unobstructed waterfront outlook over Gdańsk's historic granaries, brick townhouses, and yacht marina."
        },
        balcony_deck: {
          title: "Teak Decking & Bistro Lounge",
          body: "Weather-treated teak terrace with glass balustrade, woven bistro seating, and terracotta coastal planters."
        }
      }
    },
    pl: {
      demoBadge: "DEMO SHOWCASE · PRZYKŁADOWA NIERUCHOMOŚĆ",
      propertyTitle: "Motława Loft Residence",
      propertyMeta: "Gdańsk Śródmieście · 86 m² · 5 Pomieszczeń · Spacer 360°",
      playWalkthrough: "Odtwórz Spacer",
      pauseWalkthrough: "Zatrzymaj Spacer",
      mp4Reel: "Wideo MP4",
      agencyMode: "Tryb Biura",
      bookViewing: "Umów Prezentację",
      guidedActive: "SPACER Z PRZEWODNIKIEM",
      stop: "Stop",
      floorPlan: "Rzut Mieszkania",
      fpHint: "Kliknij pokój, aby przejść · Radar kamery",
      whiteLabelEyebrow: "TRYB WHITE-LABEL DLA BIUR · 0 PLN SAAS",
      agencyDrawerTitle: "Branding Biura i Kod na Otodom",
      agencyLabel: "Nazwa Biura Nieruchomości / Właściciela (na żywo)",
      accentLabel: "Kolor Akcentu Marki",
      otodomLinkLabel: "Bezpośredni link HTTPS (Edytor Otodom · OLX · Airbnb · Booking)",
      embedCodeLabel: "Responsywny kod <iframe> na stronę biura",
      copy: "Kopiuj",
      copyEmbed: "Kopiuj kod <iframe>",
      copied: "Skopiowano do schowka",
      zeroSaasTitle: "100% Open-Source · Własny Hosting · 0 PLN / mies.",
      zeroSaasBody: "Oparte na otwartym silniku Pannellum (licencja MIT) bez abonamentów Matterport czy Kuula, bez znaków wodnych i bez limitu wyświetleń na GitHub Pages lub własnej domenie.",
      videoEyebrow: "WIDEO SPACER FFMPEG · 0 PLN",
      videoTitle: "Wideo Spacer do Social Media i Portali (MP4)",
      videoNote: "Wygenerowane lokalnie ze zdjęć pomieszczeń w FFmpeg — gotowe na YouTube (akceptowane przez API CRM Otodom), Instagram Reels i TikTok za 0 PLN.",
      downloadMp4: "Pobierz MP4",
      leadEyebrow: "FORMULARZ DEMO · BEZ WYSYŁKI DANYCH",
      bookTitle: "Umów Prywatną Prezentację",
      leadName: "Imię i nazwisko",
      leadContact: "Telefon lub e-mail",
      leadDate: "Preferowany dzień prezentacji",
      leadNote: "Uwagi (opcjonalnie)",
      leadSubmit: "Wyślij zgłoszenie (Demo)",
      leadDisclaimer: "Formularz demonstracyjny po stronie przeglądarki — żadne dane nie są wysyłane na serwer.",
      leadThanksTitle: "Zgłoszenie Demo Zapisane",
      leadAnother: "Wyczyść formularz",
      leadConfirmText: (name, brand) => `Dziękujemy, ${name}. W wersji produkcyjnej to zapytanie trafiłoby bezpośrednio do skrzynki lub CRM biura ${brand}.`,
      gyroUnavailable: "Żyroskop działa na telefonach z czujnikiem ruchu",
      gyroOn: "Żyroskop włączony",
      gyroOff: "Żyroskop wyłączony",
      rooms: {
        living: "Salon",
        kitchen: "Kuchnia",
        bedroom: "Sypialnia",
        bathroom: "Łazienka",
        balcony: "Taras"
      },
      fpLabels: {
        living: "SALON",
        kitchen: "KUCHNIA",
        bedroom: "SYPIALNIA",
        bathroom: "ŁAZIENKA",
        balcony: "TARAS"
      },
      walkTo: (name) => `Przejdź: ${name}`,
      captions: {
        living: "Przestronny salon o wysokości 3,4 m z dębową jodełką i widokiem na dachy Starego Miasta",
        kitchen: "Autorska wyspa z trawertynu, szczotkowany mosiądz oraz zabudowany kącik kawowy",
        bedroom: "Spokojna sypialnia główna z ryflowanym dębowym wezgłowiem w porannym świetle",
        bathroom: "Łazienka w stylu spa z wolnostojącą wanną, trawertynem i prysznicem walk-in",
        balcony: "Prywatny taras z widokiem na kanał Motławy i zabytkowe kamienice Gdańska"
      },
      infoTag: "DETAL ARCHITEKTONICZNY",
      info: {
        living_windows: {
          title: "Wysokość 3,4 m i Światło znad Motławy",
          body: "Wysokie loftowe okna w czarnych ramach zapewniają doskonałe doświetlenie i widok na ceglane dachy Gdańska."
        },
        living_floor: {
          title: "Naturalny Parkiet Dębowy w Jodełkę",
          body: "Jednolity szczotkowany parkiet dębowy łączy optycznie strefę dzienną, jadalnię oraz sypialnię."
        },
        kitchen_island: {
          title: "Wyspa Kuchenna z Trawertynu",
          body: "Monolityczny blat z naturalnego kamienia z ryflowaną dębową podstawą i armaturą ze szczotkowanego mosiądzu."
        },
        kitchen_espresso: {
          title: "Strefa Kawowa i Jadalnia dla 6 Osób",
          body: "Wygodna przestrzeń do codziennego życia oraz wysoki standard pod najem krótkoterminowy premium."
        },
        bedroom_headboard: {
          title: "Ryflowane Wezgłowie z Litego Dębu",
          body: "Zabudowa ścienna na wymiar z ciepłymi kinkietami alabastrowymi i belgijską pościelą lnianą."
        },
        bedroom_light: {
          title: "Cicha Ekspozycja Wschodnia",
          body: "Poranne słońce i pełne wyciszenie od strony dziedzińca podnoszą komfort i oceny gości."
        },
        bathroom_tub: {
          title: "Wanna Wolnostojąca i Deszczownica",
          body: "Matowa wanna wolnostojąca oraz bezramowy prysznic walk-in z termostatyczną armaturą."
        },
        bathroom_stone: {
          title: "Wielkoformatowy Trawertyn",
          body: "Naturalny kamień na ścianach i podłodze w połączeniu z podwójną dębową szafką i podświetlanym lustrem."
        },
        balcony_view: {
          title: "Panorama Motławy i Starego Miasta",
          body: "Bezpośredni widok na zabytkowe spichlerze, kamienice oraz marinę jachtową w centrum Gdańska."
        },
        balcony_deck: {
          title: "Taras z Drewna Tekowego",
          body: "Szklana balustrada, wygodne fotele bistro oraz całoroczne donice z trawami ozdobnymi."
        }
      }
    }
  };

  const ROOM_ORDER = ["living", "kitchen", "bedroom", "bathroom", "balcony"];

  const FLOORPLAN_COORDS = {
    living:   { x: 88,  y: 86 },
    kitchen:  { x: 214, y: 94 },
    bedroom:  { x: 88,  y: 159 },
    bathroom: { x: 214, y: 159 },
    balcony:  { x: 140, y: 35 }
  };

  const SCENE_HOTSPOTS = {
    living: {
      pano: "./assets/pano-living.jpg",
      yaw: 0,
      pitch: -2,
      hfov: 105,
      walk: [
        { pitch: -4, yaw: 58, target: "kitchen" },
        { pitch: -2, yaw: -20, target: "balcony" },
        { pitch: -5, yaw: 138, target: "bedroom" }
      ],
      info: [
        { pitch: 12, yaw: 8, id: "living_windows" },
        { pitch: -22, yaw: -65, id: "living_floor" }
      ]
    },
    kitchen: {
      pano: "./assets/pano-kitchen.jpg",
      yaw: -10,
      pitch: -3,
      hfov: 105,
      walk: [
        { pitch: -4, yaw: -118, target: "living" },
        { pitch: -2, yaw: -52, target: "balcony" }
      ],
      info: [
        { pitch: -10, yaw: 4, id: "kitchen_island" },
        { pitch: 4, yaw: 62, id: "kitchen_espresso" }
      ]
    },
    bedroom: {
      pano: "./assets/pano-bedroom.jpg",
      yaw: 5,
      pitch: -3,
      hfov: 105,
      walk: [
        { pitch: -5, yaw: -128, target: "living" },
        { pitch: -5, yaw: 54, target: "bathroom" }
      ],
      info: [
        { pitch: 2, yaw: -8, id: "bedroom_headboard" },
        { pitch: 10, yaw: -62, id: "bedroom_light" }
      ]
    },
    bathroom: {
      pano: "./assets/pano-bathroom.jpg",
      yaw: 0,
      pitch: -4,
      hfov: 105,
      walk: [
        { pitch: -5, yaw: -135, target: "bedroom" }
      ],
      info: [
        { pitch: -8, yaw: -12, id: "bathroom_tub" },
        { pitch: 6, yaw: 55, id: "bathroom_stone" }
      ]
    },
    balcony: {
      pano: "./assets/pano-balcony.jpg",
      yaw: 0,
      pitch: -2,
      hfov: 108,
      walk: [
        { pitch: -5, yaw: 165, target: "living" },
        { pitch: -5, yaw: 112, target: "kitchen" }
      ],
      info: [
        { pitch: 6, yaw: 0, id: "balcony_view" },
        { pitch: -22, yaw: 42, id: "balcony_deck" }
      ]
    }
  };

  // State
  const params = new URLSearchParams(window.location.search);
  let currentLang = params.get("lang") === "pl" ? "pl" : "en";
  let currentAgency = (params.get("agency") || "GDAŃSK 360° STUDIO").trim();
  let currentRoom = "living";
  let autoRotateOn = false;
  let gyroOn = false;
  let walkthroughActive = false;
  let walkthroughTimer = null;
  let viewer = null;

  const $ = (id) => document.getElementById(id);

  function showToast(msg) {
    const el = $("toast");
    el.textContent = msg;
    el.classList.remove("hidden");
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => el.classList.add("hidden"), 2400);
  }

  function createWalkHotspot(hotSpotDiv, args) {
    hotSpotDiv.classList.add("hs-walk");
    hotSpotDiv.dataset.targetRoom = args.target;
    hotSpotDiv.innerHTML =
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="M13 6l6 6-6 6"/></svg>' +
      '<span class="hs-tooltip"></span>';
    updateWalkHotspotLabel(hotSpotDiv, args.target);
  }

  function onWalkHotspotClick(_e, args) {
    stopWalkthrough();
    goToRoom(args.target);
  }

  function updateWalkHotspotLabel(el, targetRoom) {
    const tip = el.querySelector(".hs-tooltip");
    if (!tip) return;
    const t = I18N[currentLang];
    tip.textContent = t.walkTo(t.rooms[targetRoom]);
  }

  function createInfoHotspot(hotSpotDiv, args) {
    hotSpotDiv.classList.add("hs-info");
    hotSpotDiv.dataset.infoId = args.id;
    hotSpotDiv.innerHTML = "<span>i</span>";
  }

  function onInfoHotspotClick(_e, args) {
    openInfoPopover(args.id);
  }

  function openInfoPopover(infoId) {
    const t = I18N[currentLang];
    const item = t.info[infoId];
    if (!item) return;
    $("infoTag").textContent = t.infoTag;
    $("infoTitle").textContent = item.title;
    $("infoBody").textContent = item.body;
    $("infoPopover").classList.remove("hidden");
  }

  function closeInfoPopover() {
    $("infoPopover").classList.add("hidden");
  }

  function buildPannellumConfig() {
    const scenes = {};
    for (const roomId of ROOM_ORDER) {
      const s = SCENE_HOTSPOTS[roomId];
      const hotSpots = [];
      for (const w of s.walk) {
        hotSpots.push({
          pitch: w.pitch,
          yaw: w.yaw,
          type: "custom",
          cssClass: "hs-walk",
          createTooltipFunc: createWalkHotspot,
          createTooltipArgs: { target: w.target },
          clickHandlerFunc: onWalkHotspotClick,
          clickHandlerArgs: { target: w.target }
        });
      }
      for (const inf of s.info) {
        hotSpots.push({
          pitch: inf.pitch,
          yaw: inf.yaw,
          type: "custom",
          cssClass: "hs-info",
          createTooltipFunc: createInfoHotspot,
          createTooltipArgs: { id: inf.id },
          clickHandlerFunc: onInfoHotspotClick,
          clickHandlerArgs: { id: inf.id }
        });
      }
      scenes[roomId] = {
        type: "equirectangular",
        panorama: s.pano,
        yaw: s.yaw,
        pitch: s.pitch,
        hfov: s.hfov,
        minHfov: 55,
        maxHfov: 120,
        hotSpots
      };
    }
    return {
      default: {
        firstScene: "living",
        sceneFadeDuration: 900,
        autoLoad: true,
        showControls: false,
        compass: false,
        mouseZoom: true,
        draggable: true,
        friction: 0.14
      },
      scenes
    };
  }

  function initViewer() {
    viewer = pannellum.viewer("panorama", buildPannellumConfig());
    viewer.on("scenechange", (sceneId) => {
      currentRoom = sceneId;
      syncRoomUI(sceneId);
      closeInfoPopover();
      if (autoRotateOn && !walkthroughActive) {
        viewer.startAutoRotate(-6);
      }
    });
    viewer.on("load", () => {
      syncAllHotspotTooltips();
      syncRoomUI(currentRoom);
    });

    // Live floorplan viewing-cone radar loop (20fps)
    setInterval(() => {
      if (!viewer) return;
      try {
        const yaw = viewer.getYaw();
        const cone = $("radarCone");
        if (cone) {
          cone.setAttribute("transform", `rotate(${yaw.toFixed(1)})`);
        }
      } catch (_) {}
    }, 50);
  }

  function goToRoom(roomId) {
    if (!viewer || !SCENE_HOTSPOTS[roomId]) return;
    if (roomId === currentRoom) return;
    currentRoom = roomId;
    syncRoomUI(roomId);
    viewer.loadScene(roomId);
  }

  function syncRoomUI(roomId) {
    document.querySelectorAll(".room-pill").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.room === roomId);
    });
    document.querySelectorAll(".fp-room").forEach((g) => {
      g.classList.toggle("active", g.dataset.room === roomId);
    });
    const pt = FLOORPLAN_COORDS[roomId];
    const radar = $("radarGroup");
    if (pt && radar) {
      radar.setAttribute("transform", `translate(${pt.x}, ${pt.y})`);
    }
    if (walkthroughActive) {
      updateWalkthroughBanner();
    }
  }

  function syncAllHotspotTooltips() {
    document.querySelectorAll(".hs-walk").forEach((el) => {
      if (el.dataset.targetRoom) {
        updateWalkHotspotLabel(el, el.dataset.targetRoom);
      }
    });
  }

  // Guided Auto-Walkthrough Mode
  function updateWalkthroughBanner() {
    const idx = ROOM_ORDER.indexOf(currentRoom);
    const t = I18N[currentLang];
    $("wtStepCount").textContent = `${idx + 1} / ${ROOM_ORDER.length}`;
    $("wtCaption").textContent = t.captions[currentRoom] || "";
  }

  function startWalkthrough() {
    if (!viewer) return;
    walkthroughActive = true;
    $("btnWalkthrough").classList.add("active-wt");
    $("btnWalkthrough").querySelector("span").textContent = I18N[currentLang].pauseWalkthrough;
    $("walkthroughBanner").classList.remove("hidden");
    updateWalkthroughBanner();
    viewer.startAutoRotate(-10);

    clearInterval(walkthroughTimer);
    walkthroughTimer = setInterval(() => {
      if (!walkthroughActive) return;
      const idx = ROOM_ORDER.indexOf(currentRoom);
      const nextRoom = ROOM_ORDER[(idx + 1) % ROOM_ORDER.length];
      goToRoom(nextRoom);
      setTimeout(() => {
        if (walkthroughActive && viewer) viewer.startAutoRotate(-10);
      }, 950);
    }, 6500);
  }

  function stopWalkthrough() {
    if (!walkthroughActive) return;
    walkthroughActive = false;
    clearInterval(walkthroughTimer);
    walkthroughTimer = null;
    $("btnWalkthrough").classList.remove("active-wt");
    $("btnWalkthrough").querySelector("span").textContent = I18N[currentLang].playWalkthrough;
    $("walkthroughBanner").classList.add("hidden");
    if (viewer && !autoRotateOn) {
      viewer.stopAutoRotate();
    }
  }

  // Language & White-Label Sync
  function applyLanguage(lang) {
    currentLang = lang === "pl" ? "pl" : "en";
    document.documentElement.lang = currentLang;
    const t = I18N[currentLang];

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.dataset.i18n;
      if (typeof t[key] === "string") {
        el.textContent = t[key];
      }
    });

    if (walkthroughActive) {
      $("btnWalkthrough").querySelector("span").textContent = t.pauseWalkthrough;
      updateWalkthroughBanner();
    }

    document.querySelectorAll("[data-room-label]").forEach((el) => {
      const r = el.dataset.roomLabel;
      if (t.rooms[r]) el.textContent = t.rooms[r];
    });

    document.querySelectorAll("[data-fp-label]").forEach((el) => {
      const r = el.dataset.fpLabel;
      if (t.fpLabels[r]) el.textContent = t.fpLabels[r];
    });

    $("langEn").classList.toggle("active", currentLang === "en");
    $("langPl").classList.toggle("active", currentLang === "pl");

    syncAllHotspotTooltips();
    updateShareLinks();
    updateUrlParams();
  }

  function setAgencyName(name) {
    currentAgency = (name || "GDAŃSK 360° STUDIO").trim();
    $("agencyBrandName").textContent = currentAgency;
    if ($("agencyNameInput").value !== currentAgency) {
      $("agencyNameInput").value = currentAgency;
    }
    updateShareLinks();
    updateUrlParams();
  }

  function buildShareUrl() {
    const base = window.location.origin + window.location.pathname;
    const p = new URLSearchParams();
    if (currentLang === "pl") p.set("lang", "pl");
    if (currentAgency && currentAgency !== "GDAŃSK 360° STUDIO") {
      p.set("agency", currentAgency);
    }
    const qs = p.toString();
    return qs ? `${base}?${qs}` : base;
  }

  function updateShareLinks() {
    const url = buildShareUrl();
    $("directLinkInput").value = url;
    $("embedCodeInput").value = `<iframe src="${url}" width="100%" height="600" style="border:0;border-radius:12px;" allowfullscreen loading="lazy" title="360 Virtual Tour — Motlawa Loft Residence"></iframe>`;
  }

  function updateUrlParams() {
    try {
      const p = new URLSearchParams();
      if (currentLang === "pl") p.set("lang", "pl");
      if (currentAgency && currentAgency !== "GDAŃSK 360° STUDIO") {
        p.set("agency", currentAgency);
      }
      const qs = p.toString();
      const next = qs ? `${window.location.pathname}?${qs}` : window.location.pathname;
      window.history.replaceState({}, "", next);
    } catch (_) {}
  }

  function copyText(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(() => showToast(I18N[currentLang].copied));
    } else {
      const ta = document.createElement("textarea");
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
      showToast(I18N[currentLang].copied);
    }
  }

  // Event Binding
  function bindEvents() {
    // Room dock & floorplan clicks
    document.querySelectorAll(".room-pill").forEach((btn) => {
      btn.addEventListener("click", () => {
        stopWalkthrough();
        goToRoom(btn.dataset.room);
      });
    });

    document.querySelectorAll(".fp-room").forEach((g) => {
      g.addEventListener("click", () => {
        stopWalkthrough();
        goToRoom(g.dataset.room);
      });
      g.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          stopWalkthrough();
          goToRoom(g.dataset.room);
        }
      });
    });

    // Floorplan collapse & mobile toggle
    $("fpCollapseBtn").addEventListener("click", () => {
      const panel = $("floorplanPanel");
      if (window.innerWidth <= 900) {
        panel.classList.remove("mobile-open");
        $("ctrlFloorplan").classList.remove("active");
      } else {
        panel.classList.toggle("collapsed");
        $("fpCollapseBtn").innerHTML = panel.classList.contains("collapsed") ? "+" : "&minus;";
      }
    });

    $("ctrlFloorplan").addEventListener("click", () => {
      const panel = $("floorplanPanel");
      const open = panel.classList.toggle("mobile-open");
      $("ctrlFloorplan").classList.toggle("active", open);
    });

    // Walkthrough
    $("btnWalkthrough").addEventListener("click", () => {
      if (walkthroughActive) stopWalkthrough();
      else startWalkthrough();
    });
    $("wtStopBtn").addEventListener("click", stopWalkthrough);

    // Camera controls
    $("ctrlZoomIn").addEventListener("click", () => {
      if (viewer) viewer.setHfov(Math.max(55, viewer.getHfov() - 12));
    });
    $("ctrlZoomOut").addEventListener("click", () => {
      if (viewer) viewer.setHfov(Math.min(120, viewer.getHfov() + 12));
    });
    $("ctrlAutoRotate").addEventListener("click", () => {
      stopWalkthrough();
      autoRotateOn = !autoRotateOn;
      $("ctrlAutoRotate").classList.toggle("active", autoRotateOn);
      if (viewer) {
        if (autoRotateOn) viewer.startAutoRotate(-6);
        else viewer.stopAutoRotate();
      }
    });
    $("ctrlGyro").addEventListener("click", () => {
      if (!viewer) return;
      if (typeof DeviceOrientationEvent === "undefined" || !("ontouchstart" in window)) {
        showToast(I18N[currentLang].gyroUnavailable);
        return;
      }
      gyroOn = !gyroOn;
      $("ctrlGyro").classList.toggle("active", gyroOn);
      if (gyroOn) {
        viewer.startOrientation();
        showToast(I18N[currentLang].gyroOn);
      } else {
        viewer.stopOrientation();
        showToast(I18N[currentLang].gyroOff);
      }
    });
    $("ctrlFullscreen").addEventListener("click", () => {
      if (!document.fullscreenElement) {
        document.documentElement.requestFullscreen?.().catch(() => {});
      } else {
        document.exitFullscreen?.().catch(() => {});
      }
    });

    // Language toggle
    $("langEn").addEventListener("click", () => applyLanguage("en"));
    $("langPl").addEventListener("click", () => applyLanguage("pl"));

    // Modals & drawers
    $("btnAgency").addEventListener("click", () => {
      updateShareLinks();
      $("agencyDrawer").classList.remove("hidden");
    });
    $("btnVideo").addEventListener("click", () => {
      $("videoModal").classList.remove("hidden");
    });
    $("btnBook").addEventListener("click", () => {
      $("bookModal").classList.remove("hidden");
    });

    document.querySelectorAll("[data-close]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const target = $(btn.dataset.close);
        if (target) target.classList.add("hidden");
        if (btn.dataset.close === "videoModal") {
          $("walkthroughVideo").pause();
        }
      });
    });

    document.querySelectorAll(".modal-backdrop").forEach((bd) => {
      bd.addEventListener("click", (e) => {
        if (e.target === bd) {
          bd.classList.add("hidden");
          if (bd.id === "videoModal") $("walkthroughVideo").pause();
        }
      });
    });

    $("infoClose").addEventListener("click", closeInfoPopover);

    // Agency live white-label controls
    $("agencyNameInput").addEventListener("input", (e) => {
      setAgencyName(e.target.value);
    });
    document.querySelectorAll(".chip[data-preset]").forEach((chip) => {
      chip.addEventListener("click", () => {
        setAgencyName(chip.dataset.preset);
      });
    });
    document.querySelectorAll(".theme-swatch").forEach((sw) => {
      sw.addEventListener("click", () => {
        document.querySelectorAll(".theme-swatch").forEach((x) => x.classList.remove("active"));
        sw.classList.add("active");
        document.documentElement.dataset.theme = sw.dataset.theme;
      });
    });

    $("copyDirectLink").addEventListener("click", () => copyText($("directLinkInput").value));
    $("copyEmbedCode").addEventListener("click", () => copyText($("embedCodeInput").value));

    // Lead form demo
    $("leadForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const name = $("leadName").value.trim() || "Guest";
      $("leadSuccessMsg").textContent = I18N[currentLang].leadConfirmText(name, currentAgency);
      $("leadForm").classList.add("hidden");
      $("leadSuccess").classList.remove("hidden");
    });
    $("leadReset").addEventListener("click", () => {
      $("leadForm").reset();
      $("leadSuccess").classList.add("hidden");
      $("leadForm").classList.remove("hidden");
    });

    // Escape closes modals/popovers
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        closeInfoPopover();
        $("agencyDrawer").classList.add("hidden");
        $("videoModal").classList.add("hidden");
        $("walkthroughVideo").pause();
        $("bookModal").classList.add("hidden");
      }
    });
  }

  // Boot
  document.addEventListener("DOMContentLoaded", () => {
    $("agencyBrandName").textContent = currentAgency;
    $("agencyNameInput").value = currentAgency;
    initViewer();
    bindEvents();
    applyLanguage(currentLang);
  });
})();
