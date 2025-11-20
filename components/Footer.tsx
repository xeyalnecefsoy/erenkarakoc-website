import Link from 'next/link';
import { FaLinkedin, FaUniversity } from 'react-icons/fa';
import { FaXTwitter } from 'react-icons/fa6';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-white dark:bg-neutral-900 border-t border-gray-100 dark:border-neutral-800 pt-16 pb-8 transition-colors duration-300">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          
          {/* Brand */}
          <div className="col-span-1 md:col-span-2">
            <Link href="/" className="text-2xl font-serif font-bold text-gray-900 dark:text-white mb-4 block">
              Doç. Dr. Eren Karakoç
            </Link>
            <p className="text-gray-500 dark:text-gray-400 leading-relaxed max-w-md mb-6">
              Tarih, jeopolitik ve Türkoloji alanında akademik çalışmalar, 
              kitaplar ve analizler.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="w-10 h-10 bg-gray-50 dark:bg-neutral-800 rounded-full flex items-center justify-center text-gray-600 dark:text-gray-300 hover:bg-academic-blue hover:text-white transition-all">
                <FaXTwitter />
              </a>
              <a href="#" className="w-10 h-10 bg-gray-50 dark:bg-neutral-800 rounded-full flex items-center justify-center text-gray-600 dark:text-gray-300 hover:bg-academic-blue hover:text-white transition-all">
                <FaLinkedin />
              </a>
              <a href="#" className="w-10 h-10 bg-gray-50 dark:bg-neutral-800 rounded-full flex items-center justify-center text-gray-600 dark:text-gray-300 hover:bg-academic-blue hover:text-white transition-all">
                <FaUniversity />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold text-gray-900 dark:text-white mb-6">Hızlı Erişim</h4>
            <ul className="space-y-3">
              <li><Link href="/biography" className="text-gray-600 dark:text-gray-400 hover:text-academic-blue transition-colors">Biyografi</Link></li>
              <li><Link href="/publications" className="text-gray-600 dark:text-gray-400 hover:text-academic-blue transition-colors">Eserler</Link></li>
              <li><Link href="/media" className="text-gray-600 dark:text-gray-400 hover:text-academic-blue transition-colors">Medya</Link></li>
              <li><Link href="/contact" className="text-gray-600 dark:text-gray-400 hover:text-academic-blue transition-colors">İletişim</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-bold text-gray-900 dark:text-white mb-6">İletişim</h4>
            <ul className="space-y-3 text-gray-600 dark:text-gray-400">
              <li>info@erenkarakoc.com</li>
              <li>İstanbul Üniversitesi</li>
              <li>Edebiyat Fakültesi</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-200 dark:border-neutral-800 mt-16 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-500 dark:text-gray-400 text-sm">
            &copy; {currentYear} Doç. Dr. Eren Karakoç. Tüm hakları saklıdır.
          </p>
          <p className="text-gray-400 dark:text-gray-500 text-sm flex items-center gap-1">
            Developed by <a href="https://xeyalnecefsoy.com" target="_blank" rel="noopener noreferrer" className="text-academic-blue hover:text-blue-800 font-medium transition-colors">Xəyal Nəcəfsoy</a>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
