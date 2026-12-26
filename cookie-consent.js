(function () {
  'use strict';

  const STORAGE_KEY = 'salon_lafolie_cookie_consent_v1';

  let consent = null;
  let analyticsScriptLoading = false;

  try {
    consent = JSON.parse(localStorage.getItem(STORAGE_KEY));
  } catch (error) {
    consent = null;
  }

  // Analitika je podrazumevano isključena.
  window.SLF_ANALYTICS_CONSENT =
    consent?.analytics === true;

  function saveConsent(analytics) {
    const choice = {
      necessary: true,
      analytics: analytics,
      updatedAt: new Date().toISOString()
    };

    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(choice)
      );
    } catch (error) {
      console.warn('Consent preference could not be saved.');
    }

    consent = choice;
    window.SLF_ANALYTICS_CONSENT = analytics;

    if (analytics) {
      enableAnalytics();
    } else {
      if (typeof window.stopSalonAnalytics === 'function') {
        window.stopSalonAnalytics();
      }
    }

    banner.hidden = true;
    settings.hidden = true;
    reopenButton.hidden = false;
  }

  function enableAnalytics() {
    if (typeof window.startSalonAnalytics === 'function') {
      window.startSalonAnalytics();
      return;
    }

    if (analyticsScriptLoading) return;

    analyticsScriptLoading = true;

    const script = document.createElement('script');
    script.src = '/analytics.js';
    script.async = true;

    script.onload = function () {
      analyticsScriptLoading = false;

      if (
        window.SLF_ANALYTICS_CONSENT &&
        typeof window.startSalonAnalytics === 'function'
      ) {
        window.startSalonAnalytics();
      }
    };

    script.onerror = function () {
      analyticsScriptLoading = false;
      console.warn('Google Analytics could not be loaded.');
    };

    document.head.appendChild(script);
  }

  // Glavni baner.
  const banner = document.createElement('section');

  banner.id = 'slf-cookie-banner';
  banner.setAttribute('role', 'dialog');
  banner.setAttribute('aria-label', 'Podešavanje kolačića');

  banner.innerHTML = `
    <div class="slf-cookie-content">

      <div class="slf-cookie-heading">
        <span class="slf-cookie-brand">Salon La Folie</span>
        <span class="slf-cookie-decoration">Privatnost</span>
      </div>

      <h2>Vaša privatnost nam je važna</h2>

      <p>
        Koristimo neophodne kolačiće za pravilno
        funkcionisanje sajta. Uz vašu saglasnost možemo
        koristiti analitičke kolačiće kako bismo razumeli
        kako posetioci koriste naš sajt i poboljšali
        njihovo iskustvo.
      </p>

      <div class="slf-cookie-categories">

        <div class="slf-cookie-category">
          <div>
            <strong>Neophodni kolačići</strong>
            <small>Potrebni za funkcionisanje sajta.</small>
          </div>
          <span class="slf-cookie-always">Uvek aktivni</span>
        </div>

        <div class="slf-cookie-category">
          <div>
            <strong>Analitički kolačići</strong>
            <small>Google Analytics – statistika poseta.</small>
          </div>
          <span class="slf-cookie-optional">Opcioni</span>
        </div>

      </div>

      <div class="slf-cookie-actions">
        <button id="slf-accept-all" class="slf-cookie-primary">
          Prihvati sve
        </button>

        <button id="slf-reject-all" class="slf-cookie-secondary">
          Odbij neobavezne
        </button>

        <button id="slf-open-settings" class="slf-cookie-settings">
          Podešavanja kolačića
        </button>
      </div>

      <div class="slf-cookie-footer">
        Salon La Folie · Vaša privatnost, naš prioritet
      </div>

    </div>
  `;

  // Podešavanja analitičkih kolačića.
  const settings = document.createElement('div');

  settings.id = 'slf-cookie-settings';
  settings.hidden = true;

  settings.innerHTML = `
    <div class="slf-settings-panel">

      <h3>Podešavanja privatnosti</h3>

      <p>
        Možete izabrati da li dozvoljavate korišćenje
        analitičkih kolačića.
      </p>

      <label class="slf-cookie-toggle">
        <input
          type="checkbox"
          id="slf-analytics-toggle"
        >
        <span>Dozvoljavam analitičke kolačiće</span>
      </label>

      <div class="slf-settings-actions">
        <button id="slf-save-settings" class="slf-cookie-primary">
          Sačuvaj izbor
        </button>

        <button id="slf-back-settings" class="slf-cookie-secondary">
          Nazad
        </button>
      </div>

    </div>
  `;

  // Dugme za naknadnu promenu saglasnosti.
  const reopenButton = document.createElement('button');

  reopenButton.id = 'slf-cookie-reopen';
  reopenButton.type = 'button';
  reopenButton.textContent = 'Privatnost';
  reopenButton.setAttribute(
    'aria-label',
    'Promeni podešavanja kolačića'
  );

  reopenButton.hidden = true;

  document.body.appendChild(banner);
  document.body.appendChild(settings);
  document.body.appendChild(reopenButton);

  const analyticsToggle =
    settings.querySelector('#slf-analytics-toggle');

  banner.querySelector('#slf-accept-all')
    .addEventListener('click', function () {
      saveConsent(true);
    });

  banner.querySelector('#slf-reject-all')
    .addEventListener('click', function () {
      saveConsent(false);
    });

  banner.querySelector('#slf-open-settings')
    .addEventListener('click', function () {
      analyticsToggle.checked = consent?.analytics === true;
      banner.hidden = true;
      settings.hidden = false;
    });

  settings.querySelector('#slf-save-settings')
    .addEventListener('click', function () {
      saveConsent(analyticsToggle.checked);
    });

  settings.querySelector('#slf-back-settings')
    .addEventListener('click', function () {
      settings.hidden = true;
      banner.hidden = false;
    });

  reopenButton.addEventListener('click', function () {
    banner.hidden = false;
    settings.hidden = true;
    reopenButton.hidden = true;

    analyticsToggle.checked = consent?.analytics === true;
  });

  // Ako je posetilac ranije prihvatio analitiku,
  // aktiviraj je ponovo bez prikazivanja banera.
  if (consent && consent.necessary === true) {
    banner.hidden = true;
    reopenButton.hidden = false;

    if (consent.analytics === true) {
      enableAnalytics();
    }
  }
})();
