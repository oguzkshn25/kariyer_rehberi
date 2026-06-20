import { useState, useRef, useEffect } from 'react';
import { MapPin, ThumbsUp, ThumbsDown, Lightbulb, ChevronDown, Banknote } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface DeneyimKartiProps {
  deneyim: {
    id: number;
    tur: string;
    universite?: string | null;
    bolum?: string | null;
    unvan?: string | null;
    sirket?: string | null;
    sektor?: string | null;
    sehir: string;
    deneyimYili?: number | null;
    maasMin?: number | null;
    maasMax?: number | null;
    nedenSectim?: string | null;
    kariyerYolum?: string | null;
    artilar: string[] | unknown;
    eksiler: string[] | unknown;
    tavsiyeler?: string | null;
    kariyerDegisikligi?: string | null;
    etiket?: string | null;
    etiketRenk?: string | null;
    onayDurumu: string;
  };
  index?: number;
  showMaas?: boolean;
  variant?: 'universite' | 'hayat' | 'kariyer';
}

const etiketStyles: Record<string, string> = {
  primary: 'bg-blue-50 text-blue-700 border-blue-100',
  success: 'bg-emerald-50 text-emerald-700 border-emerald-100',
  warning: 'bg-amber-50 text-amber-700 border-amber-100',
};

const accordionTitles: Record<string, string> = {
  universite: '"Keske bilseydim" tavsiyeleri',
  hayat: 'Tavsiyeler',
  kariyer: 'Kariyer degisikligi hikayem',
};

export default function DeneyimKarti({ deneyim, index = 0, showMaas = false, variant = 'universite' }: DeneyimKartiProps) {
  const [accordionOpen, setAccordionOpen] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);
  const artilarRef = useRef<HTMLDivElement>(null);
  const eksilerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const card = cardRef.current;
    if (!card) return;

    gsap.fromTo(card, { y: 40, opacity: 0 }, {
      y: 0, opacity: 1, duration: 0.6, ease: 'power2.out', delay: index * 0.12,
      scrollTrigger: { trigger: card, start: 'top 85%', toggleActions: 'play none none none' },
    });
    if (artilarRef.current) {
      gsap.fromTo(artilarRef.current, { x: -30, opacity: 0 }, {
        x: 0, opacity: 1, duration: 0.5, ease: 'power2.out', delay: 0.3 + index * 0.12,
        scrollTrigger: { trigger: card, start: 'top 85%', toggleActions: 'play none none none' },
      });
    }
    if (eksilerRef.current) {
      gsap.fromTo(eksilerRef.current, { x: 30, opacity: 0 }, {
        x: 0, opacity: 1, duration: 0.5, ease: 'power2.out', delay: 0.4 + index * 0.12,
        scrollTrigger: { trigger: card, start: 'top 85%', toggleActions: 'play none none none' },
      });
    }
  }, [index]);

  const artilarList = (deneyim.artilar as string[]) || [];
  const eksilerList = (deneyim.eksiler as string[]) || [];

  const accordionContent = deneyim.tavsiyeler || deneyim.kariyerDegisikligi || '';
  const accordionTitle = accordionTitles[variant] || 'Tavsiyeler';

  const title = deneyim.universite || deneyim.unvan || 'Deneyim';
  const subtitle = deneyim.bolum || deneyim.sirket || '';
  const description = deneyim.nedenSectim || deneyim.kariyerYolum || '';

  return (
    <div ref={cardRef} className="bg-white rounded-2xl border border-gray-200 p-6 md:p-8 shadow-card hover:shadow-card-hover transition-all duration-300 hover:-translate-y-1">
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-1 flex-wrap">
            {deneyim.etiket && (
              <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${etiketStyles[deneyim.etiketRenk || 'primary']}`}>
                {deneyim.etiket}
              </span>
            )}
            {deneyim.deneyimYili && (
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-amber-50 text-amber-700 border border-amber-100">
                {deneyim.deneyimYili} yil deneyim
              </span>
            )}
          </div>
          <h3 className="text-xl font-semibold text-gray-900">{title}</h3>
          {subtitle && <p className="text-sm text-blue-600 font-medium mt-0.5">{subtitle}</p>}
          {deneyim.sektor && deneyim.sektor !== deneyim.sirket && (
            <p className="text-xs text-gray-500 mt-0.5">{deneyim.sektor}</p>
          )}
        </div>
        <div className="flex items-center gap-1 text-gray-400 text-xs shrink-0 ml-3">
          <MapPin size={13} />
          <span>{deneyim.sehir}</span>
        </div>
      </div>

      {showMaas && deneyim.maasMin && deneyim.maasMax && (
        <div className="flex items-center gap-1.5 mb-4 p-2.5 bg-emerald-50 rounded-lg border border-emerald-100">
          <Banknote size={14} className="text-emerald-600" />
          <span className="text-sm font-semibold text-emerald-700">
            t{deneyim.maasMin}k - t{deneyim.maasMax}k / ay
          </span>
        </div>
      )}

      {description && (
        <div className="mb-4">
          <p className="text-sm text-gray-600 leading-relaxed">{description}</p>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-4">
        <div ref={artilarRef} className="bg-emerald-50 rounded-xl border border-emerald-100/60 p-4">
          <div className="flex items-center gap-1.5 mb-2">
            <ThumbsUp size={14} className="text-emerald-600" />
            <span className="text-xs font-semibold text-emerald-700 uppercase tracking-wide">Artilar</span>
          </div>
          <ul className="space-y-1.5">
            {artilarList.map((a, i) => (
              <li key={i} className="text-sm text-gray-700 leading-relaxed flex items-start gap-2">
                <span className="w-1 h-1 rounded-full bg-emerald-400 mt-2 shrink-0" />
                {a}
              </li>
            ))}
          </ul>
        </div>

        <div ref={eksilerRef} className="bg-red-50 rounded-xl border border-red-100/60 p-4">
          <div className="flex items-center gap-1.5 mb-2">
            <ThumbsDown size={14} className="text-red-500" />
            <span className="text-xs font-semibold text-red-600 uppercase tracking-wide">Eksiler</span>
          </div>
          <ul className="space-y-1.5">
            {eksilerList.map((e, i) => (
              <li key={i} className="text-sm text-gray-700 leading-relaxed flex items-start gap-2">
                <span className="w-1 h-1 rounded-full bg-red-300 mt-2 shrink-0" />
                {e}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {accordionContent && (
        <div className="border-t border-gray-100 pt-4">
          <button
            onClick={() => setAccordionOpen(!accordionOpen)}
            className="flex items-center gap-2 text-sm text-blue-600 font-medium hover:text-blue-700 transition-colors w-full"
          >
            <Lightbulb size={14} />
            <span>{accordionTitle}</span>
            <ChevronDown size={14} className={`ml-auto transition-transform duration-300 ${accordionOpen ? 'rotate-180' : ''}`} />
          </button>
          <div className={`overflow-hidden transition-all duration-400 ${accordionOpen ? 'max-h-96 opacity-100 mt-3' : 'max-h-0 opacity-0'}`}
            style={{ transition: 'max-height 400ms cubic-bezier(0.4, 0, 0.2, 1), opacity 300ms ease' }}>
            <p className="text-sm text-gray-600 leading-relaxed pl-5">{accordionContent}</p>
          </div>
        </div>
      )}
    </div>
  );
}
