const Config = (() => {
  const STORAGE_KEY = 'nimbus_api_key';

  // Allow pre-seeding via a global variable (e.g., from a server-injected script)
  // This is the closest thing to .env for pure front-end.
  const PRE_SEEDED = window.WEATHER_API_KEY || null;

  function getKey() {
    if (PRE_SEEDED) return PRE_SEEDED;
    return localStorage.getItem(STORAGE_KEY) || null;
  }

  function setKey(key) {
    localStorage.setItem(STORAGE_KEY, key.trim());
  }

  function hasKey() {
    return !!getKey();
  }

  function clearKey() {
    localStorage.removeItem(STORAGE_KEY);
  }

  return { getKey, setKey, hasKey, clearKey };
})();
