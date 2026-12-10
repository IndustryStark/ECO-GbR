import type { Messages } from './de'

/** Turkish — hand-written for the region's Turkish-German gastronomy trade. */
export const tr: Messages = {
  meta: {
    siteName: 'ECO Grosshandel',
    tagline: 'Gastronomi için ambalaj ve gıda',
    description:
      "Herrenberg'deki ECO GbR; Baden-Württemberg'deki restoran, fırın ve kasaplara ambalaj, gıda ve içecek tedarik eder. Tek elden {products} ürün.",
  },

  nav: {
    home: 'Ana Sayfa',
    sortiment: 'Ürünler',
    about: 'Hakkımızda',
    service: 'Hizmet',
    gallery: 'Galeri',
    contact: 'İletişim',
    openMenu: 'Menüyü aç',
    closeMenu: 'Menüyü kapat',
    skipToContent: 'İçeriğe geç',
    language: 'Dil',
    mainNavigation: 'Ana menü',
  },

  common: {
    openNow: 'Şu anda açık',
    closedNow: 'Şu anda kapalı',
    openingHours: 'Pzt–Cum 8:00–17:00',
    openingHoursLabel: 'Çalışma saatleri',
    call: 'Ara',
    callNow: 'Hemen ara',
    whatsapp: 'WhatsApp',
    email: 'E-posta',
    phone: 'Telefon',
    mobile: 'Cep',
    address: 'Adres',
    viewRange: 'Ürünleri gör',
    allCategories: 'Tüm kategoriler',
    articles: 'ürün',
    article: 'ürün',
    category: 'Kategori',
    categories: 'kategori',
    toFullRange: 'Tüm ürünlere git',
    packSize: 'Ambalaj',
    articleCode: 'Ürün',
    backToOverview: 'Genel görünüme dön',
    showCategory: 'Kategoriyi gör',
    askAboutProduct: 'Bu ürün için bilgi alın',
    breadcrumb: 'Sayfa yolu',
    featured: 'Öneri',
    packaging: 'Ambalaj',
    food: 'Gıda',
  },

  home: {
    hero: {
      eyebrow: 'Gastronomi toptancısı · Herrenberg',
      title: 'İşletmenizin tamamı için tek tedarikçi.',
      lead: "Restoran, fırın ve kasaplar için ambalaj, gıda ve içecek. Tek elden {products} ürün — Baden-Württemberg genelinde teslim.",
      scrollHint: 'Ürünleri keşfedin',
      railLabel: 'Ürün gruplarımız',
      railHint: '{categories} ürün grubunun tamamı',
      railPrev: 'Önceki ürün grupları',
      railNext: 'Sonraki ürün grupları',
      railPause: 'Otomatik kaydırmayı durdur',
      railPlay: 'Otomatik kaydırmayı sürdür',
      tileCount: '{count} ürün',
    },
    pillars: {
      eyebrow: 'Neden ECO',
      qualityTitle: 'Kalite',
      qualityBody:
        'Gastronomi için her gün taze ürün — araca yüklenmeden önce kontrol edilir.',
      priceTitle: 'Adil fiyat',
      priceBody:
        'Gizli ek ücret olmadan toptan fiyat. Koliyi ne kadara aldığınızı önceden bilirsiniz.',
      serviceTitle: 'Kişisel hizmet',
      serviceBody:
        'İşletmenizi tanıyan sabit muhataplar. Almanca ve Türkçe.',
      deliveryTitle: 'Günlük teslimat',
      deliveryBody:
        'Bölgeye her gün teslimat yaparız. Dakiklik bizde bir vaat değil, ön şarttır.',
    },
    worlds: {
      eyebrow: 'İki ürün grubu',
      title: 'Dışarı çıkan — ve içeri giren.',
      lead: 'Ürün yelpazemiz iki dünyaya ayrılır: ürününüzün işletmeden çıktığı ambalaj ve o ürünü hazırladığınız gıda. Müşterilerimizin çoğu ikisine de ihtiyaç duyar.',
      categoriesLabel: 'kategori',
    },
    categories: {
      eyebrow: 'Ürünler',
      title: 'Alüminyum kaptan un çuvalına.',
      lead: '{categories} kategori, {products} ürün. Burada bulamadığınızı sorun — deponuz bu sayfadan geniştir.',
    },
    audiences: {
      eyebrow: 'Müşterilerimiz',
      title: 'Kimlere teslimat yapıyoruz',
      gastroTitle: 'Restoran & büfe',
      gastroBody:
        'Restoranlar, büfeler ve paket servisler — pizza kutusundan rendelenmiş peynire.',
      bakeryTitle: 'Fırın',
      bakeryBody:
        'Pişirme kâğıdı, taşıma çantası ve kuru gıda — bir haftayı çıkaracak miktarlarda.',
      butcherTitle: 'Kasap',
      butcherBody:
        'Tezgâh, hazırlık ve satış için kaplar, folyolar ve ambalaj.',
      canteenTitle: 'Toplu mutfak & yemekhane',
      canteenBody:
        'Yemekhaneler, kreşler ve işletme mutfakları için büyük ambalajlar — hesaplanabilir ve planlanabilir.',
    },
    region: {
      eyebrow: 'Teslimat bölgesi',
      title: 'Merkez Herrenberg. Yarıçap Baden-Württemberg.',
      claim: 'Gerekirse bir saat içinde yanınızdayız.',
      lead: "Stuttgart, Böblingen ve Tübingen arasında, Herrenberg'de bulunuyoruz. Kısa mesafe sizin için şu demek: mal, ihtiyaç duyulduğunda orada.",
      hqLabel: 'Konum',
      pickup: 'Ya da kendiniz alın — Maicostraße 9, Herrenberg. Kısa bir telefon yeterli, her şey hazır olur.',
      tradeOnly: 'Teslimat ve teslim alma yalnızca ticari müşteriler içindir.',
    },
    stats: {
      eyebrow: 'Rakamlarla ECO',
      products: 'üründen oluşan yelpaze',
      categories: 'kategori',
      employees: 'depo, hazırlık ve idarede çalışan',
    },
    process: {
      eyebrow: 'Süreç',
      title: 'Sipariş vermek bu kadar basit.',
      step1Title: 'Arayın veya yazın',
      step1Body:
        'Neye ihtiyacınız olduğunu söyleyin — telefon veya WhatsApp ile. Ürün numarasına gerek yok, depomuzu biliyoruz.',
      step2Title: 'Biz hazırlarız',
      step2Body:
        'Siparişiniz depomuzda toplanır ve yüklemeden önce kontrol edilir.',
      step3Title: 'Biz teslim ederiz',
      step3Body:
        'Mal doğrudan işletmenize gelir. Ara yol yok, aracı yok.',
    },
    cta: {
      title: 'Burada göremediğiniz bir şey mi lazım?',
      lead: 'Bu sayfadaki liste bir seçkidir. Arayın — genelde stokta olur, olmazsa temin ederiz.',
      process: 'Arayın · hazırlarız · teslim ederiz',
    },
  },

  sortiment: {
    title: 'Ürünler',
    lead: 'Gastronomi için ambalaj, gıda ve içecek — ne için kullandığınıza göre sıralanmış.',
    categoryLead:
      'Bu kategoriden bir seçki. Depomuz daha geniştir — sormanız yeterli.',
    emptyCategory: 'Bu kategori için henüz ürün girilmemiş.',
    productsIn: 'Bu kategorideki ürünler',
    alsoInWorld: 'Diğer kategoriler',
    sampleNotice:
      'Bu sayfa bir seçki gösterir. Tam ürün yelpazesi {products} kalemden oluşur.',
  },

  about: {
    eyebrow: 'Hakkımızda',
    title: 'İşletmeleri besleyen bir aile şirketi.',
    lead: "ECO, Baden-Württemberg'in kalbinde orta ölçekli bir toptancıdır. Restoranlara, fırınlara ve kasaplara her gün ihtiyaç duydukları malı tedarik ederiz.",
    bodyOne:
      'Ağırlığımız iki alanda: gıda sektörü için ambalaj malzemesi ve mutfağın kendisinde kullanılan ürünler. İçecek, süt ürünleri, peynir, konserve, kuru ve dondurulmuş gıda. İkisi de tek elden — müşterilerimiz beş ayrı tedarikçiye sipariş vermek zorunda kalmasın diye.',
    bodyTwo:
      'Depo, hazırlık ve idarede on kişi çalışıyor. Bu sayı, müşterilerimizi adıyla tanıyacak kadar küçük ve teslimatın zamanında varmasını sağlayacak kadar büyük.',
    bodyThree:
      'Bir gastronomi işletmesinde günün ne kadar sıkışık geçtiğini biliyoruz. Bu yüzden müşterimizin saatine biz uyuyoruz, tersi değil. Zamanında teslimat ve güvenilirlik bizim için ek hizmet değil, temel şarttır.',
    valuesTitle: 'Önem verdiklerimiz',
    partnersTitle: 'Yönetici ortaklar',
    factsTitle: 'Kısaca',
    factLocation: 'Konum',
    factEmployees: 'Çalışan',
    factRange: 'Ürün yelpazesi',
    factWarehouse: 'Depo',
    factWarehouseValue: '{sqm} m² depo, yerinde ofis',
    factCustomers: 'Müşteriler',
    factCustomersValue: 'Restoran, fırın, kasap, toplu mutfak',
  },

  service: {
    eyebrow: 'Hizmet',
    title: 'Sipariş, teslimat, teslim alma.',
    lead: 'Bizimle çalışmak nasıl işler — portal yok, kayıt yok, bekleme sırası yok.',
    orderTitle: 'Sipariş',
    orderBody:
      'En hızlısı telefon veya WhatsApp. Siz neye ihtiyacınız olduğunu söylersiniz; biz fiyatı ve teslim zamanını söyleriz.',
    deliveryTitle: 'Teslimat',
    deliveryBody:
      'Herrenberg, Böblingen ve Stuttgart çevresindeki bölgeye her gün teslimat yaparız. Dondurulmuş ürünler soğuk zincir kesilmeden ulaşır.',
    pickupTitle: 'Kendiniz alın',
    pickupBody:
      'Siparişinizi kendiniz de alabilirsiniz — Maicostraße 9, Herrenberg. Önceden arayın, mal hazırlanmış şekilde sizi bekler.',
    contactTitle: 'Muhatap',
    contactBody:
      'Depoyu bilen kişilerle konuşursunuz. Almanca ve Türkçe.',
    hoursTitle: 'Bize ulaşın',
    faqTitle: 'Sık sorulan sorular',
    faq: {
      q1: 'Sipariş vermek için kayıt olmam gerekiyor mu?',
      a1: 'Hayır. Müşteri hesabı ya da sipariş portalı yok. Bir telefon veya WhatsApp mesajı yeterli.',
      q2: 'Sayfada neden fiyat yok?',
      a2: 'Çünkü toptan fiyat miktara ve ambalaja göre değişir. Neye ve ne kadar ihtiyacınız olduğunu söyleyin — tahmini değil, net fiyat alırsınız.',
      q3: "Baden-Württemberg dışına da teslimat yapıyor musunuz?",
      a3: 'Ağırlığımız Herrenberg çevresindeki bölge. Yine de sorun — büyük miktarlarda genelde bir çözüm buluyoruz.',
      q5: 'Malı kendim alabilir miyim?',
      a5: 'Evet. Önceden telefon veya WhatsApp ile haber verin — siparişinizi hazırlayalım, Herrenberg\u2019den teslim alın. Teslimat gibi kendiniz alma da yalnızca ticari müşterilere açıktır.',
      q4: 'Burada listelenmeyen ürünleriniz var mı?',
      a4: 'Evet. Bu sayfa yelpazemizden bir seçki gösterir. Depomuzda {products} kalem var, eksik olanı da genelde temin ederiz.',
    },
  },

  gallery: {
    eyebrow: 'Galeri',
    title: 'Depo, mal, araç filosu.',
    lead: "Herrenberg'deki işletmeye bir bakış.",
    placeholderNotice:
      'Depo ve araç filosundan görseller yakında burada olacak. Görsel alanları hazır.',
    placeholderItem: 'Görsel alanı',
  },

  contact: {
    eyebrow: 'Sipariş & Danışma',
    title: 'Arayın. Hâlâ en hızlısı bu.',
    lead: 'Sipariş, fiyat ve ürünlerle ilgili sorular için bize doğrudan ulaşabilirsiniz.',
    formTitle: 'Ya da bize yazın',
    formLead: 'Genellikle aynı iş günü içinde geri dönüş yaparız.',
    fieldName: 'Ad Soyad',
    fieldCompany: 'İşletme',
    fieldCompanyHint: 'İsteğe bağlı',
    fieldEmail: 'E-posta',
    fieldPhone: 'Telefon',
    fieldPhoneHint: 'İsteğe bağlı, dönüşü hızlandırır',
    fieldMessage: 'Mesajınız',
    fieldConsent:
      'Bilgilerimin talebimin işlenmesi amacıyla saklanmasını kabul ediyorum. Üçüncü kişilerle paylaşılmaz.',
    submit: 'Talebi gönder',
    submitting: 'Gönderiliyor …',
    successTitle: 'Teşekkürler — mesajınız bize ulaştı.',
    successBody: 'Genellikle aynı iş günü içinde geri dönüş yaparız.',
    errorTitle: 'Mesaj gönderilemedi.',
    errorFallback:
      'Lütfen bizi arayın veya doğrudan WhatsApp ya da e-posta ile yazın — kolayca ulaşabilirsiniz.',
    validationTitle: 'Lütfen girdilerinizi kontrol edin.',
    errors: {
      nameRequired: 'Lütfen adınızı girin.',
      emailInvalid: 'Lütfen geçerli bir e-posta adresi girin.',
      messageTooShort: 'Lütfen talebinizi kısaca yazın (en az 10 karakter).',
      consentRequired: 'Onayınız olmadan talebi işleme alamayız.',
      rateLimited: 'Çok fazla istek. Lütfen birkaç dakika sonra tekrar deneyin.',
      notConfigured: 'E-posta gönderimi bu sunucuda henüz yapılandırılmamış.',
      unexpected: 'Beklenmeyen bir hata oluştu.',
    },
    directTitle: 'Doğrudan hat',
    hoursTitle: 'Çalışma saatleri',
    hoursWeekdays: 'Pazartesi – Cuma',
    hoursWeekend: 'Cumartesi & Pazar',
    hoursClosed: 'Kapalı',
    addressTitle: 'Adres',
    routeLink: 'Yol tarifi',
  },

  /** Almanca asıl metinden çevrilmiştir; bağlayıcı olan Almanca sürümdür. */
  legal: {
    imprintTitle: 'Künye',
    imprintPer: '§ 5 DDG uyarınca bilgiler',
    representedBy: 'Temsilciler',
    contactTitle: 'İletişim',
    vatTitle: 'Vergi kimlik numarası',
    vatIntro:
      'Katma Değer Vergisi Kanunu § 27 a uyarınca vergi kimlik numarası:',
    liabilityTitle: 'İçerik sorumluluğu',
    liabilityBody:
      'Hizmet sağlayıcı olarak, § 7 f. 1 DDG uyarınca bu sayfalardaki kendi içeriklerimizden genel yasalar çerçevesinde sorumluyuz. Ancak §§ 8–10 DDG uyarınca, hizmet sağlayıcı olarak iletilen veya saklanan yabancı bilgileri denetlemek ya da hukuka aykırı bir faaliyete işaret eden durumları araştırmakla yükümlü değiliz. Genel yasalara göre bilgilerin kaldırılmasına veya kullanımının engellenmesine ilişkin yükümlülükler bundan etkilenmez. Bu yöndeki bir sorumluluk ancak somut bir hak ihlalinin öğrenildiği andan itibaren doğar. İlgili hak ihlalleri öğrenildiğinde bu içerikleri derhâl kaldırırız.',
    linksTitle: 'Bağlantı sorumluluğu',
    linksBody:
      'Sunduğumuz içerik, içeriklerine hiçbir etkimizin olmadığı üçüncü tarafların harici web sitelerine bağlantılar içerir. Bu nedenle bu yabancı içerikler için sorumluluk üstlenemeyiz. Bağlantı verilen sayfaların içeriğinden her zaman ilgili sağlayıcı veya işletmeci sorumludur. Bağlantı verilen sayfalar, bağlantının kurulduğu anda olası hukuk ihlalleri bakımından incelenmiştir. Bağlantı anında hukuka aykırı içerik tespit edilmemiştir. Ancak somut bir hak ihlali belirtisi olmadan bağlantı verilen sayfaların sürekli içerik denetimi makul değildir. Hak ihlalleri öğrenildiğinde bu tür bağlantıları derhâl kaldırırız.',
    copyrightTitle: 'Telif hakkı',
    copyrightBody:
      'Bu sayfalarda site işletmecisi tarafından oluşturulan içerikler ve eserler Alman telif hakkı hukukuna tabidir. Telif hakkı sınırları dışındaki çoğaltma, işleme, yayma ve her türlü değerlendirme, ilgili yazarın veya oluşturanın yazılı onayını gerektirir. Bu sayfanın indirilmesi ve kopyalanması yalnızca özel, ticari olmayan kullanım için izinlidir. Bu sayfadaki içerikler işletmeci tarafından oluşturulmadığı ölçüde, üçüncü kişilerin telif hakları gözetilir. Özellikle üçüncü kişilere ait içerikler bu şekilde işaretlenir. Buna rağmen bir telif hakkı ihlali fark ederseniz, bize bildirmenizi rica ederiz. Hak ihlalleri öğrenildiğinde bu tür içerikleri derhâl kaldırırız.',
    disputeTitle: 'Uyuşmazlık çözümü',
    disputeBody:
      'Bir tüketici hakem heyeti nezdinde uyuşmazlık çözüm sürecine katılma yükümlülüğümüz ve niyetimiz bulunmamaktadır.',
    languageNote: 'Hukuken bağlayıcı olan, bu sayfanın Almanca sürümüdür.',
    privacyTitle: 'Gizlilik politikası',
    privacyIntro:
      'ECO GbR kişisel verilerin korunmasına önem verir. Bu gizlilik politikası, bu web sitesini ziyaretiniz sırasında toplanan bilgilerin nasıl ele alındığı konusunda sizi bilgilendirir. Analiz araçları, reklam çerezleri veya davranışınızı izleyen üçüncü taraf hizmetleri kullanmıyoruz — bu nedenle burada çerez bandı da göremezsiniz.',
    privacyGeneralTitle: 'Genel bilgiler',
    privacyGeneralBody:
      'Aşağıda aksi belirtilmedikçe, kişisel verilerinizi vermeniz ne yasal ne de sözleşmesel olarak zorunludur ve bir sözleşmenin kurulması için de gerekli değildir. Verileri vermek zorunda değilsiniz. Vermemenizin herhangi bir sonucu olmaz. Bu, aşağıdaki işleme süreçlerinde başka bir bilgi verilmediği sürece geçerlidir. „Kişisel veriler“, kimliği belirli veya belirlenebilir bir gerçek kişiye ilişkin tüm bilgilerdir.',
    privacyControllerTitle: 'Veri sorumlusu',
    privacyHostingTitle: 'Sunucu kayıtları',
    privacyHostingBody:
      'Web sayfalarımızı kimliğinize ilişkin bilgi vermeden ziyaret edebilirsiniz. Web sitemize her erişimde tarayıcınız tarafından kullanım verileri iletilir ve günlük kayıtlarında (server log files) saklanır. Bu veriler arasında örneğin açılan sayfanın adı, erişim tarihi ve saati, aktarılan veri miktarı ve talepte bulunan sağlayıcı yer alır. Bu veriler yalnızca web sitemizin sorunsuz işletimini sağlamak ve sunduklarımızı geliştirmek için kullanılır. Bu verilerin belirli bir kişiyle ilişkilendirilmesi mümkün değildir.',
    privacyFormTitle: 'İletişim formunun kullanımında veri toplama ve işleme',
    privacyFormBody:
      'İletişim formunu kullandığınızda kişisel verilerinizi (ad, firma, e-posta adresi, telefon numarası, mesaj metni) yalnızca sizin verdiğiniz kapsamda toplarız. Veri işleme, iletişim kurma amacına hizmet eder. Mesajınızı göndermekle, iletilen verilerin işlenmesine onay vermiş olursunuz. İşleme, onayınıza dayanarak GDPR Md. 6/1-a uyarınca gerçekleşir. Onayınızı, geri alma anına kadar yapılan işlemenin hukuka uygunluğunu etkilemeksizin dilediğiniz zaman bize bildirerek geri alabilirsiniz. E-posta adresinizi yalnızca talebinizi işlemek için kullanırız.',
    privacyFontsTitle: 'Yazı tipleri',
    privacyFontsBody:
      'Tüm yazı tipleri kendi sunucumuzdan sunulur. Üçüncü taraf sunucularla bağlantı kurulmaz ve dış sağlayıcılara veri aktarılmaz.',
    privacyRetentionTitle: 'Saklama süresi',
    privacyRetentionBody:
      'Talebinizi, işlendiği sürece saklarız. Ardından, başta vergi ve ticaret hukukundan doğan yasal saklama süreleri engel teşkil etmediği ve daha ileri bir işleme ve kullanıma onay vermediğiniz sürece veriler silinir.',
    privacyRightsTitle: 'İlgili kişinin hakları',
    privacyRightsBody:
      'Yasal koşulların varlığı hâlinde GDPR Md. 15–20 uyarınca şu haklara sahipsiniz: bilgi alma, düzeltme, silme, işlemenin kısıtlanması ve veri taşınabilirliği hakkı. Ayrıca GDPR Md. 21/1 uyarınca, GDPR Md. 6/1-f kapsamındaki işlemelere ve doğrudan pazarlama amaçlı işlemeye itiraz hakkınız bulunmaktadır. Dilerseniz bize ulaşın. İletişim bilgilerimizi künyemizde bulabilirsiniz.',
    privacyComplaintTitle: 'Denetim makamına şikâyet hakkı',
    privacyComplaintBody:
      'Kişisel verilerinizin işlenmesinin hukuka uygun olmadığı görüşündeyseniz, GDPR Md. 77 uyarınca denetim makamına şikâyette bulunma hakkına sahipsiniz.',
    reviewNoticeTitle:
      'İşletmeci için not (yalnızca geliştirme ortamında görünür)',
    reviewNoticeBody:
      'Hukuki metinler eco-grosshandel.de sitesindeki künye ve gizlilik politikasından alınmıştır. Açık kalan konu vergi kimlik numarasıdır: orada yayınlanan numara 15 hanelidir, Alman formatı ise DE + 9 hanedir. Yayına almadan önce lütfen mali müşavire doğrulatın.',
  },

  notFound: {
    code: 'Hata 404',
    title: 'Böyle bir sayfa yok.',
    lead: 'Taşınmış olabilir ya da bağlantı hatalıydı. Başa dönün veya doğrudan ürünlere geçin.',
    home: 'Ana sayfaya',
  },

  footer: {
    rangeTitle: 'Ürünler',
    companyTitle: 'Şirket',
    contactTitle: 'İletişim',
    legalTitle: 'Hukuki',
    imprint: 'Künye',
    privacy: 'Gizlilik',
    instagram: 'Instagram',
    rights: 'Tüm hakları saklıdır.',
    blurb:
      "Herrenberg'de gastronomi toptancısı. Baden-Württemberg'deki işletmeler için ambalaj, gıda ve içecek.",
  },
}
