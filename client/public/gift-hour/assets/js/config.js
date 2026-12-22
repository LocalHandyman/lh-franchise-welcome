/* ==========================================================================
   Holiday Gift Hour: ONE CONFIG BLOCK. Every ID, number and date lives here.
   Anything containing "PLACEHOLDER" is NOT live yet. Tracking code stays off
   for any ID that still says PLACEHOLDER, so nothing fires until Matthew swaps them in.
   ========================================================================== */
window.GH_CONFIG = {

  /* The dedicated Gift Hour line (Aircall "Fraser Valley - Gift Hour", bought 12-15): it rings the
     Revenue Center reps directly and keeps these calls apart from Google Ads. */
  PHONE_PLACEHOLDER: { display: "(778) 771-2593", tel: "+17787712593" },

  /* Lead webhook: the Revenue Center hub's callback queue for Fraser Valley (location 49), the same intake the
     FV landing pages use. Set to a PLACEHOLDER value to run in demo mode (nothing is sent, the thank-you state shows). */
  WEBHOOK_URL: "https://hub.localhandyman.com/api/intake/web-form?location=49",

  /* Tracking IDs (Matthew holds the Meta pixel and Google tag). No IDs are invented. */
  META_PIXEL_ID:        "368810435218024",                     // the welcome. site pixel (client/index.html)
  GA4_MEASUREMENT_ID:   "GA4_MEASUREMENT_ID_PLACEHOLDER",      // e.g. G-XXXXXXXXXX
  GOOGLE_ADS_ID:        "GOOGLE_ADS_ID_PLACEHOLDER",           // e.g. AW-XXXXXXXXXX
  GOOGLE_ADS_CALL_LABEL:"GOOGLE_ADS_CALL_LABEL_PLACEHOLDER",   // conversion label: call button click
  GOOGLE_ADS_LEAD_LABEL:"GOOGLE_ADS_LEAD_LABEL_PLACEHOLDER",   // conversion label: form submit
  /* Optional: Google "calls from website" forwarding number. Leave as is to skip.
     (If used, it must be set up together with the dedicated line above.) */
  GOOGLE_FORWARDING_NUMBER: "GOOGLE_FORWARDING_NUMBER_PLACEHOLDER",
  GOOGLE_ADS_FORWARDING_LABEL: "GOOGLE_ADS_FORWARDING_LABEL_PLACEHOLDER",

  /* Call-center closed days (America/Vancouver dates). On these dates the page shows the
     call-back form with the holiday message. Set HOLIDAY_AUTO_SWITCH to false to turn the
     automatic switch off (each file then stays in its own mode). */
  HOLIDAY_AUTO_SWITCH: true,
  TIMEZONE: "America/Vancouver",
  CLOSED_DATES: {
    "2026-12-24": "Dec 27",
    "2026-12-25": "Dec 27",
    "2026-12-26": "Dec 27",
    "2026-12-31": "Jan 2",
    "2027-01-01": "Jan 2"
  },

  /* Offer window shown in copy (change here AND in the HTML copy if it moves). */
  SHOW_PENDING_MARKERS: false  // true: yellow "PENDING COLIN" tags show. Set false to launch.
};
