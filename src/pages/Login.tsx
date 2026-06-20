import { useEffect, useState, type FormEvent } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Linkedin, ShieldCheck, XCircle } from 'lucide-react';
import { signInWithEmailAndPassword, createUserWithEmailAndPassword } from 'firebase/auth';
import { auth } from '@/lib/firebase';
import { useAuth } from '@/hooks/useAuth';
import { useLocale } from '@/context/LocaleContext';

type LoginMode = 'email' | 'linkedin';

function isEduEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.edu$/i.test(value.trim());
}

function isLinkedinProfileUrl(value: string) {
  return /^https:\/\/(www\.)?linkedin\.com\/in\/[A-Za-z0-9_-]+\/?$/i.test(value.trim());
}

export default function Login() {
  const location = useLocation();
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();
  const { locale, t } = useLocale();
  const [mode, setMode] = useState<LoginMode>('email');
  const [isRegister, setIsRegister] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [linkedinUrl, setLinkedinUrl] = useState('');
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const searchParams = new URLSearchParams(location.search);
  const redirect = searchParams.get('redirect') || '/';

  useEffect(() => {
    if (isAuthenticated) {
      navigate(redirect);
    }
  }, [isAuthenticated, navigate, redirect]);

  const emailIsValid = isEduEmail(email);
  const passwordIsValid = password.trim().length >= 6;
  const linkedinIsValid = isLinkedinProfileUrl(linkedinUrl);

  const canSubmit =
    mode === 'email'
      ? emailIsValid && passwordIsValid
      : linkedinIsValid;

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    setMessage(null);

    if (!canSubmit) {
      setError(
        mode === 'email'
          ? t.invalidEmailPassword
          : t.invalidLinkedinUrl,
      );
      return;
    }

    try {
      setIsSubmitting(true);

      if (mode === 'email') {
        if (isRegister) {
          try {
            await createUserWithEmailAndPassword(auth, email.trim(), password);
            setMessage(t.accountCreated);
          } catch (registerError: any) {
            if (registerError.code === 'auth/email-already-in-use') {
              setError(t.accountExists);
              return;
            }
            setError(registerError.message || t.firebaseError);
            return;
          }
        } else {
          try {
            await signInWithEmailAndPassword(auth, email.trim(), password);
            setMessage(t.loginSuccess);
          } catch (signInError: any) {
            if (
              signInError.code === 'auth/user-not-found' ||
              signInError.code === 'auth/invalid-credential'
            ) {
              setError(t.accountNotFound);
              return;
            } else if (signInError.code === 'auth/wrong-password') {
              setError(t.wrongPassword);
              return;
            } else {
              setError(signInError.message || t.firebaseError);
              return;
            }
          }
        }
      } else {
        const payload = {
          provider: 'linkedin',
          email: '',
          password: '',
          providerId: linkedinUrl.trim(),
        };
        const response = await fetch('/api/auth/credentials', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        });
        const data = await response.json();

        if (!response.ok) {
          setError(data?.error || t.requestError);
          return;
        }

        setMessage(t.linkedinReady);
      }

      navigate(redirect);
    } catch (err) {
      setError(t.genericError);
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
      <div className="w-full max-w-[500px]">
        <div className="text-center mb-8">
          <div className="w-14 h-14 bg-blue-600 rounded-xl flex items-center justify-center text-white font-bold text-2xl mx-auto mb-4 shadow-lg">
            K
          </div>
          <h1 className="text-3xl font-display text-gray-900 mb-2">{t.appName}</h1>
          <p className="text-sm text-gray-500">
            {t.appIntro}
          </p>
        </div>

        <div className="bg-white rounded-3xl border border-gray-200 p-8 shadow-card">
          <h2 className="text-xl font-semibold text-gray-900 mb-4 text-center">
            {mode === 'email' ? (isRegister ? t.createTitle : t.loginTitle) : t.linkedinMode}
          </h2>

          <div className="grid grid-cols-2 gap-2 mb-6">
            <button
              type="button"
              onClick={() => setMode('email')}
              className={`rounded-2xl border px-3.5 py-2 text-sm font-medium transition ${
                mode === 'email'
                  ? 'border-blue-600 bg-blue-50 text-blue-700'
                  : 'border-gray-200 bg-white text-gray-600 hover:border-gray-300'
              }`}
            >
              {t.emailMode}
            </button>
            <button
              type="button"
              onClick={() => setMode('linkedin')}
              className={`rounded-2xl border px-3.5 py-2 text-sm font-medium transition ${
                mode === 'linkedin'
                  ? 'border-blue-600 bg-blue-50 text-blue-700'
                  : 'border-gray-200 bg-white text-gray-600 hover:border-gray-300'
              }`}
            >
              {t.linkedinMode}
            </button>
          </div>

          {mode === 'email' ? (
            <div className="grid grid-cols-2 gap-2 mb-5">
              <button
                type="button"
                onClick={() => setIsRegister(false)}
                className={`rounded-2xl border px-3.5 py-2 text-sm font-medium transition ${
                  !isRegister
                    ? 'border-blue-600 bg-blue-50 text-blue-700'
                    : 'border-gray-200 bg-white text-gray-600 hover:border-gray-300'
                }`}
              >
                {t.login}
              </button>
              <button
                type="button"
                onClick={() => setIsRegister(true)}
                className={`rounded-2xl border px-3.5 py-2 text-sm font-medium transition ${
                  isRegister
                    ? 'border-blue-600 bg-blue-50 text-blue-700'
                    : 'border-gray-200 bg-white text-gray-600 hover:border-gray-300'
                }`}
              >
                {t.signUp}
              </button>
            </div>
          ) : null}

          <form onSubmit={handleSubmit} className="space-y-5">
            {mode === 'email' ? (
              <>
                <label className="block">
                  <span className="text-sm font-medium text-gray-700">{t.emailMode}</span>
                  <input
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    placeholder={t.emailPlaceholder}
                    className="mt-2 w-full rounded-2xl border border-gray-200 px-4 py-3 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                    type="email"
                    autoComplete="email"
                  />
                </label>

                <label className="block">
                  <span className="text-sm font-medium text-gray-700">{t.passwordPlaceholder}</span>
                  <input
                    value={password}
                    onChange={(event) => setPassword(event.target.value)}
                    placeholder={t.passwordPlaceholder}
                    className="mt-2 w-full rounded-2xl border border-gray-200 px-4 py-3 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                    type="password"
                    autoComplete="current-password"
                  />
                </label>
                <p className="text-xs text-gray-400">
                  {locale === 'tr'
                    ? 'Şifre en az 6 karakter olmalıdır. E-posta adresi .edu ile bitmelidir.'
                    : 'Password must be at least 6 characters and email must end with .edu.'}
                </p>
              </>
            ) : (
              <>
                <label className="block">
                  <span className="text-sm font-medium text-gray-700">LinkedIn profil URL'si</span>
                  <div className="mt-2 flex items-center gap-3 rounded-2xl border border-gray-200 bg-white px-4 py-3">
                    <Linkedin className="text-blue-600" size={18} />
                    <input
                      value={linkedinUrl}
                      onChange={(event) => setLinkedinUrl(event.target.value)}
                      placeholder={t.linkedinPlaceholder}
                      className="w-full border-0 bg-transparent p-0 text-sm outline-none"
                      type="url"
                    />
                  </div>
                </label>
                <p className="text-xs text-gray-400">
                  {t.linkedinNote}
                </p>
              </>
            )}

            {error ? (
              <div className="rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700 flex items-start gap-2">
                <XCircle size={18} />
                <span>{error}</span>
              </div>
            ) : null}

            {message ? (
              <div className="rounded-2xl border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-700 flex items-start gap-2">
                <ShieldCheck size={18} />
                <span>{message}</span>
              </div>
            ) : null}

            <button
              disabled={!canSubmit || isSubmitting}
              type="submit"
              className="w-full rounded-2xl bg-blue-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isSubmitting
                ? t.submitLoading
                : mode === 'email'
                ? isRegister
                  ? t.createAccountSubmit
                  : t.login
                : t.linkedinMode}
            </button>
          </form>

        </div>

        <button
          onClick={() => navigate('/')}
          className="w-full mt-4 text-center text-sm text-blue-600 hover:text-blue-700 transition-colors"
        >
          {locale === 'tr' ? 'Anasayfaya Dön' : 'Back to homepage'}
        </button>
      </div>
    </div>
  );
}
