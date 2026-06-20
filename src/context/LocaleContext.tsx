import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";

export type Locale = "tr" | "en";

const DEFAULT_LOCALE: Locale = "tr";

const translations = {
  tr: {
    appName: "Kariyer Rehberi",
    userType: "Kullanıcı Türü",
    shareExperience: "Deneyim Paylaş",
    guest: "Misafir",
    login: "Giriş Yap",
    signUp: "Hesap Oluştur",
    profile: "Profilim",
    adminPanel: "Admin Paneli",
    logout: "Çıkış Yap",
    emailMode: "Üniversite e-posta",
    linkedinMode: "LinkedIn hesabı",
    emailPlaceholder: "kullanici@universite.edu",
    passwordPlaceholder: "Şifreniz",
    linkedinPlaceholder: "https://www.linkedin.com/in/kullaniciadi",
    loginNote: "Sadece .edu e-posta adresiyle giriş yapabilir veya yeni hesap oluşturabilirsiniz.",
    linkedinNote: "LinkedIn profil adresinizi girin. Firebase'e uygun giriş verisi olarak hazırlanacaktır.",
    invalidEmailPassword: "Lütfen geçerli .edu e-posta adresi ve en az 6 karakterli şifre girin.",
    invalidLinkedinUrl: "Lütfen geçerli bir LinkedIn profil URLsi girin.",
    accountCreated: "Hesabınız oluşturuldu ve giriş yapıldı.",
    loginSuccess: "Firebase ile giriş yapıldı.",
    linkedinReady: "LinkedIn bilgisi alındı. Firebase tarafı için uygun formata hazır.",
    accountExists: "Bu e-posta zaten kullanımda. Lütfen giriş yapmayı deneyin.",
    accountNotFound: "Hesap bulunamadı. Yeni kullanıcı oluşturmak için kayıt seçeneğini kullanın.",
    wrongPassword: "Şifre yanlış. Lütfen tekrar deneyin.",
    invalidCredential: "Bu hesapla henüz kayıt oluşturulmamış. Lütfen önce hesap oluşturun.",
    firebaseError: "Firebase ile giriş yapılırken hata oluştu.",
    genericError: "Giriş sırasında bir hata oluştu. Lütfen tekrar deneyin.",
    requestError: "Giriş verisi gönderilirken bir hata oluştu.",
    formSubmit: "Giriş Bilgilerini Gönder",
    createAccountSubmit: "Hesap Oluştur",
    submitLoading: "Gönderiliyor...",
    appIntro: "Üniversite veya iş deneyimlerinizi paylaşın, karar verirken fikir edinin.",
    loginTitle: "Giriş Yap",
    createTitle: "Hesap Oluştur",
    loginLink: "Giriş Yap",
    profileLink: "Profilim",
    adminLink: "Admin Paneli",
    logoutLink: "Çıkış Yap",
    userTypes: [
      { label: "Lise Öğrencisi", value: "lise", path: "/universite-bolum" },
      { label: "Üniversite Öğrencisi", value: "uni", path: "/universite-hayati" },
      { label: "Mezun", value: "mezun", path: "/kariyer-is" },
    ],
  },
  en: {
    appName: "Career Guide",
    userType: "User Type",
    shareExperience: "Share Experience",
    guest: "Guest",
    login: "Login",
    signUp: "Create Account",
    profile: "My Profile",
    adminPanel: "Admin Panel",
    logout: "Sign Out",
    emailMode: "University Email",
    linkedinMode: "LinkedIn Account",
    emailPlaceholder: "user@university.edu",
    passwordPlaceholder: "Your password",
    linkedinPlaceholder: "https://www.linkedin.com/in/username",
    loginNote: "Log in with a .edu email or create a new account.",
    linkedinNote: "Enter your LinkedIn profile URL. This will be prepared for Firebase.",
    invalidEmailPassword: "Please enter a valid .edu email and at least 6-character password.",
    invalidLinkedinUrl: "Please enter a valid LinkedIn profile URL.",
    accountCreated: "Account created and logged in.",
    loginSuccess: "Logged in with Firebase.",
    linkedinReady: "LinkedIn data received and prepared in Firebase-compatible format.",
    accountExists: "This email is already in use. Please try login.",
    accountNotFound: "Account not found. Use register to create one.",
    wrongPassword: "Wrong password. Please try again.",
    invalidCredential: "No account exists for this credential yet. Please register first.",
    firebaseError: "Firebase login failed.",
    genericError: "An error occurred during login. Please try again.",
    requestError: "There was an error sending login data.",
    formSubmit: "Submit Login",
    createAccountSubmit: "Create Account",
    submitLoading: "Submitting...",
    appIntro: "Share your university or work experiences, and help others decide.",
    loginTitle: "Login",
    createTitle: "Create Account",
    loginLink: "Login",
    profileLink: "My Profile",
    adminLink: "Admin Panel",
    logoutLink: "Sign Out",
    userTypes: [
      { label: "High School Student", value: "lise", path: "/universite-bolum" },
      { label: "University Student", value: "uni", path: "/universite-hayati" },
      { label: "Graduate", value: "mezun", path: "/kariyer-is" },
    ],
  },
};

const LocaleContext = createContext<{
  locale: Locale;
  setLocale: (locale: Locale) => void;
  t: typeof translations.tr;
} | null>(null);

export function LocaleProvider({ children }: { children: ReactNode }) {
  const [locale, setLocale] = useState<Locale>(DEFAULT_LOCALE);

  useEffect(() => {
    const stored = window.localStorage.getItem("locale") as Locale | null;
    if (stored === "tr" || stored === "en") {
      setLocale(stored);
    }
  }, []);

  useEffect(() => {
    window.localStorage.setItem("locale", locale);
  }, [locale]);

  const value = useMemo(
    () => ({
      locale,
      setLocale,
      t: translations[locale],
    }),
    [locale],
  );

  return <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>;
}

export function useLocale() {
  const context = useContext(LocaleContext);
  if (!context) {
    throw new Error("useLocale must be used within LocaleProvider");
  }
  return context;
}
