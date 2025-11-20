const Biography = () => {
  return (
    <section id="biography" className="py-20 bg-neutral-50">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-serif font-bold text-academic-blue mb-4">
              Hakkında
            </h2>
            <div className="w-24 h-1 bg-turkish-red mx-auto"></div>
          </div>

          <div className="prose prose-lg text-gray-700 mx-auto text-justify">
            <p className="mb-6">
              Prof. Dr. Eren Karakoç, Türk tarihi ve kültürü üzerine yaptığı derinlemesine araştırmalarla tanınan, 
              alanında yetkin bir akademisyen ve yazardır. Lisans eğitimini başarıyla tamamladıktan sonra, 
              yüksek lisans ve doktora çalışmalarını Türk dünyasının jeopolitik konumu ve tarihsel gelişimi üzerine yoğunlaştırmıştır.
            </p>
            <p className="mb-6">
              Akademik kariyeri boyunca pek çok ulusal ve uluslararası konferansta bildiriler sunmuş, 
              saygın dergilerde makaleleri yayımlanmıştır. Özellikle Orta Asya Türk tarihi ve 
              Selçuklu-Osmanlı geçiş dönemleri üzerine yaptığı analizler, tarihçilik alanında önemli referans kaynakları arasında yer almaktadır.
            </p>
            <p className="mb-6">
              Eğitimci kimliğinin yanı sıra, televizyon programları ve paneller aracılığıyla tarih bilincini 
              toplumun geniş kesimlerine ulaştırmayı hedefleyen Karakoç, halen üniversitede öğretim üyeliği görevini sürdürmekte 
              ve yeni eserler kaleme almaya devam etmektedir.
            </p>
            
            <div className="mt-10 p-6 bg-white border-l-4 border-gold-accent shadow-sm rounded-r-lg">
              <h3 className="text-xl font-bold text-gray-900 mb-2">Uzmanlık Alanları</h3>
              <ul className="grid grid-cols-1 md:grid-cols-2 gap-2 text-gray-600">
                <li className="flex items-center">
                  <span className="w-2 h-2 bg-turkish-red rounded-full mr-2"></span>
                  Genel Türk Tarihi
                </li>
                <li className="flex items-center">
                  <span className="w-2 h-2 bg-turkish-red rounded-full mr-2"></span>
                  Jeopolitik ve Strateji
                </li>
                <li className="flex items-center">
                  <span className="w-2 h-2 bg-turkish-red rounded-full mr-2"></span>
                  Çağdaş Türk Dünyası
                </li>
                <li className="flex items-center">
                  <span className="w-2 h-2 bg-turkish-red rounded-full mr-2"></span>
                  Siyasi Tarih
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Biography;
