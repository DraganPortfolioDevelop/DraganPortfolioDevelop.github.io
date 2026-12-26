(function () {
  'use strict';

  const GA_ID = 'G-BHPCC4YGP1';

  let started = false;
  let phoneListenerAdded = false;

  window.startSalonAnalytics = function () {

    // Bez saglasnosti nema analitike.
    if (window.SLF_ANALYTICS_CONSENT !== true) {
      return;
    }

    window['ga-disable-' + GA_ID] = false;

    window.dataLayer = window.dataLayer || [];

    window.gtag = window.gtag || function () {
      window.dataLayer.push(arguments);
    };

    // Google Consent Mode v2.
    window.gtag('consent', 'default', {
      analytics_storage: 'denied',
      ad_storage: 'denied',
      ad_user_data: 'denied',
      ad_personalization: 'denied',
      functionality_storage: 'denied',
      personalization_storage: 'denied',
      security_storage: 'granted'
    });

    window.gtag('consent', 'update', {
      analytics_storage: 'granted',
      ad_storage: 'denied',
      ad_user_data: 'denied',
      ad_personalization: 'denied'
    });

    if (!started) {
      window.gtag('js', new Date());

      window.gtag('config', GA_ID, {
        send_page_view: false,
        allow_google_signals: false,
        allow_ad_personalization_signals: false
      });

      const script = document.createElement('script');

      script.async = true;
      script.src =
        'https://www.googletagmanager.com/gtag/js?id=' + GA_ID;

      document.head.appendChild(script);

      started = true;
    }

    // Šaljemo pregled stranice bez query parametara.
    window.gtag('event', 'page_view', {
      page_location:
        window.location.origin + window.location.pathname,
      page_title: document.title
    });

    // Pratimo samo klik na telefonski link.
    // Nikada ne šaljemo sam broj telefona.
    if (!phoneListenerAdded) {

      document.addEventListener('click', function (event) {

        const link = event.target.closest('a[href^="tel:"]');

        if (
          link &&
          window.SLF_ANALYTICS_CONSENT === true &&
          typeof window.gtag === 'function'
        ) {
          window.gtag('event', 'phone_click', {
            contact_method: 'phone'
          });
        }

      });

      phoneListenerAdded = true;
    }
  };

  // Naknadno povlačenje saglasnosti.
  window.stopSalonAnalytics = function () {

    window.SLF_ANALYTICS_CONSENT = false;

    window['ga-disable-' + GA_ID] = true;

    if (typeof window.gtag === 'function') {
      window.gtag('consent', 'update', {
        analytics_storage: 'denied',
        ad_storage: 'denied',
        ad_user_data: 'denied',
        ad_personalization: 'denied'
      });
    }
  };

})();
