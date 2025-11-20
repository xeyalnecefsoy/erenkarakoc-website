const Media = () => {
  const videos = [
    {
      id: 1,
      title: "Tarih ve Gelecek: TRT Haber Özel Röportajı",
      date: "15 Ekim 2023",
      thumbnailColor: "bg-red-100",
    },
    {
      id: 2,
      title: "Türk Dünyası Sempozyumu Açılış Konuşması",
      date: "22 Eylül 2023",
      thumbnailColor: "bg-blue-100",
    },
    {
      id: 3,
      title: "Habertürk - Tarihin Arka Odası",
      date: "10 Ağustos 2023",
      thumbnailColor: "bg-gray-100",
    }
  ];

  return (
    <section id="media" className="py-20 bg-neutral-50">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12">
          <div className="max-w-2xl">
            <h2 className="text-3xl lg:text-4xl font-serif font-bold text-academic-blue mb-4">
              Medya ve Konferanslar
            </h2>
            <p className="text-gray-600">
              Televizyon programları, sempozyum konuşmaları ve dijital medya içerikleri.
            </p>
          </div>
          <a href="#" className="hidden md:inline-block text-academic-blue font-medium hover:text-gold-accent transition-colors mt-4 md:mt-0">
            YouTube Kanalına Git &rarr;
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {videos.map((video) => (
            <div key={video.id} className="group cursor-pointer">
              <div className={`relative aspect-video ${video.thumbnailColor} rounded-lg overflow-hidden shadow-md group-hover:shadow-xl transition-all duration-300 mb-4`}>
                {/* Play Button Overlay */}
                <div className="absolute inset-0 flex items-center justify-center bg-black/20 group-hover:bg-black/10 transition-colors">
                  <div className="w-16 h-16 bg-white/90 rounded-full flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                    <svg className="w-6 h-6 text-turkish-red ml-1" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M8 5v14l11-7z" />
                    </svg>
                  </div>
                </div>
                <div className="absolute bottom-3 right-3 bg-black/70 text-white text-xs px-2 py-1 rounded">
                  14:20
                </div>
              </div>
              
              <h3 className="text-lg font-bold text-gray-900 group-hover:text-turkish-red transition-colors line-clamp-2">
                {video.title}
              </h3>
              <p className="text-sm text-gray-500 mt-1">
                {video.date}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-8 text-center md:hidden">
          <a href="#" className="text-academic-blue font-medium hover:text-gold-accent transition-colors">
            YouTube Kanalına Git &rarr;
          </a>
        </div>
      </div>
    </section>
  );
};

export default Media;
