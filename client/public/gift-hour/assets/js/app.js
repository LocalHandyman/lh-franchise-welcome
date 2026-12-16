/* Holiday Gift Hour: page logic. Reads window.GH_CONFIG (assets/js/config.js). */
(function () {
  "use strict";
  var C = window.GH_CONFIG || {};
  var body = document.body;
  var isPH = function (v) { return !v || String(v).indexOf("PLACEHOLDER") > -1; };

  /* ---------- phone number (one-line swap in config.js) ---------- */
  var ph = C.PHONE_PLACEHOLDER || { display: "(778) 771-2593", tel: "+17787712593" };
  [].forEach.call(document.querySelectorAll("[data-phone-text]"), function (el) { el.textContent = ph.display; });
  [].forEach.call(document.querySelectorAll("[data-phone-href]"), function (el) { el.setAttribute("href", "tel:" + ph.tel); });

  if (C.SHOW_PENDING_MARKERS === false) body.classList.add("hide-pending");

  /* ---------- mode: call (tel button) or callback (form) ---------- */
  var q = new URLSearchParams(location.search);
  function vancouverDate() {
    var override = q.get("date");               // testing: ?date=2026-12-25
    if (override && /^\d{4}-\d{2}-\d{2}$/.test(override)) return override;
    var parts = new Intl.DateTimeFormat("en-CA", { timeZone: C.TIMEZONE || "America/Vancouver", year: "numeric", month: "2-digit", day: "2-digit" }).formatToParts(new Date());
    var o = {}; parts.forEach(function (p) { o[p.type] = p.value; });
    return o.year + "-" + o.month + "-" + o.day;
  }
  var today = vancouverDate();
  var closedReturn = (C.CLOSED_DATES || {})[today];         // e.g. "Dec 27" on a closed day
  var mode = body.getAttribute("data-default-mode") || "call";
  if (C.HOLIDAY_AUTO_SWITCH !== false && closedReturn) mode = "callback";
  var force = q.get("mode");                                 // testing: ?mode=call or ?mode=callback
  if (force === "call" || force === "callback") mode = force;
  body.setAttribute("data-mode", mode);

  /* call-back message: holiday date on closed days, otherwise "as soon as we reopen" */
  var msg = closedReturn
    ? "We're closed for the holiday. Leave your details, and we'll call you back on " + closedReturn + "."
    : "We're closed right now. Want a call back?";
  var body2 = closedReturn
    ? "Nothing is booked or charged until we speak."
    : "Leave your details and our team will call you back as soon as we reopen. Nothing is booked or charged until we speak.";
  [].forEach.call(document.querySelectorAll("[data-cb-title]"), function (el) { el.textContent = closedReturn ? "We're closed for the holiday." : "We're closed right now. Want a call back?"; });
  [].forEach.call(document.querySelectorAll("[data-cb-body]"), function (el) { el.textContent = closedReturn ? "Leave your details, and we'll call you back on " + closedReturn + ". " + body2 : body2; });
  var cbDate = closedReturn || "";

  /* ---------- URL parameters (kept for the whole session) ---------- */
  var KEYS = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "fbclid", "gclid"];
  var store = {};
  try { store = JSON.parse(sessionStorage.getItem("gh_params") || "{}"); } catch (e) {}
  KEYS.forEach(function (k) { var v = q.get(k); if (v) store[k] = v; });
  try { sessionStorage.setItem("gh_params", JSON.stringify(store)); } catch (e) {}

  function uuid() {
    if (window.crypto && crypto.randomUUID) return crypto.randomUUID();
    return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, function (c) { var r = Math.random() * 16 | 0; return (c === "x" ? r : (r & 3 | 8)).toString(16); });
  }

  /* ---------- tracking (only loads for IDs that are filled in) ---------- */
  var hasMeta = !isPH(C.META_PIXEL_ID);
  var hasGA = !isPH(C.GA4_MEASUREMENT_ID);
  var hasAds = !isPH(C.GOOGLE_ADS_ID);

  if (hasMeta) {
    /* Meta Pixel base code (standard loader) */
    !function (f, b, e, v, n, t, s) { if (f.fbq) return; n = f.fbq = function () { n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments); }; if (!f._fbq) f._fbq = n; n.push = n; n.loaded = !0; n.version = "2.0"; n.queue = []; t = b.createElement(e); t.async = !0; t.src = v; s = b.getElementsByTagName(e)[0]; s.parentNode.insertBefore(t, s); }(window, document, "script", "https://connect.facebook.net/en_US/fbevents.js");
    fbq("init", C.META_PIXEL_ID);
    fbq("track", "PageView");                       // fires once per page load
  }
  if (hasGA || hasAds) {
    var first = hasGA ? C.GA4_MEASUREMENT_ID : C.GOOGLE_ADS_ID;
    var s = document.createElement("script"); s.async = true; s.src = "https://www.googletagmanager.com/gtag/js?id=" + encodeURIComponent(first); document.head.appendChild(s);
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { dataLayer.push(arguments); };
    gtag("js", new Date());
    if (hasGA) gtag("config", C.GA4_MEASUREMENT_ID);   // sends page_view once
    if (hasAds) gtag("config", C.GOOGLE_ADS_ID);
  }

  var variant = body.getAttribute("data-variant");
  var source = body.getAttribute("data-source");

  function track(kind, eventId) {
    /* kind: "call" or "lead". eventId is shared with the server-side Conversions API (Matthew). */
    if (kind === "call") {
      if (hasMeta) fbq("track", "Contact", { content_name: "Holiday Gift Hour", lead_source: source }, { eventID: eventId });
      if (hasGA) gtag("event", "call_click", { offer: "Holiday Gift Hour", variant: variant, event_id: eventId });
      if (hasAds && !isPH(C.GOOGLE_ADS_CALL_LABEL)) gtag("event", "conversion", { send_to: C.GOOGLE_ADS_ID + "/" + C.GOOGLE_ADS_CALL_LABEL });
    } else {
      if (hasMeta) fbq("track", "Lead", { content_name: "Holiday Gift Hour", lead_source: source }, { eventID: eventId });
      if (hasGA) gtag("event", "generate_lead", { offer: "Holiday Gift Hour", variant: variant, event_id: eventId });
      if (hasAds && !isPH(C.GOOGLE_ADS_LEAD_LABEL)) gtag("event", "conversion", { send_to: C.GOOGLE_ADS_ID + "/" + C.GOOGLE_ADS_LEAD_LABEL, transaction_id: eventId });
    }
    if (window.console && console.info) console.info("[GiftHour] " + kind + " event", eventId, { meta: hasMeta, ga4: hasGA, ads: hasAds });
  }

  /* call-button clicks: one event per click, ignoring double taps within 1.5 seconds */
  var lastCall = 0;
  document.addEventListener("click", function (e) {
    var a = e.target.closest && e.target.closest("[data-call]");
    if (!a) return;
    var now = Date.now(); if (now - lastCall < 1500) return; lastCall = now;
    track("call", uuid());
    /* Optional Google "calls from website" conversion for the forwarding number */
    if (hasAds && !isPH(C.GOOGLE_ADS_FORWARDING_LABEL)) gtag("event", "conversion", { send_to: C.GOOGLE_ADS_ID + "/" + C.GOOGLE_ADS_FORWARDING_LABEL });
  });

  /* ---------- forms ---------- */
  var leadFired = false;
  try { leadFired = sessionStorage.getItem("gh_lead_fired") === "1"; } catch (e) {}

  [].forEach.call(document.querySelectorAll("form.cbform"), function (form) {
    var dataFields = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "fbclid", "gclid"];
    form.addEventListener("submit", function (ev) {
      ev.preventDefault();
      var err = form.querySelector(".err"); err.classList.remove("show");
      var fd = new FormData(form);
      if (fd.get("company_website")) return;                           // honeypot
      var phone = String(fd.get("phone") || "").replace(/\D/g, "");
      if (!String(fd.get("first_name") || "").trim() || phone.length < 10 || !form.querySelector("[name=consent]").checked) {
        err.textContent = "Please add your first name, a phone number with area code, and tick the box so we can call you back.";
        err.classList.add("show"); return;
      }
      var eventId = uuid();
      var payload = {
        offer: "Holiday Gift Hour",
        source: source,
        variant: variant,
        first_name: String(fd.get("first_name")).trim(),
        phone: String(fd.get("phone")).trim(),
        town: String(fd.get("town") || "").trim(),
        notes: String(fd.get("notes") || "").trim(),
        best_time: String(fd.get("best_time") || ""),
        consent: true,
        callback_by: cbDate || "next time we are open",
        event_id: eventId,
        page_url: location.href.split("#")[0],
        referrer: document.referrer || "",
        submitted_at: new Date().toISOString(),
        timezone: C.TIMEZONE || "America/Vancouver"
      };
      dataFields.forEach(function (k) { payload[k] = store[k] || ""; });
      /* The hub intake reads name, phone, page_id, city and landing_url (plus gclid and utm_*). */
      payload.name = payload.first_name;
      payload.page_id = "holiday-gift-hour-" + variant;
      payload.city = payload.town;
      payload.landing_url = payload.page_url;
      var done = function () {
        if (!leadFired) { leadFired = true; try { sessionStorage.setItem("gh_lead_fired", "1"); } catch (e) {} track("lead", eventId); }
        [].forEach.call(document.querySelectorAll("form.cbform"), function (f) {
          f.querySelector(".fields").style.display = "none";
          f.querySelector(".thanks").classList.add("show");
        });
        [].forEach.call(document.querySelectorAll("[data-thanks-date]"), function (el) {
          el.textContent = cbDate ? "We'll call you back on " + cbDate + "." : "We'll call you back as soon as we reopen.";
        });
      };
      if (isPH(C.WEBHOOK_URL)) {                                       // demo mode until Matthew sets the URL
        if (window.console) console.info("[GiftHour] DEMO MODE, payload not sent:", payload);
        done(); return;
      }
      var btn = form.querySelector("button[type=submit]"); btn.disabled = true;
      fetch(C.WEBHOOK_URL, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload), keepalive: true })
        .then(function (r) { if (!r.ok) throw new Error("HTTP " + r.status); done(); })
        .catch(function () { btn.disabled = false; err.textContent = "Sorry, that didn't go through. Please call us instead."; err.classList.add("show"); });
    });
  });
})();
