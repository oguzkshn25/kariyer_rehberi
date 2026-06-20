import { useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { GraduationCap, BookOpen, Briefcase, ArrowRight } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import ParticleCanvas from '../components/ParticleCanvas';
import Navbar from '../components/Navbar';

gsap.registerPlugin(ScrollTrigger);

const selectionCards = [
  {
    id: 'lise',
    title: 'Lise Ogrencisiyim',
    subtitle: 'Universite ve bolum secimi yapiyorum',
    description: 'Gercek ogrencilerden universite deneyimleri, bolum yorumlari ve "keske bilseydim" tavsiyeleri.',
    cta: 'Hikayeleri gor',
    icon: GraduationCap,
    color: '#2563EB',
    path: '/universite-bolum',
    borderHover: 'hover:border-blue-600',
  },
  {
    id: 'uni',
    title: 'Universite Ogrencisiyim',
    subtitle: 'Universite hayatimi daha iyi gecirmek istiyorum',
    description: 'Staj, Erasmus, cift anadal ve mezuniyet sonrasi yollar hakkinda gercek deneyimler.',
    cta: 'Hikayeleri gor',
    icon: BookOpen,
    color: '#059669',
    path: '/universite-hayati',
    borderHover: 'hover:border-emerald-600',
  },
  {
    id: 'mezun',
    title: 'Mezunum',
    subtitle: 'Kariyer yolumu sekillendiriyorum',
    description: 'Is hayati, kariyer degisiklikleri ve maas araliklari hakkinda durust hikayeler.',
    cta: 'Hikayeleri gor',
    icon: Briefcase,
    color: '#F59E0B',
    path: '/kariyer-is',
    borderHover: 'hover:border-amber-500',
  },
];

export default function Home() {
  const navigate = useNavigate();
  const logoRef = useRef<HTMLDivElement>(null);
  const badgeRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const descRef = useRef<HTMLParagraphElement>(null);
  const cardsContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

    // Logo animation
    tl.fromTo(
      logoRef.current,
      { scale: 0.8, opacity: 0 },
      { scale: 1, opacity: 1, duration: 0.6, ease: 'back.out(1.7)' }
    );

    // Badge animation
    tl.fromTo(
      badgeRef.current,
      { y: 20, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.5 },
      '-=0.2'
    );

    // Title animation (SplitText yerine basit fade)
    tl.fromTo(
      titleRef.current,
      { y: 40, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.5 },
      '-=0.2'
    );

    // Description animation
    tl.fromTo(
      descRef.current,
      { y: 20, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.5 },
      '-=0.3'
    );

    // Cards scroll animation
    const cards = cardsContainerRef.current?.children;
    if (cards) {
      Array.from(cards).forEach((card, i) => {
        gsap.fromTo(
          card,
          { y: 60, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
            ease: 'power3.out',
            delay: i * 0.15,
            scrollTrigger: {
              trigger: cardsContainerRef.current,
              start: 'top 85%',
              toggleActions: 'play none none none',
            },
          }
        );
      });
    }
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 relative">
      <ParticleCanvas />
      <Navbar />

      {/* Hero Section */}
      <section className="relative z-10 flex flex-col items-center justify-center min-h-screen px-6 pt-16">
        <div className="max-w-[640px] w-full text-center">
          {/* Logo */}
          <div ref={logoRef} className="flex items-center justify-center gap-3 mb-5">
            <div className="w-12 h-12 bg-blue-600 rounded-xl flex items-center justify-center text-white font-bold text-xl shadow-lg">
              K
            </div>
            <span className="text-2xl font-semibold text-gray-900">Kariyer Rehberi</span>
          </div>

          {/* Badge */}
          <div ref={badgeRef} className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-50 text-blue-600 text-xs font-medium mb-8">
            <span className="w-1.5 h-1.5 rounded-full bg-blue-600" />
            Gercek insanlar, gercek deneyimler
          </div>

          {/* Title */}
          <h1
            ref={titleRef}
            className="font-display text-4xl md:text-5xl text-gray-900 mb-5 leading-tight"
          >
            Kariyer Rehberi'ne Hos Geldin
          </h1>

          {/* Description */}
          <p
            ref={descRef}
            className="text-lg text-gray-500 leading-relaxed mb-12 max-w-[480px] mx-auto"
          >
            Tanim yazilari degil, gercek deneyimler. Hangi asamada oldugunu sec, sana uygun hikayeleri gosterelim.
          </p>
        </div>

        {/* Selection Cards */}
        <div
          ref={cardsContainerRef}
          className="w-full max-w-[960px] grid grid-cols-1 md:grid-cols-3 gap-6 px-4"
        >
          {selectionCards.map((card) => (
            <button
              key={card.id}
              onClick={() => navigate(card.path)}
              className={`bg-white rounded-2xl border border-gray-200 p-8 text-left shadow-card hover:shadow-card-hover transition-all duration-300 hover:-translate-y-1 ${card.borderHover} group cursor-pointer`}
            >
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center mb-4"
                style={{ backgroundColor: card.color + '15' }}
              >
                <card.icon size={20} style={{ color: card.color }} />
              </div>

              <h3 className="text-lg font-semibold text-gray-900 mb-1">{card.title}</h3>
              <p
                className="text-sm font-medium mb-3"
                style={{ color: card.color }}
              >
                {card.subtitle}
              </p>
              <p className="text-sm text-gray-500 leading-relaxed mb-5">{card.description}</p>

              <span
                className="inline-flex items-center gap-1.5 text-sm font-semibold group-hover:gap-2.5 transition-all"
                style={{ color: card.color }}
              >
                {card.cta}
                <ArrowRight size={14} />
              </span>
            </button>
          ))}
        </div>

        {/* Footer note */}
        <p className="mt-10 text-xs text-gray-400 text-center max-w-[400px]">
          Her icerik gercek kisiler tarafindan yazilmis ve editorlerimiz tarafindan onaylanmistir.
        </p>
      </section>
    </div>
  );
}
