(function () {
  "use strict";

  const config = window.SITE_CONFIG;
  if (!config) return;

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const hasFinePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  const ICONS = {
    whatsapp:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.5 11.7a8.5 8.5 0 0 1-12.6 7.5L3.5 20.5l1.3-4.2A8.5 8.5 0 1 1 20.5 11.7Z"/><path d="M9.4 8.7c-.2-.5-.4-.5-.7-.5h-.5c-.2 0-.6.1-.9.5-.3.4-1.1 1.1-1.1 2.7s1.1 3.1 1.3 3.3c.2.2 2.2 3.4 5.4 4.6 2.6 1 3.2.8 3.7.7.6-.1 1.8-.7 2-1.4.3-.7.3-1.3.2-1.4-.1-.1-.3-.2-.7-.4s-1.8-.9-2.1-1c-.3-.1-.5-.1-.7.2s-.8 1-.9 1.2c-.2.2-.3.2-.7 0-.3-.2-1.3-.5-2.5-1.5-.9-.8-1.5-1.8-1.7-2.1-.2-.3 0-.5.2-.7l.4-.5c.1-.2.2-.3.3-.5.1-.2 0-.4 0-.5l-.8-2.1Z" fill="currentColor" stroke="none"/></svg>',
    pin:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 21s-6.5-5.6-6.5-10.5a6.5 6.5 0 1 1 13 0C18.5 15.4 12 21 12 21Z"/><circle cx="12" cy="10.5" r="2.2"/></svg>',
    star:
      '<svg viewBox="0 0 20 20" fill="currentColor" aria-hidden="true"><path d="m10 1.8 2.45 4.96 5.47.8-3.96 3.86.93 5.45L10 14.3l-4.89 2.57.93-5.45L2.08 7.56l5.47-.8L10 1.8Z"/></svg>',
    wifi:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2.5 8.8a14 14 0 0 1 19 0"/><path d="M6 12.6a9 9 0 0 1 12 0"/><path d="M9.5 16.4a4 4 0 0 1 5 0"/><circle cx="12" cy="19.5" r="0.8" fill="currentColor" stroke="none"/></svg>',
    breakfast:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 10h13v5a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5v-5Z"/><path d="M17 11h1.5a2.5 2.5 0 0 1 0 5H17"/><path d="M8 6.5c0-1 .8-1.5.8-2.5M12 6.5c0-1 .8-1.5.8-2.5"/></svg>',
    parking:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="4" width="16" height="16" rx="3"/><path d="M10 16V8h3a2.5 2.5 0 0 1 0 5h-3"/></svg>',
    water:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3.5c3.5 4.4 6 7.8 6 10.8a6 6 0 1 1-12 0c0-3 2.5-6.4 6-10.8Z"/><path d="M9.5 14.8a3 3 0 0 0 3 2.5"/></svg>',
    power:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M13 2.5 5.5 13h6l-1 8.5L18.5 11h-6l.5-8.5Z"/></svg>',
    transfer:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4.5 16V12l2.1-5.2A1.5 1.5 0 0 1 8 6h8a1.5 1.5 0 0 1 1.4.8L19.5 12v4"/><path d="M3 16h18M6.5 16v2.2M17.5 16v2.2"/><circle cx="7.5" cy="13" r="0.8" fill="currentColor" stroke="none"/><circle cx="16.5" cy="13" r="0.8" fill="currentColor" stroke="none"/></svg>',
    laundry:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="3" width="16" height="18" rx="2"/><circle cx="12" cy="13.5" r="4.2"/><path d="M8 6.5h2M14 6.5h2"/></svg>',
    courtyard:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 20v-7"/><path d="M12 13c0-4 3-7 7-7 0 4-3 7-7 7Z"/><path d="M12 15c0-3.2-2.6-5.8-6-5.8 0 3.2 2.6 5.8 6 5.8Z"/><path d="M6 20h12"/></svg>'
  };

  function buildWhatsappUrl(message) {
    const cleanPhone = String(config.whatsappNumber || "").replace(/\D/g, "");
    const text = message || config.defaultWhatsappMessage || "Hello, I would like to check room availability.";
    return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(text)}`;
  }

  function escapeHtml(value) {
    return String(value ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function hydrateIcons() {
    document.querySelectorAll(".wa-icon").forEach((el) => {
      el.innerHTML = ICONS.whatsapp;
    });
    document.querySelectorAll(".pin-icon").forEach((el) => {
      el.innerHTML = ICONS.pin;
    });
  }

  function hydrateStaticContent() {
    document.querySelectorAll("[data-bind]").forEach((el) => {
      const key = el.dataset.bind;
      if (key && config[key]) {
        el.textContent = config[key];
      }
    });

    const hoursLabel = `Check-in ${config.checkInTime} · Check-out ${config.checkOutTime}`;

    document.getElementById("hero-eyebrow").textContent = config.locationEyebrow;
    document.getElementById("hero-title").textContent = config.heroHeadline;
    document.getElementById("hero-subtitle").textContent = config.heroSubtitle;

    const heroImg = document.getElementById("hero-image");
    heroImg.src = config.heroImage.src;
    heroImg.alt = config.heroImage.alt;

    const defaultWaUrl = buildWhatsappUrl(config.defaultWhatsappMessage);
    [
      "header-whatsapp-btn",
      "drawer-whatsapp-btn",
      "hero-whatsapp-btn",
      "floating-whatsapp",
      "footer-whatsapp",
      "rules-whatsapp-btn"
    ].forEach((id) => {
      const node = document.getElementById(id);
      if (node) node.href = defaultWaUrl;
    });

    const livePinBtn = document.getElementById("location-whatsapp-btn");
    if (livePinBtn) {
      livePinBtn.href = buildWhatsappUrl(
        `Hello, could you please share the live Google Maps pin for ${config.brandName}?`
      );
    }

    document.getElementById("drawer-hours").textContent = hoursLabel;
    document.getElementById("footer-hours").textContent = hoursLabel;
    document.getElementById("footer-address").textContent = config.addressFull;
    document.getElementById("footer-location-label").textContent = config.addressShort;
    document.getElementById("footer-location-link").href = config.googleMapsLink;
    document.getElementById("footer-instagram").href = config.socialLinks.instagram;
    document.getElementById("footer-facebook").href = config.socialLinks.facebook;
    document.getElementById("footer-copy").textContent =
      `© ${new Date().getFullYear()} ${config.brandName}. All rights reserved.`;

    document.getElementById("location-address").textContent = config.addressFull;
    document.getElementById("location-landmark").textContent = config.landmark;
    document.getElementById("location-checkin").textContent = config.checkInTime;
    document.getElementById("location-checkout").textContent = config.checkOutTime;
    document.getElementById("directions-btn").href = config.googleMapsLink;
    document.getElementById("google-reviews-link").href = config.googleReviewsLink;

    const mapIframe = document.getElementById("google-map-iframe");
    mapIframe.src = config.googleMapsEmbedUrl;
    mapIframe.title = `Google Map showing ${config.brandName} in ${config.addressShort}`;

    const phoneHref = config.telHref || `tel:${config.displayPhone.replace(/[^\d+]/g, "")}`;
    ["location-phone", "footer-phone"].forEach((id) => {
      const link = document.getElementById(id);
      link.href = phoneHref;
      link.textContent = config.displayPhone;
    });

    ["location-email", "footer-email"].forEach((id) => {
      const link = document.getElementById(id);
      link.href = `mailto:${config.email}`;
      link.textContent = config.email;
    });

    const jsonLd = document.getElementById("hotel-jsonld");
    if (jsonLd) {
      jsonLd.textContent = JSON.stringify({
        "@context": "https://schema.org",
        "@type": "Hotel",
        name: config.brandName,
        description: config.tagline,
        url: config.siteUrl,
        telephone: `+${String(config.whatsappNumber).replace(/\D/g, "")}`,
        email: config.email,
        checkinTime: "14:00",
        checkoutTime: "11:00",
        address: {
          "@type": "PostalAddress",
          streetAddress: config.addressFull
        },
        geo: config.geo
          ? {
              "@type": "GeoCoordinates",
              latitude: config.geo.latitude,
              longitude: config.geo.longitude
            }
          : undefined,
        sameAs: [config.socialLinks.instagram, config.socialLinks.facebook].filter(Boolean)
      });
    }
  }

  function renderStory() {
    const { story } = config;
    document.getElementById("story-eyebrow").textContent = story.eyebrow;
    document.getElementById("story-heading").textContent = story.heading;

    const primaryImg = document.getElementById("story-primary-img");
    primaryImg.src = story.primaryImage.src;
    primaryImg.alt = story.primaryImage.alt;

    const secondaryImg = document.getElementById("story-secondary-img");
    secondaryImg.src = story.secondaryImage.src;
    secondaryImg.alt = story.secondaryImage.alt;

    document.getElementById("story-paragraphs").innerHTML = story.paragraphs
      .map((text) => `<p>${escapeHtml(text)}</p>`)
      .join("");

    document.getElementById("story-facts").innerHTML = story.facts
      .map(
        (fact) => `
        <div>
          <dt>${escapeHtml(fact.label)}</dt>
          <dd>${escapeHtml(fact.value)}</dd>
        </div>`
      )
      .join("");
  }

  function renderAvailabilityDropdown() {
    const roomSelect = document.getElementById("room-preference");
    config.rooms.forEach((room) => {
      const option = document.createElement("option");
      option.value = room.name;
      option.textContent = room.name;
      roomSelect.appendChild(option);
    });
  }

  function renderRooms() {
    const grid = document.getElementById("rooms-grid");
    grid.innerHTML = config.rooms
      .map((room, index) => {
        const roomMessage = `Hello, I would like to inquire about the ${room.name} (${room.priceLabel}) at ${config.brandName}. Please share availability.`;
        const waUrl = buildWhatsappUrl(roomMessage);
        const highlightsHtml = room.highlights
          .map((item) => `<li>${escapeHtml(item)}</li>`)
          .join("");

        return `
          <div class="room-card-stage reveal-card" data-delay="${index * 80}">
            <article class="room-card" data-tilt-card>
              <div class="room-card-glare" aria-hidden="true"></div>
              <button
                class="room-media-btn"
                type="button"
                data-open-room="${escapeHtml(room.id)}"
                aria-label="View photos and details for ${escapeHtml(room.name)}"
              >
                <div class="room-media-inner">
                  <img
                    src="${escapeHtml(room.coverImage)}"
                    alt="${escapeHtml(room.coverAlt)}"
                    loading="lazy"
                    decoding="async"
                  >
                </div>
                <span class="room-media-badge">View Photos</span>
              </button>

              <div class="room-body">
                <div class="room-meta">
                  <span>${escapeHtml(room.guests)}</span>
                  <span>${escapeHtml(room.bedType)}</span>
                  <span>${escapeHtml(room.size)}</span>
                </div>
                <h3 class="room-title">${escapeHtml(room.name)}</h3>
                <p class="room-summary">${escapeHtml(room.summary)}</p>
                <ul class="room-highlights">${highlightsHtml}</ul>

                <div class="room-footer">
                  <div class="room-price-line">
                    <span class="room-price">${escapeHtml(room.priceLabel)}</span>
                    <span class="room-tariff-note">${escapeHtml(room.tariffNote)}</span>
                  </div>
                  <div class="room-actions">
                    <a
                      class="btn btn-whatsapp room-book-btn"
                      href="${waUrl}"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <span class="wa-icon" aria-hidden="true"></span>
                      <span>Book This Room</span>
                    </a>
                    <button
                      class="room-details-btn"
                      type="button"
                      data-open-room="${escapeHtml(room.id)}"
                    >
                      Details
                    </button>
                  </div>
                </div>
              </div>
            </article>
          </div>
        `;
      })
      .join("");
  }

  function renderAmenities() {
    const grid = document.getElementById("amenities-grid");
    grid.innerHTML = config.amenities
      .map(
        (item, index) => `
        <article class="amenity-item reveal-card" data-delay="${(index % 4) * 70}">
          <div class="amenity-icon">${ICONS[item.icon] || ICONS.courtyard}</div>
          <h3 class="amenity-title">${escapeHtml(item.label)}</h3>
          <p class="amenity-note">${escapeHtml(item.note)}</p>
        </article>`
      )
      .join("");

    const nearbyList = document.getElementById("nearby-list");
    nearbyList.innerHTML = config.nearbyPlaces
      .map(
        (place) => `
        <li>
          <span class="nearby-name">${escapeHtml(place.place)}</span>
          <span class="nearby-meta">${escapeHtml(place.distance)} · ${escapeHtml(place.time)}</span>
        </li>`
      )
      .join("");
  }

  function renderReviews() {
    const grid = document.getElementById("reviews-grid");
    grid.innerHTML = config.reviews
      .map((review, index) => {
        const stars = new Array(Math.max(1, Math.min(5, review.rating || 5)))
          .fill(ICONS.star)
          .join("");
        return `
          <figure class="review-card reveal-card" data-delay="${index * 80}">
            <div>
              <div class="review-stars" aria-label="${review.rating} out of 5 stars">${stars}</div>
              <blockquote class="review-quote">“${escapeHtml(review.quote)}”</blockquote>
            </div>
            <figcaption class="review-footer">
              <div class="review-author">${escapeHtml(review.author)}</div>
              <div class="review-meta">${escapeHtml(review.meta)}</div>
            </figcaption>
          </figure>
        `;
      })
      .join("");
  }

  function renderRules() {
    document.getElementById("rules-list").innerHTML = config.houseRules
      .map((rule) => `<li>${escapeHtml(rule)}</li>`)
      .join("");
  }

  function initHeader() {
    const header = document.getElementById("site-header");
    const update = () => {
      header.classList.toggle("is-scrolled", window.scrollY > 60);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
  }

  function initMobileDrawer() {
    const toggle = document.getElementById("menu-toggle");
    const closeBtn = document.getElementById("drawer-close");
    const drawer = document.getElementById("mobile-drawer");
    const backdrop = document.getElementById("drawer-backdrop");
    let lastFocused = null;

    function openDrawer() {
      lastFocused = document.activeElement;
      backdrop.hidden = false;
      requestAnimationFrame(() => {
        backdrop.classList.add("is-open");
        drawer.classList.add("is-open");
        closeBtn.focus();
      });
      drawer.setAttribute("aria-hidden", "false");
      toggle.setAttribute("aria-expanded", "true");
      document.body.classList.add("drawer-open");
    }

    function closeDrawer() {
      backdrop.classList.remove("is-open");
      drawer.classList.remove("is-open");
      drawer.setAttribute("aria-hidden", "true");
      toggle.setAttribute("aria-expanded", "false");
      document.body.classList.remove("drawer-open");
      window.setTimeout(() => {
        backdrop.hidden = true;
      }, 320);
      if (lastFocused && typeof lastFocused.focus === "function") {
        lastFocused.focus();
      }
    }

    toggle.addEventListener("click", openDrawer);
    closeBtn.addEventListener("click", closeDrawer);
    backdrop.addEventListener("click", closeDrawer);
    drawer.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", closeDrawer);
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && drawer.classList.contains("is-open")) {
        closeDrawer();
      }
    });
  }

  function toIsoDate(date) {
    const offset = date.getTimezoneOffset();
    const local = new Date(date.getTime() - offset * 60000);
    return local.toISOString().split("T")[0];
  }

  function formatReadableDate(isoString) {
    if (!isoString) return "";
    const parts = isoString.split("-").map(Number);
    const date = new Date(parts[0], parts[1] - 1, parts[2]);
    return date.toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric"
    });
  }

  function initAvailabilityForm() {
    const form = document.getElementById("availability-form");
    const checkinInput = document.getElementById("checkin-date");
    const checkoutInput = document.getElementById("checkout-date");
    const guestsSelect = document.getElementById("guest-count");
    const roomSelect = document.getElementById("room-preference");
    const feedback = document.getElementById("availability-feedback");

    const today = new Date();
    const defaultIn = new Date(today);
    defaultIn.setDate(today.getDate() + 1);
    const defaultOut = new Date(today);
    defaultOut.setDate(today.getDate() + 3);

    checkinInput.min = toIsoDate(today);
    checkinInput.value = toIsoDate(defaultIn);
    checkoutInput.min = toIsoDate(defaultIn);
    checkoutInput.value = toIsoDate(defaultOut);

    checkinInput.addEventListener("change", () => {
      if (!checkinInput.value) return;
      const inParts = checkinInput.value.split("-").map(Number);
      const nextDay = new Date(inParts[0], inParts[1] - 1, inParts[2] + 1);
      checkoutInput.min = toIsoDate(nextDay);
      if (checkoutInput.value <= checkinInput.value) {
        checkoutInput.value = toIsoDate(nextDay);
      }
      feedback.textContent = "";
    });

    form.addEventListener("submit", (event) => {
      event.preventDefault();
      feedback.textContent = "";

      if (!checkinInput.value || !checkoutInput.value) {
        feedback.textContent = "Please choose both check-in and check-out dates.";
        return;
      }

      if (checkoutInput.value <= checkinInput.value) {
        feedback.textContent = "Check-out date must be after check-in date.";
        checkoutInput.focus();
        return;
      }

      const checkInText = formatReadableDate(checkinInput.value);
      const checkOutText = formatReadableDate(checkoutInput.value);
      const guests = guestsSelect.value;
      const room = roomSelect.value;

      const message =
        `Hello ${config.brandName},\n` +
        `I would like to check availability:\n` +
        `Check-in: ${checkInText}\n` +
        `Check-out: ${checkOutText}\n` +
        `Guests: ${guests}\n` +
        `Room Preference: ${room}\n` +
        `Please share the best direct tariff.`;

      const url = buildWhatsappUrl(message);
      window.open(url, "_blank", "noopener,noreferrer");
    });
  }

  function initModals() {
    const roomModal = document.getElementById("room-modal");
    const roomContent = document.getElementById("room-modal-content");
    const rulesModal = document.getElementById("rules-modal");
    let lastTrigger = null;

    function openModal(modal, trigger) {
      lastTrigger = trigger || document.activeElement;
      modal.hidden = false;
      document.body.classList.add("modal-open");
      const closeBtn = modal.querySelector(".modal-close");
      if (closeBtn) closeBtn.focus();
    }

    function closeModal(modal) {
      modal.hidden = true;
      if (roomModal.hidden && rulesModal.hidden) {
        document.body.classList.remove("modal-open");
      }
      if (lastTrigger && typeof lastTrigger.focus === "function") {
        lastTrigger.focus();
      }
    }

    function renderRoomModal(roomId) {
      const room = config.rooms.find((r) => r.id === roomId);
      if (!room) return;

      const images = room.galleryImages && room.galleryImages.length
        ? room.galleryImages
        : [{ src: room.coverImage, alt: room.coverAlt }];

      const waUrl = buildWhatsappUrl(
        `Hello, I would like to book the ${room.name} (${room.priceLabel}) at ${config.brandName}.`
      );

      roomContent.innerHTML = `
        <div class="room-modal-grid">
          <div>
            <div class="room-modal-main-img">
              <img id="room-modal-active-img" src="${escapeHtml(images[0].src)}" alt="${escapeHtml(images[0].alt)}">
            </div>
            <div class="room-modal-thumbs">
              ${images
                .map(
                  (img, idx) => `
                  <button
                    class="room-thumb-btn ${idx === 0 ? "is-active" : ""}"
                    type="button"
                    data-room-thumb="${escapeHtml(img.src)}"
                    data-room-thumb-alt="${escapeHtml(img.alt)}"
                    aria-label="Show photo ${idx + 1}"
                  >
                    <img src="${escapeHtml(img.src)}" alt="${escapeHtml(img.alt)}">
                  </button>`
                )
                .join("")}
            </div>
          </div>

          <div class="room-modal-details">
            <p class="section-eyebrow">Room Details</p>
            <h2 id="room-modal-title">${escapeHtml(room.name)}</h2>
            <p class="room-modal-specs">${escapeHtml(room.guests)} · ${escapeHtml(room.bedType)} · ${escapeHtml(room.size)}</p>
            <p class="room-modal-summary">${escapeHtml(room.summary)}</p>

            <h3 class="room-modal-subtitle">Included in Your Stay</h3>
            <ul class="room-modal-highlights">
              ${room.highlights.map((h) => `<li>${escapeHtml(h)}</li>`).join("")}
            </ul>

            <h3 class="room-modal-subtitle">Quick Stay Notes</h3>
            <ul class="room-modal-highlights">
              <li>Check-in ${escapeHtml(config.checkInTime)} · Check-out ${escapeHtml(config.checkOutTime)}</li>
              <li>Non-smoking indoors · quiet hours after 10:30 PM</li>
            </ul>

            <div class="room-modal-price-box">
              <div class="room-modal-price">${escapeHtml(room.priceLabel)}</div>
              <p class="room-modal-note">${escapeHtml(room.tariffNote)}</p>
              <a class="btn btn-whatsapp btn-full" href="${waUrl}" target="_blank" rel="noopener noreferrer">
                <span class="wa-icon" aria-hidden="true">${ICONS.whatsapp}</span>
                <span>Book This Room on WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      `;

      const mainImg = document.getElementById("room-modal-active-img");
      roomContent.querySelectorAll("[data-room-thumb]").forEach((btn) => {
        btn.addEventListener("click", () => {
          mainImg.src = btn.dataset.roomThumb;
          mainImg.alt = btn.dataset.roomThumbAlt;
          roomContent.querySelectorAll(".room-thumb-btn").forEach((b) => b.classList.remove("is-active"));
          btn.classList.add("is-active");
        });
      });
    }

    document.getElementById("rooms-grid").addEventListener("click", (event) => {
      const trigger = event.target.closest("[data-open-room]");
      if (!trigger) return;
      renderRoomModal(trigger.dataset.openRoom);
      openModal(roomModal, trigger);
    });

    ["open-rules-btn", "footer-rules-btn"].forEach((id) => {
      const btn = document.getElementById(id);
      if (btn) btn.addEventListener("click", () => openModal(rulesModal, btn));
    });

    document.querySelectorAll("[data-close-modal]").forEach((el) => {
      el.addEventListener("click", () => {
        const modal = document.getElementById(el.dataset.closeModal);
        if (modal) closeModal(modal);
      });
    });

    document.addEventListener("keydown", (event) => {
      if (event.key !== "Escape") return;
      if (!roomModal.hidden) closeModal(roomModal);
      if (!rulesModal.hidden) closeModal(rulesModal);
    });
  }

  function initGalleryAndLightbox() {
    const filtersEl = document.getElementById("gallery-filters");
    const gridEl = document.getElementById("gallery-grid");
    const lightbox = document.getElementById("lightbox");
    const lbImg = document.getElementById("lightbox-img");
    const lbCaption = document.getElementById("lightbox-caption");
    const lbCounter = document.getElementById("lightbox-counter");
    const lbClose = document.getElementById("lightbox-close");
    const lbPrev = document.getElementById("lightbox-prev");
    const lbNext = document.getElementById("lightbox-next");
    const lbBackdrop = document.getElementById("lightbox-backdrop");

    const categories = ["All", ...new Set(config.gallery.map((item) => item.category))];
    let activeCategory = "All";
    let currentItems = [...config.gallery];
    let currentIndex = 0;
    let lastTrigger = null;

    filtersEl.innerHTML = categories
      .map(
        (cat) => `
        <button
          class="filter-tab ${cat === "All" ? "is-active" : ""}"
          type="button"
          role="tab"
          aria-selected="${cat === "All" ? "true" : "false"}"
          data-filter="${escapeHtml(cat)}"
        >${escapeHtml(cat)}</button>`
      )
      .join("");

    function renderGrid(items) {
      gridEl.innerHTML = items
        .map(
          (photo, idx) => `
          <figure class="gallery-card ${escapeHtml(photo.spanClass || "span-std")}">
            <button
              class="gallery-btn"
              type="button"
              data-gallery-index="${idx}"
              aria-label="Open photo: ${escapeHtml(photo.caption || photo.alt)}"
            >
              <div class="gallery-frame ${escapeHtml(photo.ratioClass || "ratio-4x3")}">
                <img
                  src="${escapeHtml(photo.src)}"
                  alt="${escapeHtml(photo.alt)}"
                  loading="lazy"
                  decoding="async"
                >
              </div>
              <figcaption class="gallery-caption">
                <span class="gallery-caption-text">${escapeHtml(photo.caption || photo.alt)}</span>
                <span class="gallery-caption-cat">${escapeHtml(photo.category)}</span>
              </figcaption>
            </button>
          </figure>`
        )
        .join("");
    }

    renderGrid(currentItems);

    filtersEl.addEventListener("click", (event) => {
      const tab = event.target.closest("[data-filter]");
      if (!tab || tab.dataset.filter === activeCategory) return;

      activeCategory = tab.dataset.filter;
      filtersEl.querySelectorAll(".filter-tab").forEach((btn) => {
        const isActive = btn === tab;
        btn.classList.toggle("is-active", isActive);
        btn.setAttribute("aria-selected", isActive ? "true" : "false");
      });

      gridEl.classList.add("is-filtering");
      window.setTimeout(() => {
        currentItems =
          activeCategory === "All"
            ? [...config.gallery]
            : config.gallery.filter((item) => item.category === activeCategory);
        gridEl.classList.toggle("is-filtered", activeCategory !== "All");
        renderGrid(currentItems);
        gridEl.classList.remove("is-filtering");
      }, 190);
    });

    function showSlide(index) {
      if (!currentItems.length) return;
      currentIndex = (index + currentItems.length) % currentItems.length;
      const item = currentItems[currentIndex];
      lbImg.src = item.src;
      lbImg.alt = item.alt;
      lbCaption.textContent = item.caption || item.alt;
      lbCounter.textContent = `${currentIndex + 1} / ${currentItems.length}`;
    }

    function openLightbox(index, trigger) {
      lastTrigger = trigger || document.activeElement;
      showSlide(index);
      lightbox.hidden = false;
      document.body.classList.add("lightbox-open");
      lbClose.focus();
    }

    function closeLightbox() {
      lightbox.hidden = true;
      document.body.classList.remove("lightbox-open");
      if (lastTrigger && typeof lastTrigger.focus === "function") {
        lastTrigger.focus();
      }
    }

    gridEl.addEventListener("click", (event) => {
      const btn = event.target.closest("[data-gallery-index]");
      if (!btn) return;
      openLightbox(Number(btn.dataset.galleryIndex), btn);
    });

    lbClose.addEventListener("click", closeLightbox);
    lbBackdrop.addEventListener("click", closeLightbox);
    lbPrev.addEventListener("click", () => showSlide(currentIndex - 1));
    lbNext.addEventListener("click", () => showSlide(currentIndex + 1));

    document.addEventListener("keydown", (event) => {
      if (lightbox.hidden) return;
      if (event.key === "Escape") closeLightbox();
      if (event.key === "ArrowLeft") showSlide(currentIndex - 1);
      if (event.key === "ArrowRight") showSlide(currentIndex + 1);
    });

    let touchStartX = 0;
    lightbox.addEventListener(
      "touchstart",
      (event) => {
        touchStartX = event.changedTouches[0].clientX;
      },
      { passive: true }
    );
    lightbox.addEventListener(
      "touchend",
      (event) => {
        const deltaX = event.changedTouches[0].clientX - touchStartX;
        if (Math.abs(deltaX) > 48) {
          showSlide(deltaX > 0 ? currentIndex - 1 : currentIndex + 1);
        }
      },
      { passive: true }
    );
  }

  function init3DTiltCards() {
    if (prefersReducedMotion || !hasFinePointer) return;

    const maxTilt = 4.5;
    document.querySelectorAll("[data-tilt-card]").forEach((card) => {
      let targetX = 0;
      let targetY = 0;
      let currentX = 0;
      let currentY = 0;
      let rafId = null;
      let isHovering = false;

      function animate() {
        currentX += (targetX - currentX) * 0.14;
        currentY += (targetY - currentY) * 0.14;

        card.style.transform = `rotateX(${currentX.toFixed(2)}deg) rotateY(${currentY.toFixed(2)}deg)`;

        if (isHovering || Math.abs(targetX - currentX) > 0.02 || Math.abs(targetY - currentY) > 0.02) {
          rafId = requestAnimationFrame(animate);
        } else {
          rafId = null;
          if (!isHovering) card.style.transform = "";
        }
      }

      card.addEventListener("mouseenter", () => {
        isHovering = true;
        card.classList.add("is-tilting");
        card.style.transition = "border-color 0.3s ease";
      });

      card.addEventListener("mousemove", (event) => {
        const rect = card.getBoundingClientRect();
        const px = (event.clientX - rect.left) / rect.width;
        const py = (event.clientY - rect.top) / rect.height;

        targetY = (px - 0.5) * 2 * maxTilt;
        targetX = (0.5 - py) * 2 * maxTilt;

        card.style.setProperty("--glare-x", `${(px * 100).toFixed(1)}%`);
        card.style.setProperty("--glare-y", `${(py * 100).toFixed(1)}%`);

        if (!rafId) rafId = requestAnimationFrame(animate);
      });

      card.addEventListener("mouseleave", () => {
        isHovering = false;
        targetX = 0;
        targetY = 0;
        card.classList.remove("is-tilting");
        card.style.transition = "transform 0.5s cubic-bezier(0.22, 1, 0.36, 1), border-color 0.3s ease";
        card.style.transform = "";
        if (rafId) {
          cancelAnimationFrame(rafId);
          rafId = null;
        }
      });
    });
  }

  function initScrollParallax() {
    if (prefersReducedMotion) return;

    const heroMedia = document.getElementById("hero-media");
    const heroImg = document.getElementById("hero-image");
    const heroContent = document.getElementById("hero-content");
    const parallaxFrames = Array.from(document.querySelectorAll("[data-parallax-speed]"));
    let ticking = false;

    function update() {
      const scrollY = window.scrollY;
      const vh = window.innerHeight;

      if (scrollY <= vh * 1.35) {
        const progress = Math.min(Math.max(scrollY / vh, 0), 1);
        heroMedia.style.transform = `translate3d(0, ${(scrollY * 0.22).toFixed(1)}px, 0)`;
        heroImg.style.transform = `scale(${(1.0 + progress * 0.08).toFixed(4)})`;
        heroContent.style.transform = `translate3d(0, ${(-scrollY * 0.09).toFixed(1)}px, 0)`;
        heroContent.style.opacity = `${Math.max(0, 1 - progress * 1.15).toFixed(3)}`;
      }

      parallaxFrames.forEach((frame) => {
        const rect = frame.getBoundingClientRect();
        if (rect.bottom < -120 || rect.top > vh + 120) return;
        const speed = Number(frame.dataset.parallaxSpeed) || 0;
        const centerOffset = (rect.top + rect.height / 2 - vh / 2) / vh;
        const y = centerOffset * speed;
        if (frame.classList.contains("is-visible")) {
          frame.style.transform = `translate3d(0, ${y.toFixed(1)}px, 0)`;
        }
      });

      ticking = false;
    }

    function onScroll() {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    }

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
  }

  function initScrollReveals() {
    const targets = document.querySelectorAll(".reveal-group, .reveal-media, .reveal-card");
    if (prefersReducedMotion || !("IntersectionObserver" in window)) {
      targets.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target;
          const delay = Number(el.dataset.delay) || 0;
          if (delay) {
            el.style.transitionDelay = `${delay}ms`;
          }
          el.classList.add("is-visible");
          if (el.hasAttribute("data-parallax-speed")) {
            window.setTimeout(() => el.classList.add("is-parallax-ready"), 850);
          }
          obs.unobserve(el);
        });
      },
      { threshold: 0.14, rootMargin: "0px 0px -36px 0px" }
    );

    targets.forEach((el) => observer.observe(el));
  }

  hydrateStaticContent();
  renderStory();
  renderAvailabilityDropdown();
  renderRooms();
  renderAmenities();
  renderReviews();
  renderRules();
  hydrateIcons();

  initHeader();
  initMobileDrawer();
  initAvailabilityForm();
  initModals();
  initGalleryAndLightbox();
  initScrollReveals();
  init3DTiltCards();
  initScrollParallax();
})();
