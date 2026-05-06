const UI = (() => {

  /* ── Element refs ── */
  const body          = document.getElementById('app-body');
  const bgParticles   = document.getElementById('bg-particles');
  const weatherCard   = document.getElementById('weatherCard');
  const loadingState  = document.getElementById('loadingState');
  const errorState    = document.getElementById('errorState');
  const promptState   = document.getElementById('promptState');
  const cityName      = document.getElementById('cityName');
  const countryDate   = document.getElementById('countryDate');
  const weatherIcon   = document.getElementById('weatherIcon');
  const iconGlow      = document.getElementById('iconGlow');
  const tempValue     = document.getElementById('tempValue');
  const tempMin       = document.getElementById('tempMin');
  const tempMax       = document.getElementById('tempMax');
  const weatherDesc   = document.getElementById('weatherDesc');
  const feelsLike     = document.getElementById('feelsLike');
  const humidity      = document.getElementById('humidity');
  const windSpeed     = document.getElementById('windSpeed');
  const pressure      = document.getElementById('pressure');
  const visibility    = document.getElementById('visibility');
  const sunrise       = document.getElementById('sunrise');
  const sunset        = document.getElementById('sunset');
  const forecastStrip = document.getElementById('forecastStrip');
  const errorTitle    = document.getElementById('errorTitle');
  const errorSub      = document.getElementById('errorSub');

  /* ── Weather → Theme Map ── */
  const THEME_MAP = {
    Clear:        'weather-clear',
    Clouds:       'weather-clouds',
    Rain:         'weather-rain',
    Drizzle:      'weather-drizzle',
    Thunderstorm: 'weather-thunderstorm',
    Snow:         'weather-snow',
    Mist:         'weather-mist',
    Fog:          'weather-fog',
    Haze:         'weather-haze',
    Smoke:        'weather-smoke',
    Dust:         'weather-dust',
    Sand:         'weather-sand',
    Ash:          'weather-ash',
    Squall:       'weather-squall',
    Tornado:      'weather-tornado',
  };

  /* ── Active particle cleanup ── */
  let particleTimeout = null;
  let lightningEl = null;

  function clearParticles() {
    bgParticles.innerHTML = '';
    clearTimeout(particleTimeout);
    if (lightningEl) { lightningEl.remove(); lightningEl = null; }
  }

  /* ── Theme switcher ── */
  function applyTheme(weatherMain) {
    // Remove all existing weather classes
    body.className = '';
    const cls = THEME_MAP[weatherMain] || 'weather-clear';
    body.classList.add(cls);

    clearParticles();

    // Spawn particles based on condition
    switch (weatherMain) {
      case 'Rain':
      case 'Drizzle':
        spawnRain(weatherMain === 'Drizzle' ? 60 : 120);
        break;
      case 'Snow':
        spawnSnow(70);
        break;
      case 'Thunderstorm':
        spawnRain(160);
        spawnLightning();
        break;
      case 'Clear':
        spawnStars(80);
        break;
      case 'Clouds':
        // subtle floating particles
        spawnDust(30, 'rgba(148,163,184,0.15)');
        break;
      case 'Mist':
      case 'Fog':
      case 'Haze':
        spawnDust(50, 'rgba(200,200,200,0.08)');
        break;
    }
  }

  /* ── Particle Generators ── */
  function spawnRain(count) {
    const frag = document.createDocumentFragment();
    for (let i = 0; i < count; i++) {
      const drop = document.createElement('div');
      drop.className = 'rain-drop';
      const left = Math.random() * 110 - 5;
      const dur  = 0.5 + Math.random() * 0.8;
      const delay= Math.random() * 3;
      const h    = 40 + Math.random() * 80;
      Object.assign(drop.style, {
        left: `${left}%`,
        height: `${h}px`,
        animationDuration: `${dur}s`,
        animationDelay: `-${delay}s`,
        top: '-100px',
        opacity: String(0.4 + Math.random() * 0.5),
      });
      frag.appendChild(drop);
    }
    bgParticles.appendChild(frag);
  }

  function spawnSnow(count) {
    const frag = document.createDocumentFragment();
    for (let i = 0; i < count; i++) {
      const flake = document.createElement('div');
      flake.className = 'snow-flake';
      const left = Math.random() * 100;
      const size = 3 + Math.random() * 6;
      const dur  = 4 + Math.random() * 8;
      const delay= Math.random() * 10;
      Object.assign(flake.style, {
        left: `${left}%`,
        width: `${size}px`,
        height: `${size}px`,
        animationDuration: `${dur}s`,
        animationDelay: `-${delay}s`,
        top: '-30px',
        opacity: String(0.4 + Math.random() * 0.5),
      });
      frag.appendChild(flake);
    }
    bgParticles.appendChild(frag);
  }

  function spawnStars(count) {
    const frag = document.createDocumentFragment();
    for (let i = 0; i < count; i++) {
      const star = document.createElement('div');
      const size = Math.random() < 0.8 ? 1.5 : 3;
      const dur  = 2 + Math.random() * 3;
      const delay= Math.random() * 5;
      Object.assign(star.style, {
        position: 'absolute',
        left: `${Math.random() * 100}%`,
        top: `${Math.random() * 100}%`,
        width: `${size}px`,
        height: `${size}px`,
        borderRadius: '50%',
        background: 'white',
        opacity: String(0.3 + Math.random() * 0.6),
        animation: `twinkle ${dur}s ease infinite`,
        animationDelay: `-${delay}s`,
      });
      frag.appendChild(star);
    }
    bgParticles.appendChild(frag);

    // Inject twinkle keyframe once
    if (!document.getElementById('twinkle-style')) {
      const s = document.createElement('style');
      s.id = 'twinkle-style';
      s.textContent = `@keyframes twinkle { 0%,100%{opacity:0.2;transform:scale(1)} 50%{opacity:1;transform:scale(1.4)} }`;
      document.head.appendChild(s);
    }
  }

  function spawnDust(count, color) {
    const frag = document.createDocumentFragment();
    for (let i = 0; i < count; i++) {
      const d = document.createElement('div');
      const size = 20 + Math.random() * 80;
      const dur  = 8 + Math.random() * 12;
      const delay= Math.random() * 10;
      Object.assign(d.style, {
        position: 'absolute',
        left: `${Math.random() * 110 - 5}%`,
        top: `${Math.random() * 110 - 5}%`,
        width: `${size}px`,
        height: `${size}px`,
        borderRadius: '50%',
        background: color,
        filter: 'blur(8px)',
        animation: `floatDust ${dur}s ease-in-out infinite`,
        animationDelay: `-${delay}s`,
      });
      frag.appendChild(d);
    }
    bgParticles.appendChild(frag);

    if (!document.getElementById('dust-style')) {
      const s = document.createElement('style');
      s.id = 'dust-style';
      s.textContent = `@keyframes floatDust { 0%,100%{transform:translateY(0) translateX(0)} 33%{transform:translateY(-30px) translateX(20px)} 66%{transform:translateY(20px) translateX(-15px)} }`;
      document.head.appendChild(s);
    }
  }

  function spawnLightning() {
    lightningEl = document.createElement('div');
    lightningEl.className = 'lightning-overlay';
    document.body.appendChild(lightningEl);
  }

  /* ── Show / Hide states ── */
  function showLoading() {
    loadingState.classList.remove('hidden');
    weatherCard.classList.add('hidden');
    errorState.classList.add('hidden');
    promptState.classList.add('hidden');
  }

  function showCard() {
    loadingState.classList.add('hidden');
    errorState.classList.add('hidden');
    promptState.classList.add('hidden');
    weatherCard.classList.remove('hidden');
  }

  function showError(title = 'Erro', sub = 'Tente novamente.') {
    loadingState.classList.add('hidden');
    weatherCard.classList.add('hidden');
    promptState.classList.add('hidden');
    errorTitle.textContent = title;
    errorSub.textContent = sub;
    errorState.classList.remove('hidden');
  }

  function showPrompt() {
    loadingState.classList.add('hidden');
    weatherCard.classList.add('hidden');
    errorState.classList.add('hidden');
    promptState.classList.remove('hidden');
  }

  /* ── Populate card with data ── */
  function renderWeather(data) {
    const { name, sys, weather, main, wind, visibility: vis } = data;
    const w = weather[0];

    // Theme
    applyTheme(w.main);

    // Location & date
    cityName.textContent = name;
    const now = new Date();
    countryDate.textContent = `${sys.country} · ${now.toLocaleDateString('pt-BR', { weekday:'long', day:'numeric', month:'long' })}`;

    // Icon
    weatherIcon.src = WeatherService.iconUrl(w.icon);
    weatherIcon.alt = w.description;

    // Temps
    tempValue.textContent = Math.round(main.temp);
    tempMin.textContent   = `↓ ${Math.round(main.temp_min)}°`;
    tempMax.textContent   = `↑ ${Math.round(main.temp_max)}°`;
    feelsLike.textContent = `Sensação: ${Math.round(main.feels_like)}°C`;
    weatherDesc.textContent = w.description;

    // Stats
    humidity.textContent  = `${main.humidity}%`;
    windSpeed.textContent = `${Math.round(wind.speed * 3.6)} km/h`;
    pressure.textContent  = `${main.pressure} hPa`;
    visibility.textContent = vis ? `${(vis / 1000).toFixed(1)} km` : '—';

    // Sun times
    const toLocal = (ts) => {
      const d = new Date((ts + data.timezone) * 1000);
      return d.toISOString().substr(11, 5);
    };
    sunrise.textContent = toLocal(sys.sunrise);
    sunset.textContent  = toLocal(sys.sunset);

    showCard();
  }

  function renderForecast(forecastData) {
    const days = WeatherService.aggregateForecast(forecastData);
    forecastStrip.innerHTML = '';
    const frag = document.createDocumentFragment();
    days.forEach(d => {
      const item = document.createElement('div');
      item.className = 'forecast-item';
      item.innerHTML = `
        <span class="forecast-day">${capitalize(d.dayName.replace('.',''))}</span>
        <img class="forecast-icon" src="${WeatherService.iconUrl(d.icon, '')}" alt="${d.desc}" />
        <span class="forecast-temp">${d.tempMax}°</span>
        <span class="forecast-min">${d.tempMin}°</span>
      `;
      frag.appendChild(item);
    });
    forecastStrip.appendChild(frag);
  }

  /* ── Helpers ── */
  function capitalize(str) {
    return str.charAt(0).toUpperCase() + str.slice(1);
  }

  /* ── API Key Modal ── */
  const apiModal    = document.getElementById('apiModal');
  const apiKeyInput = document.getElementById('apiKeyInput');
  const saveApiBtn  = document.getElementById('saveApiBtn');

  function showApiModal(onSave) {
    apiModal.classList.remove('hidden');
    apiKeyInput.focus();
    saveApiBtn.onclick = () => {
      const key = apiKeyInput.value.trim();
      if (!key || key.length < 20) {
        apiKeyInput.style.borderColor = '#f87171';
        return;
      }
      Config.setKey(key);
      apiModal.classList.add('hidden');
      onSave();
    };
    apiKeyInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') saveApiBtn.click();
    });
  }

  return {
    showLoading, showCard, showError, showPrompt,
    renderWeather, renderForecast, applyTheme,
    showApiModal,
  };
})();
