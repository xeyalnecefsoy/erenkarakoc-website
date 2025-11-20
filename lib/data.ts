import { FaBook, FaFileAlt, FaNewspaper } from 'react-icons/fa';

export type PublicationType = 'Kitap' | 'Makale' | 'Kitap Bölümü' | 'Köşe Yazısı';

export interface Publication {
  id: number;
  title: string;
  year: string;
  publisher: string;
  type: PublicationType;
  description: string;
  content?: string; // Full content or extended summary for the detail page
  image?: string; // Thumbnail URL
}

export const publications: Publication[] = [
  {
    id: 1,
    title: "Türk Dünyasında Jeopolitik Kırılmalar",
    year: "2023",
    publisher: "Ötüken Neşriyat",
    type: "Kitap",
    description: "21. yüzyılda Türk dünyasının karşılaştığı stratejik meydan okumalar ve fırsatlar üzerine kapsamlı bir analiz.",
    image: "https://images.unsplash.com/photo-1589829085413-56de8ae18c73?auto=format&fit=crop&q=80&w=800&h=450",
    content: `
      <p>Bu eser, Sovyetler Birliği'nin dağılmasından günümüze kadar geçen süreçte Türk dünyasının jeopolitik dönüşümünü ele almaktadır. Kitapta, Orta Asya Türk Cumhuriyetleri'nin bağımsızlık süreçleri, Türkiye ile ilişkileri ve küresel güçlerin bölge üzerindeki stratejileri detaylı bir şekilde incelenmektedir.</p>
      <p>Özellikle Enerji güvenliği, İpek Yolu projesi ve Türk Devletleri Teşkilatı'nın artan önemi üzerinde durulmaktadır. Yazar, bölgenin geleceğine dair stratejik öngörülerde bulunarak, Türk dünyasının entegrasyonu için atılması gereken adımları sıralamaktadır.</p>
      <h3>Bölüm Başlıkları:</h3>
      <ul>
        <li>Soğuk Savaş Sonrası Orta Asya</li>
        <li>Hazar Havzası ve Enerji Politiği</li>
        <li>Türk Devletleri Teşkilatı'nın Vizyonu</li>
        <li>Kültürel Diplomasi ve Yumuşak Güç</li>
      </ul>
    `
  },
  {
    id: 2,
    title: "Tarihin Gölgesinde: Osmanlı'dan Cumhuriyete",
    year: "2021",
    publisher: "Kronik Kitap",
    type: "Kitap",
    description: "İmparatorluktan ulus devlete geçiş sürecindeki toplumsal ve siyasal dönüşümlerin incelenmesi.",
    image: "https://images.unsplash.com/photo-1461360370896-922624d12aa1?auto=format&fit=crop&q=80&w=800&h=450",
    content: `
      <p>Osmanlı İmparatorluğu'nun son döneminden Türkiye Cumhuriyeti'nin kuruluşuna uzanan sancılı ve bir o kadar da umut dolu süreci mercek altına alan bu çalışma, arşiv belgelerine dayalı yeni bir perspektif sunmaktadır.</p>
      <p>Modernleşme çabaları, savaşlar, göçler ve yeni bir kimlik inşası... Doç. Dr. Eren Karakoç, bu eserinde tarihin kırılma noktalarını ve süreklilik arz eden devlet geleneğini ustalıkla analiz ediyor.</p>
    `
  },
  {
    id: 3,
    title: "Orta Asya'da Güç Mücadelesi",
    year: "2020",
    publisher: "Uluslararası İlişkiler Dergisi",
    type: "Makale",
    description: "Bölgesel güçlerin Orta Asya politikaları üzerine bir değerlendirme. Cilt: 15, Sayı: 4.",
    image: "https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?auto=format&fit=crop&q=80&w=800&h=450",
    content: `
      <p>Bu makale, Rusya, Çin ve ABD'nin Orta Asya üzerindeki nüfuz mücadelesini ve bölge ülkelerinin bu güçler arasındaki denge politikasını incelemektedir.</p>
      <p>Şanghay İşbirliği Örgütü'nün rolü, Kuşak ve Yol Girişimi'nin etkileri ve bölgedeki güvenlik sorunları, teorik bir çerçevede tartışılmaktadır.</p>
    `
  },
  {
    id: 4,
    title: "Selçuklu Mirası ve Anadolu'nun Türkleşmesi",
    year: "2018",
    publisher: "Türk Tarih Kurumu",
    type: "Kitap Bölümü",
    description: "Anadolu'nun fethi ve iskan politikaları üzerine detaylı bir araştırma.",
    image: "https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?auto=format&fit=crop&q=80&w=800&h=450",
    content: `
      <p>Anadolu'nun vatanlaşma sürecinde Selçukluların rolünü ele alan bu kitap bölümü, Malazgirt Zaferi'nden sonraki iskan politikalarına, kurulan vakıflara ve mimari eserlere odaklanmaktadır.</p>
      <p>Türk-İslam medeniyetinin Anadolu'daki kökleri, şehirleşme ve kültürel etkileşimler üzerinden anlatılmaktadır.</p>
    `
  },
  {
    id: 5,
    title: "Modern Türkiye'nin Dış Politikası",
    year: "2017",
    publisher: "DergiPark",
    type: "Makale",
    description: "Soğuk Savaş sonrası dönemde Türk dış politikasının değişen dinamikleri.",
    image: "https://images.unsplash.com/photo-1555848962-6e79363ec58f?auto=format&fit=crop&q=80&w=800&h=450",
    content: `
      <p>Türkiye'nin 1990'lardan itibaren değişen dış politika vizyonunu ele alan makale, Balkanlar, Kafkasya ve Orta Doğu eksenindeki gelişmeleri analiz etmektedir.</p>
      <p>Çok boyutlu dış politika anlayışı ve Türkiye'nin bölgesel güç olma yolundaki adımları değerlendirilmektedir.</p>
    `
  },
  {
    id: 6,
    title: "Kültürel Diplomasi ve Yumuşak Güç",
    year: "2016",
    publisher: "Analiz Dergisi",
    type: "Köşe Yazısı",
    description: "Türkiye'nin kültürel mirasının uluslararası ilişkilerdeki rolü.",
    image: "https://images.unsplash.com/photo-1521587760476-6c12a4b040da?auto=format&fit=crop&q=80&w=800&h=450",
    content: `
      <p>Yunus Emre Enstitüsü, TİKA ve YTB gibi kurumların faaliyetleri üzerinden Türkiye'nin yumuşak güç kapasitesini irdeleyen bir analiz yazısı.</p>
      <p>Gönül coğrafyası kavramı ve Türk dizilerinin dünyadaki etkisi gibi konulara değinilmektedir.</p>
    `
  }
];
