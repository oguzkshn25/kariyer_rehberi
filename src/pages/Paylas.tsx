import { useState, useRef, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { GraduationCap, BookOpen, Briefcase, Send, CheckCircle } from 'lucide-react';
import gsap from 'gsap';
import { useAuth } from '@/hooks/useAuth';
import { trpc } from '@/providers/trpc';
import Navbar from '@/components/Navbar';

type DeneyimTuru = 'lise' | 'uni' | 'mezun';

const deneyimTurleri = [
  {
    id: 'lise' as DeneyimTuru,
    title: 'Lise Ogrencisi / Mezun',
    subtitle: 'Universite & bolum deneyimi',
    icon: GraduationCap,
  },
  {
    id: 'uni' as DeneyimTuru,
    title: 'Universite Ogrencisi',
    subtitle: 'Universite hayati deneyimi',
    icon: BookOpen,
  },
  {
    id: 'mezun' as DeneyimTuru,
    title: 'Mezun / Calisan',
    subtitle: 'Kariyer & is hayati deneyimi',
    icon: Briefcase,
  },
];

const turToApiTur = {
  lise: 'lise' as const,
  uni: 'universite-hayati' as const,
  mezun: 'kariyer' as const,
};

export default function Paylas() {
  const navigate = useNavigate();
  const location = useLocation();
  const { isAuthenticated, isLoading: authLoading } = useAuth();
  const [selectedTur, setSelectedTur] = useState<DeneyimTuru>('lise');
  const [submitted, setSubmitted] = useState(false);
  const formRef = useRef<HTMLDivElement>(null);

  const createMutation = trpc.deneyim.create.useMutation({
    onSuccess: () => setSubmitted(true),
  });

  useEffect(() => {
    if (!authLoading && !isAuthenticated) {
      navigate(`/login?redirect=${encodeURIComponent(location.pathname)}`);
    }
  }, [isAuthenticated, authLoading, navigate, location.pathname]);

  useEffect(() => {
    if (formRef.current) {
      gsap.fromTo(formRef.current, { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, ease: 'power2.out' });
    }
  }, []);

  const [formData, setFormData] = useState({
    unvan: '',
    sirket: '',
    sehir: '',
    deneyimYili: '',
    maasMin: '',
    maasMax: '',
    kariyerYolum: '',
    artilar: '',
    eksiler: '',
    kariyerDegisikligi: '',
    universite: '',
    bolum: '',
    nedenSectim: '',
    tavsiyeler: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    createMutation.mutate({
      tur: turToApiTur[selectedTur],
      unvan: formData.unvan || undefined,
      sirket: formData.sirket || undefined,
      sektor: formData.sirket || undefined,
      sehir: formData.sehir,
      deneyimYili: formData.deneyimYili ? parseInt(formData.deneyimYili) : undefined,
      maasMin: formData.maasMin ? parseInt(formData.maasMin) : undefined,
      maasMax: formData.maasMax ? parseInt(formData.maasMax) : undefined,
      kariyerYolum: formData.kariyerYolum || undefined,
      artilar: formData.artilar.split('\n').filter(s => s.trim()),
      eksiler: formData.eksiler.split('\n').filter(s => s.trim()),
      kariyerDegisikligi: formData.kariyerDegisikligi || undefined,
      universite: formData.universite || undefined,
      bolum: formData.bolum || undefined,
      nedenSectim: formData.nedenSectim || undefined,
      tavsiyeler: formData.tavsiyeler || undefined,
    });
  };

  if (authLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="animate-spin w-8 h-8 border-3 border-blue-600 border-t-transparent rounded-full" />
      </div>
    );
  }

  if (!isAuthenticated) return null;

  if (submitted) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navbar scrolled={true} />
        <div className="flex items-center justify-center min-h-screen pt-16 px-4">
          <div className="text-center">
            <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <CheckCircle size={32} className="text-emerald-600" />
            </div>
            <h2 className="text-2xl font-display text-gray-900 mb-2">Teşekkürler!</h2>
            <p className="text-gray-500 max-w-[360px] mx-auto mb-6">
              Deneyiminiz başarıyla gönderildi. Editörlerimiz tarafından incelendikten sonra yayına alınacaktır.
            </p>
            <button
              onClick={() => navigate('/')}
              className="px-6 py-2.5 rounded-xl bg-blue-600 text-white text-sm font-medium hover:bg-blue-700 transition-colors"
            >
              Anasayfaya Dön
            </button>
          </div>
        </div>
      </div>
    );
  }

  const inputClass = "w-full px-4 py-3 rounded-xl border border-gray-300 text-sm text-gray-700 placeholder:text-gray-400 focus:outline-none focus:border-blue-600 focus:ring-[3px] focus:ring-blue-600/10 transition-all bg-white";
  const labelClass = "block text-sm font-medium text-gray-700 mb-1.5";

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar scrolled={true} />

      <div ref={formRef} className="pt-24 pb-16 px-4 md:px-6">
        <div className="max-w-[720px] mx-auto">
          <div className="mb-8">
            <h1 className="text-3xl md:text-4xl font-display text-gray-900 mb-2">
              Deneyimini Paylaş
            </h1>
            <p className="text-base text-gray-500">
              Gerçek deneyimler başkalarının doğru kararlar almasına yardımcı olur.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-8">
            {/* Bolum 1: Deneyim Turu */}
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-4">
                Hangi deneyimi paylasmak istiyorsun?
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {deneyimTurleri.map((tur) => (
                  <button
                    key={tur.id}
                    type="button"
                    onClick={() => setSelectedTur(tur.id)}
                    className={`p-5 rounded-xl border-2 text-left transition-all ${
                      selectedTur === tur.id
                        ? 'border-blue-600 bg-blue-50'
                        : 'border-gray-200 bg-white hover:border-gray-300'
                    }`}
                  >
                    <tur.icon
                      size={24}
                      className={`mb-3 ${selectedTur === tur.id ? 'text-blue-600' : 'text-gray-400'}`}
                    />
                    <p className={`text-sm font-semibold ${selectedTur === tur.id ? 'text-blue-700' : 'text-gray-900'}`}>
                      {tur.title}
                    </p>
                    <p className="text-xs text-gray-500 mt-0.5">{tur.subtitle}</p>
                  </button>
                ))}
              </div>
            </div>

            {/* Bolum 2: Temel Bilgiler */}
            <div className="bg-white rounded-2xl border border-gray-200 p-6 md:p-8 shadow-card">
              <h3 className="text-lg font-semibold text-gray-900 mb-5">Temel Bilgiler</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className={labelClass}>Unvan / Pozisyon</label>
                  <input type="text" placeholder="or. Frontend Developer" className={inputClass}
                    value={formData.unvan} onChange={(e) => setFormData({ ...formData, unvan: e.target.value })} />
                </div>
                <div>
                  <label className={labelClass}>Sirket / Sektor</label>
                  <input type="text" placeholder="or. Teknoloji, Finans" className={inputClass}
                    value={formData.sirket} onChange={(e) => setFormData({ ...formData, sirket: e.target.value })} />
                </div>
                <div>
                  <label className={labelClass}>
                    Sehir <span className="text-red-500">*</span>
                  </label>
                  <input type="text" placeholder="or. Istanbul" className={inputClass} required
                    value={formData.sehir} onChange={(e) => setFormData({ ...formData, sehir: e.target.value })} />
                </div>
                <div>
                  <label className={labelClass}>Toplam Deneyim (yil)</label>
                  <input type="number" placeholder="or. 3" className={inputClass}
                    value={formData.deneyimYili} onChange={(e) => setFormData({ ...formData, deneyimYili: e.target.value })} />
                </div>
              </div>

              <div className="mt-4">
                <label className={labelClass}>Maas Araligi (aylik, bin TL)</label>
                <div className="grid grid-cols-2 gap-4">
                  <input type="number" placeholder="Min (or. 30)" className={inputClass}
                    value={formData.maasMin} onChange={(e) => setFormData({ ...formData, maasMin: e.target.value })} />
                  <input type="number" placeholder="Max (or. 50)" className={inputClass}
                    value={formData.maasMax} onChange={(e) => setFormData({ ...formData, maasMax: e.target.value })} />
                </div>
              </div>
            </div>

            {/* Bolum 3: Egitim */}
            <div className="bg-white rounded-2xl border border-gray-200 p-6 md:p-8 shadow-card">
              <h3 className="text-lg font-semibold text-gray-900 mb-5">Eğitim Bilgileri</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className={labelClass}>Üniversite / Okul</label>
                  <input type="text" placeholder="Üniversite adı" className={inputClass}
                    value={formData.universite} onChange={(e) => setFormData({ ...formData, universite: e.target.value })} />
                </div>
                <div>
                  <label className={labelClass}>Bölüm</label>
                  <input type="text" placeholder="Bölüm adı" className={inputClass}
                    value={formData.bolum} onChange={(e) => setFormData({ ...formData, bolum: e.target.value })} />
                </div>
              </div>
            </div>

            {/* Bolum 4: Deneyim Icerigi */}
            <div className="bg-white rounded-2xl border border-gray-200 p-6 md:p-8 shadow-card">
              <h3 className="text-lg font-semibold text-gray-900 mb-5">Deneyim Icerigi</h3>

              <div className="mb-4">
                <label className={labelClass}>Neden sectim?</label>
                <textarea rows={3} placeholder="Neden bu bolum/is? Kisaca anlat..."
                  className={`${inputClass} resize-none`}
                  value={formData.nedenSectim} onChange={(e) => setFormData({ ...formData, nedenSectim: e.target.value })} />
              </div>

              <div className="mb-4">
                <label className={labelClass}>Kariyer yolum / Deneyim ozeti</label>
                <textarea rows={4} placeholder="Nereden nereye geldim? Kisaca anlat..."
                  className={`${inputClass} resize-none`}
                  value={formData.kariyerYolum} onChange={(e) => setFormData({ ...formData, kariyerYolum: e.target.value })} />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className={labelClass}>
                    Artilar <span className="text-red-500">*</span> (her satira bir madde)
                  </label>
                  <textarea rows={4} placeholder="Begenligin seyler..." required
                    className={`${inputClass} resize-none`}
                    value={formData.artilar} onChange={(e) => setFormData({ ...formData, artilar: e.target.value })} />
                </div>
                <div>
                  <label className={labelClass}>
                    Eksiler <span className="text-red-500">*</span> (her satira bir madde)
                  </label>
                  <textarea rows={4} placeholder="Zorluk cektigin seyler..." required
                    className={`${inputClass} resize-none`}
                    value={formData.eksiler} onChange={(e) => setFormData({ ...formData, eksiler: e.target.value })} />
                </div>
              </div>

              <div className="mt-4">
                <label className={labelClass}>
                  Tavsiyeler / "Keske bilseydim"
                </label>
                <textarea rows={3} placeholder="Baskalarina ne onerirsin..."
                  className={`${inputClass} resize-none`}
                  value={formData.tavsiyeler} onChange={(e) => setFormData({ ...formData, tavsiyeler: e.target.value })} />
              </div>

              <div className="mt-4">
                <label className={labelClass}>
                  Kariyer degisikligi deneyimim (istege bagli)
                </label>
                <textarea rows={3} placeholder="Alan degistirdiysen anlat..."
                  className={`${inputClass} resize-none`}
                  value={formData.kariyerDegisikligi} onChange={(e) => setFormData({ ...formData, kariyerDegisikligi: e.target.value })} />
              </div>
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={createMutation.isPending}
              className="w-full flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-blue-600 text-white text-base font-semibold hover:bg-blue-700 transition-colors shadow-lg shadow-blue-600/20 disabled:opacity-50"
            >
              <Send size={18} />
              {createMutation.isPending ? 'Gonderiliyor...' : 'Deneyimini Paylas'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
