import { FaUniversity, FaGraduationCap, FaAward, FaBookReader } from 'react-icons/fa';

export default function BiographyPage() {
  return (
    <div className="min-h-screen bg-neutral-50 dark:bg-neutral-900 py-20 transition-colors duration-300">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center mb-16 max-w-3xl mx-auto">
          <h1 className="text-4xl lg:text-5xl font-serif font-bold text-gray-900 dark:text-white mb-6">
            Akademik Yolculuk
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-300 leading-relaxed">
            Tarihin derinliklerinden günümüze uzanan bir bilim yolculuğu. 
            Doç. Dr. Eren Karakoç'un eğitim hayatı, akademik başarıları ve uzmanlık alanları.
          </p>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Sidebar / Quick Stats */}
          <div className="lg:col-span-4 space-y-8">
            <div className="bg-white dark:bg-neutral-800 p-8 rounded-2xl shadow-sm border border-gray-100 dark:border-neutral-700 sticky top-24">
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-6 flex items-center gap-2">
                <FaUniversity className="text-academic-blue" />
                Eğitim Bilgileri
              </h3>
              
              <div className="space-y-6 relative border-l-2 border-gray-100 dark:border-neutral-700 ml-3 pl-8">
                <div className="relative">
                  <span className="absolute -left-[41px] top-1 w-6 h-6 bg-white dark:bg-neutral-800 border-4 border-academic-blue rounded-full"></span>
                  <h4 className="font-bold text-gray-900 dark:text-white">Doktora</h4>
                  <p className="text-sm text-gray-500 dark:text-gray-400">İstanbul Üniversitesi</p>
                  <p className="text-xs text-gray-400 dark:text-gray-500 mt-1">2005 - 2010</p>
                </div>
                <div className="relative">
                  <span className="absolute -left-[41px] top-1 w-6 h-6 bg-white dark:bg-neutral-800 border-4 border-blue-400 rounded-full"></span>
                  <h4 className="font-bold text-gray-900 dark:text-white">Yüksek Lisans</h4>
                  <p className="text-sm text-gray-500 dark:text-gray-400">Marmara Üniversitesi</p>
                  <p className="text-xs text-gray-400 dark:text-gray-500 mt-1">2002 - 2005</p>
                </div>
                <div className="relative">
                  <span className="absolute -left-[41px] top-1 w-6 h-6 bg-white dark:bg-neutral-800 border-4 border-gray-300 dark:border-gray-600 rounded-full"></span>
                  <h4 className="font-bold text-gray-900 dark:text-white">Lisans</h4>
                  <p className="text-sm text-gray-500 dark:text-gray-400">Ankara Üniversitesi</p>
                  <p className="text-xs text-gray-400 dark:text-gray-500 mt-1">1998 - 2002</p>
                </div>
              </div>

              <div className="mt-10 pt-8 border-t border-gray-100 dark:border-neutral-700">
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                  <FaAward className="text-gold-accent" />
                  Ödüller
                </h3>
                <ul className="space-y-3 text-sm text-gray-600 dark:text-gray-300">
                  <li className="flex items-start gap-2">
                    <span className="text-gold-accent mt-1">★</span>
                    TÜBA Üstün Başarılı Genç Bilim İnsanı Ödülü (2015)
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-gold-accent mt-1">★</span>
                    Türk Tarih Kurumu Hizmet Ödülü (2019)
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* Main Text Content */}
          <div className="lg:col-span-8 space-y-12">
            {/* Introduction */}
            <div className="bg-white dark:bg-neutral-800 p-8 md:p-12 rounded-2xl shadow-sm border border-gray-100 dark:border-neutral-700">
              <div className="flex items-center gap-4 mb-6">
                <div className="p-3 bg-blue-50 dark:bg-blue-900/30 rounded-lg text-academic-blue">
                  <FaBookReader className="w-6 h-6" />
                </div>
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Akademik Vizyon</h2>
              </div>
              <div className="prose prose-lg text-gray-600 dark:text-gray-300 text-justify">
                <p>
                  Doç. Dr. Eren Karakoç, Türk tarihi ve kültürü üzerine yaptığı derinlemesine araştırmalarla tanınan, 
                  alanında yetkin bir akademisyen ve yazardır. Akademik kariyeri boyunca, tarihin sadece geçmişi anlamak değil, 
                  geleceği inşa etmek için bir pusula olduğu inancıyla hareket etmiştir.
                </p>
                <p>
                  Özellikle Orta Asya Türk tarihi, Selçuklu-Osmanlı geçiş dönemleri ve modern Türk dünyasının jeopolitik 
                  sorunları üzerine yoğunlaşan Karakoç, disiplinlerarası bir yaklaşımla tarih, sosyoloji ve uluslararası 
                  ilişkiler perspektiflerini harmanlamaktadır.
                </p>
              </div>
            </div>

            {/* Research Areas */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/30 dark:to-blue-800/20 p-8 rounded-2xl border border-blue-100 dark:border-blue-800/30 hover:shadow-md transition-shadow">
                <h3 className="text-xl font-bold text-academic-blue dark:text-blue-400 mb-4">Türk Dünyası Tarihi</h3>
                <p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed">
                  İslam öncesi dönemden günümüze kadar Türk devletlerinin siyasi, askeri ve kültürel yapılarının incelenmesi.
                </p>
              </div>
              <div className="bg-gradient-to-br from-cyan-50 to-cyan-100 dark:from-cyan-900/30 dark:to-cyan-800/20 p-8 rounded-2xl border border-cyan-100 dark:border-cyan-800/30 hover:shadow-md transition-shadow">
                <h3 className="text-xl font-bold text-cyan-700 dark:text-cyan-400 mb-4">Jeopolitik Stratejiler</h3>
                <p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed">
                  Avrasya coğrafyasındaki güç mücadeleleri ve Türkiye'nin stratejik konumu üzerine analizler.
                </p>
              </div>
            </div>

            {/* Quote */}
            <blockquote className="relative p-8 bg-gray-900 text-white rounded-2xl overflow-hidden">
              <div className="absolute top-0 right-0 -mt-10 -mr-10 w-32 h-32 bg-academic-blue rounded-full blur-2xl opacity-50"></div>
              <div className="relative z-10">
                <p className="text-xl font-serif italic leading-relaxed mb-4">
                  "Tarih, milletlerin hafızasıdır. Hafızasını kaybeden toplumlar, geleceklerini başkalarının kaleminden okumaya mahkumdur."
                </p>
                <footer className="text-sm font-medium text-gray-400">
                  — Doç. Dr. Eren Karakoç
                </footer>
              </div>
            </blockquote>

          </div>
        </div>
      </div>
    </div>
  );
}
