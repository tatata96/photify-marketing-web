import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'

export type Lang = 'en' | 'tr'

type Dict = Record<string, string>

const en: Dict = {
  // Feedback
  'feedback.title': 'What would you like to see next?',
  'feedback.sub': 'Pick the features you want in Photify, or tell us your own idea.',
  'feedback.comment': 'Comment (optional)',
  'feedback.loading': 'Loading options…',
  'feedback.retry': 'Try again',
  'feedback.submit': 'Send feedback',
  'feedback.success.title': 'Thank you!',
  'feedback.success.text': 'Your feedback has been received.',
  'feedback.error.load': 'We couldn’t load the options.',
  'feedback.error.stale': 'The options have changed. Please check your selection and send again.',
  'feedback.error.rateLimited': 'Thanks, we’ve already got your feedback. Try again later.',
  'feedback.error.submit': 'Something went wrong. Please try again.',

  // Navbar
  'nav.howItWorks': 'How It Works',
  'nav.solutions': 'Solutions',
  'nav.organizers': 'For Organizers',
  'nav.privacy': 'Privacy',

  // Hero
  'hero.tag': 'AI-Powered Event Photography',
  'hero.headline.l1': 'Upload one selfie.',
  'hero.headline.l2': 'Get every photo',
  'hero.headline.l3': "you're in.",
  'hero.subtext': 'Scan a QR code, join instantly. AI finds your face and creates your personal photo album. No chaos, no manual sorting — just your memories, delivered.',
  'hero.cta.createEvent': 'Create Event',
  'hero.cta.organizers': 'For Organizers',
  'hero.stat.events': 'Events Powered',
  'hero.stat.photos': 'Photos Delivered',
  'hero.stat.gdpr': 'Compliant',
  'hero.badge1.title': 'AI album ready',
  'hero.badge1.sub': 'Just 12 seconds after upload',
  'hero.badge2.title': '27,600+ photos',
  'hero.badge2.sub': 'delivered this month',

  // Problem
  'problem.label': 'The Problem',
  'problem.heading': 'Event Photos Are Broken',
  'problem.subtext': 'From guests waiting weeks to organizers drowning in logistics — the workflow is broken.',
  'problem.c1.title': 'Days to Weeks of Waiting',
  'problem.c1.text': 'Photos arrive weeks late — long after the moment.',
  'problem.c2.title': 'Manual Photo Chaos',
  'problem.c2.text': 'Organizers sort hundreds of photos by hand — no real workflow.',
  'problem.c3.title': 'Scattered Sharing',
  'problem.c3.text': 'Photos vanish across WhatsApp, email, and cloud links nobody can find.',
  'problem.c4.title': 'Zero Personalization',
  'problem.c4.text': 'Everyone gets the same dump — no filtering by face or participant.',

  // Solution
  'solution.label': 'The Solution',
  'solution.heading': 'A selfie becomes the search query.',
  'solution.subtext': 'Four technologies that close the gap between the shutter and your album.',
  'solution.c1.title': 'QR Code Instant Access',
  'solution.c1.text': 'Guests scan and join in seconds — no app download, no registration.',
  'solution.c2.title': 'AI Face Recognition',
  'solution.c2.text': "AI detects faces and builds a personal album for each guest — only yours, not everyone else's.",
  'solution.c3.title': 'Real-Time Delivery',
  'solution.c3.text': 'Photos land in personal albums within seconds — guests download before leaving the venue.',
  'solution.c4.title': 'Private & Personal',
  'solution.c4.text': 'Each album is private and GDPR-compliant — face data is ephemeral, you stay in control.',

  // Features
  'features.label': 'Features',
  'features.heading': 'A Simpler Way to Find Your Photos',
  'features.subtext': 'From phone verification to a personal gallery — see exactly how guests find their photos in under a minute, with facial recognition working quietly in the background.',
  'features.hint': 'Tap a step to explore the screens.',
  'features.s1.label': 'Phone Verification',
  'features.s1.text': 'Guests create an account with their phone number and a one-time code — simple, secure onboarding.',
  'features.s2.label': 'Upload a Selfie',
  'features.s2.text': "A selfie becomes each guest's visual identifier, matching them to every photo they appear in.",
  'features.s3.label': 'Scan the Event QR',
  'features.s3.text': 'Guests scan a QR code at the venue to join the event instantly — no manual search required.',
  'features.s4.label': 'Track Your Event',
  'features.s4.text': "Guests see every event they've joined and follow the status of photo matching in real time.",
  'features.s5.label': 'Personal Gallery',
  'features.s5.text': "Once matching finishes, guests get a personal gallery with only the photos they're actually in.",

  // Event Types
  'events.label': 'Solutions',
  'events.heading': 'Built for every type of event',
  'events.subtext': 'From an intimate wedding to a 10,000-person festival — Photify scales to fit.',
  'events.e1.title': 'Weddings & Private Events',
  'events.e1.sub': 'Intimate moments, perfectly organized',
  'events.e2.title': 'Corporate & Brand Events',
  'events.e2.sub': 'Boost engagement, capture leads',
  'events.e3.title': 'Festivals & Concerts',
  'events.e3.sub': 'Scale to any audience size',
  'events.e4.title': 'Sports & Competitions',
  'events.e4.sub': 'Find every athlete automatically',

  // For Organizers
  'org.label': 'For Organizers',
  'org.heading.l1': 'Run Events,',
  'org.heading.l2': 'Not Photo',
  'org.heading.l3': 'Logistics.',
  'org.subtext': 'Skip the sorting and the download-link chasing — Photify automates the whole workflow.',
  'org.stat.hours': 'Hours saved per event',
  'org.stat.engagement': 'Engagement boost',
  'org.stat.setup': 'Setup time',
  'org.b1.title': 'Save 10+ Hours',
  'org.b1.text': 'Per event, zero manual photo sorting required.',
  'org.b2.title': '40% More Engagement',
  'org.b2.text': 'Guests interact more when they get personalized content.',
  'org.b6.title': 'Event-Day Support',
  'org.b6.text': 'Dedicated team on-call throughout your event.',

  // Privacy
  'priv.label': 'Privacy & Security',
  'priv.heading.l1': 'Your Privacy is',
  'priv.heading.l2': 'Non-Negotiable.',
  'priv.badge': '🛡 GDPR & KVKK Compliant',
  'priv.subtext': 'We process biometric data — faces. That means we hold ourselves to the highest standard, and face recognition data is processed ephemerally, never stored permanently.',
  'priv.c1.title': 'Privacy by Design',
  'priv.c1.text': 'Built into our architecture from day one.',
  'priv.c2.title': 'End-to-End Encryption',
  'priv.c2.text': 'AES-256 in transit and at rest.',
  'priv.c3.title': 'User-Controlled Access',
  'priv.c3.text': 'Delete your data anytime with one tap.',
  'priv.c4.title': 'Consent-First',
  'priv.c4.text': 'No face data processed without explicit opt-in.',
  'priv.c5.title': 'EU Data Residency',
  'priv.c5.text': 'GDPR and Turkish KVKK compliant.',
  'priv.c6.title': 'Regular Audits',
  'priv.c6.text': 'Independent third-party security reviews.',
  'priv.docs.label': 'Yasal Belgeler',
  'priv.docs.title': 'Sözleşmeler ve Politikalar',

  // CTA
  'cta.headline.l1': 'Start Free.',
  'cta.headline.l2': 'Deliver Magic.',
  'cta.sub': 'Join 500+ successful events. Up to 50 photos free. No credit card required.',
  'cta.perk1': 'No credit card',
  'cta.perk2': 'Up to 50 photos free',
  'cta.perk3': '5-min setup',
  'cta.startFree': 'Start for Free',
  'cta.scheduleDemo': 'Schedule a Demo',

  // App Store
  'appstore.cta': 'App Store',
  'googleplay.cta': 'Google Play',

  // Footer
  'footer.tagline': 'AI-powered event photography that delivers every photo to the right person, instantly.',
  'footer.location': '📍 Istanbul, Turkey',
  'footer.col.product': 'Product',
  'footer.col.company': 'Company',
  'footer.col.legal': 'Legal',
  'footer.link.eventTypes': 'Event Types',
  'footer.link.contact': 'Contact',
  'footer.copy': '© 2026 Photify. All rights reserved.',

  // Start Form
  'start.back': 'Ana sayfaya dön',
  'start.label': 'Get Started',
  'start.heading.l1': 'Start Your',
  'start.heading.l2': 'Photify Experience',
  'start.sub': "Share a few details about your event and we'll help you create a smarter, easier way to collect and deliver photos.",
  'start.benefit1': 'AI-powered photo matching',
  'start.benefit2': 'Easy photo sharing for guests',
  'start.benefit3': 'Designed for weddings, events, and organizers',
  'start.benefit4': 'Simple setup, premium experience',
  'start.trustNote': 'Your information stays private. We use it only to set up your Photify event.',
  'start.success.title': 'Thank you!',
  'start.success.text': 'Your request has been received. Our team will contact you soon.',
  'start.backToHome': 'Back to home',
  'start.form.title': 'Event details',
  'start.form.sub': 'Tell us about your event — required fields are marked.',
  'start.fullName': 'Full Name',
  'start.email': 'Email Address',
  'start.phone': 'Phone Number',
  'start.company': 'Company / Organization',
  'start.eventType': 'Event Type',
  'start.eventDate': 'Event Date',
  'start.guestCount': 'Estimated Guest Count',
  'start.city': 'City / Location',
  'start.city.placeholder': 'Istanbul, Turkey',
  'start.notes': 'Additional Notes',
  'start.notes.placeholder': 'Anything we should know about your event?',
  'start.selectPlaceholder': 'Seçin…',
  'start.submitting': 'Gönderiliyor…',
  'start.continue': 'Continue',
  'start.submitError': 'Something went wrong. Please try again or contact us at info@photify.com.',

  // Create Event
  'create.label': 'Create Event',
  'create.heading.l1': 'Tell us about',
  'create.heading.l2': 'your event',
  'create.sub': 'Answer three quick questions so Photify can shape the right photo experience for your guests.',
  'create.benefit1': 'Choose the event style',
  'create.benefit2': 'Estimate the audience size',
  'create.benefit3': 'Name the event guests will recognize',
  'create.trustNote': 'These answers are only used to prepare the best Photify setup for your event.',
  'create.form.title': 'Event setup',
  'create.form.sub': 'Start with the essentials. You can refine details later.',
  'create.eventType': 'Event type',
  'create.attendeeCount': 'Attendee count',
  'create.eventName': 'Name of the event',
  'create.eventName.placeholder': 'e.g. Atlas Summit 2026',
  'create.package.title': 'Event Package',
  'create.package.priceLabel': 'Starting price',
  'create.package.price': '₺3.000',
  'create.package.note': 'Price may vary depending on event details.',
  'create.package.includes': 'Package includes',
  'create.package.feature1': '1 Event',
  'create.package.feature2': '50 GB Storage',
  'create.package.feature3': 'All participants can access',
  'create.package.feature4': '3 Months Access',
  'create.consent': 'I agree that Photify may contact me about this event request.',
  'create.continue': 'Continue',
  'create.success.title': 'Event basics saved',
  'create.success.text': 'Thank you. Your request has been received and our team will contact you soon.',
  'create.editAnswers': 'Edit answers',
  'create.error.email': 'Enter a valid email address.',
  'create.error.eventType': 'Choose an event type.',
  'create.error.attendeeCount': 'Choose an attendee range.',
  'create.error.eventName': 'Enter the event name.',
  'create.error.consent': 'Please confirm that we may contact you.',

  // Contact
  'contact.label': 'Contact',
  'contact.heading': 'Get in Touch',
  'contact.sub': "We'd love to hear from you — reach out anytime.",

  // FAQ
  'faq.label': 'FAQ',
  'faq.heading': 'Frequently Asked Questions',
  'faq.subtext': 'Everything you need to know about AI event photo delivery with Photify.',
  'faq.q1': 'How does Photify deliver event photos to guests?',
  'faq.a1': "Guests scan a QR code to join the event, and Photify's AI face recognition identifies them across every uploaded photo, then delivers a personalized album in real time — no app download or manual sorting required.",
  'faq.q2': 'Do guests need to download an app to get their photos?',
  'faq.a2': 'No. Guests simply scan a QR code with their phone camera to access their personalized photo album directly in the browser.',
  'faq.q3': "Is Photify's face recognition GDPR compliant?",
  'faq.a3': 'Yes. Photify is GDPR and KVKK compliant, uses encryption, and processes facial data only with explicit guest consent. Each guest sees only their own private album.',
  'faq.q4': 'How much does Photify cost?',
  'faq.a4': 'Photify is free to start, including up to 50 photos per event. Paid plans unlock higher volumes and additional features for larger events.',
}

const tr: Dict = {
  // Feedback
  'feedback.title': 'Sırada ne görmek istersiniz?',
  'feedback.sub': 'Photify’da görmek istediğiniz özellikleri seçin veya kendi fikrinizi yazın.',
  'feedback.comment': 'Yorum (isteğe bağlı)',
  'feedback.loading': 'Seçenekler yükleniyor…',
  'feedback.retry': 'Tekrar dene',
  'feedback.submit': 'Gönder',
  'feedback.success.title': 'Teşekkürler!',
  'feedback.success.text': 'Geri bildiriminiz alındı.',
  'feedback.error.load': 'Seçenekler yüklenemedi.',
  'feedback.error.stale': 'Seçenekler değişti. Lütfen seçiminizi kontrol edip tekrar gönderin.',
  'feedback.error.rateLimited': 'Teşekkürler, geri bildiriminizi zaten aldık. Daha sonra tekrar deneyin.',
  'feedback.error.submit': 'Bir şeyler ters gitti. Lütfen tekrar deneyin.',

  // Navbar
  'nav.howItWorks': 'Nasıl Çalışır',
  'nav.solutions': 'Çözümler',
  'nav.organizers': 'Organizatörler için',
  'nav.privacy': 'Gizlilik',

  // Hero
  'hero.tag': 'Yapay Zeka Destekli Etkinlik Fotoğrafçılığı',
  'hero.headline.l1': 'Selfie yükle.',
  'hero.headline.l2': 'Olduğun her fotoğrafı',
  'hero.headline.l3': 'hemen bul.',
  'hero.subtext': 'QR kodu okutun, anında katılın. Yapay zeka teknolojimiz her fotoğrafın doğru kişiye hızlı ve güvenli bir şekilde ulaşmasını sağlar. Yüzünüzü bulur ve kişisel fotoğraf albümünüzü oluşturur. Karmaşa yok, manuel ayıklama yok.',
  'hero.cta.createEvent': 'Etkinlik Oluştur',
  'hero.cta.organizers': 'Organizatörler için',
  'hero.stat.events': 'Düzenlenen Etkinlik',
  'hero.stat.photos': 'Teslim Edilen Fotoğraf',
  'hero.stat.gdpr': 'Uyumlu',
  'hero.badge1.title': 'AI albüm hazır',
  'hero.badge1.sub': 'Yüklemeden sadece 12 saniye sonra',
  'hero.badge2.title': '27.600+ fotoğraf',
  'hero.badge2.sub': 'bu ay teslim edildi',

  // Problem
  'problem.label': 'Sorun',
  'problem.heading': 'Etkinlik Fotoğrafları Bozuk',
  'problem.subtext': 'Haftalarca bekleyen misafirlerden, lojistiğe boğulan organizatörlere kadar — mevcut süreç işlemiyor.',
  'problem.c1.title': 'Günlerce, Haftalarca Bekleme',
  'problem.c1.text': 'Fotoğraflar günler sonra ulaşıyor — anlık coşku çoktan kaybolduğunda.',
  'problem.c2.title': 'Manuel Fotoğraf Kaosu',
  'problem.c2.text': 'Organizatörler yüzlerce fotoğrafı tek tek ayıklıyor — gerçek bir iş akışı yok.',
  'problem.c3.title': 'Dağınık Paylaşım',
  'problem.c3.text': 'Fotoğraflar WhatsApp, e-posta ve bulut bağlantıları arasında kayboluyor.',
  'problem.c4.title': 'Sıfır Kişiselleştirme',
  'problem.c4.text': 'Herkese aynı klasör gönderiliyor — yüze ya da katılımcıya göre filtreleme yok.',

  // Solution
  'solution.label': 'Çözüm',
  'solution.heading': 'Selfie, arama sorgusu haline gelir.',
  'solution.subtext': 'Deklanşör ile albümünüz arasındaki mesafeyi kapatan dört teknoloji.',
  'solution.c1.title': 'QR Kod ile Anında Erişim',
  'solution.c1.text': 'Misafirler saniyeler içinde okutup katılır — uygulama indirme, kayıt yok.',
  'solution.c2.title': 'Yapay Zeka Yüz Tanıma',
  'solution.c2.text': 'Yapay zeka yüzleri algılar ve her misafire kişisel bir albüm oluşturur — başkalarının değil, yalnızca sizin fotoğraflarınız.',
  'solution.c3.title': 'Gerçek Zamanlı Teslimat',
  'solution.c3.text': 'Fotoğraflar saniyeler içinde kişisel albümlere düşer — misafirler salondan çıkmadan indirir.',
  'solution.c4.title': 'Özel ve Kişisel',
  'solution.c4.text': 'Her albüm özeldir ve GDPR uyumludur — yüz verisi geçicidir, kontrol her zaman sizdedir.',

  // How It Works
  'features.label': 'Özellikler',
  'features.heading': 'Fotoğraflarınızı Bulmanın Daha Kolay Yolu',
  'features.subtext': 'Telefon doğrulamasından kişisel galerinize kadar — misafirlerin fotoğraflarını bir dakikadan kısa sürede nasıl bulduğunu görün; yüz tanıma arka planda sessizce çalışır.',
  'features.hint': 'Ekranları görmek için bir adıma dokunun.',
  'features.s1.label': 'Telefon Doğrulama',
  'features.s1.text': 'Misafirler telefon numaraları ve tek seferlik bir kodla hesap oluşturur — basit ve güvenli bir katılım deneyimi.',
  'features.s2.label': 'Selfie Yükle',
  'features.s2.text': 'Bir selfie, her misafirin görsel kimliği olur ve içinde yer aldıkları tüm fotoğraflarla eşleştirilir.',
  'features.s3.label': 'Etkinlik QR Kodunu Okut',
  'features.s3.text': 'Misafirler mekandaki QR kodu okutarak etkinliğe anında katılır — manuel arama gerekmez.',
  'features.s4.label': 'Etkinliğini Takip Et',
  'features.s4.text': 'Misafirler katıldıkları tüm etkinlikleri görür ve fotoğraf eşleştirme durumunu gerçek zamanlı izler.',
  'features.s5.label': 'Kişisel Galeri',
  'features.s5.text': 'Eşleştirme tamamlandığında misafirler yalnızca kendi göründükleri fotoğrafları içeren kişisel bir galeri alır.',

  // Event Types
  'events.label': 'Çözümler',
  'events.heading': 'Her tür etkinlik için tasarlandı',
  'events.subtext': 'Samimi bir düğünden 10.000 kişilik bir festivale kadar — Photify her ölçeğe uyum sağlar.',
  'events.e1.title': 'Düğünler ve Özel Etkinlikler',
  'events.e1.sub': 'Samimi anlar, kusursuz organizasyon',
  'events.e2.title': 'Kurumsal ve Marka Etkinlikleri',
  'events.e2.sub': 'Etkileşimi artırın, potansiyel müşteri yakalayın',
  'events.e3.title': 'Festivaller ve Konserler',
  'events.e3.sub': 'Her boyutta kitleye ölçeklenir',
  'events.e4.title': 'Spor ve Yarışmalar',
  'events.e4.sub': 'Her sporcuyu otomatik olarak bulun',

  // For Organizers
  'org.label': 'Organizatörler için',
  'org.heading.l1': 'Fotoğraflarınız,',
  'org.heading.l2': 'anında',
  'org.heading.l3': 'sizinle.',
  'org.subtext': 'Ayıklama işine ve indirme bağlantısı kovalamacasına son verin — Photify tüm iş akışını otomatikleştirir.',
  'org.stat.hours': 'Etkinlik başına kazanılan saat',
  'org.stat.engagement': 'Etkileşim artışı',
  'org.stat.setup': 'Kurulum süresi',
  'org.b1.title': '10+ Saat Tasarruf',
  'org.b1.text': 'Etkinlik başına, sıfır manuel fotoğraf ayıklama.',
  'org.b2.title': '%40 Daha Fazla Etkileşim',
  'org.b2.text': 'Kişiselleştirilmiş içerik alan misafirler daha çok etkileşime girer.',
  'org.b6.title': 'Etkinlik Günü Desteği',
  'org.b6.text': 'Etkinliğiniz boyunca özel ekibimiz hizmetinizde.',

  // Privacy
  'priv.label': 'Gizlilik ve Güvenlik',
  'priv.heading.l1': 'Gizliliğiniz',
  'priv.heading.l2': 'Pazarlık Konusu Değildir.',
  'priv.badge': '🛡 GDPR ve KVKK Uyumlu',
  'priv.subtext': 'Biyometrik veri — yüz verisi — işliyoruz. Bu yüzden kendimizi en yüksek standartta tutuyoruz; yüz tanıma verisi yalnızca geçici olarak işlenir, kalıcı olarak saklanmaz.',
  'priv.c1.title': 'Tasarımdan Gelen Gizlilik',
  'priv.c1.text': 'Mimarimize ilk günden itibaren gömülüdür.',
  'priv.c2.title': 'Uçtan Uca Şifreleme',
  'priv.c2.text': 'AES-256 ile aktarımda ve depolamada.',
  'priv.c3.title': 'Kullanıcı Denetimli Erişim',
  'priv.c3.text': 'Verinizi istediğiniz an tek dokunuşla silin.',
  'priv.c4.title': 'Önce Onay',
  'priv.c4.text': 'Açık onay olmadan hiçbir yüz verisi işlenmez.',
  'priv.c5.title': 'AB Veri İkametgahı',
  'priv.c5.text': 'GDPR ve KVKK uyumludur.',
  'priv.c6.title': 'Düzenli Denetimler',
  'priv.c6.text': 'Bağımsız üçüncü taraf güvenlik incelemeleri.',
  'priv.docs.label': 'Yasal Belgeler',
  'priv.docs.title': 'Sözleşmeler ve Politikalar',

  // CTA
  'cta.headline.l1': 'Ücretsiz Başlayın.',
  'cta.headline.l2': 'Sihri Sunun.',
  'cta.sub': '500+ başarılı etkinliğe katılın. 50 fotoğrafa kadar ücretsiz. Kredi kartı gerekmez.',
  'cta.perk1': 'Kredi kartı yok',
  'cta.perk2': '50 fotoğrafa kadar ücretsiz',
  'cta.perk3': '5 dk kurulum',
  'cta.startFree': 'Ücretsiz Başla',
  'cta.scheduleDemo': 'Demo Planla',

  // App Store
  'appstore.cta': 'App Store',
  'googleplay.cta': 'Google Play',

  // Footer
  'footer.tagline': 'Her fotoğrafı doğru kişiye anında ulaştıran yapay zeka destekli etkinlik fotoğrafçılığı.',
  'footer.location': '📍 İstanbul, Türkiye',
  'footer.col.product': 'Ürün',
  'footer.col.company': 'Şirket',
  'footer.col.legal': 'Yasal',
  'footer.link.eventTypes': 'Etkinlik Türleri',
  'footer.link.contact': 'İletişim',
  'footer.copy': '© 2026 Photify. Tüm hakları saklıdır.',

  // Start Form
  'start.back': 'Ana sayfaya dön',
  'start.label': 'Başlayın',
  'start.heading.l1': 'Photify Deneyiminizi',
  'start.heading.l2': 'Başlatın',
  'start.sub': 'Etkinliğiniz hakkında birkaç detay paylaşın; fotoğraf toplamanın ve teslim etmenin daha akıllı, daha kolay yolunu birlikte kuralım.',
  'start.benefit1': 'Yapay zeka destekli fotoğraf eşleştirme',
  'start.benefit2': 'Misafirler için kolay fotoğraf paylaşımı',
  'start.benefit3': 'Düğün, etkinlik ve organizatörler için tasarlandı',
  'start.benefit4': 'Basit kurulum, premium deneyim',
  'start.trustNote': 'Bilgileriniz gizli kalır. Yalnızca Photify etkinliğinizi kurmak için kullanılır.',
  'start.success.title': 'Teşekkürler!',
  'start.success.text': 'Talebiniz alındı. Ekibimiz kısa süre içinde sizinle iletişime geçecek.',
  'start.backToHome': 'Ana sayfaya dön',
  'start.form.title': 'Etkinlik detayları',
  'start.form.sub': 'Etkinliğinizden bahsedin — zorunlu alanlar işaretlenmiştir.',
  'start.fullName': 'Adınız Soyadınız',
  'start.email': 'E-posta Adresi',
  'start.phone': 'Telefon Numarası',
  'start.company': 'Şirket / Kuruluş',
  'start.eventType': 'Etkinlik Türü',
  'start.eventDate': 'Etkinlik Tarihi',
  'start.guestCount': 'Tahmini Misafir Sayısı',
  'start.city': 'Şehir / Konum',
  'start.city.placeholder': 'İstanbul, Türkiye',
  'start.notes': 'Ek Notlar',
  'start.notes.placeholder': 'Etkinliğiniz hakkında bilmemiz gereken bir şey var mı?',
  'start.selectPlaceholder': 'Seçin…',
  'start.submitting': 'Gönderiliyor…',
  'start.continue': 'Devam Et',
  'start.submitError': 'Bir şeyler ters gitti. Lütfen tekrar deneyin veya info@photify.com adresinden bizimle iletişime geçin.',

  // Create Event
  'create.label': 'Etkinlik Oluştur',
  'create.heading.l1': 'Etkinliğinizi',
  'create.heading.l2': 'anlatalım',
  'create.sub': 'Photify’ın misafirleriniz için doğru fotoğraf deneyimini hazırlayabilmesi için üç hızlı soruyu yanıtlayın.',
  'create.benefit1': 'Etkinlik tarzını seçin',
  'create.benefit2': 'Katılımcı sayısını tahmin edin',
  'create.benefit3': 'Misafirlerin tanıyacağı etkinlik adını yazın',
  'create.trustNote': 'Bu yanıtlar yalnızca etkinliğiniz için en doğru Photify kurulumunu hazırlamak amacıyla kullanılır.',
  'create.form.title': 'Etkinliğinizi birlikte planlayalım',
  'create.form.sub': 'Bize etkinliğinizle ilgili birkaç detay bırakın, size özel teklifimizle en kısa sürede geri dönelim.',
  'create.eventType': 'Etkinlik türü',
  'create.attendeeCount': 'Katılımcı sayısı',
  'create.eventName': 'Etkinliğin adı',
  'create.eventName.placeholder': 'Örn. Atlas Summit 2026',
  'create.package.title': 'Etkinlik Paketi',
  'create.package.priceLabel': 'Başlangıç fiyatı',
  'create.package.price': '₺3.000',
  'create.package.note': 'Etkinlik detaylarına göre fiyat değişebilir.',
  'create.package.includes': 'Paket içeriği',
  'create.package.feature1': '1 Etkinlik',
  'create.package.feature2': '50 GB Depolama',
  'create.package.feature3': 'Bütün katılımcılar erişebilir',
  'create.package.feature4': '3 Ay Erişim',
  'create.consent': 'Photify’ın bu etkinlik talebiyle ilgili benimle iletişime geçmesini kabul ediyorum.',
  'create.continue': 'Devam Et',
  'create.success.title': 'Etkinlik temeli kaydedildi',
  'create.success.text': 'Teşekkürler. Talebiniz alındı, ekibimiz kısa süre içinde sizinle iletişime geçecek.',
  'create.editAnswers': 'Yanıtları düzenle',
  'create.error.email': 'Geçerli bir e-posta adresi girin.',
  'create.error.eventType': 'Bir etkinlik türü seçin.',
  'create.error.attendeeCount': 'Bir katılımcı aralığı seçin.',
  'create.error.eventName': 'Etkinlik adını girin.',
  'create.error.consent': 'Sizinle iletişime geçmemize izin verdiğinizi onaylayın.',

  // Contact
  'contact.label': 'İletişim',
  'contact.heading': 'Bize Ulaşın',
  'contact.sub': 'Her zaman ulaşabilirsiniz — sizden haber almaktan mutluluk duyarız.',

  // FAQ
  'faq.label': 'SSS',
  'faq.heading': 'Sıkça Sorulan Sorular',
  'faq.subtext': 'Photify ile yapay zeka destekli etkinlik fotoğrafı teslimi hakkında bilmeniz gereken her şey.',
  'faq.q1': 'Photify etkinlik fotoğraflarını misafirlere nasıl ulaştırır?',
  'faq.a1': 'Misafirler etkinliğe katılmak için bir QR kodu okutur; Photify’nin yapay zeka destekli yüz tanıma teknolojisi onları yüklenen tüm fotoğraflarda tanır ve gerçek zamanlı olarak kişiselleştirilmiş bir albüm sunar — uygulama indirmeye veya elle ayıklamaya gerek yoktur.',
  'faq.q2': 'Misafirlerin fotoğraflarına ulaşmak için uygulama indirmesi gerekir mi?',
  'faq.a2': 'Hayır. Misafirler telefon kameralarıyla bir QR kodu okutarak kişiselleştirilmiş fotoğraf albümlerine doğrudan tarayıcıdan erişir.',
  'faq.q3': 'Photify’nin yüz tanıma teknolojisi GDPR uyumlu mu?',
  'faq.a3': 'Evet. Photify GDPR ve KVKK uyumludur, şifreleme kullanır ve yüz verisini yalnızca misafirin açık onayıyla işler. Her misafir yalnızca kendi özel albümünü görür.',
  'faq.q4': 'Photify ne kadar?',
  'faq.a4': 'Photify ücretsiz başlar ve etkinlik başına 50 fotoğrafa kadar dahildir. Ücretli planlar, daha büyük etkinlikler için daha yüksek hacimler ve ek özellikler sunar.',
}

const dictionaries: Record<Lang, Dict> = { en, tr }

type Ctx = {
  lang: Lang
  setLang: (l: Lang) => void
  t: (key: string) => string
}

const LangContext = createContext<Ctx | null>(null)

const STORAGE_KEY = 'photify.lang'

const initialLang = (): Lang => {
  if (typeof window === 'undefined') return 'en'
  const stored = window.localStorage.getItem(STORAGE_KEY)
  return stored === 'tr' || stored === 'en' ? stored : 'en'
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(initialLang)

  useEffect(() => {
    document.documentElement.lang = lang
    window.localStorage.setItem(STORAGE_KEY, lang)
  }, [lang])

  const value = useMemo<Ctx>(() => ({
    lang,
    setLang: setLangState,
    t: (key: string) => dictionaries[lang][key] ?? dictionaries.en[key] ?? key,
  }), [lang])

  return <LangContext.Provider value={value}>{children}</LangContext.Provider>
}

export function useT() {
  const ctx = useContext(LangContext)
  if (!ctx) throw new Error('useT must be used inside <LanguageProvider>')
  return ctx
}
