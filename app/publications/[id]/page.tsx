import { publications } from '@/lib/data';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { FaArrowLeft, FaCalendarAlt, FaBuilding, FaBook } from 'react-icons/fa';

interface PageProps {
  params: Promise<{ id: string }>;
}

export async function generateStaticParams() {
  return publications.map((pub) => ({
    id: pub.id.toString(),
  }));
}

export default async function PublicationDetailPage({ params }: PageProps) {
  const { id } = await params;
  const publication = publications.find((p) => p.id === parseInt(id));

  if (!publication) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-white dark:bg-neutral-900 py-20 transition-colors duration-300">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Back Button */}
        <Link href="/publications" className="inline-flex items-center text-gray-500 dark:text-gray-400 hover:text-academic-blue dark:hover:text-blue-400 transition-colors mb-8 group">
          <FaArrowLeft className="mr-2 group-hover:-translate-x-1 transition-transform" />
          Tüm Yayınlara Dön
        </Link>

        {/* Content */}
        <div className="max-w-4xl mx-auto">
          <div className="bg-white dark:bg-neutral-800 rounded-3xl shadow-xl border border-gray-100 dark:border-neutral-700 overflow-hidden transition-colors duration-300">
            
            {/* Header Section */}
            <div className="bg-gradient-to-br from-blue-50 to-white dark:from-neutral-800 dark:to-neutral-900 p-8 md:p-12 border-b border-gray-100 dark:border-neutral-700">
              <div className="flex items-center gap-3 mb-6">
                <span className="px-4 py-1.5 rounded-full bg-academic-blue text-white text-sm font-medium">
                  {publication.type}
                </span>
                <span className="px-4 py-1.5 rounded-full bg-blue-50 dark:bg-neutral-700 text-academic-blue dark:text-blue-300 text-sm font-medium border border-blue-100 dark:border-neutral-600">
                  {publication.year}
                </span>
              </div>
              
              <h1 className="text-3xl md:text-4xl lg:text-5xl font-serif font-bold text-gray-900 dark:text-white mb-6 leading-tight">
                {publication.title}
              </h1>

              <div className="flex flex-wrap gap-6 text-gray-600 dark:text-gray-300">
                <div className="flex items-center gap-2">
                  <FaBuilding className="text-academic-blue dark:text-blue-400" />
                  <span className="font-medium">{publication.publisher}</span>
                </div>
                <div className="flex items-center gap-2">
                  <FaCalendarAlt className="text-academic-blue dark:text-blue-400" />
                  <span>Yayın Yılı: {publication.year}</span>
                </div>
              </div>
            </div>

            {/* Body Content */}
            <div className="p-8 md:p-12">
              <div className="prose prose-lg max-w-none text-gray-600 dark:text-gray-300 dark:prose-headings:text-white dark:prose-strong:text-white">
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">Özet</h3>
                <p className="mb-8 leading-relaxed">
                  {publication.description}
                </p>
                
                {publication.content && (
                  <div dangerouslySetInnerHTML={{ __html: publication.content }} />
                )}
                
                {!publication.content && (
                  <div className="bg-gray-50 dark:bg-neutral-900/50 p-6 rounded-xl border border-gray-100 dark:border-neutral-700 text-center text-gray-500 dark:text-gray-400 italic">
                    Bu yayın için detaylı içerik henüz eklenmemiştir.
                  </div>
                )}
              </div>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
}
