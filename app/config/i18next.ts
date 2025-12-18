import i18next from "i18next";
import {initReactI18next} from 'react-i18next';
import resources from "~locales"
import store from '~redux/store'

export const init = () => {
  const lng = store.getState().language.languageCode
  
  return (
    i18next
      .use(initReactI18next)
      .init({
        compatibilityJSON: 'v3',
        resources,
        lng: lng,
        fallbackLng: 'en',
        interpolation: {
          escapeValue: false
        }
      })
  )
}

export default i18next