export interface Deneyim {
  id: string;
  tur: 'lise' | 'universite-hayati' | 'kariyer';
  universite?: string;
  bolum?: string;
  unvan?: string;
  sirket?: string;
  sektor?: string;
  sehir: string;
  deneyimYili?: number;
  maasMin?: number;
  maasMax?: number;
  nedenSectim?: string;
  kariyerYolum?: string;
  artilar: string[];
  eksiler: string[];
  tavsiyeler?: string;
  kariyerDegisikligi?: string;
  etiket?: string;
  etiketRenk?: string;
  onayDurumu: 'onaylandi' | 'bekliyor' | 'reddedildi';
}

export const deneyimler: Deneyim[] = [
  // Universite & Bolum Deneyimleri
  {
    id: '1',
    tur: 'lise',
    universite: 'Koc Universitesi',
    bolum: 'Bilgisayar Muhendisligi',
    sehir: 'Istanbul',
    nedenSectim: 'YKS puanim bu bolume yetiyordu ve teknoloji sektorune olan ilgim vardi. Koc\'un yurt imkanlari ve burs olanaklari da kararimi etkiledi.',
    artilar: ['Kampus cok guzel ve modern.', 'Ogretim kadrosu gercekten kaliteli, akademisyenler ogrencilere yakin.', 'Erasmus ve staj imkanlari cok iyi.'],
    eksiler: ['Yasam maliyeti cok yuksek.', 'Ulasim sikintili, kampus sehir merkezine uzak.', 'Sosyal hayat biraz kisitli.'],
    tavsiyeler: 'Burs basvurusunu kesinlikle ihmal etmeyin. Yurt disi imkanlarini erken donemde arastirin. Kampus ici yasam icin bisiklet edinmek cok faydali.',
    onayDurumu: 'onaylandi',
  },
  {
    id: '2',
    tur: 'lise',
    universite: 'Istanbul Teknik Universitesi (ITU)',
    bolum: 'Makine Muhendisligi',
    sehir: 'Istanbul',
    nedenSectim: 'ITU\'nun muhendislik alanindaki prestiji ve mezunlarinin is bulma orani beni cekti. Ailem de tavsiye etti.',
    artilar: ['Sektorde ITU mezunu olmak cidi kapilar aciyor.', 'Kulupler ve sosyal etkinlikler cok zengin.', 'Laboratuvar altyapisi guclu.'],
    eksiler: ['Bazi hocalar cok klasik anlatiyor, ogrenciye zaman ayirmiyor.', 'Burokrasi bazen can sikici.', 'Yurt bulmak zor.'],
    tavsiyeler: 'Maslak\'ta ev bakmaya baslayin erkenden. Teknik cizim derslerine ciddi calisin, temelini saglam atin. Kuluplere katilin.',
    onayDurumu: 'onaylandi',
  },
  {
    id: '3',
    tur: 'lise',
    universite: 'Bogazici Universitesi',
    bolum: 'Psikoloji',
    sehir: 'Istanbul',
    nedenSectim: 'Psikolojiye olan tutkum ve Bogazici\'nin sosyal bilimler alanindaki guclu akademik yapisi beni cekti.',
    artilar: ['Akademik ozgurluk cok yuksek.', 'Hocalar arastirmaya tesvik ediyor.', 'Kampus atmosferi essiz, Bogaz manzarasi inanilmaz.'],
    eksiler: ['Is imkanlari muhendislik bolumlerine gore daha sinirli.', 'Mezun olduktan sonra yuksek lisans neredeyse zorunlu oluyor.'],
    tavsiyeler: 'Akademik kariyer dusunmuyorsaniz yan dal mutlaka yapin. Stajlari erkenden planlayin. Kampus disi sosyallesme imkanlarini degerlendirin.',
    onayDurumu: 'onaylandi',
  },
  {
    id: '4',
    tur: 'lise',
    universite: 'Orta Dogu Teknik Universitesi (ODTU)',
    bolum: 'Elektrik-Elektronik Muhendisligi',
    sehir: 'Ankara',
    nedenSectim: 'Teknolojiye olan merakim ve ODTU\'nun muhendislik alanindaki sohreti. Devlet universitesi oldugu icin maliyet de avantajli.',
    artilar: ['Ogretim uyesi kalitesi cok yuksek.', 'Arastirma imkanlari ve laboratuvarlar muhtesem.', 'Kampus hayati cok canli ve sosyal.'],
    eksiler: ['Ankara\'nin sosyal imkanlari Istanbul\'a gore sinirli.', 'Bazi bolumlerde kontenjan doldurma baskisi var.', 'Kafeterya ve yemek kalitesi degisken.'],
    tavsiyeler: 'Kampus icinde yurt kalmaya calisin, sehrin trafiginden kurtulursunuz. IEEE kuluune mutlaka katilin. Yaz stajlarini 2. siniftan itibaren dusunmeye baslayin.',
    onayDurumu: 'onaylandi',
  },
  // Universite Hayati Deneyimleri
  {
    id: '5',
    tur: 'universite-hayati',
    universite: 'Orta Dogu Teknik Universitesi (ODTU)',
    bolum: 'Endustri Muhendisligi',
    sehir: 'Ankara',
    etiket: 'Staj',
    etiketRenk: 'primary',
    nedenSectim: '3. sinifta bir lojistik firmasinda 2 aylik staj yaptim. Stajin basinda cok zorlandim cunku teorik bilgiyi pratige nasil aktaracagimi bilmiyordum. Ama sonunda gercek projelerde yer almak inanilmaz bir deneyimdi.',
    artilar: ['Gercek is ortamini gorme firsati harika.', 'Networking icin muhtesem.', 'CV\'ye somut bir katki sagliyor.'],
    eksiler: ['Ucret cok dusuk, neredeyse sembolik.', 'Bazi sirketler stajyerleri sadece fotokopi icin kullaniyor.', 'Arastirin.'],
    tavsiyeler: 'Staj yeri seciminde sirketin stajyerlere ne tur sorumluluklar verdigini mutlaka arastirin. Kucuk sirketlerde daha fazla gercek is deneyimi yasayabilirsiniz.',
    onayDurumu: 'onaylandi',
  },
  {
    id: '6',
    tur: 'universite-hayati',
    universite: 'Hacettepe Universitesi',
    bolum: 'Beslenme ve Diyetetik',
    sehir: 'Ankara',
    etiket: 'Bolum Hayati',
    etiketRenk: 'success',
    nedenSectim: 'Beslenme bolumunde okumak cok daha yogun ve zorlu bir surecti. Sadece teori degil, klinik pratik de var. Hastane uygulamalari cok degerliydi ama ayni zamanda cok yorucuydu.',
    artilar: ['Uygulama dersleri gercekten cok ogretici.', 'Hocalar sektorle ic ice.', 'Mezunlar genellikle is buluyor.'],
    eksiler: ['Lisans mufredati cok yogun.', 'Hafta sonlari bile calismaniz gerekiyor.', 'Sosyal hayata zaman ayirmak zor.'],
    tavsiyeler: 'Klinik donemlere kendinizi fiziksel ve mental olarak hazirlayin. Hocalarinizin onerdigi seminerlere katilin. Mezuniyet sonrasi uzmanlik icin plan yapin.',
    onayDurumu: 'onaylandi',
  },
  {
    id: '7',
    tur: 'universite-hayati',
    universite: 'Istanbul Universitesi',
    bolum: 'Hukuk',
    sehir: 'Istanbul',
    etiket: 'Erasmus',
    etiketRenk: 'warning',
    nedenSectim: '3. sinifta Almanya\'da Erasmus yaptim. Hem akademik hem kisisel olarak hayatimin en donusturucu deneyimiydi. Dil bariyerini asmak zorundaydim ve bu bana cok sey katti.',
    artilar: ['Farkli hukuk sistemlerini karsilastirmali ogrenmek inanilmaz.', 'Avrupa\'da baglanti kurmak kariyer icin degerli.', 'Kisisel gelisim.'],
    eksiler: ['Burokratik surec cok uzun ve stresli.', 'Yurt disinda gecim masraflari yuksek.', 'Donunce uyum sureci zor.'],
    tavsiyeler: 'Erasmus basvurusunu 1 sene once planlamaya baslayin. Gitmeden once temel Almanca ogrenin. Orada ogrenci topluluklarina katilin.',
    onayDurumu: 'onaylandi',
  },
  // Kariyer & Is Deneyimleri
  {
    id: '8',
    tur: 'kariyer',
    unvan: 'Backend Developer',
    sirket: 'Teknoloji',
    sektor: 'Anonim Sirket',
    sehir: 'Istanbul',
    deneyimYili: 4,
    maasMin: 55,
    maasMax: 75,
    kariyerYolum: 'Elektrik-Elektronik Muhendisligi mezunu oldum ama yazilima merak saldim. Mezun olduktan sonra 6 ay bootcamp yaptim, sonra junior developer olarak ise girdim.',
    artilar: ['Remote calisma imkani var.', 'Surekli yeni seyler ogreniyorum.', 'Ekip cok kaliteli ve paylasimci.'],
    eksiler: ['Fazla mesai bazen kacinilmaz oluyor.', 'Kariyer planlamasi belirsiz.', 'Yonetim net bir yol gostermiyor.'],
    kariyerDegisikligi: 'Muhendislikten yazilima gecis zorlu ama mumkun. Bootcamp seciminde cok arastirin ve kendi baslangic seviyenizi gercekci degerlendirin.',
    onayDurumu: 'onaylandi',
  },
  {
    id: '9',
    tur: 'kariyer',
    unvan: 'Insan Kaynaklari Uzmani',
    sirket: 'Perakende',
    sektor: 'Anonim Sirket',
    sehir: 'Istanbul',
    deneyimYili: 3,
    maasMin: 25,
    maasMax: 35,
    kariyerYolum: 'Isletme mezunuyum. Bircok staj yaptiktan sonra IK alaninin bana uygun oldugunu fark ettim. Kucuk bir firmayla basladim, simdi daha buyuk bir yapidayim.',
    artilar: ['Insanlarla calismayi seviyorsaniz bu is tatmin edici.', 'Sirketin kulturunu sekillendirme gucunuz var.'],
    eksiler: ['Maaslar sektore gore dusuk kalabiliyor.', 'Sirket yonetimine bagimlisiniz.', 'Yanlis isverene cok yorulabilirsiniz.'],
    kariyerDegisikligi: 'IK alaninda kariyer yapmak icin sertifika programlarini degerlendirin. Performans yonetimi ve ise alim surecleri konusunda kendinizi gelistirin.',
    onayDurumu: 'onaylandi',
  },
  {
    id: '10',
    tur: 'kariyer',
    unvan: 'Grafik Tasarimci',
    sirket: 'Reklam & Medya',
    sektor: 'Bagimsiz (Freelance)',
    sehir: 'Izmir',
    deneyimYili: 6,
    maasMin: 40,
    maasMax: 80,
    kariyerYolum: 'Guzel Sanatlar mezunuyum. 3 yil ajanslarda calistim, sonra freelance\'e gectim. Dalga bir ama ozgur bir kariyer.',
    artilar: ['Ozgurluk ve esneklik esiz.', 'Yaratici isler yapmak motivasyonunuzu yuksek tutuyor.', 'Musteri tabanin genisledikce kazan da artiyor.'],
    eksiler: ['Gelir belirsizligi stres yaratiyor.', 'Surekli kendinizi pazarlamaniz gerekiyor.', 'Sosyal guvence problemi var.'],
    kariyerDegisikligi: 'Freelance gecmeden once maddi bir guvenlik agi olusturun. Portfoyunuzu surekli guncel tutun. Networking etkinliklerini ihmal etmeyin.',
    onayDurumu: 'onaylandi',
  },
];
