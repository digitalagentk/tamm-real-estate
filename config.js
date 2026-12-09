/* Demo settings. The AI key is NOT here: chat and voice go through this API, which keeps the key on the server. */
window.TAMM_CONFIG = {
  api: location.hostname === "localhost" ? "http://localhost:3077/d/tamm-3fac0cc54b" : "https://crm.tarnwell.dev/d/tamm-3fac0cc54b"
};
