const Contact = () => {
  return (
    <section id="contact" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="max-w-5xl mx-auto bg-academic-blue rounded-2xl overflow-hidden shadow-2xl flex flex-col md:flex-row">
          
          {/* Contact Info */}
          <div className="md:w-1/2 p-10 md:p-16 bg-academic-blue text-white flex flex-col justify-center relative overflow-hidden">
            {/* Decorative Circles */}
            <div className="absolute top-0 left-0 w-64 h-64 bg-white/5 rounded-full -translate-x-1/2 -translate-y-1/2 blur-2xl"></div>
            <div className="absolute bottom-0 right-0 w-64 h-64 bg-gold-accent/10 rounded-full translate-x-1/2 translate-y-1/2 blur-2xl"></div>

            <h2 className="text-3xl font-serif font-bold mb-6 relative z-10">İletişime Geçin</h2>
            <p className="text-blue-100 mb-10 relative z-10 leading-relaxed">
              Akademik işbirlikleri, konferans davetleri ve medya talepleri için aşağıdaki kanallardan ulaşabilirsiniz.
            </p>

            <div className="space-y-6 relative z-10">
              <div className="flex items-start">
                <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center flex-shrink-0 mt-1">
                  <svg className="w-5 h-5 text-gold-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                <div className="ml-4">
                  <h4 className="text-sm font-semibold text-blue-200 uppercase tracking-wider">E-Posta</h4>
                  <a href="mailto:info@erenkarakoc.com" className="text-lg font-medium hover:text-gold-accent transition-colors">
                    info@erenkarakoc.com
                  </a>
                </div>
              </div>

              <div className="flex items-start">
                <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center flex-shrink-0 mt-1">
                  <svg className="w-5 h-5 text-gold-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <div className="ml-4">
                  <h4 className="text-sm font-semibold text-blue-200 uppercase tracking-wider">Adres</h4>
                  <p className="text-lg font-medium">
                    İstanbul Üniversitesi, Edebiyat Fakültesi<br />
                    Tarih Bölümü, Fatih/İstanbul
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-12 pt-8 border-t border-white/10">
              <h4 className="text-sm font-semibold text-blue-200 uppercase tracking-wider mb-4">Sosyal Medya</h4>
              <div className="flex space-x-4">
                {['Twitter', 'LinkedIn', 'Academia'].map((social) => (
                  <a key={social} href="#" className="px-4 py-2 bg-white/10 rounded-md hover:bg-white/20 transition-colors text-sm font-medium">
                    {social}
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Form Placeholder (Optional visual) */}
          <div className="md:w-1/2 bg-gray-50 p-10 md:p-16 flex items-center justify-center">
             <div className="text-center">
                <div className="w-20 h-20 bg-academic-blue/10 rounded-full flex items-center justify-center mx-auto mb-6">
                  <svg className="w-10 h-10 text-academic-blue" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">Mesaj Gönderin</h3>
                <p className="text-gray-600 mb-8">
                  Sorularınız ve görüşleriniz için e-posta yoluyla iletişime geçebilirsiniz.
                </p>
                <a href="mailto:info@erenkarakoc.com" className="inline-block px-8 py-3 bg-turkish-red text-white font-medium rounded-md hover:bg-red-700 transition-colors shadow-lg hover:shadow-xl">
                  E-Posta Gönder
                </a>
             </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Contact;
