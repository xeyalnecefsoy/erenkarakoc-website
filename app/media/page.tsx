'use client';

import { useState } from 'react';
import { FaPlay, FaMicrophone, FaCalendarAlt } from 'react-icons/fa';

export default function MediaPage() {
  const mediaItems = [
    {
      id: 1,
      title: "Tarih ve Gelecek: TRT Haber Özel Röportajı",
      date: "15 Ekim 2023",
      type: "TV Programı",
      duration: "45:20",
      thumbnail: "https://images.unsplash.com/photo-1557804506-669a67965ba0?auto=format&fit=crop&q=80&w=800&h=450",
      videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ"
    },
    {
      id: 2,
      title: "Türk Dünyası Sempozyumu Açılış Konuşması",
      date: "22 Eylül 2023",
      type: "Konferans",
      duration: "28:15",
      thumbnail: "https://images.unsplash.com/photo-1544531586-fde5298cdd40?auto=format&fit=crop&q=80&w=800&h=450",
      videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ"
    },
    {
      id: 3,
      title: "Habertürk - Tarihin Arka Odası",
      date: "10 Ağustos 2023",
      type: "TV Programı",
      duration: "1:12:00",
      thumbnail: "https://images.unsplash.com/photo-1586899028174-e7098604235b?auto=format&fit=crop&q=80&w=800&h=450",
      videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ"
    },
    {
      id: 4,
      title: "Podcast: 21. Yüzyılda Türkoloji",
      date: "05 Temmuz 2023",
      type: "Podcast",
      duration: "35:00",
      thumbnail: "https://images.unsplash.com/photo-1478737270239-2f02b77ac6d5?auto=format&fit=crop&q=80&w=800&h=450",
      videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ"
    }
  ];

  const [activeVideo, setActiveVideo] = useState(mediaItems[0]);

  return (
    <div className="min-h-screen bg-neutral-50 dark:bg-neutral-900 text-gray-900 dark:text-white py-20 transition-colors duration-300">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-16">
          <span className="inline-block py-1 px-3 rounded-full bg-blue-50 dark:bg-white/10 text-academic-blue dark:text-white text-xs font-semibold mb-4 tracking-wider uppercase border border-blue-100 dark:border-white/10">
            Medya Merkezi
          </span>
          <h1 className="text-4xl lg:text-5xl font-serif font-bold mb-6 text-gray-900 dark:text-white">
            Konuşmalar ve Röportajlar
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            Televizyon programları, sempozyum konuşmaları ve dijital medya içeriklerinden oluşan video galerisi.
          </p>
        </div>

        {/* Video Player */}
        <div className="max-w-5xl mx-auto mb-16">
          <div className="relative aspect-video bg-black dark:bg-neutral-950 rounded-2xl overflow-hidden shadow-2xl">
            <iframe
              key={activeVideo.id}
              src={`${activeVideo.videoUrl}?autoplay=0`}
              title={activeVideo.title}
              className="absolute inset-0 w-full h-full"
              allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            ></iframe>
          </div>
          
          <div className="mt-6 bg-white dark:bg-neutral-800 p-6 rounded-2xl shadow-lg">
            <div className="flex items-start justify-between gap-4">
              <div className="flex-1">
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">{activeVideo.title}</h2>
                <div className="flex flex-wrap items-center gap-4 text-sm text-gray-600 dark:text-gray-400">
                  <span className="flex items-center gap-1">
                    <FaCalendarAlt className="w-4 h-4" />
                    {activeVideo.date}
                  </span>
                  <span className="flex items-center gap-1">
                    <FaMicrophone className="w-4 h-4" />
                    {activeVideo.type}
                  </span>
                  <span>{activeVideo.duration}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Video Grid */}
        <div className="max-w-6xl mx-auto">
          <h3 className="text-2xl font-bold mb-8 text-gray-900 dark:text-white">Diğer İçerikler</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {mediaItems.map((item) => (
              <div 
                key={item.id}
                onClick={() => setActiveVideo(item)}
                className={`group cursor-pointer rounded-xl overflow-hidden transition-all duration-300 ${
                  activeVideo.id === item.id 
                    ? 'ring-4 ring-academic-blue shadow-xl' 
                    : 'hover:shadow-2xl hover:-translate-y-1 bg-white dark:bg-neutral-800'
                }`}
              >
                <div className="relative aspect-video overflow-hidden bg-gray-200 dark:bg-neutral-700">
                  <img 
                    src={item.thumbnail} 
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors flex items-center justify-center">
                    <div className="w-16 h-16 bg-white/90 dark:bg-white/80 rounded-full flex items-center justify-center transform group-hover:scale-110 transition-transform">
                      <FaPlay className="text-academic-blue ml-1" />
                    </div>
                  </div>
                  <div className="absolute top-3 right-3 bg-black/70 backdrop-blur-sm px-2 py-1 rounded text-xs font-semibold text-white">
                    {item.duration}
                  </div>
                </div>
                
                <div className="p-4 bg-white dark:bg-neutral-800">
                  <h4 className="font-bold text-gray-900 dark:text-white mb-2 line-clamp-2 group-hover:text-academic-blue dark:group-hover:text-blue-400 transition-colors">
                    {item.title}
                  </h4>
                  <div className="flex items-center justify-between text-xs text-gray-500 dark:text-gray-400">
                    <span>{item.type}</span>
                    <span>{item.date}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
