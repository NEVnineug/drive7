/* Автошкола «Драйв + 7» — site interactions (no dependencies) */
(() => {
  "use strict";
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => Array.from(c.querySelectorAll(s));
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const PHONE = "+380689061114";
  const PHONE_TEXT = "+38 (068) 90-61-114";

  /* ---------- Header state ---------- */
  const header = $("[data-header]");
  const mbar = $("[data-mbar]");
  const hero = $(".hero, .page-hero");
  let ticking = false;
  const onScroll = () => {
    const y = window.scrollY;
    header && header.classList.toggle("is-scrolled", y > 8);
    if (mbar) {
      const limit = hero ? hero.offsetHeight * 0.6 : 300;
      const nearEnd = window.innerHeight + y > document.body.scrollHeight - 40;
      mbar.classList.toggle("is-visible", y > limit && !nearEnd);
    }
    updateRoad();
    ticking = false;
  };
  window.addEventListener("scroll", () => { if (!ticking) { requestAnimationFrame(onScroll); ticking = true; } }, { passive: true });

  /* ---------- Road progress (steps timeline) ---------- */
  const road = $("[data-road]");
  const roadSteps = road ? $$(".road__step", road) : [];
  function updateRoad() {
    if (!road) return;
    const rect = road.getBoundingClientRect();
    const mid = window.innerHeight * 0.6;
    const p = Math.min(1, Math.max(0, (mid - rect.top) / rect.height));
    road.style.setProperty("--p", p.toFixed(3));
    roadSteps.forEach((s) => s.classList.toggle("is-active", s.getBoundingClientRect().top < mid));
  }

  /* ---------- Mobile drawer ---------- */
  const drawer = $("[data-drawer]");
  const burger = $("[data-burger]");
  let lastFocus = null;
  const focusables = (el) => $$('a[href], button:not([disabled]), input, select, textarea, [tabindex]:not([tabindex="-1"])', el).filter((n) => n.offsetParent !== null);
  function openDrawer() {
    lastFocus = document.activeElement;
    drawer.classList.add("is-open");
    burger.setAttribute("aria-expanded", "true");
    document.documentElement.style.overflow = "hidden";
    setTimeout(() => { const f = focusables(drawer)[0]; f && f.focus(); }, 50);
  }
  function closeDrawer() {
    drawer.classList.remove("is-open");
    burger.setAttribute("aria-expanded", "false");
    document.documentElement.style.overflow = "";
    lastFocus && lastFocus.focus();
  }
  if (drawer && burger) {
    burger.addEventListener("click", openDrawer);
    $("[data-drawer-close]", drawer).addEventListener("click", closeDrawer);
    drawer.addEventListener("click", (e) => { if (e.target.closest("a")) closeDrawer(); });
    drawer.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeDrawer();
      if (e.key === "Tab") {
        const f = focusables(drawer); const first = f[0]; const last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    });
    window.addEventListener("resize", () => { if (window.innerWidth >= 1024 && drawer.classList.contains("is-open")) closeDrawer(); });
  }

  /* ---------- Lead modal ---------- */
  const modal = $("#lead-modal");
  const INTENTS = {
    default: ["Записатися на навчання", "Залиште контакти — ми зателефонуємо, розповімо про вартість і графік та відповімо на запитання."],
    price: ["Дізнатися вартість навчання", "Залиште контакти — ми зателефонуємо й розповімо про вартість для обраної категорії та оплату частинами."],
  };
  const supportsDialog = modal && typeof modal.showModal === "function";
  function openModal(trigger) {
    if (!modal) return;
    if (drawer && drawer.classList.contains("is-open")) closeDrawer();
    const intent = trigger.dataset.intent || "default";
    const cat = trigger.dataset.category || "";
    const [title, sub] = INTENTS[intent] || INTENTS.default;
    let t = title;
    if (cat && intent === "default") t = cat === "Практика" ? "Записатися на практичні заняття" : `Записатися на категорію ${cat}`;
    $("[data-modal-title]", modal).textContent = t;
    $("[data-modal-sub]", modal).textContent = sub;
    const wrap = $(".form-wrap", modal);
    wrap.classList.remove("is-sent");
    const form = $("form", modal);
    form.elements.intent.value = intent === "price" ? "Дізнатися вартість" : "";
    if (cat) form.elements.category.value = cat;
    if (supportsDialog) modal.showModal(); else modal.setAttribute("open", "");
    document.documentElement.style.overflow = "hidden";
    setTimeout(() => form.elements.name.focus(), 60);
  }
  function closeModal() { if (supportsDialog) modal.close(); else { modal.removeAttribute("open"); onModalClose(); } }
  function onModalClose() { document.documentElement.style.overflow = ""; }
  if (modal) {
    modal.addEventListener("close", onModalClose);
    $("[data-modal-close]", modal).addEventListener("click", closeModal);
    modal.addEventListener("click", (e) => { if (e.target === modal) closeModal(); }); // backdrop click
  }
  document.addEventListener("click", (e) => {
    const t = e.target.closest("[data-modal]");
    if (t) { e.preventDefault(); openModal(t); }
  });

  /* ---------- Phone mask: +38 (0XX) XXX-XX-XX ---------- */
  function formatPhone(value) {
    const d = value.replace(/\D/g, "");
    if (!d) return "";
    // national part without the leading 0 (9 digits): 0XX XXX XX XX -> XX XXX XX XX
    let n;
    if (d.startsWith("380")) n = d.slice(3);
    else if (d.startsWith("38")) n = d.slice(2);
    else if (d.startsWith("80")) n = d.slice(2);
    else if (d.startsWith("0")) n = d.slice(1);
    else n = d;
    if (n.startsWith("0")) n = n.slice(1); // typed 0 after the prefilled "+38 (0"
    n = n.slice(0, 9);
    let out = "+38 (0" + n.slice(0, 2);
    if (n.length >= 2) out += ")";
    if (n.length > 2) out += " " + n.slice(2, 5);
    if (n.length > 5) out += "-" + n.slice(5, 7);
    if (n.length > 7) out += "-" + n.slice(7, 9);
    return out;
  }
  const phoneDigits = (v) => v.replace(/\D/g, "");
  $$("[data-phone]").forEach((input) => {
    // A whole number pasted/inserted at once replaces the field instead of appending to "+38 (0".
    const isWholeNumber = (t) => t && t.replace(/\D/g, "").length >= 9;
    input.addEventListener("paste", (e) => {
      const t = (e.clipboardData || window.clipboardData).getData("text");
      if (isWholeNumber(t)) { e.preventDefault(); input.value = formatPhone(t); input.dispatchEvent(new Event("input")); }
    });
    input.addEventListener("input", (e) => {
      input.value = formatPhone(e && isWholeNumber(e.data) ? e.data : input.value);
    });
    input.addEventListener("focus", () => { if (!input.value) input.value = "+38 (0"; });
    input.addEventListener("blur", () => { if (phoneDigits(input.value).length <= 3) input.value = ""; });
  });

  /* ---------- Lead forms ---------- */
  function validate(form) {
    let ok = true;
    const name = form.elements.name; const phone = form.elements.phone;
    const nameOk = name.value.trim().length >= 2;
    name.closest(".field").classList.toggle("is-invalid", !nameOk);
    name.setAttribute("aria-invalid", String(!nameOk));
    const digits = phoneDigits(phone.value);
    const phoneOk = digits.length === 12 && digits.startsWith("380");
    phone.closest(".field").classList.toggle("is-invalid", !phoneOk);
    phone.setAttribute("aria-invalid", String(!phoneOk));
    if (!nameOk) { ok = false; name.focus(); } else if (!phoneOk) { ok = false; phone.focus(); }
    return ok;
  }
  $$("[data-lead-form]").forEach((form) => {
    const errBox = $(".form-status", form);
    const btn = $('button[type="submit"]', form);
    $$(".input", form).forEach((i) => i.addEventListener("input", () => {
      const f = i.closest(".field");
      if (f && f.classList.contains("is-invalid")) { f.classList.remove("is-invalid"); i.removeAttribute("aria-invalid"); }
    }));
    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      errBox.className = "form-status"; errBox.innerHTML = "";
      if (!validate(form)) return;
      const data = new FormData(form);
      if (!data.get("source")) data.set("source", location.pathname);
      data.set("page", location.href);
      btn.classList.add("is-loading"); btn.disabled = true;
      try {
        const res = await fetch(form.action, { method: "POST", body: data, headers: { Accept: "application/json" } });
        let json = null;
        try { json = await res.json(); } catch (_) { /* not JSON */ }
        if (!res.ok || !json || !json.ok) throw new Error((json && json.error) || "HTTP " + res.status);
        const wrap = form.closest(".form-wrap");
        wrap.classList.add("is-sent");
        const s = $(".form-success", wrap); s && s.focus({ preventScroll: true });
        form.reset();
        if (typeof window.gtag === "function") window.gtag("event", "generate_lead", { form_source: data.get("source") });
        if (Array.isArray(window.dataLayer)) window.dataLayer.push({ event: "lead", source: data.get("source") });
        if (typeof window.fbq === "function") window.fbq("track", "Lead");
      } catch (err) {
        errBox.className = "form-status is-error";
        errBox.innerHTML = `Не вдалося надіслати заявку. Будь ласка, зателефонуйте <a href="tel:${PHONE}">${PHONE_TEXT}</a> або напишіть у <a href="viber://chat?number=%2B380689061114">Viber</a>.`;
      } finally {
        btn.classList.remove("is-loading"); btn.disabled = false;
      }
    });
  });

  /* ---------- Reveal on scroll ---------- */
  const reveals = $$("[data-reveal]");
  if ("IntersectionObserver" in window && !reduceMotion) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("is-in"); io.unobserve(en.target); } });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    reveals.forEach((el) => io.observe(el));
  } else reveals.forEach((el) => el.classList.add("is-in"));

  /* ---------- Video (loads only on demand) ---------- */
  $$("[data-video]").forEach((box) => {
    const btn = $(".video__btn", box);
    btn.addEventListener("click", () => {
      const video = document.createElement("video");
      video.src = btn.dataset.src;
      video.controls = true; video.playsInline = true; video.preload = "auto";
      video.setAttribute("aria-label", "Відео про автошколу «Драйв + 7»");
      box.appendChild(video);
      box.classList.add("is-playing");
      video.play().catch(() => {});
      video.focus();
    });
  });

  /* ---------- Horizontal sliders (instructors) ---------- */
  $$("[data-slide]").forEach((b) => b.addEventListener("click", () => {
    const track = b.closest(".container").querySelector("[data-slider]");
    if (!track) return;
    const item = track.firstElementChild;
    const step = item ? item.getBoundingClientRect().width + 16 : 300;
    track.scrollBy({ left: step * Number(b.dataset.slide), behavior: reduceMotion ? "auto" : "smooth" });
  }));

  /* ---------- Lightbox ---------- */
  const lb = $("[data-lightbox-dialog]");
  if (lb && typeof lb.showModal === "function") {
    const links = $$("[data-lightbox]");
    const img = $("[data-lb-img]", lb); const count = $("[data-lb-count]", lb);
    let idx = 0;
    const show = (i) => {
      idx = (i + links.length) % links.length;
      const a = links[idx]; const thumb = $("img", a);
      img.src = a.getAttribute("href"); img.alt = thumb ? thumb.alt : "";
      count.textContent = `${idx + 1} / ${links.length}`;
      [idx - 1, idx + 1].forEach((n) => { const l = links[(n + links.length) % links.length]; const p = new Image(); p.src = l.getAttribute("href"); });
    };
    links.forEach((a, i) => a.addEventListener("click", (e) => { e.preventDefault(); show(i); lb.showModal(); document.documentElement.style.overflow = "hidden"; }));
    $("[data-lb-prev]", lb).addEventListener("click", () => show(idx - 1));
    $("[data-lb-next]", lb).addEventListener("click", () => show(idx + 1));
    $("[data-lb-close]", lb).addEventListener("click", () => lb.close());
    lb.addEventListener("close", () => { document.documentElement.style.overflow = ""; links[idx] && links[idx].focus(); });
    lb.addEventListener("keydown", (e) => { if (e.key === "ArrowLeft") show(idx - 1); if (e.key === "ArrowRight") show(idx + 1); });
    lb.addEventListener("click", (e) => { if (e.target === lb || e.target.classList.contains("lightbox__stage")) lb.close(); });
    let x0 = null;
    lb.addEventListener("touchstart", (e) => { x0 = e.touches[0].clientX; }, { passive: true });
    lb.addEventListener("touchend", (e) => {
      if (x0 === null) return; const dx = e.changedTouches[0].clientX - x0;
      if (Math.abs(dx) > 50) show(idx + (dx < 0 ? 1 : -1)); x0 = null;
    });
  }

  /* ---------- FAQ: one open at a time inside a group ---------- */
  $$(".faq").forEach((group) => {
    const items = $$("details", group);
    items.forEach((d) => d.addEventListener("toggle", () => { if (d.open) items.forEach((o) => { if (o !== d) o.open = false; }); }));
  });

  /* ---------- Misc ---------- */
  $$("[data-year]").forEach((n) => { n.textContent = new Date().getFullYear(); });
  $$("[data-to-top]").forEach((a) => a.addEventListener("click", (e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" }); }));

  onScroll();
})();
