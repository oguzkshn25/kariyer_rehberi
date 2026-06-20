import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { User, Mail, Shield, Calendar, ChevronLeft, Clock } from 'lucide-react';
import { useAuth } from '@/hooks/useAuth';
import Navbar from '@/components/Navbar';

export default function Profil() {
  const navigate = useNavigate();
  const { user, isAuthenticated, isLoading } = useAuth();

  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      navigate('/login?redirect=/profil');
    }
  }, [isAuthenticated, isLoading, navigate]);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="animate-spin w-8 h-8 border-3 border-blue-600 border-t-transparent rounded-full" />
      </div>
    );
  }

  if (!isAuthenticated || !user) return null;

  const isAdmin = user.role === 'admin';

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar scrolled={true} />

      <div className="pt-24 pb-16 px-4 md:px-6">
        <div className="max-w-[600px] mx-auto">
          <button
            onClick={() => navigate('/')}
            className="inline-flex items-center gap-1 text-sm text-blue-600 hover:text-blue-700 transition-colors mb-6"
          >
            <ChevronLeft size={16} />
            Anasayfa
          </button>

          {/* Profile Card */}
          <div className="bg-white rounded-2xl border border-gray-200 shadow-card overflow-hidden">
            {/* Cover */}
            <div className="h-24 bg-blue-600" />

            {/* Avatar & Info */}
            <div className="px-6 pb-6">
              <div className="relative -mt-10 mb-4">
                {user.avatar ? (
                  <img
                    src={user.avatar}
                    alt={user.name || 'Profil'}
                    className="w-20 h-20 rounded-2xl border-4 border-white shadow-lg object-cover"
                  />
                ) : (
                  <div className="w-20 h-20 rounded-2xl border-4 border-white shadow-lg bg-blue-100 flex items-center justify-center">
                    <User size={32} className="text-blue-600" />
                  </div>
                )}
              </div>

              <h1 className="text-2xl font-display text-gray-900 mb-1">
                {user.name || 'İsimsiz Kullanıcı'}
              </h1>

              <div className="flex items-center gap-2 mb-6">
                <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium ${
                  isAdmin ? 'bg-purple-50 text-purple-700 border border-purple-100' : 'bg-gray-100 text-gray-600 border border-gray-200'
                }`}>
                  <Shield size={10} />
                  {isAdmin ? 'Yonetici' : 'Uye'}
                </span>
              </div>

              {/* Info Fields */}
              <div className="space-y-4">
                <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl">
                  <div className="w-9 h-9 rounded-lg bg-blue-100 flex items-center justify-center shrink-0">
                    <Mail size={16} className="text-blue-600" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-500">E-posta</p>
                    <p className="text-sm font-medium text-gray-900">{user.email || 'Belirtilmemis'}</p>
                  </div>
                </div>

                <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl">
                  <div className="w-9 h-9 rounded-lg bg-emerald-100 flex items-center justify-center shrink-0">
                    <Clock size={16} className="text-emerald-600" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-500">Son Giris</p>
                    <p className="text-sm font-medium text-gray-900">
                      {user.lastSignInAt ? new Date(user.lastSignInAt).toLocaleDateString('tr-TR') : 'Bilinmiyor'}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl">
                  <div className="w-9 h-9 rounded-lg bg-amber-100 flex items-center justify-center shrink-0">
                    <Calendar size={16} className="text-amber-600" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-500">Uye Olma Tarihi</p>
                    <p className="text-sm font-medium text-gray-900">
                      {user.createdAt ? new Date(user.createdAt).toLocaleDateString('tr-TR') : 'Bilinmiyor'}
                    </p>
                  </div>
                </div>
              </div>

              {isAdmin && (
                <div className="mt-6 pt-5 border-t border-gray-100">
                  <button
                    onClick={() => navigate('/admin')}
                    className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-blue-600 text-white text-sm font-medium hover:bg-blue-700 transition-colors"
                  >
                    <Shield size={16} />
                    Admin Paneline Git
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
