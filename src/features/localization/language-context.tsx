import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type PropsWithChildren,
} from 'react'
export type Language = 'en' | 'ta'
const translations: Record<string, string> = {
  Shop: 'கடை',
  Collections: 'தொகுப்புகள்',
  'New arrivals': 'புதிய வரவுகள்',
  'Our story': 'எங்கள் கதை',
  Contact: 'தொடர்பு',
  'Make an enquiry': 'விசாரணை செய்யுங்கள்',
  Explore: 'ஆராயுங்கள்',
  'Search products': 'தயாரிப்புகளைத் தேடுங்கள்',
  'Search the collection': 'தொகுப்பைத் தேடுங்கள்',
}
const LanguageContext = createContext<{
  language: Language
  toggle: () => void
  t: (value: string) => string
} | null>(null)
export function LanguageProvider({ children }: PropsWithChildren) {
  const [language, setLanguage] = useState<Language>(
    () => (localStorage.getItem('atelier-language') as Language) || 'en',
  )
  useEffect(() => {
    localStorage.setItem('atelier-language', language)
    document.documentElement.lang = language === 'ta' ? 'ta' : 'en'
  }, [language])
  const value = useMemo(
    () => ({
      language,
      toggle: () => setLanguage((current) => (current === 'en' ? 'ta' : 'en')),
      t: (value: string) => (language === 'ta' ? (translations[value] ?? value) : value),
    }),
    [language],
  )
  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
}
// The hook is intentionally co-located with its provider and context value.
// eslint-disable-next-line react-refresh/only-export-components
export function useLanguage() {
  const context = useContext(LanguageContext)
  if (!context) throw new Error('useLanguage must be used inside LanguageProvider')
  return context
}
