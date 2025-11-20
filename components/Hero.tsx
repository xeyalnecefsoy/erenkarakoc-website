import Image from 'next/image';
import Link from 'next/link';
import { FaArrowRight, FaBookOpen } from 'react-icons/fa';

const Hero = () => {
  return (
    <section className="relative bg-white dark:bg-neutral-900 overflow-hidden min-h-[calc(100vh-80px)] flex items-center py-12 lg:py-0 transition-colors duration-300">
      {/* Background Gradients & Blur */}
      <div className="absolute top-0 right-0 -mt-20 -mr-20 w-[600px] h-[600px] bg-gradient-to-br from-blue-100 to-cyan-50 dark:from-blue-900/20 dark:to-cyan-900/10 rounded-full blur-3xl opacity-30 animate-pulse"></div>
      <div className="absolute bottom-0 left-0 -mb-20 -ml-20 w-[500px] h-[500px] bg-gradient-to-tr from-academic-blue/10 to-indigo-100 dark:from-academic-blue/5 dark:to-indigo-900/10 rounded-full blur-3xl opacity-30"></div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20 max-w-7xl mx-auto">
          
          {/* Text Content */}
          <div className="flex-1 text-center lg:text-left space-y-8">
            <div className="inline-flex items-center px-4 py-2 rounded-full bg-blue-50 dark:bg-blue-900/30 border border-blue-100 dark:border-blue-800 shadow-sm">
              <span className="w-2 h-2 bg-academic-blue rounded-full mr-2 animate-pulse"></span>
              <span className="text-sm font-medium text-academic-blue dark:text-blue-400 tracking-wide">Tarihçi & Yazar</span>
            </div>
            
            <h1 className="text-5xl lg:text-7xl font-serif font-bold text-gray-900 dark:text-white leading-tight tracking-tight">
              Geçmişin İzinde, <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-academic-blue to-primary-blue dark:from-blue-400 dark:to-cyan-400">
                Geleceğe Işık
              </span>
            </h1>
            
            <p className="text-xl text-gray-600 dark:text-gray-300 leading-relaxed max-w-2xl mx-auto lg:mx-0 font-light">
              Türk tarihi, jeopolitik gelişmeler ve Türkoloji alanında derinlemesine analizler. 
              Doç. Dr. Eren Karakoç'un akademik dünyasına hoş geldiniz.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start pt-4">
              <Link 
                href="/biography" 
                className="group px-8 py-4 bg-academic-blue text-white font-medium rounded-xl hover:bg-blue-900 dark:hover:bg-blue-700 transition-all shadow-lg hover:shadow-blue-900/30 flex items-center justify-center gap-2"
              >
                Biyografiyi İncele
                <FaArrowRight className="group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link 
                href="/publications" 
                className="group px-8 py-4 bg-white dark:bg-neutral-800 text-gray-900 dark:text-white font-medium rounded-xl hover:bg-gray-50 dark:hover:bg-neutral-700 transition-all border border-gray-200 dark:border-neutral-700 shadow-sm flex items-center justify-center gap-2"
              >
                Eserlerini Keşfet
                <FaBookOpen className="group-hover:scale-110 transition-transform" />
              </Link>
            </div>
          </div>

          {/* Image */}
          <div className="flex-1 max-w-md lg:max-w-lg w-full">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-tr from-academic-blue/20 to-primary-blue/20 dark:from-academic-blue/10 dark:to-primary-blue/10 rounded-2xl blur-2xl"></div>
              <div className="relative aspect-[3/4] w-full max-w-md mx-auto">
                <div className="absolute -inset-4 bg-gradient-to-r from-academic-blue to-primary-blue dark:from-blue-600 dark:to-cyan-600 rounded-2xl opacity-20 blur-xl"></div>
               <div className="relative h-full rounded-2xl overflow-hidden shadow-2xl border-8 border-white/50 dark:border-neutral-700/50 backdrop-blur-sm">
                 <Image 
                   src="/eren-karakoc-hero.png" 
                   alt="Doç. Dr. Eren Karakoç" 
                   fill
                   className="object-cover hover:scale-105 transition-transform duration-700"
                   priority
                 />
               </div>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute top-1/4 left-10 w-20 h-20 border-2 border-academic-blue/20 dark:border-academic-blue/10 rounded-full animate-pulse"></div>
      <div className="absolute bottom-1/3 right-20 w-16 h-16 border-2 border-primary-blue/20 dark:border-primary-blue/10 rounded-full"></div>
      <div className="absolute top-2/3 left-1/4 w-12 h-12 bg-academic-blue/10 dark:bg-academic-blue/5 rounded-full blur-xl"></div>
    </section>
  );
};

export default Hero;
