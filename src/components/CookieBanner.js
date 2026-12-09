import { useState, useEffect } from 'react';
import Cookies from 'js-cookie';

const consentUpdate = (value) => ({
  analytics_storage: value,
  ad_storage: value,
  ad_user_data: value,
  ad_personalization: value,
});

const buttonClass = 'min-h-11 flex-1 rounded-full px-5 text-sm font-bold transition-colors';

const CookieBanner = () => {
  const [showBanner, setShowBanner] = useState(false);

  useEffect(() => {
    if (!Cookies.get('ga_consent')) {
      setShowBanner(true);
    }
  }, []);

  const decide = (cookieValue, consentValue) => {
    Cookies.set('ga_consent', cookieValue, { expires: 365 });
    setShowBanner(false);
    window.gtag('consent', 'update', consentUpdate(consentValue));
  };

  if (!showBanner) return null;

  return (
    <div
      role="dialog"
      aria-label="Souhlas s cookies"
      className="fixed inset-x-3 bottom-[76px] z-40 rounded-2xl bg-forest-950 p-4 text-white shadow-2xl md:inset-x-auto md:bottom-5 md:left-5 md:max-w-sm"
    >
      <p className="m-0 text-sm leading-relaxed text-white/85">
        Používáme cookies k měření návštěvnosti a zlepšování webu.
      </p>
      <div className="mt-3 flex gap-2">
        <button
          type="button"
          onClick={() => decide('accepted', 'granted')}
          className={`${buttonClass} bg-brand-lime text-forest-950 hover:bg-white`}
        >
          Přijmout
        </button>
        <button
          type="button"
          onClick={() => decide('declined', 'denied')}
          className={`${buttonClass} border border-white/30 text-white hover:bg-white/10`}
        >
          Odmítnout
        </button>
      </div>
    </div>
  );
};

export default CookieBanner;
