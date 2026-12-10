/**
 * German — the canonical message set. `tr` and `en` are typed against this
 * object's shape, so a missing key is a compile error rather than a silent
 * runtime fallback.
 *
 * CONTENT NOTE for the owners: every delivery claim here is a restatement of
 * something the previous site already promised ("tägliche Lieferung",
 * "pünktliches Liefern"). No new commitment — no order cut-off time, no fixed
 * delivery days, no minimum order value — has been invented. If you want those
 * on the site, tell us the real numbers and we will add them.
 */
export const de = {
  meta: {
    siteName: 'ECO Grosshandel',
    tagline: 'Verpackung & Lebensmittel für die Gastronomie',
    description:
      'ECO GbR in Herrenberg beliefert Gastronomie, Bäckereien und Metzgereien in Baden-Württemberg mit Verpackung, Lebensmitteln und Getränken. {products} Artikel aus einer Hand.',
  },

  nav: {
    home: 'Start',
    sortiment: 'Sortiment',
    about: 'Über uns',
    service: 'Service',
    gallery: 'Galerie',
    contact: 'Kontakt',
    openMenu: 'Menü öffnen',
    closeMenu: 'Menü schließen',
    skipToContent: 'Zum Inhalt springen',
    language: 'Sprache',
    mainNavigation: 'Hauptnavigation',
  },

  common: {
    openNow: 'Jetzt geöffnet',
    closedNow: 'Zurzeit geschlossen',
    openingHours: 'Mo–Fr 8:00–17:00 Uhr',
    openingHoursLabel: 'Öffnungszeiten',
    call: 'Anrufen',
    callNow: 'Jetzt anrufen',
    whatsapp: 'WhatsApp',
    email: 'E-Mail',
    phone: 'Telefon',
    mobile: 'Mobil',
    address: 'Adresse',
    viewRange: 'Sortiment ansehen',
    allCategories: 'Alle Kategorien',
    articles: 'Artikel',
    article: 'Artikel',
    category: 'Kategorie',
    categories: 'Kategorien',
    toFullRange: 'Zum ganzen Sortiment',
    packSize: 'Gebinde',
    articleCode: 'Artikel',
    backToOverview: 'Zurück zur Übersicht',
    showCategory: 'Kategorie ansehen',
    askAboutProduct: 'Zu diesem Artikel anfragen',
    breadcrumb: 'Brotkrumen-Navigation',
    featured: 'Empfehlung',
    packaging: 'Verpackung',
    food: 'Lebensmittel',
  },

  home: {
    hero: {
      eyebrow: 'Gastronomie-Großhandel · Herrenberg',
      title: 'Ein Lieferant für Ihren ganzen Betrieb.',
      lead: 'Verpackung, Lebensmittel und Getränke für Gastronomie, Bäckerei und Metzgerei. {products} Artikel aus einer Hand — geliefert in ganz Baden-Württemberg.',
      scrollHint: 'Sortiment entdecken',
      railLabel: 'Unsere Warengruppen',
      railHint: 'Alle {categories} Warengruppen',
      railPrev: 'Vorherige Warengruppen',
      railNext: 'Weitere Warengruppen',
      railPause: 'Automatischen Bildlauf anhalten',
      railPlay: 'Automatischen Bildlauf fortsetzen',
      tileCount: '{count} Artikel',
    },
    pillars: {
      eyebrow: 'Warum ECO',
      qualityTitle: 'Qualität',
      qualityBody:
        'Täglich frische Ware für den Gastronomiebedarf — geprüft, bevor sie auf den Wagen geht.',
      priceTitle: 'Faire Preise',
      priceBody:
        'Großhandelspreise ohne versteckte Aufschläge. Sie wissen vorher, was der Karton kostet.',
      serviceTitle: 'Persönlicher Service',
      serviceBody:
        'Feste Ansprechpartner, die Ihren Betrieb kennen. Auf Deutsch und auf Türkisch.',
      deliveryTitle: 'Tägliche Lieferung',
      deliveryBody:
        'Wir liefern täglich in der Region. Pünktlichkeit ist bei uns keine Zusage, sondern Voraussetzung.',
    },
    worlds: {
      eyebrow: 'Zwei Sortimente',
      title: 'Was rausgeht — und was reinkommt.',
      lead: 'Unser Sortiment teilt sich in zwei Welten: die Verpackung, in der Ihre Ware das Haus verlässt, und die Lebensmittel, aus denen sie entsteht. Die meisten unserer Kunden brauchen beide.',
      categoriesLabel: 'Kategorien',
    },
    categories: {
      eyebrow: 'Sortiment',
      title: 'Von der Alu-Schale bis zum Sack Mehl.',
      lead: '{categories} Kategorien, {products} Artikel. Was Sie hier nicht finden, fragen Sie einfach — unser Lager ist größer als diese Seite.',
    },
    audiences: {
      eyebrow: 'Kundschaft',
      title: 'Für wen wir liefern',
      gastroTitle: 'Gastronomie',
      gastroBody:
        'Restaurants, Imbisse und Lieferdienste — vom Pizzakarton bis zum geriebenen Käse.',
      bakeryTitle: 'Bäckerei',
      bakeryBody:
        'Backpapier, Tragetaschen und Trockenware in Mengen, die eine ganze Woche tragen.',
      butcherTitle: 'Metzgerei',
      butcherBody:
        'Schalen, Folien und Verpackung für Theke, Vorbereitung und Verkauf.',
      canteenTitle: 'Großküche & Kantine',
      canteenBody:
        'Großgebinde für Kantinen, Kitas und Betriebsküchen — kalkulierbar und planbar.',
    },
    region: {
      eyebrow: 'Liefergebiet',
      title: 'Herrenberg als Basis. Baden-Württemberg als Radius.',
      claim: 'Im Zweifel in einer Stunde bei Ihnen.',
      lead: 'Wir sitzen in Herrenberg, zwischen Stuttgart, Böblingen und Tübingen. Kurze Wege heißen für Sie: die Ware ist da, wenn sie gebraucht wird.',
      hqLabel: 'Standort',
      pickup: 'Oder Sie holen selbst ab — Maicostraße 9, Herrenberg. Kurz anrufen, dann steht alles bereit.',
      tradeOnly: 'Belieferung und Abholung ausschließlich für Gewerbekunden.',
    },
    stats: {
      eyebrow: 'ECO in Zahlen',
      products: 'Artikel im Sortiment',
      categories: 'Kategorien',
      employees: 'Mitarbeiter in Lager, Kommissionierung und Verwaltung',
    },
    process: {
      eyebrow: 'Ablauf',
      title: 'So einfach läuft eine Bestellung.',
      step1Title: 'Anrufen oder schreiben',
      step1Body:
        'Sagen Sie uns, was Sie brauchen — per Telefon oder WhatsApp. Artikelnummern sind nicht nötig, wir kennen unser Lager.',
      step2Title: 'Wir stellen zusammen',
      step2Body:
        'Ihre Bestellung wird bei uns im Lager kommissioniert und vor dem Verladen geprüft.',
      step3Title: 'Wir liefern',
      step3Body:
        'Die Ware kommt direkt in Ihren Betrieb. Ohne Umweg, ohne Zwischenhändler.',
    },
    cta: {
      title: 'Brauchen Sie etwas, das Sie hier nicht sehen?',
      lead: 'Das Sortiment auf dieser Seite ist ein Auszug. Rufen Sie an — meistens haben wir es da, und wenn nicht, besorgen wir es.',
      process: 'Anrufen · wir stellen zusammen · wir liefern',
    },
  },

  sortiment: {
    title: 'Sortiment',
    lead: 'Verpackung, Lebensmittel und Getränke für den Gastronomiebedarf — sortiert nach dem, wofür Sie es brauchen.',
    categoryLead:
      'Ein Auszug aus dieser Kategorie. Das vollständige Lager ist größer — fragen Sie einfach nach.',
    emptyCategory: 'Für diese Kategorie sind noch keine Artikel hinterlegt.',
    productsIn: 'Artikel in dieser Kategorie',
    alsoInWorld: 'Weitere Kategorien',
    sampleNotice:
      'Diese Seite zeigt eine Auswahl. Das vollständige Sortiment umfasst {products} Artikel.',
  },

  about: {
    eyebrow: 'Über uns',
    title: 'Ein Familienbetrieb, der Betriebe versorgt.',
    lead: 'ECO ist ein mittelständischer Großhandel im Herzen von Baden-Württemberg. Wir beliefern Gastronomie, Bäckereien und Metzgereien mit dem, was sie jeden Tag brauchen.',
    bodyOne:
      'Der Schwerpunkt liegt auf zwei Dingen: Verpackungsmaterial für die Lebensmittelindustrie und das Sortiment, das in der Küche selbst gebraucht wird. Getränke, Milchprodukte, Käse, Konserven, Trocken- und Tiefkühlware. Beides aus einer Hand, damit unsere Kunden nicht bei fünf Lieferanten bestellen müssen.',
    bodyTwo:
      'Zehn Mitarbeiterinnen und Mitarbeiter arbeiten in Lager, Kommissionierung und Verwaltung. Das ist klein genug, dass wir unsere Kunden beim Namen kennen, und groß genug, dass die Lieferung ankommt.',
    bodyThree:
      'Wir wissen, wie eng der Tagesablauf in einem Gastronomiebetrieb ist. Deshalb richten wir uns nach den zeitlichen Gegebenheiten unserer Kunden — nicht umgekehrt. Pünktliches Liefern und Zuverlässigkeit sind für uns Grundvoraussetzung, kein Zusatzangebot.',
    valuesTitle: 'Worauf wir Wert legen',
    partnersTitle: 'Geschäftsführende Gesellschafter',
    factsTitle: 'Auf einen Blick',
    factLocation: 'Standort',
    factEmployees: 'Mitarbeiter',
    factRange: 'Sortiment',
    factWarehouse: 'Lager',
    factWarehouseValue: '{sqm} m² Lager mit Büro vor Ort',
    factCustomers: 'Kundschaft',
    factCustomersValue: 'Gastronomie, Bäckerei, Metzgerei, Großküche',
  },

  service: {
    eyebrow: 'Service',
    title: 'Bestellung, Lieferung, Abholung.',
    lead: 'Wie die Zusammenarbeit mit uns abläuft — ohne Portal, ohne Registrierung, ohne Warteschleife.',
    orderTitle: 'Bestellen',
    orderBody:
      'Am schnellsten geht es telefonisch oder per WhatsApp. Sie sagen uns, was Sie brauchen; wir sagen Ihnen, was es kostet und wann es kommt.',
    deliveryTitle: 'Liefern',
    deliveryBody:
      'Wir liefern täglich in der Region rund um Herrenberg, Böblingen und Stuttgart. Tiefkühlware kommt durchgehend gekühlt bei Ihnen an.',
    pickupTitle: 'Selbstabholung',
    pickupBody:
      'Sie können Ihre Bestellung auch selbst abholen — Maicostraße 9 in Herrenberg. Rufen Sie vorher an, dann steht die Ware kommissioniert bereit.',
    contactTitle: 'Ansprechpartner',
    contactBody:
      'Sie sprechen mit denselben Leuten, die auch das Lager kennen. Auf Deutsch und auf Türkisch.',
    hoursTitle: 'Erreichbarkeit',
    faqTitle: 'Häufige Fragen',
    faq: {
      q1: 'Muss ich mich registrieren, um zu bestellen?',
      a1: 'Nein. Es gibt kein Kundenkonto und kein Bestellportal. Ein Anruf oder eine WhatsApp-Nachricht genügt.',
      q2: 'Warum stehen auf der Seite keine Preise?',
      a2: 'Weil Großhandelspreise von Menge und Gebinde abhängen. Sagen Sie uns, was und wie viel Sie brauchen — dann bekommen Sie einen konkreten Preis, keinen Richtwert.',
      q3: 'Beliefern Sie auch außerhalb von Baden-Württemberg?',
      a3: 'Unser Schwerpunkt liegt in der Region rund um Herrenberg. Fragen Sie an — bei größeren Mengen finden wir meistens eine Lösung.',
      q5: 'Kann ich die Ware selbst abholen?',
      a5: 'Ja. Melden Sie sich vorher telefonisch oder per WhatsApp — dann kommissionieren wir Ihre Bestellung, und Sie nehmen sie bei uns in Herrenberg mit. Wie die Lieferung ist auch die Abholung Gewerbekunden vorbehalten.',
      q4: 'Führen Sie Artikel, die hier nicht aufgelistet sind?',
      a4: 'Ja. Diese Seite zeigt einen Auszug unseres Sortiments. Unser Lager umfasst {products} Artikel, und was fehlt, besorgen wir in der Regel.',
    },
  },

  gallery: {
    eyebrow: 'Galerie',
    title: 'Lager, Ware, Fuhrpark.',
    lead: 'Ein Blick in den Betrieb in Herrenberg.',
    placeholderNotice:
      'Hier stehen in Kürze Aufnahmen aus Lager und Fuhrpark. Die Bildplätze sind bereits angelegt.',
    placeholderItem: 'Bildplatz',
  },

  contact: {
    eyebrow: 'Bestellung & Beratung',
    title: 'Rufen Sie an. Das ist immer noch am schnellsten.',
    lead: 'Für Bestellungen, Preise und Fragen zum Sortiment erreichen Sie uns direkt.',
    formTitle: 'Oder schreiben Sie uns',
    formLead:
      'Wir melden uns in der Regel am selben Werktag zurück.',
    fieldName: 'Name',
    fieldCompany: 'Betrieb',
    fieldCompanyHint: 'Optional',
    fieldEmail: 'E-Mail',
    fieldPhone: 'Telefon',
    fieldPhoneHint: 'Optional, beschleunigt die Rückmeldung',
    fieldMessage: 'Ihre Nachricht',
    fieldConsent:
      'Ich bin damit einverstanden, dass meine Angaben zur Bearbeitung meiner Anfrage gespeichert werden. Sie werden nicht an Dritte weitergegeben.',
    submit: 'Anfrage senden',
    submitting: 'Wird gesendet …',
    successTitle: 'Danke — Ihre Nachricht ist angekommen.',
    successBody: 'Wir melden uns in der Regel am selben Werktag zurück.',
    errorTitle: 'Die Nachricht konnte nicht gesendet werden.',
    errorFallback:
      'Bitte rufen Sie uns an oder schreiben Sie uns direkt per WhatsApp oder E-Mail — wir sind gut erreichbar.',
    validationTitle: 'Bitte prüfen Sie Ihre Eingaben.',
    errors: {
      nameRequired: 'Bitte geben Sie Ihren Namen an.',
      emailInvalid: 'Bitte geben Sie eine gültige E-Mail-Adresse an.',
      messageTooShort: 'Bitte beschreiben Sie Ihr Anliegen kurz (mind. 10 Zeichen).',
      consentRequired: 'Ohne Ihre Einwilligung können wir die Anfrage nicht bearbeiten.',
      rateLimited: 'Zu viele Anfragen. Bitte versuchen Sie es in ein paar Minuten erneut.',
      notConfigured:
        'Der E-Mail-Versand ist auf diesem Server noch nicht eingerichtet.',
      unexpected: 'Es ist ein unerwarteter Fehler aufgetreten.',
    },
    directTitle: 'Direkter Draht',
    hoursTitle: 'Öffnungszeiten',
    hoursWeekdays: 'Montag – Freitag',
    hoursWeekend: 'Samstag & Sonntag',
    hoursClosed: 'Geschlossen',
    addressTitle: 'Anschrift',
    routeLink: 'Route planen',
  },

  /**
   * Wortlaut aus dem Impressum und der Datenschutzerklärung von
   * eco-grosshandel.de übernommen (Stand 02.09.2026). Zwei bewusste
   * Abweichungen: die Paragrafen verweisen auf das DDG statt auf das 2024
   * abgelöste TMG, und der Hinweis auf die OS-Plattform der EU entfällt —
   * die Plattform wurde 2025 eingestellt.
   */
  legal: {
    imprintTitle: 'Impressum',
    imprintPer: 'Angaben gemäß § 5 DDG',
    representedBy: 'Vertreten durch',
    contactTitle: 'Kontakt',
    vatTitle: 'Umsatzsteuer-Identifikationsnummer',
    vatIntro:
      'Umsatzsteuer-Identifikationsnummer gemäß § 27 a Umsatzsteuergesetz:',
    liabilityTitle: 'Haftung für Inhalte',
    liabilityBody:
      'Als Diensteanbieter sind wir gemäß § 7 Abs. 1 DDG für eigene Inhalte auf diesen Seiten nach den allgemeinen Gesetzen verantwortlich. Nach §§ 8 bis 10 DDG sind wir als Diensteanbieter jedoch nicht verpflichtet, übermittelte oder gespeicherte fremde Informationen zu überwachen oder nach Umständen zu forschen, die auf eine rechtswidrige Tätigkeit hinweisen. Verpflichtungen zur Entfernung oder Sperrung der Nutzung von Informationen nach den allgemeinen Gesetzen bleiben hiervon unberührt. Eine diesbezügliche Haftung ist jedoch erst ab dem Zeitpunkt der Kenntnis einer konkreten Rechtsverletzung möglich. Bei Bekanntwerden von entsprechenden Rechtsverletzungen werden wir diese Inhalte umgehend entfernen.',
    linksTitle: 'Haftung für Links',
    linksBody:
      'Unser Angebot enthält Links zu externen Webseiten Dritter, auf deren Inhalte wir keinen Einfluss haben. Deshalb können wir für diese fremden Inhalte auch keine Gewähr übernehmen. Für die Inhalte der verlinkten Seiten ist stets der jeweilige Anbieter oder Betreiber der Seiten verantwortlich. Die verlinkten Seiten wurden zum Zeitpunkt der Verlinkung auf mögliche Rechtsverstöße überprüft. Rechtswidrige Inhalte waren zum Zeitpunkt der Verlinkung nicht erkennbar. Eine permanente inhaltliche Kontrolle der verlinkten Seiten ist jedoch ohne konkrete Anhaltspunkte einer Rechtsverletzung nicht zumutbar. Bei Bekanntwerden von Rechtsverletzungen werden wir derartige Links umgehend entfernen.',
    copyrightTitle: 'Urheberrecht',
    copyrightBody:
      'Die durch die Seitenbetreiber erstellten Inhalte und Werke auf diesen Seiten unterliegen dem deutschen Urheberrecht. Die Vervielfältigung, Bearbeitung, Verbreitung und jede Art der Verwertung außerhalb der Grenzen des Urheberrechtes bedürfen der schriftlichen Zustimmung des jeweiligen Autors bzw. Erstellers. Downloads und Kopien dieser Seite sind nur für den privaten, nicht kommerziellen Gebrauch gestattet. Soweit die Inhalte auf dieser Seite nicht vom Betreiber erstellt wurden, werden die Urheberrechte Dritter beachtet. Insbesondere werden Inhalte Dritter als solche gekennzeichnet. Sollten Sie trotzdem auf eine Urheberrechtsverletzung aufmerksam werden, bitten wir um einen entsprechenden Hinweis. Bei Bekanntwerden von Rechtsverletzungen werden wir derartige Inhalte umgehend entfernen.',
    disputeTitle: 'Streitschlichtung',
    disputeBody:
      'Wir sind nicht verpflichtet und nicht bereit, an einem Streitbeilegungsverfahren vor einer Verbraucherschlichtungsstelle teilzunehmen.',
    languageNote:
      'Rechtlich verbindlich ist die deutsche Fassung dieser Seite.',
    privacyTitle: 'Datenschutzerklärung',
    privacyIntro:
      'ECO GbR legt Wert auf den Schutz personenbezogener Daten. Diese Datenschutzerklärung gibt Ihnen Auskunft darüber, wie mit Informationen umgegangen wird, die während Ihres Besuchs auf dieser Website erhoben werden. Analyse-Werkzeuge, Werbe-Cookies und Dienste von Drittanbietern, die Ihr Verhalten verfolgen, setzen wir nicht ein — deshalb finden Sie hier auch kein Cookie-Banner.',
    privacyGeneralTitle: 'Allgemeine Hinweise',
    privacyGeneralBody:
      'Soweit nachstehend keine anderen Angaben gemacht werden, ist die Bereitstellung Ihrer personenbezogenen Daten weder gesetzlich oder vertraglich vorgeschrieben, noch für einen Vertragsabschluss erforderlich. Sie sind zur Bereitstellung der Daten nicht verpflichtet. Eine Nichtbereitstellung hat keine Folgen. Dies gilt nur, soweit bei den nachfolgenden Verarbeitungsvorgängen keine anderweitige Angabe gemacht wird. „Personenbezogene Daten“ sind alle Informationen, die sich auf eine identifizierte oder identifizierbare natürliche Person beziehen.',
    privacyControllerTitle: 'Verantwortlicher',
    privacyHostingTitle: 'Server-Logfiles',
    privacyHostingBody:
      'Sie können unsere Webseiten besuchen, ohne Angaben zu Ihrer Person zu machen. Es werden bei jedem Zugriff auf unsere Website Nutzungsdaten durch Ihren Internetbrowser übermittelt und in Protokolldaten (Server-Logfiles) gespeichert. Zu diesen gespeicherten Daten gehören z. B. Name der aufgerufenen Seite, Datum und Uhrzeit des Abrufs, übertragene Datenmenge und der anfragende Provider. Diese Daten dienen ausschließlich der Gewährleistung eines störungsfreien Betriebs unserer Website und zur Verbesserung unseres Angebotes. Eine Zuordnung dieser Daten zu einer bestimmten Person ist nicht möglich.',
    privacyFormTitle:
      'Erhebung und Verarbeitung bei Nutzung des Kontaktformulars',
    privacyFormBody:
      'Bei der Nutzung des Kontaktformulars erheben wir Ihre personenbezogenen Daten (Name, Firma, E-Mail-Adresse, Telefonnummer, Nachrichtentext) nur in dem von Ihnen zur Verfügung gestellten Umfang. Die Datenverarbeitung dient dem Zweck der Kontaktaufnahme. Mit Absenden Ihrer Nachricht willigen Sie in die Verarbeitung der übermittelten Daten ein. Die Verarbeitung erfolgt auf Grundlage des Art. 6 Abs. 1 lit. a DSGVO mit Ihrer Einwilligung. Sie können Ihre Einwilligung jederzeit durch Mitteilung an uns widerrufen, ohne dass die Rechtmäßigkeit der aufgrund der Einwilligung bis zum Widerruf erfolgten Verarbeitung berührt wird. Ihre E-Mail-Adresse nutzen wir nur zur Bearbeitung Ihrer Anfrage.',
    privacyFontsTitle: 'Schriftarten',
    privacyFontsBody:
      'Alle Schriftarten werden von unserem eigenen Server ausgeliefert. Es besteht keine Verbindung zu Servern Dritter, und es werden dabei keine Daten an externe Anbieter übertragen.',
    privacyRetentionTitle: 'Dauer der Speicherung',
    privacyRetentionBody:
      'Ihre Anfrage speichern wir, solange sie bearbeitet wird. Danach werden die Daten gelöscht, sofern keine gesetzlichen, insbesondere steuer- und handelsrechtlichen Aufbewahrungsfristen entgegenstehen und Sie der weitergehenden Verarbeitung und Nutzung nicht zugestimmt haben.',
    privacyRightsTitle: 'Rechte der betroffenen Person',
    privacyRightsBody:
      'Ihnen stehen bei Vorliegen der gesetzlichen Voraussetzungen folgende Rechte nach Art. 15 bis 20 DSGVO zu: Recht auf Auskunft, auf Berichtigung, auf Löschung, auf Einschränkung der Verarbeitung, auf Datenübertragbarkeit. Außerdem steht Ihnen nach Art. 21 Abs. 1 DSGVO ein Widerspruchsrecht gegen die Verarbeitungen zu, die auf Art. 6 Abs. 1 lit. f DSGVO beruhen, sowie gegen die Verarbeitung zum Zwecke von Direktwerbung. Kontaktieren Sie uns auf Wunsch. Die Kontaktdaten finden Sie in unserem Impressum.',
    privacyComplaintTitle: 'Beschwerderecht bei der Aufsichtsbehörde',
    privacyComplaintBody:
      'Sie haben gemäß Art. 77 DSGVO das Recht, sich bei der Aufsichtsbehörde zu beschweren, wenn Sie der Ansicht sind, dass die Verarbeitung Ihrer personenbezogenen Daten nicht rechtmäßig erfolgt.',
    reviewNoticeTitle:
      'Hinweis für den Betreiber (nur in der Entwicklung sichtbar)',
    reviewNoticeBody:
      'Die Rechtstexte stammen aus dem Impressum und der Datenschutzerklärung von eco-grosshandel.de. Offen bleibt die USt-IdNr.: Die dort veröffentlichte Nummer hat 15 Ziffern, das deutsche Format ist DE + 9 Ziffern. Bitte vor der Veröffentlichung vom Steuerberater bestätigen lassen.',
  },

  notFound: {
    code: 'Fehler 404',
    title: 'Diese Seite gibt es nicht.',
    lead: 'Vielleicht wurde sie verschoben, vielleicht war der Link falsch. Zurück zum Anfang, oder direkt ins Sortiment.',
    home: 'Zur Startseite',
  },

  footer: {
    rangeTitle: 'Sortiment',
    companyTitle: 'Unternehmen',
    contactTitle: 'Kontakt',
    legalTitle: 'Rechtliches',
    imprint: 'Impressum',
    privacy: 'Datenschutz',
    instagram: 'Instagram',
    rights: 'Alle Rechte vorbehalten.',
    blurb:
      'Gastronomie-Großhandel in Herrenberg. Verpackung, Lebensmittel und Getränke für Betriebe in Baden-Württemberg.',
  },
} as const

export type Messages = {
  [K in keyof typeof de]: (typeof de)[K] extends Record<string, unknown>
    ? DeepStringify<(typeof de)[K]>
    : string
}

type DeepStringify<T> = {
  [K in keyof T]: T[K] extends Record<string, unknown>
    ? DeepStringify<T[K]>
    : string
}
