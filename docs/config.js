/* Where the website finds the AI server. The Gemini key is NOT here: it lives on the server (GEMINI_API_KEY).
   On GitHub Pages the site calls the Railway server below; when Railway serves the site itself, it uses /api. */
window.TAMM_CONFIG = {
  api: location.hostname.endsWith("github.io") ? "https://tamm-real-estate-production.up.railway.app/api" : "/api"
};
