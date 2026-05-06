(async () => {

  /* ── Refs ── */
  const cityInput  = document.getElementById('cityInput');
  const searchBtn  = document.getElementById('searchBtn');
  const geoBtn     = document.getElementById('geoBtn');

  /* ── Boot ── */
  function init() {
    if (!Config.hasKey()) {
      UI.showPrompt();
      UI.showApiModal(() => init());
      return;
    }
    // Try geolocation on first load
    requestGeo();
  }

  /* ── Geolocation ── */
  function requestGeo() {
    if (!navigator.geolocation) {
      UI.showPrompt();
      return;
    }
    UI.showLoading();
    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        const { latitude: lat, longitude: lon } = pos.coords;
        await loadWeatherByCoords(lat, lon);
      },
      () => {
        // User denied or error — show prompt
        UI.showPrompt();
      },
      { timeout: 8000 }
    );
  }

  /* ── Load weather helpers ── */
  async function loadWeatherByCoords(lat, lon) {
    UI.showLoading();
    try {
      const [current, forecast] = await Promise.all([
        WeatherService.getByCoords(lat, lon),
        WeatherService.getForecastByCoords(lat, lon),
      ]);
      UI.renderWeather(current);
      UI.renderForecast(forecast);
    } catch (err) {
      handleError(err);
    }
  }

  async function loadWeatherByCity(city) {
    if (!city.trim()) return;
    UI.showLoading();
    try {
      const [current, forecast] = await Promise.all([
        WeatherService.getByCity(city),
        WeatherService.getForecastByCity(city),
      ]);
      UI.renderWeather(current);
      UI.renderForecast(forecast);
    } catch (err) {
      handleError(err);
    }
  }

  /* ── Error handler ── */
  function handleError(err) {
    console.error('[Nimbus]', err.message);
    const msg = err.message.toLowerCase();

    if (msg.includes('401') || msg.includes('unauthorized') || msg.includes('invalid api')) {
      Config.clearKey();
      UI.showError(
        '🔑 Chave da API inválida',
        'Sua chave expirou ou é inválida. Recarregue a página para inserir uma nova.'
      );
    } else if (msg.includes('404') || msg.includes('not found') || msg.includes('city not found')) {
      UI.showError('Cidade não encontrada', 'Verifique o nome e tente novamente.');
    } else if (msg.includes('429') || msg.includes('too many')) {
      UI.showError('Limite de requisições atingido', 'Aguarde um momento e tente novamente.');
    } else {
      UI.showError('Erro de conexão', 'Verifique sua internet e tente novamente.');
    }
  }

  /* ── Event: Search ── */
  function doSearch() {
    const city = cityInput.value.trim();
    if (!city) return;
    if (!Config.hasKey()) {
      UI.showApiModal(() => loadWeatherByCity(city));
      return;
    }
    loadWeatherByCity(city);
  }

  searchBtn.addEventListener('click', doSearch);

  cityInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') doSearch();
  });

  /* ── Event: Geolocation button ── */
  geoBtn.addEventListener('click', () => {
    if (!Config.hasKey()) {
      UI.showApiModal(() => requestGeo());
      return;
    }
    requestGeo();
  });

  /* ── Search input styling ── */
  cityInput.addEventListener('input', () => {
    const searchBox = document.getElementById('searchBox');
    if (cityInput.value.trim()) {
      searchBox.style.borderColor = '';
    }
  });

  init();

})();
