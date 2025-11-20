import Hero from "@/components/Hero";
import Link from "next/link";
import { FaArrowRight, FaUniversity, FaBook, FaMicrophone } from "react-icons/fa";

export default function Home() {
  return (
    <div className="flex flex-col">
      <Hero />
      
      {/* Biography Teaser */}
      <section className="py-20 bg-neutral-50 dark:bg-neutral-800">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <div className="w-16 h-16 bg-white dark:bg-neutral-700 rounded-2xl shadow-sm flex items-center justify-center mx-auto mb-6 text-academic-blue text-2xl">
              <FaUniversity />
            </div>
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-gray-900 dark:text-white mb-6">
              Akademik Bir Ömür
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-300 mb-8 leading-relaxed">
              Doç. Dr. Eren Karakoç, Türk tarihi ve kültürü üzerine yaptığı derinlemesine araştırmalarla tanınan, 
              alanında yetkin bir akademisyen ve yazardır. Orta Asya'dan Anadolu'ya uzanan tarihsel süreci 
              jeopolitik bir perspektifle ele almaktadır.
            </p>
            <Link href="/biography" className="inline-flex items-center font-medium text-academic-blue hover:text-blue-800 dark:hover:text-blue-400 transition-colors">
              Biyografiyi Oku <FaArrowRight className="ml-2" />
            </Link>
          </div>
        </div>
      </section>

      {/* Publications Teaser */}
      <section className="py-20 bg-white dark:bg-neutral-900 border-t border-gray-100 dark:border-neutral-800">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12">
            <div>
              <h2 className="text-3xl md:text-4xl font-serif font-bold text-gray-900 dark:text-white mb-4">Son Yayınlar</h2>
              <p className="text-gray-600 dark:text-gray-400">Akademik literatüre katkı sağlayan güncel eserler.</p>
            </div>
            <Link href="/publications" className="hidden md:inline-flex items-center px-6 py-3 bg-blue-50 dark:bg-neutral-800 text-academic-blue rounded-xl hover:bg-blue-100 dark:hover:bg-neutral-700 transition-colors font-medium">
              Tümünü Gör <FaArrowRight className="ml-2" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[1, 2, 3].map((i) => (
              <div key={i} className="group p-8 rounded-2xl bg-gray-50 dark:bg-neutral-800 hover:bg-white dark:hover:bg-neutral-700 hover:shadow-xl transition-all duration-300 border border-transparent hover:border-blue-100 dark:hover:border-blue-900">
                <FaBook className="text-3xl text-gray-300 dark:text-gray-600 mb-6 group-hover:text-academic-blue transition-colors" />
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">Türk Dünyasında Jeopolitik Kırılmalar</h3>
                <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">2023 • Ötüken Neşriyat</p>
                <Link href="/publications" className="text-sm font-semibold text-gray-900 dark:text-gray-300 group-hover:text-academic-blue transition-colors">
                  İncele &rarr;
                </Link>
              </div>
            ))}
          </div>
          
          <div className="mt-8 text-center md:hidden">
            <Link href="/publications" className="inline-flex items-center px-6 py-3 bg-blue-50 dark:bg-neutral-800 text-academic-blue rounded-xl hover:bg-blue-100 dark:hover:bg-neutral-700 transition-colors font-medium">
              Tümünü Gör <FaArrowRight className="ml-2" />
            </Link>
          </div>
        </div>
      </section>

      {/* Media Teaser */}
      <section className="py-20 bg-academic-blue dark:bg-neutral-800 text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-white/5 dark:bg-white/10 rounded-full blur-3xl -mr-20 -mt-20"></div>
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-primary-blue/20 dark:bg-blue-500/10 rounded-full blur-3xl -ml-20 -mb-20"></div>
        
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <div className="w-16 h-16 bg-white/10 dark:bg-white/5 rounded-2xl flex items-center justify-center mx-auto mb-6 backdrop-blur-sm">
              <FaMicrophone className="text-2xl text-white" />
            </div>
            <h2 className="text-3xl md:text-4xl font-serif font-bold mb-6">
              Medya ve Konferanslar
            </h2>
            <p className="text-lg text-blue-100 dark:text-gray-300 mb-10 leading-relaxed">
              Televizyon programları, sempozyum konuşmaları ve dijital içerikler. 
              Doç. Dr. Eren Karakoç'un güncel analizlerini takip edin.
            </p>
            <Link href="/media" className="inline-flex items-center px-8 py-4 bg-white dark:bg-neutral-700 text-academic-blue dark:text-white font-bold rounded-xl hover:bg-gray-100 dark:hover:bg-neutral-600 transition-colors shadow-lg hover:shadow-xl">
              Video Galerisi <FaArrowRight className="ml-2" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
