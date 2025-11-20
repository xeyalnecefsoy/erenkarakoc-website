const Publications = () => {
  const publications = [
    {
      id: 1,
      title: "Türk Dünyasında Jeopolitik Kırılmalar",
      year: "2023",
      publisher: "Ötüken Neşriyat",
      type: "Kitap",
      description: "21. yüzyılda Türk dünyasının karşılaştığı stratejik meydan okumalar ve fırsatlar üzerine kapsamlı bir analiz."
    },
    {
      id: 2,
      title: "Tarihin Gölgesinde: Osmanlı'dan Cumhuriyete",
      year: "2021",
      publisher: "Kronik Kitap",
      type: "Kitap",
      description: "İmparatorluktan ulus devlete geçiş sürecindeki toplumsal ve siyasal dönüşümlerin incelenmesi."
    },
    {
      id: 3,
      title: "Orta Asya'da Güç Mücadelesi",
      year: "2020",
      publisher: "Akademik Makale",
      type: "Makale",
      description: "Uluslararası İlişkiler Dergisi, Cilt: 15, Sayı: 4. Bölgesel güçlerin Orta Asya politikaları üzerine bir değerlendirme."
    },
    {
      id: 4,
      title: "Selçuklu Mirası ve Anadolu'nun Türkleşmesi",
      year: "2018",
      publisher: "Türk Tarih Kurumu",
      type: "Kitap Bölümü",
      description: "Anadolu'nun fethi ve iskan politikaları üzerine detaylı bir araştırma."
    }
  ];

  return (
    <section id="publications" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-serif font-bold text-academic-blue mb-4">
            Eserleri ve Yayınları
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Prof. Dr. Eren Karakoç'un kaleme aldığı kitaplar, akademik makaleler ve katkıda bulunduğu eserlerden seçkiler.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {publications.map((pub) => (
            <div key={pub.id} className="group bg-white border border-gray-200 rounded-xl p-6 hover:shadow-xl transition-all duration-300 hover:border-gold-accent/50">
              <div className="flex justify-between items-start mb-4">
                <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                  pub.type === 'Kitap' ? 'bg-academic-blue/10 text-academic-blue' : 'bg-turkish-red/10 text-turkish-red'
                }`}>
                  {pub.type}
                </span>
                <span className="text-sm font-medium text-gray-400">{pub.year}</span>
              </div>
              
              <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-academic-blue transition-colors">
                {pub.title}
              </h3>
              <p className="text-sm text-gray-500 mb-3 italic">
                {pub.publisher}
              </p>
              <p className="text-gray-600 leading-relaxed">
                {pub.description}
              </p>
            </div>
          ))}
        </div>
        
        <div className="text-center mt-12">
          <a href="#" className="inline-flex items-center text-turkish-red font-medium hover:text-red-700 transition-colors">
            Tüm Yayınları Görüntüle
            <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
};

export default Publications;
