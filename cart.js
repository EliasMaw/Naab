/* =========================================================================
   Naab Shop – zentrale Logik (Produkte, Warenkorb, Bestellung, Sprache)
   ========================================================================= */

/* ---------- EINSTELLUNGEN (hier anpassen) ---------- */
const SHOP = {
  orderEmail: 'eliasperoz001@gmail.com',      // Bestellungen + Kontaktformular gehen hierhin …
  orderCc: 'munibmuafaq@gmail.com,naab.osna@gmail.com',   // … und als Kopie an diese beiden
  whatsapp: '4917674701582',                  // WhatsApp-Nummer (ohne +, ohne Leerzeichen)
  shippingCost: 5.99,                         // Versandkosten in € (BITTE ANPASSEN)
  freeShippingFrom: 100,                      // ab diesem Warenwert versandkostenfrei (BITTE ANPASSEN)
  offerEnd: null,                             // z. B. '31.12.2026' → zeigt „Angebot gültig bis …“; null = aus
  instagram: 'https://www.instagram.com/naab.osna/',
  appUrl: 'https://eliasmaw.github.io/Naab/rechnung.html'   // Rechnungs-App (Link in Bestellungen)
};

const currency = new Intl.NumberFormat('de-DE', { style: 'currency', currency: 'EUR' });
const money = v => currency.format(v);
const m = v => `<span class="num">${money(v)}</span>`;   // Betrag, richtig ausgerichtet in persischem Text

function escapeHtml(text) {
  const div = document.createElement('div');
  div.textContent = text ?? '';
  return div.innerHTML;
}

/* ---------- SPRACHE ---------- */
let LANG = 'fa';
try { LANG = localStorage.getItem('naab_lang') || 'fa'; } catch {}

const I18N = {
  fa: {
    'nav.home': 'خانه', 'nav.products': 'محصولات', 'nav.about': 'درباره ما', 'nav.contact': 'تماس',
    'cart.btn': 'سبد خرید', 'lang.switch': 'DE',
    'add': 'افزودن به سبد', 'details': 'جزئیات', 'perKg': '/kg',
    'tax': 'شامل مالیات بر ارزش افزوده، به‌علاوه هزینه ارسال',
    'size': 'مقدار', 'offer.until': 'پیشنهاد معتبر تا {d}',
    'cat.nuts': 'مغزها', 'cat.dried': 'میوه خشک', 'cat.seeds': 'تخمه و حبوبات', 'cat.tea': 'چای', 'cat.all': 'همه دسته‌ها',
    'origin': 'مبدأ', 'origin.af': 'افغانستان', 'origin.ir': 'ایران',
    'allergens': 'حساسیت‌زاها', 'allergen.nuts': 'حاوی مغزهای درختی (آجیل)', 'allergen.none': 'بدون حساسیت‌زای اصلی شناخته‌شده',
    'storage': 'نگهداری', 'storage.text': 'در جای خشک، خنک و دور از نور نگهداری شود.',
    'back': '→ بازگشت به محصولات', 'notfound': 'محصول پیدا نشد.',
    'slide.kicker': 'Naab · پیشنهاد ویژه',
    'trust.af': 'محصولات اصیل افغانستان', 'about.flag': 'از باغ‌های افغانستان تا خانه شما در آلمان',
    'trust.ship': 'ارسال به سراسر آلمان', 'trust.natural': '۱۰۰٪ طبیعی', 'trust.local': 'از اسنابروک', 'trust.wa': 'سفارش آسان با واتس‌اپ',
    'home.cats': 'دسته‌بندی‌ها', 'home.products': 'محصولات ما — تازه و طبیعی', 'home.seeAll': 'مشاهده همه ←',
    'home.story.title': 'داستان ما',
    'home.story.text': '«ناب» با هدف رساندن میوه‌های خشک اصیل و طبیعی افغانستان به خانه‌های شما در آلمان راه‌اندازی شده است. محصولات ما مستقیم از باغ‌های افغانستان تهیه و بدون هیچ افزودنی مصنوعی به دست شما می‌رسد.',
    'home.story.more': 'بیشتر بدانید',
    'val.natural': 'طبیعی', 'val.natural.t': 'بدون افزودنی مصنوعی', 'val.ship': 'ارسال سریع', 'val.ship.t': 'سراسر آلمان',
    'val.quality': 'کیفیت', 'val.quality.t': 'انتخاب دست‌چین',
    'products.title': 'همه محصولات', 'products.search': 'جستجوی محصول...', 'products.count': '{n} محصول', 'products.none': 'محصولی پیدا نشد.',
    'cart.title': 'سبد خرید', 'cart.empty': 'سبد خرید شما خالی است.', 'cart.subtotal': 'جمع اجناس', 'cart.shipping': 'هزینه ارسال',
    'cart.total': 'مجموع', 'cart.free': 'رایگان', 'cart.left': 'فقط {x} تا ارسال رایگان', 'cart.reached': 'ارسال شما رایگان است 🎉',
    'cart.pickupNote': 'تحویل حضوری در اسنابروک یا هاسبرگن رایگان است.', 'cart.checkout': 'ادامه سفارش',
    'co.title': 'تکمیل سفارش', 'co.sub': 'اطلاعات خود را وارد کنید. سفارش مستقیم برای ما ارسال می‌شود.',
    'co.customer': 'اطلاعات مشتری', 'co.name': 'نام و تخلص', 'co.phone': 'شماره تماس', 'co.email': 'ایمیل',
    'co.delivery': 'نحوه تحویل', 'co.ship': 'ارسال پستی', 'co.pickupO': 'تحویل حضوری در اسنابروک (رایگان)', 'co.pickupH': 'تحویل حضوری در هاسبرگن (رایگان)',
    'co.street': 'خیابان و شماره خانه', 'co.zip': 'کد پستی و شهر',
    'co.payment': 'نحوه پرداخت', 'co.transfer': 'انتقال بانکی (اطلاعات حساب را برایتان می‌فرستیم)',
    'co.paypal': 'PayPal (لینک پرداخت را برایتان می‌فرستیم)', 'co.cash': 'پرداخت نقدی هنگام تحویل حضوری',
    'co.note': 'توضیحات (اختیاری)', 'co.summary': 'خلاصه سفارش',
    'co.terms': 'شرایط عمومی فروش (AGB) و قوانین انصراف (Widerruf) را خوانده‌ام و می‌پذیرم.',
    'co.submit': 'ثبت سفارش با الزام پرداخت', 'co.wa': 'سفارش از طریق واتس‌اپ', 'co.sending': 'در حال ارسال...',
    'co.missing': 'لطفاً فیلدهای ضروری را تکمیل کنید', 'co.termsMissing': 'لطفاً شرایط را تأیید کنید',
    'co.local': 'سایت به‌صورت محلی باز است — سفارش از طریق واتس‌اپ ارسال می‌شود',
    'co.ordered': 'سفارش شما ثبت شد! به‌زودی با شما تماس می‌گیریم.',
    'pack': 'بسته کامل', 'insta': 'ما را در اینستاگرام دنبال کنید',
    'cart.emptyTitle': 'سبد خرید شما خالی است', 'cart.emptyText': 'محصولات تازه و طبیعی ما منتظر شما هستند.', 'cart.toProducts': 'مشاهده محصولات',
    'bar.items': '{n} قلم', 'bar.show': 'مشاهده سبد',
    'toast.added': '{n} ({u}) به سبد خرید اضافه شد', 'toast.empty': 'سبد خرید خالی است',
    'contact.title': 'تماس با ما', 'contact.address': 'آدرس', 'contact.phone': 'شماره موبایل', 'contact.email': 'آدرس ایمیل',
    'contact.form': 'فرم تماس و سفارش', 'contact.name': 'نام شما', 'contact.namePh': 'نام و تخلص', 'contact.mail': 'ایمیل شما',
    'contact.type': 'موضوع', 'contact.q': 'سوال / پیام', 'contact.order': 'سفارش', 'contact.msg': 'متن پیام یا سفارش',
    'contact.msgPh': 'پیام خود را بنویسید، یا محصولات و مقدار مورد نظر را برای سفارش ذکر کنید...',
    'contact.send': 'ارسال', 'contact.byMail': 'ارسال با برنامه ایمیل خودتان ✉️', 'contact.sent': 'پیام شما ارسال شد. به‌زودی پاسخ می‌دهیم.',
    'contact.local': 'فرم فقط روی سایت آنلاین کار می‌کند — ارسال با برنامه ایمیل', 'contact.wa': 'گفتگو در واتس‌اپ',
    'about.eyebrow': 'NAAB · ABOUT US', 'about.title': 'داستان برند ناب',
    'about.text': '«ناب» با هدف رساندن میوه‌های خشک اصیل و طبیعی افغانستان به خانه‌های شما در آلمان راه‌اندازی شده است. ما به ریشه‌ها و طعم‌های اصیل باور داریم و تلاش می‌کنیم بهترین محصولات را با کمترین واسطه به دست شما برسانیم.',
    'about.b1': 'طبیعت ناب', 'about.b2': 'طعم اصیل', 'about.b3': 'کیفیت عالی',
    'about.why': 'چرا ناب؟',
    'about.why.text': 'محصولات ما مستقیم از باغ‌های افغانستان تهیه می‌شود، بدون هیچ افزودنی مصنوعی و با رعایت کامل استانداردهای بهداشتی بسته‌بندی و به دست مشتریان در سراسر آلمان می‌رسد. هدف ما ساختن پلی میان طعم‌های اصیل وطن و زندگی روزمره شما در اینجاست.',
    'about.s1': 'طبیعی', 'about.s2': 'نوع محصول', 'about.s3v': 'آلمان', 'about.s3': 'ارسال سراسری',
    'about.v1t': 'بدون افزودنی مصنوعی و رنگ', 'about.v2t': 'همان طعم آشنای وطن', 'about.v3t': 'انتخاب و بسته‌بندی دست‌چین',
    'about.see': 'محصولات ما را ببینید', 'about.seeLink': 'مشاهده محصولات ←',
    'footer.rights': '© Naab 2026 — تمام حقوق محفوظ است', 'footer.credit': 'طراحی و توسعه توسط',
    'legal.note': 'این صفحه به زبان آلمانی است.'
  },
  de: {
    'nav.home': 'Startseite', 'nav.products': 'Produkte', 'nav.about': 'Über uns', 'nav.contact': 'Kontakt',
    'cart.btn': 'Warenkorb', 'lang.switch': 'فارسی',
    'add': 'In den Warenkorb', 'details': 'Details', 'perKg': '/kg',
    'tax': 'inkl. MwSt., zzgl. Versand',
    'size': 'Menge', 'offer.until': 'Angebot gültig bis {d}',
    'cat.nuts': 'Nüsse', 'cat.dried': 'Trockenfrüchte', 'cat.seeds': 'Kerne & Hülsenfrüchte', 'cat.tea': 'Tee', 'cat.all': 'Alle Kategorien',
    'origin': 'Herkunft', 'origin.af': 'Afghanistan', 'origin.ir': 'Iran',
    'allergens': 'Allergene', 'allergen.nuts': 'Enthält Schalenfrüchte', 'allergen.none': 'Keine der Hauptallergene bekannt',
    'storage': 'Lagerung', 'storage.text': 'Kühl, trocken und lichtgeschützt lagern.',
    'back': '← Zurück zu den Produkten', 'notfound': 'Produkt nicht gefunden.',
    'slide.kicker': 'Naab · Angebot',
    'trust.af': 'Echte Produkte aus Afghanistan', 'about.flag': 'Aus den Gärten Afghanistans zu Ihnen nach Hause',
    'trust.ship': 'Versand in ganz Deutschland', 'trust.natural': '100 % natürlich', 'trust.local': 'Aus Osnabrück', 'trust.wa': 'Einfach per WhatsApp bestellen',
    'home.cats': 'Kategorien', 'home.products': 'Unsere Produkte – frisch & natürlich', 'home.seeAll': 'Alle ansehen →',
    'home.story.title': 'Unsere Geschichte',
    'home.story.text': '„Naab“ bringt echte, naturbelassene Trockenfrüchte und Nüsse aus Afghanistan zu Ihnen nach Hause in Deutschland – ohne künstliche Zusätze.',
    'home.story.more': 'Mehr erfahren',
    'val.natural': 'Natürlich', 'val.natural.t': 'Ohne künstliche Zusätze', 'val.ship': 'Schneller Versand', 'val.ship.t': 'In ganz Deutschland',
    'val.quality': 'Qualität', 'val.quality.t': 'Handverlesen',
    'products.title': 'Alle Produkte', 'products.search': 'Produkt suchen...', 'products.count': '{n} Produkte', 'products.none': 'Kein Produkt gefunden.',
    'cart.title': 'Warenkorb', 'cart.empty': 'Ihr Warenkorb ist leer.', 'cart.subtotal': 'Zwischensumme', 'cart.shipping': 'Versand',
    'cart.total': 'Gesamt', 'cart.free': 'kostenlos', 'cart.left': 'Noch {x} bis zum kostenlosen Versand', 'cart.reached': 'Kostenloser Versand 🎉',
    'cart.pickupNote': 'Abholung in Osnabrück oder Hasbergen ist kostenlos.', 'cart.checkout': 'Zur Kasse',
    'co.title': 'Bestellung abschließen', 'co.sub': 'Bitte Ihre Daten eingeben. Die Bestellung wird direkt an uns gesendet.',
    'co.customer': 'Kundendaten', 'co.name': 'Vor- und Nachname', 'co.phone': 'Telefon', 'co.email': 'E-Mail',
    'co.delivery': 'Lieferung', 'co.ship': 'Versand per Post', 'co.pickupO': 'Abholung in Osnabrück (kostenlos)', 'co.pickupH': 'Abholung in Hasbergen (kostenlos)',
    'co.street': 'Straße und Hausnummer', 'co.zip': 'PLZ und Ort',
    'co.payment': 'Zahlung', 'co.transfer': 'Überweisung / Vorkasse (Bankdaten senden wir Ihnen)',
    'co.paypal': 'PayPal (Zahlungslink senden wir Ihnen)', 'co.cash': 'Barzahlung bei Abholung',
    'co.note': 'Anmerkung (optional)', 'co.summary': 'Bestellübersicht',
    'co.terms': 'Ich habe die AGB und die Widerrufsbelehrung gelesen und akzeptiere sie.',
    'co.submit': 'Zahlungspflichtig bestellen', 'co.wa': 'Per WhatsApp bestellen', 'co.sending': 'Wird gesendet...',
    'co.missing': 'Bitte alle Pflichtfelder ausfüllen', 'co.termsMissing': 'Bitte AGB und Widerruf bestätigen',
    'co.local': 'Seite ist lokal geöffnet – Bestellung wird per WhatsApp gesendet',
    'co.ordered': 'Ihre Bestellung ist eingegangen! Wir melden uns in Kürze.',
    'pack': 'ganze Packung', 'insta': 'Folgen Sie uns auf Instagram',
    'cart.emptyTitle': 'Ihr Warenkorb ist leer', 'cart.emptyText': 'Unsere frischen, natürlichen Produkte warten auf Sie.', 'cart.toProducts': 'Zu den Produkten',
    'bar.items': '{n} Artikel', 'bar.show': 'Warenkorb',
    'toast.added': '{n} ({u}) wurde in den Warenkorb gelegt', 'toast.empty': 'Der Warenkorb ist leer',
    'contact.title': 'Kontakt', 'contact.address': 'Adresse', 'contact.phone': 'Handynummer', 'contact.email': 'E-Mail-Adresse',
    'contact.form': 'Kontakt- und Bestellformular', 'contact.name': 'Ihr Name', 'contact.namePh': 'Vor- und Nachname', 'contact.mail': 'Ihre E-Mail',
    'contact.type': 'Anliegen', 'contact.q': 'Frage / Nachricht', 'contact.order': 'Bestellung', 'contact.msg': 'Nachricht oder Bestellung',
    'contact.msgPh': 'Ihre Nachricht – oder für eine Bestellung die gewünschten Produkte und Mengen...',
    'contact.send': 'Senden', 'contact.byMail': 'Mit eigenem E-Mail-Programm senden ✉️', 'contact.sent': 'Ihre Nachricht wurde gesendet. Wir antworten in Kürze.',
    'contact.local': 'Formular funktioniert nur auf der Online-Seite – Versand per E-Mail-Programm', 'contact.wa': 'Chat auf WhatsApp',
    'about.eyebrow': 'NAAB · ÜBER UNS', 'about.title': 'Die Geschichte von Naab',
    'about.text': '„Naab“ wurde gegründet, um echte, naturbelassene Trockenfrüchte aus Afghanistan zu Ihnen nach Hause in Deutschland zu bringen. Wir glauben an ursprünglichen Geschmack und bringen Ihnen die besten Produkte mit möglichst wenig Zwischenhändlern.',
    'about.b1': 'Reine Natur', 'about.b2': 'Echter Geschmack', 'about.b3': 'Beste Qualität',
    'about.why': 'Warum Naab?',
    'about.why.text': 'Unsere Produkte kommen direkt aus den Gärten Afghanistans – ohne künstliche Zusätze, hygienisch verpackt und in ganz Deutschland geliefert. Wir möchten eine Brücke bauen zwischen dem Geschmack der Heimat und Ihrem Alltag hier.',
    'about.s1': 'natürlich', 'about.s2': 'Produkte', 'about.s3v': 'DE', 'about.s3': 'bundesweiter Versand',
    'about.v1t': 'Ohne künstliche Zusätze und Farbstoffe', 'about.v2t': 'Der vertraute Geschmack der Heimat', 'about.v3t': 'Handverlesen und sorgfältig verpackt',
    'about.see': 'Unsere Produkte ansehen', 'about.seeLink': 'Zu den Produkten →',
    'footer.rights': '© Naab 2026 – Alle Rechte vorbehalten', 'footer.credit': 'Design & Entwicklung von',
    'legal.note': ''
  }
};
function t(key, vars) {
  let s = (I18N[LANG] && I18N[LANG][key]) ?? I18N.fa[key] ?? key;
  if (vars) for (const k in vars) s = s.replace('{' + k + '}', vars[k]);
  return s;
}
function applyLang() {
  const html = document.documentElement;
  html.lang = LANG; html.dir = LANG === 'fa' ? 'rtl' : 'ltr';
  document.querySelectorAll('[data-i18n]').forEach(el => { el.textContent = t(el.dataset.i18n); });
  document.querySelectorAll('[data-i18n-ph]').forEach(el => { el.placeholder = t(el.dataset.i18nPh); });
}
function toggleLang() {
  LANG = LANG === 'fa' ? 'de' : 'fa';
  try { localStorage.setItem('naab_lang', LANG); } catch {}
  applyLang();
  renderCartUI();
  document.dispatchEvent(new Event('langchange'));
}

/* ---------- PRODUKTE ---------- */
// grams = volle Packung (Slider). Karten bieten 500 g (halbe Packung) und die volle Packung zur Auswahl.
const PRODUCTS = [
  { id: 'n1',  fa: 'مغز چهار مغز', de: 'Walnusskerne', en: 'Walnut Kernels', price: 8.99, old: 10.99, grams: 1000, cat: 'nuts', origin: null, nuts: true, icon: '🌰', img: 'assets/images/1', card: 'n1',
    dFa: 'مغز گردوی تازه و طبیعی؛ مناسب برای صبحانه، شیرینی‌پزی و میان‌وعده.', dDe: 'Frische, naturbelassene Walnusskerne – ideal zum Frühstück, zum Backen oder als Snack.' },
  { id: 'n2',  fa: 'مغز بادام ستاربایی', de: 'Starbai-Mandelkerne', en: 'Afghan Starbai Almond Kernels', price: 24.90, old: 29.00, grams: 1000, cat: 'nuts', origin: 'af', nuts: true, icon: '🌰', img: 'assets/images/2', card: 'n2',
    dFa: 'مغز بادام ستاربایی افغانستان، درجه یک؛ درشت، تازه و خوش‌طعم.', dDe: 'Afghanische Starbai-Mandelkerne, Premium Grade A – groß, frisch und aromatisch.' },
  { id: 'n14', fa: 'بادام ستاربایی افغانستان', de: 'Starbai-Mandeln (mit Schale)', en: 'Afghan Starbai Almonds', price: 18.50, old: 24.99, grams: 1000, cat: 'nuts', origin: 'af', nuts: true, icon: '🌰', img: 'assets/images/14', card: 'n14',
    dFa: 'بادام ستاربایی با پوست نازک؛ به‌راحتی با دست شکسته می‌شود.', dDe: 'Starbai-Mandeln mit dünner Schale – lassen sich leicht von Hand öffnen.' },
  { id: 'n3',  fa: 'پسته اکبری ایران', de: 'Iranische Akbari-Pistazien', en: 'Iranian Akbari Pistachios', price: 24.99, old: 29.00, grams: 1000, cat: 'nuts', origin: 'ir', nuts: true, icon: '🥜', img: 'assets/images/3', card: 'n3',
    dFa: 'پسته اکبری ایران، بوداده و ترد؛ دانه‌های بلند و خندان.', dDe: 'Iranische Akbari-Pistazien, geröstet und knackig – lange, offene Kerne.' },
  { id: 'n4',  fa: 'کشمش سیاه افغانستان', de: 'Schwarze Rosinen', en: 'Afghan Black Raisins', price: 7.99, old: 10.99, grams: 1000, cat: 'dried', origin: 'af', nuts: false, icon: '🍇', img: 'assets/images/4', card: 'n4',
    dFa: 'کشمش سیاه افغانستان، به‌صورت طبیعی خشک‌شده و شیرین.', dDe: 'Afghanische schwarze Rosinen, natürlich getrocknet und von Natur aus süß.' },
  { id: 'n5',  fa: 'انجیر خشک افغانستان', de: 'Afghanische getrocknete Feigen', en: 'Afghan Dried Figs', price: 15.99, old: 17.99, grams: 1000, cat: 'dried', origin: 'af', nuts: false, icon: '🟤', img: 'assets/images/5', card: 'n5',
    dFa: 'انجیر خشک افغانستان به‌صورت رشته‌ای؛ طبیعی و بدون افزودنی.', dDe: 'Afghanische Trockenfeigen am Band – natürlich und ohne Zusätze.' },
  { id: 'n6',  fa: 'انجیر خشک ایرانی', de: 'Iranische getrocknete Feigen', en: 'Iranian Dried Figs', price: 20.50, old: 25.00, grams: 1000, cat: 'dried', origin: 'ir', nuts: false, icon: '🟤', img: 'assets/images/6', card: 'n6',
    dFa: 'انجیر خشک ایرانی، درشت و شیرین؛ طبیعی و بدون افزودنی.', dDe: 'Iranische Trockenfeigen, groß und süß – natürlich und ohne Zusätze.' },
  { id: 'n7',  fa: 'توت سیاه افغانستان', de: 'Schwarze Maulbeeren', en: 'Afghan Black Mulberries', price: 7.99, old: 9.99, grams: 1000, cat: 'dried', origin: 'af', nuts: false, icon: '🫐', img: 'assets/images/7', card: 'n7',
    dFa: 'توت سیاه خشک افغانستان، به‌صورت طبیعی خشک‌شده.', dDe: 'Getrocknete schwarze Maulbeeren aus Afghanistan, natürlich getrocknet.' },
  { id: 'n8',  fa: 'کشمش سرخ پلوی افغانستان', de: 'Rote Pilaw-Rosinen', en: 'Afghan Red Pilaf Raisins', price: 6.50, old: 8.99, grams: 1000, cat: 'dried', origin: 'af', nuts: false, icon: '🍇', img: 'assets/images/8', card: 'n8',
    dFa: 'کشمش سرخ مخصوص پلو؛ برای قابلی پلو و غذاهای سنتی.', dDe: 'Rote Rosinen für Pilaw – perfekt für Kabuli Palau und traditionelle Gerichte.' },
  { id: 'n9',  fa: 'کشمش سبز شنگل خانی', de: 'Grüne Rosinen (Jumbo)', en: 'Afghan Green Raisins', price: 12.99, old: 16.99, grams: 1000, cat: 'dried', origin: 'af', nuts: false, icon: '🍇', img: 'assets/images/9', card: 'n9',
    dFa: 'کشمش سبز شنگل خانی، دانه درشت و طبیعی.', dDe: 'Grüne afghanische Rosinen in Jumbo-Größe, natürlich getrocknet.' },
  { id: 'n10', fa: 'تخمه گل آفتاب پرست', de: 'Sonnenblumenkerne', en: 'Sunflower Seeds', price: 4.99, old: 6.50, grams: 1000, cat: 'seeds', origin: 'af', nuts: false, icon: '🌻', img: 'assets/images/10', card: 'n10', only: 'full',
    dFa: 'تخمه آفتاب‌گردان با پوست؛ میان‌وعده‌ای سنتی برای دورهمی‌ها.', dDe: 'Sonnenblumenkerne in der Schale – der klassische Snack für gemütliche Abende.' },
  { id: 'n11', fa: 'چای سبز رحمان', de: 'Rahman Grüner Tee', en: 'Rahman Green Tea', price: 4.99, old: 6.50, grams: 550, cat: 'tea', origin: null, nuts: false, icon: '🍵', img: 'assets/images/11', card: 'n11', only: 'full',
    dFa: 'چای سبز رحمان با هل؛ معطر و ۱۰۰٪ طبیعی.', dDe: 'Rahman grüner Tee mit Kardamom – aromatisch und 100 % natürlich.' },
  { id: 'n12', fa: 'نخود کابلی', de: 'Kabuli-Kichererbsen', en: 'Kabuli Chickpeas', price: 7.99, old: 10.00, grams: 1000, cat: 'seeds', origin: 'af', nuts: false, icon: '🫘', img: 'assets/images/12', card: 'n12',
    dFa: 'نخود کابلی؛ بوداده و آماده خوردن، یا برای آشپزی.', dDe: 'Kabuli-Kichererbsen – geröstet zum Knabbern oder zum Kochen.' },
  { id: 'n13', fa: 'بادام هندی (کاجو)', de: 'Cashewkerne', en: 'Cashew Nuts', price: 11.50, old: 14.99, grams: 1000, cat: 'nuts', origin: null, nuts: true, icon: '🥜', img: 'assets/images/13', card: 'n13',
    dFa: 'بادام هندی درشت و سفید؛ کره‌ای و خوش‌طعم.', dDe: 'Große, helle Cashewkerne – cremig und mild im Geschmack.' }
];
const CATS = ['nuts', 'dried', 'seeds', 'tea'];
const CAT_ICON = { nuts: '🌰', dried: '🍇', seeds: '🌻', tea: '🍵' };
const pName = p => LANG === 'de' ? p.de : p.fa;
const pDesc = p => LANG === 'de' ? p.dDe : p.dFa;
const posterSrc = p => p.img + '.webp';
const cardSrc = p => p.card ? 'assets/images/cards/' + p.card + '.webp' : posterSrc(p);

/* ---------- GRÖSSEN & PREISE ---------- */
const half = v => Math.round(v * 100 / 2) / 100;
function unitLabel(g) {
  if (g >= 1000) return (g / 1000).toLocaleString('de-DE') + (LANG === 'de' ? ' kg' : ' کیلوگرام');
  return g + (LANG === 'de' ? ' g' : ' گرم');
}
function variant(p, size) {
  const isHalf = size === 'half';
  const grams = isHalf ? p.grams / 2 : p.grams;
  const price = isHalf ? half(p.price) : p.price;
  const old = p.old ? (isHalf ? half(p.old) : p.old) : null;
  return { size: isHalf ? 'half' : 'full', key: p.id + (isHalf ? '-half' : '-full'), grams, price, old,
           perKg: price / grams * 1000, unit: unitLabel(grams) };
}
function priceHTML(v) {
  return (v.old ? `<s class="old-price">${m(v.old)}</s> ` : '') + `<span class="new-price">${m(v.price)}</span>`;
}
function basePriceHTML(v) {
  return `<div class="base-price"><span class="num">(${money(v.perKg)}${t('perKg')})</span><br>${t('tax')}</div>`;
}

/* ---------- BILDER ---------- */
function posterImg(p, eager) {
  return `<img src="${posterSrc(p)}" alt="${escapeHtml(p.fa)} – ${escapeHtml(p.en)}"${eager ? '' : ' loading="lazy"'} onerror="this.style.display='none'">`;
}
function cardImg(p) {
  const fit = p.cardFit ? ` style="object-fit:${p.cardFit};background:#fff;padding:8px"` : '';
  return `<img src="${cardSrc(p)}"${fit} alt="${escapeHtml(p.fa)} – ${escapeHtml(p.en)}" loading="lazy" onerror="this.onerror=null;this.src='${posterSrc(p)}'">`;
}

/* ---------- PRODUKTKARTE (mit Auswahl 500 g / volle Packung) ---------- */
const cardSize = {};   // gewählte Größe pro Produkt, Standard: halbe Packung (500 g)
function productCardHTML(p) {
  const sel = p.only || cardSize[p.id] || 'half';
  const v = variant(p, sel), vh = variant(p, 'half'), vf = variant(p, 'full');
  return `
    <article class="product-card" data-id="${p.id}">
      <a class="product-img" href="product.html?id=${p.id}"><div class="ph">${escapeHtml(p.icon)}</div>${cardImg(p)}${v.old ? `<span class="sale-badge">−${Math.round((1 - v.price / v.old) * 100)}%</span>` : ''}</a>
      <a class="product-name" href="product.html?id=${p.id}">${escapeHtml(pName(p))}</a>
      <div class="product-meta">${t('cat.' + p.cat)}</div>
      ${p.only ? `<div class="size-toggle single"><span class="on">${vf.unit}${p.cat === 'tea' ? ' · ' + t('pack') : ''}</span></div>` : `<div class="size-toggle" role="group" aria-label="${t('size')}">
        <button class="${sel === 'half' ? 'on' : ''}" onclick="setCardSize('${p.id}','half')">${vh.unit}</button>
        <button class="${sel === 'full' ? 'on' : ''}" onclick="setCardSize('${p.id}','full')">${vf.unit}</button>
      </div>`}
      <div class="product-price">${priceHTML(v)}</div>
      ${basePriceHTML(v)}
      <button class="add-btn" onclick="addToCart('${p.id}', '${sel}')">${t('add')}</button>
    </article>`;
}
function setCardSize(id, size) {
  cardSize[id] = size;
  const p = PRODUCTS.find(x => x.id === id);
  document.querySelectorAll(`.product-card[data-id="${id}"]`).forEach(el => { el.outerHTML = productCardHTML(p); });
  document.querySelectorAll(`.product-card[data-id="${id}"]`).forEach(el => el.classList.add('reveal', 'in'));
}

/* ---------- WARENKORB ---------- */
const CART_KEY = 'naab_cart_v5';
function loadCart() {
  try { return JSON.parse(localStorage.getItem(CART_KEY) || '[]'); } catch { return []; }
}
function saveCart(cart) {
  try { localStorage.setItem(CART_KEY, JSON.stringify(cart)); } catch {}
}
// Warenkorb speichert nur id + Größe + Menge; Name/Preis kommen immer frisch aus PRODUCTS.
function cartLines() {
  return loadCart().map(i => {
    const p = PRODUCTS.find(x => x.id === i.id);
    if (!p) return null;
    const v = variant(p, i.size);
    return { ...i, p, v, sum: v.price * i.qty };
  }).filter(Boolean);
}
function subtotal() { return cartLines().reduce((s, l) => s + l.sum, 0); }
// Gesamtrechnung: Ware, Gewicht, Mengenrabatt, Versand
function totals(delivery = 'ship') {
  const lines = cartLines();
  const sub = lines.reduce((s, l) => s + l.sum, 0);
  const kg = lines.reduce((s, l) => s + l.v.grams * l.qty, 0) / 1000;
  const disc = 0;                       // kein Mengenrabatt
  const goods = sub - disc;
  const ship = shippingFor(goods, delivery);
  return { lines, sub, kg, disc, goods, ship, total: goods + ship };
}
const kgLabel = kg => (Math.round(kg * 100) / 100).toLocaleString('de-DE') + (LANG === 'de' ? ' kg' : ' کیلو');
function shippingFor(sub, delivery) {
  if (delivery && delivery !== 'ship') return 0;
  return sub >= SHOP.freeShippingFrom || sub === 0 ? 0 : SHOP.shippingCost;
}

function addToCart(id, size = 'full') {
  const p = PRODUCTS.find(x => x.id === id);
  if (!p) return;
  const cart = loadCart();
  const ex = cart.find(i => i.id === id && i.size === size);
  if (ex) ex.qty += 1; else cart.push({ id, size, qty: 1 });
  saveCart(cart);
  renderCartUI();
  bumpCart();
  showToast(t('toast.added', { n: pName(p), u: variant(p, size).unit }));
}
function changeQty(id, size, delta) {
  let cart = loadCart();
  const it = cart.find(i => i.id === id && i.size === size);
  if (!it) return;
  it.qty += delta;
  cart = cart.filter(i => i.qty > 0);
  saveCart(cart);
  renderCartUI();
}
function bumpCart() {
  const c = document.getElementById('cartCount');
  if (!c) return;
  c.classList.remove('bump'); void c.offsetWidth; c.classList.add('bump');
}

function renderCartUI() {
  const lines = cartLines();
  const countEl = document.getElementById('cartCount');
  if (countEl) countEl.textContent = lines.reduce((s, l) => s + l.qty, 0);
  const box = document.getElementById('cartItems');
  if (box) {
    box.innerHTML = !lines.length
      ? `<div class="empty-cart">
           <svg viewBox="0 0 120 90" width="120" height="90" aria-hidden="true">
             <ellipse cx="60" cy="80" rx="42" ry="6" fill="#e8dcc0"/>
             <path d="M16 38h88c0 24-19 40-44 40S16 62 16 38z" fill="#0b4d33"/>
             <path d="M16 38h88" stroke="#c8a24a" stroke-width="4" stroke-linecap="round"/>
             <path d="M30 50h60M36 60h48" stroke="#c8a24a" stroke-width="1.5" opacity=".6"/>
             <path d="M60 30c-8-10-6-20 4-24-1 9 2 16-4 24z" fill="#5d9b4b"/><path d="M62 30c7-8 16-8 20-2-8 1-13 4-20 2z" fill="#7ab55c"/>
           </svg>
           <b>${t('cart.emptyTitle')}</b><p>${t('cart.emptyText')}</p>
           <a class="checkout-btn" href="products.html">${t('cart.toProducts')}</a>
         </div>`
      : lines.map(l => `
        <div class="cart-row">
          <img class="cart-thumb" src="${cardSrc(l.p)}" alt="">
          <div class="cart-info">
            <div class="name">${escapeHtml(pName(l.p))}</div>
            <div class="cart-unit">${l.v.unit} · ${m(l.v.price)}</div>
          </div>
          <div class="qty-controls">
            <button class="mini-btn" onclick="changeQty('${l.id}','${l.size}',-1)">−</button>
            <span>${l.qty}</span>
            <button class="mini-btn" onclick="changeQty('${l.id}','${l.size}',1)">+</button>
          </div>
          <div class="cart-sum">${m(l.sum)}</div>
        </div>`).join('');
  }
  const T = totals('ship');
  const foot = document.getElementById('cartFoot');
  if (foot) {
    foot.style.display = lines.length ? '' : 'none';
    const left = SHOP.freeShippingFrom - T.goods;
    const pct = Math.min(100, T.goods / SHOP.freeShippingFrom * 100);
    foot.innerHTML = `
      ${T.sub > 0 ? `<div class="ship-progress"><div class="ship-text">${left > 0 ? t('cart.left', { x: m(left) }) : t('cart.reached')}</div>
        <div class="ship-bar"><span style="width:${pct}%"></span></div></div>` : ''}
      <div class="drawer-line"><span>${t('cart.subtotal')}</span><span>${m(T.sub)}</span></div>
      <div class="drawer-line"><span>${t('cart.shipping')}</span><span>${T.ship === 0 ? t('cart.free') : m(T.ship)}</span></div>
      <div class="drawer-total"><span>${t('cart.total')}</span><span>${m(T.total)}</span></div>
      <div class="drawer-note">${t('tax').split(',')[0]} · ${t('cart.pickupNote')}</div>
      <button class="checkout-btn" onclick="openCheckout()">${t('cart.checkout')}</button>`;
  }
  // feste Warenkorb-Leiste auf dem Handy
  const bar = document.getElementById('mobileCartBar');
  if (bar) {
    const n = lines.reduce((s, l) => s + l.qty, 0);
    bar.classList.toggle('show', n > 0);
    bar.innerHTML = `<span>🛒 ${t('bar.items', { n })} · <b>${m(T.goods)}</b></span><span class="bar-btn">${t('bar.show')} ›</span>`;
  }
}

function openCart() {
  document.getElementById('cartDrawer')?.classList.add('show');
  document.getElementById('drawerBackdrop')?.classList.add('show');
}
function closeCart() {
  document.getElementById('cartDrawer')?.classList.remove('show');
  document.getElementById('drawerBackdrop')?.classList.remove('show');
}

/* ---------- BESTELLUNG ---------- */
function openCheckout() {
  if (!cartLines().length) { showToast(t('toast.empty')); return; }
  closeCart();
  renderCheckout();
  document.getElementById('checkoutModal')?.classList.add('show');
}
function closeCheckout() { document.getElementById('checkoutModal')?.classList.remove('show'); }
function closeModalFromBackdrop(e) { if (e.target.id === 'checkoutModal') closeCheckout(); }

function renderCheckout() {
  const card = document.getElementById('checkoutStep');
  if (!card) return;
  const next = location.href.split('?')[0].split('#')[0];
  card.innerHTML = `
    <button class="close-btn modal-close" onclick="closeCheckout()" aria-label="close">×</button>
    <h3>${t('co.title')}</h3>
    <div class="sub">${t('co.sub')}</div>
    <form id="orderForm" action="https://formsubmit.co/${SHOP.orderEmail}" method="POST" onsubmit="return submitOrder(event)">
      <input type="hidden" name="_cc" value="${SHOP.orderCc}">
      <input type="hidden" name="_subject" value="">
      <input type="hidden" name="_template" value="box">
      <input type="hidden" name="_captcha" value="false">
      <input type="hidden" name="_next" value="${next}?ordered=1">
      <input type="hidden" name="Bestellung" value="">
      <input type="text" name="_honey" style="display:none" tabindex="-1" autocomplete="off">

      <div class="step-title">${t('co.customer')}</div>
      <div class="form-grid">
        <div class="full"><label class="label">${t('co.name')} *</label><input name="Name" class="field" required></div>
        <div><label class="label">${t('co.phone')} *</label><input name="Telefon" class="field" type="tel" placeholder="+49..." required></div>
        <div><label class="label">${t('co.email')} *</label><input name="email" class="field" type="email" placeholder="name@example.com" required></div>
      </div>

      <div class="step-title">${t('co.delivery')}</div>
      <div class="choice-list">
        <label class="choice"><input type="radio" name="Lieferung" value="ship" checked onchange="updateCheckout()"> <span>${t('co.ship')}</span></label>
        <label class="choice"><input type="radio" name="Lieferung" value="pickupO" onchange="updateCheckout()"> <span>${t('co.pickupO')}</span></label>
        <label class="choice"><input type="radio" name="Lieferung" value="pickupH" onchange="updateCheckout()"> <span>${t('co.pickupH')}</span></label>
      </div>
      <div class="form-grid" id="addrFields">
        <div class="full"><label class="label">${t('co.street')} *</label><input name="Strasse" class="field"></div>
        <div class="full"><label class="label">${t('co.zip')} *</label><input name="PLZ_Ort" class="field"></div>
      </div>

      <div class="step-title">${t('co.payment')}</div>
      <div class="choice-list">
        <label class="choice"><input type="radio" name="Zahlung" value="transfer" checked> <span>${t('co.transfer')}</span></label>
        <label class="choice"><input type="radio" name="Zahlung" value="paypal"> <span>${t('co.paypal')}</span></label>
        <label class="choice" id="cashChoice"><input type="radio" name="Zahlung" value="cash"> <span>${t('co.cash')}</span></label>
      </div>

      <label class="label">${t('co.note')}</label>
      <textarea name="Anmerkung" class="field" rows="2"></textarea>

      <div class="step-title">${t('co.summary')}</div>
      <div class="order-summary" id="orderSummary"></div>

      <label class="terms"><input type="checkbox" name="AGB_Widerruf_akzeptiert" value="ja" required>
        <span>${t('co.terms')} (<a href="agb.html" target="_blank">AGB</a> · <a href="widerruf.html" target="_blank">Widerruf</a>)</span></label>

      <button class="pay-btn" id="orderBtn" type="submit">${t('co.submit')}</button>
      <button class="wa-order-btn" type="button" onclick="orderViaWhatsApp()">💬 ${t('co.wa')}</button>
    </form>`;
  updateCheckout();
}
function deliveryValue() { return document.querySelector('#orderForm input[name="Lieferung"]:checked')?.value || 'ship'; }
function updateCheckout() {
  const f = document.getElementById('orderForm');
  if (!f) return;
  const d = deliveryValue(), ship = d === 'ship';
  document.getElementById('addrFields').style.display = ship ? '' : 'none';
  f.Strasse.required = ship; f.PLZ_Ort.required = ship;
  const cash = document.getElementById('cashChoice');
  cash.style.display = ship ? 'none' : '';
  if (ship && f.querySelector('input[name="Zahlung"][value="cash"]').checked) f.querySelector('input[name="Zahlung"][value="transfer"]').checked = true;
  const T = totals(d);
  document.getElementById('orderSummary').innerHTML =
    T.lines.map(l => `<div class="os-row"><span>${l.qty} × ${escapeHtml(pName(l.p))} (${l.v.unit})</span><span>${m(l.sum)}</span></div>`).join('') +
    `<div class="os-row os-muted"><span>${t('cart.shipping')}</span><span>${T.ship === 0 ? t('cart.free') : m(T.ship)}</span></div>
     <div class="os-row os-total"><span>${t('cart.total')}</span><span>${m(T.total)}</span></div>
     <div class="os-note">${t('tax').split(',')[0]}</div>`;
}

// Link, der die Bestellung direkt in die Rechnungs-App übernimmt
function b64url(str) {
  const bytes = new TextEncoder().encode(str);
  let bin = ''; bytes.forEach(b => bin += String.fromCharCode(b));
  return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}
function orderAppLink(f) {
  const d = deliveryValue(), T = totals(d);
  const data = {
    v: 1, no: f.dataset.no, dt: new Date().toISOString().slice(0, 10),
    c: [f.Name.value.trim(), f.Telefon.value.trim(), f.email.value.trim(),
        d === 'ship' ? `${f.Strasse.value.trim()}, ${f.PLZ_Ort.value.trim()}` : ''],
    dl: d, pay: f.querySelector('input[name="Zahlung"]:checked').value, note: f.Anmerkung.value.trim(),
    i: T.lines.map(l => [l.id, l.size, l.qty, l.v.price]), disc: T.disc, ship: T.ship
  };
  return SHOP.appUrl + '#o=' + b64url(JSON.stringify(data));
}

// Bestelltext (immer Deutsch + Persisch-Name, damit ihr ihn eindeutig lesen könnt)
// withLink = true nur für die Bestell-Mail an Naab (nie in Nachrichten, die der Kunde selbst sieht)
function orderText(f, withLink) {
  const d = deliveryValue();
  const dLabel = { ship: 'Versand per Post', pickupO: 'Abholung Osnabrück', pickupH: 'Abholung Hasbergen' }[d];
  const pay = { transfer: 'Überweisung / Vorkasse', paypal: 'PayPal', cash: 'Barzahlung bei Abholung' }[f.querySelector('input[name="Zahlung"]:checked').value];
  const T = totals(d);
  const lines = T.lines.map(l => `• ${l.qty} × ${l.p.de} / ${l.p.fa} (${l.v.grams} g) = ${money(l.sum)}`);
  return [
    `Bestellnummer: ${f.dataset.no}`,
    ...lines,
    `Zwischensumme: ${money(T.sub)}`,
    `Versand: ${money(T.ship)}`, `GESAMT: ${money(T.total)}`, '',
    `Name: ${f.Name.value.trim()}`, `Telefon: ${f.Telefon.value.trim()}`, `E-Mail: ${f.email.value.trim()}`,
    `Lieferung: ${dLabel}`, d === 'ship' ? `Adresse: ${f.Strasse.value.trim()}, ${f.PLZ_Ort.value.trim()}` : '',
    `Zahlung: ${pay}`, f.Anmerkung.value.trim() ? `Anmerkung: ${f.Anmerkung.value.trim()}` : '', '',
    withLink ? `➜ In Rechnung übernehmen: ${orderAppLink(f)}` : ''
  ].filter((x, i, arr) => x !== '' || (arr[i - 1] !== '' && i > 0)).join('\n');
}
function prepareOrder(f, withLink = false) {
  f.dataset.no = f.dataset.no || ('NAAB-' + Date.now().toString().slice(-6));
  return orderText(f, withLink).replace(/\n+$/, '');
}
function submitOrder(e) {
  const f = e.target;
  if (!f.reportValidity()) { e.preventDefault(); showToast(t('co.missing')); return false; }
  const text = prepareOrder(f, true);       // E-Mail geht nur an Naab → mit Link
  if (location.protocol === 'file:') { e.preventDefault(); showToast(t('co.local')); orderViaWhatsApp(); return false; }
  f.Bestellung.value = text;
  f._subject.value = `Neue Bestellung ${f.dataset.no} – ${f.Name.value.trim()} – ${money(totals(deliveryValue()).total)}`;
  const btn = document.getElementById('orderBtn'); btn.disabled = true; btn.textContent = t('co.sending');
  saveCart([]);            // Warenkorb leeren – FormSubmit leitet danach zurück (?ordered=1)
  return true;
}
function orderViaWhatsApp() {
  const f = document.getElementById('orderForm');
  if (f && !f.reportValidity()) { showToast(t('co.missing')); return; }
  const text = 'Neue Bestellung / سفارش جدید – Naab\n\n' + prepareOrder(f);    // ohne Link – sieht der Kunde
  window.open(`https://wa.me/${SHOP.whatsapp}?text=${encodeURIComponent(text)}`, '_blank', 'noopener');
  mailWhatsAppOrder(f);
}
// Zusätzlich im Hintergrund eine Mail an Naab (mit Link zur Rechnungs-App) – nur einmal pro Bestellung
function mailWhatsAppOrder(f) {
  if (location.protocol === 'file:' || f.dataset.mailed === f.dataset.no) return;
  f.dataset.mailed = f.dataset.no;
  const total = money(totals(deliveryValue()).total);
  fetch('https://formsubmit.co/ajax/' + SHOP.orderEmail, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
    body: JSON.stringify({
      _cc: SHOP.orderCc,
      _subject: `WhatsApp-Bestellung ${f.dataset.no} – ${f.Name.value.trim()} – ${total}`,
      _template: 'box',
      Hinweis: 'Der Kunde hat die Bestellung per WhatsApp geöffnet. Bitte prüfen, ob die WhatsApp-Nachricht angekommen ist.',
      Name: f.Name.value.trim(), Telefon: f.Telefon.value.trim(), email: f.email.value.trim(),
      Bestellung: prepareOrder(f, true)
    })
  }).catch(() => {});   // Fehler hier dürfen die WhatsApp-Bestellung nicht stören
}

/* ---------- ALLGEMEIN ---------- */
function showToast(message) {
  const toast = document.getElementById('toast');
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(window.toastTimer);
  window.toastTimer = setTimeout(() => toast.classList.remove('show'), 2400);
}
function toggleMenu() { document.querySelector('nav.mainnav')?.classList.toggle('open'); }
function markActiveNav() {
  const page = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('nav.mainnav a').forEach(a => { if (a.getAttribute('href') === page) a.classList.add('active'); });
}

// Wehende Afghanistan-Flagge (verlangsamte Animation; groß nur auf „Über uns“)
function flagHTML(cls = '', big = false) {
  return `<span class="wflag ${cls}" role="img" aria-label="Afghanistan"><img src="assets/${big ? 'flag-af.webp' : 'flag-af-small.webp'}" alt="" ${big ? 'loading="lazy"' : ''}></span>`;
}
function renderFlags(root = document) {
  root.querySelectorAll('[data-flag]').forEach(el => { if (!el.dataset.done) { el.innerHTML = flagHTML(el.dataset.flag || '', el.dataset.big === '1'); el.dataset.done = 1; } });
}

// Sanftes Einblenden beim Scrollen (auch für später erzeugte Karten)
const REVEAL_SEL = '.product-card, .cat-tile, .trust-bar > div, .panel, .section-head, .value-card, .c-block';
let revealIO = null;
function revealScan(root = document) {
  if (!('IntersectionObserver' in window)) return;
  revealIO = revealIO || new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('in'); revealIO.unobserve(e.target); }
  }), { rootMargin: '0px 0px -40px 0px' });
  root.querySelectorAll(REVEAL_SEL).forEach((el, i) => {
    if (el.classList.contains('reveal')) return;
    el.classList.add('reveal'); el.style.transitionDelay = (i % 6) * 60 + 'ms';
    revealIO.observe(el);
  });
}

document.addEventListener('DOMContentLoaded', () => {
  renderFlags();
  revealScan();
  new MutationObserver(() => revealScan()).observe(document.body, { childList: true, subtree: true });
  applyLang();
  renderCartUI();
  markActiveNav();
  const q = new URLSearchParams(location.search);
  if (q.get('ordered') === '1') {
    saveCart([]); renderCartUI();
    setTimeout(() => showToast(t('co.ordered')), 300);
    history.replaceState(null, '', location.pathname);
  }
});
