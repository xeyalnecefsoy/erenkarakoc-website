'use client';

import { useActionState } from 'react';
import { submitContact } from '../actions';
import { FaEnvelope, FaMapMarkerAlt, FaLinkedin, FaUniversity } from 'react-icons/fa';
import { FaXTwitter } from 'react-icons/fa6';

const initialState = {
  success: false,
  message: '',
};

export default function ContactPage() {
  const [state, formAction, isPending] = useActionState(submitContact, initialState);

  return (
    <div className="min-h-screen bg-neutral-50 dark:bg-neutral-900 py-20 transition-colors duration-300">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="max-w-6xl mx-auto bg-white dark:bg-neutral-800 rounded-3xl shadow-2xl overflow-hidden flex flex-col lg:flex-row">
          
          {/* Contact Info Sidebar */}
          <div className="lg:w-2/5 bg-neutral-900 dark:bg-neutral-800 text-white p-10 lg:p-16 relative overflow-hidden">
            {/* Decorative Circles */}
            <div className="absolute top-0 right-0 -mt-10 -mr-10 w-64 h-64 bg-white/5 rounded-full blur-3xl"></div>
            <div className="absolute bottom-0 left-0 -mb-10 -ml-10 w-64 h-64 bg-primary-blue/20 rounded-full blur-3xl"></div>

            <div className="relative z-10">
              <h2 className="text-3xl font-serif font-bold mb-6">İletişim Bilgileri</h2>
              <p className="text-blue-100 mb-12 leading-relaxed">
                Akademik işbirlikleri, konferans davetleri ve medya talepleri için iletişime geçebilirsiniz.
              </p>

              <div className="space-y-8">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center flex-shrink-0">
                    <FaEnvelope className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-blue-200 uppercase tracking-wider mb-1">E-Posta</h4>
                    <a href="mailto:info@erenkarakoc.com" className="text-lg font-medium hover:text-white transition-colors">
                      info@erenkarakoc.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center flex-shrink-0">
                    <FaMapMarkerAlt className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-blue-200 uppercase tracking-wider mb-1">Adres</h4>
                    <p className="text-lg font-medium leading-snug">
                      İstanbul Üniversitesi<br />
                      Edebiyat Fakültesi, Tarih Bölümü<br />
                      Fatih / İstanbul
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-16 pt-8 border-t border-white/10">
                <h4 className="text-sm font-semibold text-blue-200 uppercase tracking-wider mb-4">Sosyal Medya</h4>
                <div className="flex gap-4">
                  <a href="#" className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-white hover:text-academic-blue transition-all">
                    <FaXTwitter />
                  </a>
                  <a href="#" className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-white hover:text-academic-blue transition-all">
                    <FaLinkedin />
                  </a>
                  <a href="#" className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-white hover:text-academic-blue transition-all">
                    <FaUniversity />
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:w-3/5 p-10 lg:p-16 bg-white dark:bg-neutral-800">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-8">Mesaj Gönderin</h2>
            
            {state.message && (
              <div className={`mb-6 p-4 rounded-xl ${state.success ? 'bg-green-50 dark:bg-green-900/30 text-green-700 dark:text-green-400 border border-green-100 dark:border-green-800' : 'bg-red-50 dark:bg-red-900/30 text-red-700 dark:text-red-400 border border-red-100 dark:border-red-800'}`}>
                {state.message}
              </div>
            )}

            <form action={formAction} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label htmlFor="name" className="text-sm font-medium text-gray-700 dark:text-gray-300">Adınız Soyadınız</label>
                  <input 
                    type="text" 
                    id="name"
                    name="name" 
                    required
                    className="w-full px-4 py-3 rounded-xl bg-gray-50 dark:bg-neutral-700 border border-gray-200 dark:border-neutral-600 text-gray-900 dark:text-white focus:border-academic-blue dark:focus:border-blue-500 focus:ring-2 focus:ring-blue-100 dark:focus:ring-blue-900/30 outline-none transition-all"
                    placeholder="Adınız"
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="email" className="text-sm font-medium text-gray-700 dark:text-gray-300">E-Posta Adresiniz</label>
                  <input 
                    type="email" 
                    id="email"
                    name="email"
                    required 
                    className="w-full px-4 py-3 rounded-xl bg-gray-50 dark:bg-neutral-700 border border-gray-200 dark:border-neutral-600 text-gray-900 dark:text-white focus:border-academic-blue dark:focus:border-blue-500 focus:ring-2 focus:ring-blue-100 dark:focus:ring-blue-900/30 outline-none transition-all"
                    placeholder="ornek@email.com"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label htmlFor="subject" className="text-sm font-medium text-gray-700 dark:text-gray-300">Konu</label>
                <select 
                  id="subject"
                  name="subject" 
                  className="w-full px-4 py-3 rounded-xl bg-gray-50 dark:bg-neutral-700 border border-gray-200 dark:border-neutral-600 text-gray-900 dark:text-white focus:border-academic-blue dark:focus:border-blue-500 focus:ring-2 focus:ring-blue-100 dark:focus:ring-blue-900/30 outline-none transition-all"
                >
                  <option value="Genel İletişim">Genel İletişim</option>
                  <option value="Konferans Daveti">Konferans Daveti</option>
                  <option value="Medya / Röportaj">Medya / Röportaj</option>
                  <option value="Akademik Danışmanlık">Akademik Danışmanlık</option>
                </select>
              </div>

              <div className="space-y-2">
                <label htmlFor="message" className="text-sm font-medium text-gray-700 dark:text-gray-300">Mesajınız</label>
                <textarea 
                  id="message"
                  name="message" 
                  required
                  rows={5}
                  className="w-full px-4 py-3 rounded-xl bg-gray-50 dark:bg-neutral-700 border border-gray-200 dark:border-neutral-600 text-gray-900 dark:text-white focus:border-academic-blue dark:focus:border-blue-500 focus:ring-2 focus:ring-blue-100 dark:focus:ring-blue-900/30 outline-none transition-all resize-none"
                  placeholder="Mesajınızı buraya yazınız..."
                ></textarea>
              </div>

              <button 
                type="submit" 
                disabled={isPending}
                className="w-full py-4 bg-gradient-to-r from-academic-blue to-blue-900 text-white font-bold rounded-xl shadow-lg hover:shadow-xl hover:scale-[1.02] transition-all duration-300 disabled:opacity-70 disabled:cursor-not-allowed"
              >
                {isPending ? 'Gönderiliyor...' : 'Mesajı Gönder'}
              </button>
            </form>
          </div>

        </div>
      </div>
    </div>
  );
}
