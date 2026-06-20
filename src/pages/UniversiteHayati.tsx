import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { Plus, BookOpen } from 'lucide-react';
import gsap from 'gsap';
import { trpc } from '@/providers/trpc';
import Navbar from '@/components/Navbar';
import DeneyimKarti from '@/components/DeneyimKarti';
import FiltreSidebar from '@/components/FiltreSidebar';

export default function UniversiteHayati() {
  const headerRef = useRef<HTMLDivElement>(null);
  const { data: deneyimList, isLoading } = trpc.deneyim.list.useQuery({ tur: 'universite-hayati' });

  useEffect(() => {
    if (headerRef.current) {
      gsap.fromTo(headerRef.current, { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5, ease: 'power2.out' });
    }
  }, []);

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar scrolled={true} />

      <div className="pt-20 pb-16 px-4 md:px-6">
        <div className="max-w-[1200px] mx-auto">
          <div ref={headerRef} className="mb-8">
            <Link to="/" className="inline-flex items-center gap-1 text-sm text-blue-600 hover:text-blue-700 transition-colors mb-4">
              <span className="text-lg">&#8592;</span> Anasayfa
            </Link>
            <div className="flex items-start justify-between">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <BookOpen size={16} className="text-emerald-600" />
                  <span className="text-xs font-medium text-emerald-600">Üniversite Öğrencisi</span>
                </div>
                <h1 className="text-3xl md:text-4xl font-display text-gray-900 mb-2">
                  Üniversite Hayatı Deneyimleri
                </h1>
                <p className="text-base text-gray-500">
                  Staj, Erasmus, çift anadal ve sonrası hakkında gerçek deneyimler
                </p>
              </div>
              <Link to="/paylas" className="hidden md:flex items-center gap-1.5 px-4 py-2 rounded-full bg-blue-600 text-white text-sm font-medium hover:bg-blue-700 transition-colors">
                <Plus size={14} />
                Deneyim Paylaş
              </Link>
            </div>
          </div>

          <div className="flex flex-col lg:flex-row gap-6">
            <aside className="w-full lg:w-[280px] shrink-0">
              <div className="lg:sticky lg:top-24">
                <FiltreSidebar variant="hayat" />
              </div>
            </aside>

            <div className="flex-1 space-y-6">
              {isLoading ? (
                <div className="flex justify-center py-12">
                  <div className="animate-spin w-8 h-8 border-3 border-blue-600 border-t-transparent rounded-full" />
                </div>
              ) : !deneyimList?.length ? (
                <div className="text-center py-16">
                  <p className="text-gray-500">Henüz onaylanmış deneyim bulunmuyor.</p>
                  <Link to="/paylas" className="text-blue-600 text-sm mt-2 inline-block hover:underline">
                    İlk deneyimi sen paylaş!
                  </Link>
                </div>
              ) : (
                deneyimList.map((deneyim, i) => (
                  <DeneyimKarti key={deneyim.id} deneyim={deneyim} index={i} variant="hayat" />
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
