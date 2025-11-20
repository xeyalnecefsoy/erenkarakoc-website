'use client';

import { useState } from 'react';
import { FaBook, FaFileAlt, FaNewspaper, FaSearch } from 'react-icons/fa';
import Link from 'next/link';
import { publications } from '@/lib/data';

export default function PublicationsPage() {
  const [activeCategory, setActiveCategory] = useState('Tümü');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredPublications = publications.filter(pub => {
    const matchesCategory = activeCategory === 'Tümü' || 
      (activeCategory === 'Kitaplar' && (pub.type === 'Kitap' || pub.type === 'Kitap Bölümü')) ||
      (activeCategory === 'Makaleler' && pub.type === 'Makale') ||
      (activeCategory === 'Bildiriler' && pub.type === 'Köşe Yazısı'); // Mapping for demo purposes
    
    const matchesSearch = pub.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          pub.description.toLowerCase().includes(searchQuery.toLowerCase());

    return matchesCategory && matchesSearch;
  });

  const getIcon = (type: string) => {
    switch (type) {
      case 'Kitap':
      case 'Kitap Bölümü':
        return <FaBook />;
      case 'Makale':
        return <FaFileAlt />;
      case 'Köşe Yazısı':
        return <FaNewspaper />;
      default:
        return <FaBook />;
    }
  };

  return (
    <div className="min-h-screen bg-white dark:bg-neutral-900 py-20 transition-colors duration-300">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
          <div className="max-w-2xl">
            <h1 className="text-4xl lg:text-5xl font-serif font-bold text-gray-900 dark:text-white mb-4">
              Eserler ve Yayınlar
            </h1>
            <p className="text-lg text-gray-600 dark:text-gray-300">
              Akademik literatüre katkı sağlayan kitaplar, makaleler ve araştırmalar.
            </p>
          </div>
          
          {/* Search */}
          <div className="relative w-full md:w-72">
            <input 
              type="text" 
              placeholder="Yayınlarda ara..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-gray-900 dark:text-white focus:border-academic-blue dark:focus:border-blue-500 focus:ring-2 focus:ring-blue-100 dark:focus:ring-blue-900/30 outline-none transition-all"
            />
            <FaSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 dark:text-gray-500" />
          </div>
        </div>

        {/* Filter Tabs */}
        <div className="flex gap-2 overflow-x-auto pb-8 mb-4 no-scrollbar">
          {['Tümü', 'Kitaplar', 'Makaleler', 'Bildiriler'].map((filter) => (
            <button 
              key={filter}
              onClick={() => setActiveCategory(filter)}
              className={`px-6 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all cursor-pointer ${
                activeCategory === filter
                  ? 'bg-academic-blue text-white shadow-lg shadow-blue-900/20' 
                  : 'bg-gray-50 dark:bg-neutral-800 text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-neutral-700 hover:text-academic-blue'
              }`}
            >
              {filter}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredPublications.map((pub) => (
            <div key={pub.id} className="group bg-white dark:bg-neutral-800 rounded-2xl border border-gray-100 dark:border-neutral-700 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 relative overflow-hidden flex flex-col h-full">
              
              {/* Image or Icon Header */}
              {pub.image ? (
                <div className="relative w-full aspect-video overflow-hidden">
                  <img 
                    src={pub.image} 
                    alt={pub.title} 
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute top-3 right-3">
                    <span className="text-xs font-bold text-gray-900 dark:text-white bg-white/90 dark:bg-neutral-800/90 backdrop-blur-sm px-3 py-1 rounded-full shadow-sm">
                      {pub.year}
                    </span>
                  </div>
                </div>
              ) : (
                <>
                  {/* Decorative Background for Icon Mode */}
                  <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/30 dark:to-blue-800/20 rounded-bl-full -mr-10 -mt-10 transition-transform group-hover:scale-110"></div>
                  <div className="pt-8 px-8 relative z-10">
                    <div className="flex justify-between items-start mb-6">
                      <div className={`p-3 rounded-xl ${
                        pub.type === 'Kitap' || pub.type === 'Kitap Bölümü' ? 'bg-blue-50 dark:bg-blue-900/30 text-academic-blue dark:text-blue-400' : 
                        pub.type === 'Makale' ? 'bg-cyan-50 dark:bg-cyan-900/30 text-cyan-600 dark:text-cyan-400' : 'bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400'
                      }`}>
                        {getIcon(pub.type)}
                      </div>
                      <span className="text-sm font-bold text-gray-400 dark:text-gray-500 bg-gray-50 dark:bg-neutral-700 px-3 py-1 rounded-full">
                        {pub.year}
                      </span>
                    </div>
                  </div>
                </>
              )}
              
              <div className={`relative z-10 flex-grow ${pub.image ? 'p-6' : 'px-8 pb-8'}`}>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3 group-hover:text-academic-blue dark:group-hover:text-blue-400 transition-colors line-clamp-2">
                  {pub.title}
                </h3>
                
                <div className="mb-4">
                  <span className="text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400">
                    {pub.publisher}
                  </span>
                </div>

                <p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed line-clamp-3">
                  {pub.description}
                </p>
              </div>

              <div className={`relative z-10 border-t border-gray-50 dark:border-neutral-700 ${pub.image ? 'px-6 py-4' : 'px-8 py-6 mt-6'}`}>
                <Link href={`/publications/${pub.id}`} className="flex items-center text-sm font-medium text-gray-900 dark:text-gray-200 group-hover:text-academic-blue dark:group-hover:text-blue-400 transition-colors cursor-pointer">
                  Detayları İncele
                  <svg className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
