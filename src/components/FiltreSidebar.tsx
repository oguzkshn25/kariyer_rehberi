import { Search } from 'lucide-react';
import { useState } from 'react';

interface FiltreSidebarProps {
  variant?: 'universite' | 'hayat' | 'kariyer';
}

export default function FiltreSidebar({ variant = 'universite' }: FiltreSidebarProps) {
  const [okul, setOkul] = useState('');
  const [bolum, setBolum] = useState('');
  const [sehir, setSehir] = useState('');
  const [sektor, setSektor] = useState('');
  const [unvan, setUnvan] = useState('');

  const isKariyer = variant === 'kariyer';

  return (
    <div className="bg-white rounded-2xl border border-gray-200 p-6 shadow-card">
      <h3 className="text-lg font-semibold text-gray-900 mb-5">Filtrele</h3>
      <div className="space-y-4">
        {/* Universite / Okul or Sirket / Sektor */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1.5">
            {isKariyer ? 'Sirket / Sektor' : 'Universite / Okul'}
          </label>
          <input
            type="text"
            value={isKariyer ? sektor : okul}
            onChange={(e) => isKariyer ? setSektor(e.target.value) : setOkul(e.target.value)}
            placeholder={isKariyer ? 'Sektor ara...' : 'Okul ara...'}
            className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 text-sm text-gray-700 placeholder:text-gray-400 focus:outline-none focus:border-blue-600 focus:ring-3 focus:ring-blue-600/10 transition-all"
          />
        </div>

        {/* Bolum or Unvan / Alan */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1.5">
            {isKariyer ? 'Unvan / Alan' : 'Bolum'}
          </label>
          <input
            type="text"
            value={isKariyer ? unvan : bolum}
            onChange={(e) => isKariyer ? setUnvan(e.target.value) : setBolum(e.target.value)}
            placeholder={isKariyer ? 'Bolum ara...' : 'Bolum ara...'}
            className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 text-sm text-gray-700 placeholder:text-gray-400 focus:outline-none focus:border-blue-600 focus:ring-3 focus:ring-blue-600/10 transition-all"
          />
        </div>

        {/* Sehir */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1.5">Sehir</label>
          <input
            type="text"
            value={sehir}
            onChange={(e) => setSehir(e.target.value)}
            placeholder="Sehir ara..."
            className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 text-sm text-gray-700 placeholder:text-gray-400 focus:outline-none focus:border-blue-600 focus:ring-3 focus:ring-blue-600/10 transition-all"
          />
        </div>

        {/* Uygula butonu */}
        <button className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-blue-600 text-white text-sm font-medium hover:bg-blue-700 transition-colors">
          <Search size={14} />
          Uygula
        </button>
      </div>
    </div>
  );
}
