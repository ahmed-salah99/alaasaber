import { createContext, useCallback, useContext, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';

// كل نص في الموقع مكتوب مرتين في مكانه: t('عربي', 'English') أو t(['عربي', 'English'])
const LangContext = createContext(null);
const KEY = 'lang';

const readLang = () => {
  const asked = new URLSearchParams(window.location.search).get(KEY);
  if (asked === 'ar' || asked === 'en') return asked;
  try {
    return window.localStorage.getItem(KEY) === 'en' ? 'en' : 'ar';
  } catch {
    return 'ar';
  }
};

const head = {
  ar: ['علاء صابر عبدالله أحمد | معلم علوم وفيزياء', 'موقع الأستاذ علاء صابر عبدالله أحمد - معلم علوم وفيزياء'],
  en: ['Alaa Saber Abdullah Ahmed | Science and Physics Teacher', 'The website of Alaa Saber Abdullah Ahmed, a science and physics teacher in Dammam.'],
};

export function LangProvider({ children }) {
  const [lang, setLang] = useState(readLang);
  const place = useRef(null);

  useLayoutEffect(() => {
    const root = document.documentElement;
    root.lang = lang;
    root.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.title = head[lang][0];
    document.querySelector('meta[name="description"]')?.setAttribute('content', head[lang][1]);
    // الزائر يبقى في نفس القسم بعد تغيير اللغة
    if (place.current) {
      const { id, ratio } = place.current;
      const section = document.getElementById(id);
      if (section) window.scrollTo({ top: section.offsetTop + ratio * section.offsetHeight, behavior: 'instant' });
      place.current = null;
    }
  }, [lang]);

  useEffect(() => {
    try { window.localStorage.setItem(KEY, lang); } catch { /* التخزين مغلق: نكتفي بالرابط */ }
  }, [lang]);

  const toggle = useCallback(() => {
    const y = window.scrollY;
    const section = [...document.querySelectorAll('main > [id]')].reverse().find((el) => el.offsetTop <= y + 1);
    place.current = section && { id: section.id, ratio: (y - section.offsetTop) / section.offsetHeight };
    const next = lang === 'ar' ? 'en' : 'ar';
    const url = new URL(window.location.href);
    if (next === 'en') url.searchParams.set(KEY, 'en'); else url.searchParams.delete(KEY);
    window.history.replaceState(window.history.state, '', url);
    setLang(next);
  }, [lang]);

  const value = useMemo(() => {
    const i = lang === 'ar' ? 0 : 1;
    return { lang, toggle, t: (ar, en) => (Array.isArray(ar) ? ar[i] : [ar, en][i]) };
  }, [lang, toggle]);

  return <LangContext.Provider value={value}>{children}</LangContext.Provider>;
}

export const useLang = () => useContext(LangContext);
