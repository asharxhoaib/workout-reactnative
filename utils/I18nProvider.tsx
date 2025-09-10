import React, { createContext, useContext, useEffect, useState } from "react";
import { i18n, initializeI18n, setLanguage } from "./i18n";

const I18nContext = createContext({
  language: i18n.locale,
  setAppLanguage: (lang: string) => {},
});

export function I18nProvider({ children }: React.PropsWithChildren<{}>) {
  const [language, setLanguageState] = useState(i18n.locale);

  useEffect(() => {
    initializeI18n().then(() => setLanguageState(i18n.locale));
  }, []);

  const setAppLanguage = async (lang: string) => {
    await setLanguage(lang);
    setLanguageState(lang); // triggers re-render
  };

  return (
    <I18nContext.Provider value={{ language, setAppLanguage }}>
      {children}
    </I18nContext.Provider>
  );
}

export function useI18n() {
  return useContext(I18nContext);
}
