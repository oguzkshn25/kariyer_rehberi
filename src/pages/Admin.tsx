import { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { CheckCircle, XCircle, Clock, Shield, ChevronLeft, ThumbsUp, ThumbsDown } from 'lucide-react';
import gsap from 'gsap';
import { trpc } from '@/providers/trpc';
import { useAuth } from '@/hooks/useAuth';
import Navbar from '@/components/Navbar';

type TabType = 'lise' | 'universite' | 'mezun';

const tabs: { id: TabType; label: string }[] = [
  { id: 'lise', label: 'Lise' },
  { id: 'universite', label: 'Universite' },
  { id: 'mezun', label: 'Mezun' },
];

export default function Admin() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<TabType>('lise');
  const { user, isLoading: authLoading } = useAuth();
  const headerRef = useRef<HTMLDivElement>(null);
  const utils = trpc.useUtils();

  const { data: bekleyenList, isLoading } = trpc.deneyim.listBekleyen.useQuery();

  const updateStatusMutation = trpc.deneyim.updateStatus.useMutation({
    onSuccess: () => {
      utils.deneyim.listBekleyen.invalidate();
      utils.deneyim.list.invalidate();
    },
  });

  useEffect(() => {
    if (!authLoading && (!user || user.role !== 'admin')) {
      navigate('/');
    }
  }, [user, authLoading, navigate]);

  useEffect(() => {
    if (headerRef.current) {
      gsap.fromTo(headerRef.current, { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5, ease: 'power2.out' });
    }
  }, []);

  if (authLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="animate-spin w-8 h-8 border-3 border-blue-600 border-t-transparent rounded-full" />
      </div>
    );
  }

  if (!user || user.role !== 'admin') return null;

  const filtered = (bekleyenList || []).filter((d) => {
    if (activeTab === 'lise') return d.tur === 'lise';
    if (activeTab === 'universite') return d.tur === 'universite-hayati';
    return d.tur === 'kariyer';
  });

  const handleApprove = (id: number) => {
    updateStatusMutation.mutate({ id, onayDurumu: 'onaylandi' });
  };

  const handleReject = (id: number) => {
    updateStatusMutation.mutate({ id, onayDurumu: 'reddedildi' });
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar scrolled={true} />

      <div className="pt-24 pb-16 px-4 md:px-6">
        <div className="max-w-[900px] mx-auto">
          {/* Header */}
          <div ref={headerRef} className="mb-8">
            <button
              onClick={() => navigate('/')}
              className="inline-flex items-center gap-1 text-sm text-blue-600 hover:text-blue-700 transition-colors mb-4"
            >
              <ChevronLeft size={16} />
              Anasayfa
            </button>
            <div className="flex items-center gap-3 mb-2">
              <Shield size={20} className="text-blue-600" />
              <h1 className="text-3xl md:text-4xl font-display text-gray-900">
                Admin Paneli
              </h1>
            </div>
            <p className="text-base text-gray-500">
              Bekleyen deneyim paylaşımlarını incele ve onayla.
            </p>
          </div>

          {/* Tabs */}
          <div className="flex gap-0 mb-8 border-b border-gray-200">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-5 py-3 text-sm font-medium transition-colors border-b-2 -mb-px ${
                  activeTab === tab.id
                    ? 'border-blue-600 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Stats */}
          <div className="bg-blue-50 rounded-xl border border-blue-100 p-4 mb-6 flex items-center gap-3">
            <Clock size={18} className="text-blue-600" />
            <span className="text-sm text-blue-700">
              <strong>{bekleyenList?.length ?? 0}</strong> deneyim onay bekliyor
            </span>
          </div>

          {/* Content */}
          {isLoading ? (
            <div className="flex justify-center py-12">
              <div className="animate-spin w-8 h-8 border-3 border-blue-600 border-t-transparent rounded-full" />
            </div>
          ) : filtered.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-20">
              <div className="w-14 h-14 bg-emerald-50 rounded-full flex items-center justify-center mb-4">
                <CheckCircle size={28} className="text-emerald-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-700 mb-1">
                Bekleyen deneyim yok
              </h3>
              <p className="text-sm text-gray-500">Tum basvurular incelendi.</p>
            </div>
          ) : (
            <div className="space-y-6">
              {filtered.map((item) => (
                <div key={item.id} className="bg-white rounded-2xl border border-gray-200 p-6 shadow-card">
                  <div className="flex items-center justify-between mb-4">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-amber-50 text-amber-600 text-xs font-medium border border-amber-100">
                      <Clock size={12} />
                      Onay Bekliyor
                    </span>
                  </div>

                  <h3 className="text-lg font-semibold text-gray-900">
                    {item.universite || item.unvan}
                  </h3>
                  <p className="text-sm text-blue-600 font-medium mt-0.5">
                    {item.bolum || item.sirket}
                    {item.sektor ? ` · ${item.sektor}` : ''}
                  </p>

                  {(item.nedenSectim || item.kariyerYolum) && (
                    <p className="text-sm text-gray-600 mt-3 leading-relaxed line-clamp-3">
                      {item.nedenSectim || item.kariyerYolum}
                    </p>
                  )}

                  {/* Artilar / Eksiler preview */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mt-4">
                    <div className="bg-emerald-50 rounded-lg border border-emerald-100/60 p-3">
                      <div className="flex items-center gap-1.5 mb-2">
                        <ThumbsUp size={12} className="text-emerald-600" />
                        <p className="text-xs font-semibold text-emerald-700">Artilar</p>
                      </div>
                      <ul className="space-y-1">
                        {(item.artilar as string[] || []).slice(0, 2).map((a, i) => (
                          <li key={i} className="text-xs text-gray-600 flex items-start gap-1.5">
                            <span className="w-1 h-1 rounded-full bg-emerald-400 mt-1.5 shrink-0" />
                            {a}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div className="bg-red-50 rounded-lg border border-red-100/60 p-3">
                      <div className="flex items-center gap-1.5 mb-2">
                        <ThumbsDown size={12} className="text-red-500" />
                        <p className="text-xs font-semibold text-red-600">Eksiler</p>
                      </div>
                      <ul className="space-y-1">
                        {(item.eksiler as string[] || []).slice(0, 2).map((e, i) => (
                          <li key={i} className="text-xs text-gray-600 flex items-start gap-1.5">
                            <span className="w-1 h-1 rounded-full bg-red-300 mt-1.5 shrink-0" />
                            {e}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="flex gap-3 mt-5">
                    <button
                      onClick={() => handleApprove(item.id)}
                      disabled={updateStatusMutation.isPending}
                      className="flex items-center gap-1.5 px-4 py-2 rounded-lg bg-emerald-600 text-white text-sm font-medium hover:bg-emerald-700 transition-colors disabled:opacity-50"
                    >
                      <CheckCircle size={14} />
                      Onayla
                    </button>
                    <button
                      onClick={() => handleReject(item.id)}
                      disabled={updateStatusMutation.isPending}
                      className="flex items-center gap-1.5 px-4 py-2 rounded-lg bg-red-600 text-white text-sm font-medium hover:bg-red-700 transition-colors disabled:opacity-50"
                    >
                      <XCircle size={14} />
                      Reddet
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
