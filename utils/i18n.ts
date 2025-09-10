// ===========================================
// src/i18n/index.js
// ===========================================
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as Localization from 'expo-localization';
import { I18n } from 'i18n-js';

// Import translations
import en from '../locales/en.json';
import fr from '../locales/fr.json';

// Create i18n instance
const i18n = new I18n({
  en,
  fr
});

// Set the locale once at the beginning of your app
i18n.locale = Localization.getLocales()[0].languageTag;

// Enable fallbacks
i18n.enableFallback = true;

// Set default locale
i18n.defaultLocale = 'en';

// Storage key for persisted language
const LANGUAGE_STORAGE_KEY = '@app_language';

// Initialize i18n with stored language preference
export const initializeI18n = async () => {
  try {
    const storedLanguage = await AsyncStorage.getItem(LANGUAGE_STORAGE_KEY);
    if (storedLanguage) {
      i18n.locale = storedLanguage;
    } else {
        const locales = Localization.getLocales();
      
      // Use device locale if no stored preference
      const deviceLocale =locales && locales.length > 0 && locales[0].languageCode
          ? locales[0].languageCode
          : 'en';
      i18n.locale = deviceLocale;
    }
  } catch (error) {
    console.error('Error initializing i18n:', error);
    i18n.locale = 'en'; // Fallback to English
  }
};

// Save language preference
export const setLanguage = async (languageCode:string) => {
  try {
    i18n.locale = languageCode;
    await AsyncStorage.setItem(LANGUAGE_STORAGE_KEY, languageCode);
  } catch (error) {
    console.error('Error saving language preference:', error);
  }
};

// Get current language
export const getCurrentLanguage = () => {
  return i18n.locale;
};

// Get available languages
export const getAvailableLanguages = () => {
  return [
    { code: 'en', name: 'English', flag: '🇺🇸' },
    { code: 'fr', name: 'Français', flag: '🇫🇷' }
  ];
};

export { i18n };
export const t = (key:string, options = {}) => {
  return i18n.t(key, options);
};