const siteName = 'Xuất bản & Bản quyền số';
const agency = 'Cục Xuất bản và Thư viện | Bộ Văn hóa, Thể thao và Du lịch';
const email = 'xuatban&banquyenso@gmail.com';
const aboutPage = 've-chung-toi.html';
const feedbackPage = 'phan-anh-hoi-dap.html';
const imagesPath = 'assets/images/';
const main = document.querySelector('main');
const params = new URLSearchParams(window.location.search);
const isEnglish = params.get('lang') === 'en';
const t = (vi, en) => isEnglish ? en : vi;
document.documentElement.lang = t('vi', 'en');
function localizedUrl(href, english = isEnglish) {
  const [path, hash] = href.split('#');
  const [page, query] = path.split('?');
  const options = new URLSearchParams(query);
  if (english) options.set('lang', 'en');
  else options.delete('lang');
  return page + (options.size ? '?' + options : '') + (hash ? '#' + hash : '');
}

const sections = [
  ['tieu-diem', 'Tiêu điểm'],
  ['hanh-lang-phap-ly', 'Hành lang pháp lý'],
  ['diem-nong', 'Điểm nóng'],
  ['la-chan-so', 'Lá chắn số'],
  ['goc-nhin-chuyen-gia', 'Góc nhìn chuyên gia'],
];
const sectionNames = Object.fromEntries(sections);
const requestedSection = params.get('muc');
const currentSection = Object.hasOwn(sectionNames, requestedSection) ? requestedSection : 'tieu-diem';
const articleDate = '18:00 08/10/2026';
const articles = {
  'ban-quyen-dien-tu': {
    title: 'Ngăn chặn xâm phạm bản quyền xuất bản phẩm điện tử trên không gian mạng',
    asset: 'football-cup', alt: 'Cầu thủ và cổ động viên ăn mừng tại Shopee Cup', date: articleDate,
    excerpt: 'Hà Nội những ngày cuối tháng 9 mang một diện mạo dịu dàng hơn khi tiết trời chuyển mát, hàng cây thay lá và những thức quà đặc trưng lần lượt xuất hiện trên phố. Từ Hồ Gươm, Phan Đình Phùng đến Hồ Tây, mùa thu khiến những không gian quen thuộc của Thủ đô trở nên chậm rãi và giàu sức gợi.',
    section: 'tieu-diem', tags: ['Bản quyền', 'Xuất bản điện tử'],
  },
  'trai-tim-do': {
    title: 'Những trái tim đỏ chung nhịp đập tại đảo quốc sư tử',
    asset: 'football-team', alt: 'Đội bóng Công an Hà Nội chụp ảnh tập thể', date: articleDate,
    section: 'tieu-diem', tags: ['Bùi Hoàng Việt Anh'],
  },
  'luat-xuat-ban': {
    title: 'Luật Xuất bản sửa đổi mở đường cho sách điện tử',
    asset: 'publishing', alt: 'Hội nghị của Cục Xuất bản, In và Phát hành', date: '06/12/2026',
    section: 'hanh-lang-phap-ly', tags: ['Luật Xuất bản', 'Xuất bản điện tử'],
  },
  'sach-dien-tu-lau': {
    title: 'Đà Nẵng khởi tố 3 đối tượng kinh doanh sách điện tử lậu',
    asset: 'enforcement', alt: 'Buổi làm việc của lực lượng công an', date: '07/12/2026',
    section: 'diem-nong', tags: ['Sách điện tử'],
  },
  'bao-ve-ban-quyen': {
    title: 'Làm thế nào để bảo vệ bản quyền trên không gian mạng?',
    asset: 'publishing', alt: 'Buổi họp về xuất bản và phát hành', date: '07/12/2026',
    excerpt: 'Vi phạm bản quyền trên không gian mạng đang ngày càng phổ biến với nhiều hình thức, gây ra nhiều hệ lụy khác nhau.',
    section: 'la-chan-so', tags: ['Bản quyền', 'Không gian mạng'],
  },
  'luu-dinh-phuc': {
    title: 'Ông Lưu Đình Phúc',
    asset: 'speaker', alt: 'Ông Lưu Đình Phúc phát biểu tại hội nghị', date: '06/12/2026',
    excerpt: 'Cục trưởng Cục Xuất bản và Thư viện.',
    section: 'goc-nhin-chuyen-gia', tags: ['Xuất bản'],
  },
};

const featured = 'ban-quyen-dien-tu';
const team = 'trai-tim-do';
const categoryPage = (key) => 'chuyen-muc.html?muc=' + encodeURIComponent(key);
const articlePage = (key) => 'chuyen-muc.html?bai=' + encodeURIComponent(key);
const searchPage = (query) => 'chuyen-muc.html?q=' + encodeURIComponent(query);
const escapeHtml = (value) => String(value).replace(/[&<>"']/g, (character) =>
  ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[character]
);
const arrow = '<span aria-hidden="true">⟶</span>';
const iconPaths = {
  search: '<circle cx="10.8" cy="10.8" r="6.5"/><path d="m16 16 4 4"/>',
};
const icon = (key) => '<svg class="icon" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + iconPaths[key] + '</svg>';
const img = (asset, alt = '', eager = false) =>
  '<img src="' + imagesPath + asset + '.webp" alt="' + escapeHtml(alt) + '"' + (eager ? ' fetchpriority="high"' : ' loading="lazy"') + ' decoding="async">';
const photo = (article, eager = false) => img(article.asset, article.alt, eager);
const date = (article) => {
  const [day, month, year] = article.date.split(' ').at(-1).split('/');
  return '<time datetime="' + year + '-' + month + '-' + day + '">' + article.date + '</time>';
};
const isCategory = document.body.dataset.page === 'category';
const isAboutPage = document.body.dataset.page === 'about';
const isFeedbackPage = document.body.dataset.page === 'feedback';
const isSectionPage = isCategory && !params.has('q') && !params.has('bai');
const isLegalPage = isSectionPage && currentSection === 'hanh-lang-phap-ly';
const featuredArticle = articles[featured];
const brand = () => '<a class="brand" href="index.html" aria-label="' + siteName + ' – Trang chủ">' +
  img('logo', '', true) + '<span><strong>' + siteName + '</strong><small>' + agency + '</small></span></a>';

function searchForm(variant = 'header', value = '') {
  const isLookup = variant === 'lookup';
  const label = 'Tìm kiếm bài viết';
  const placeholder = isLookup ? 'Nhập từ khóa, tên bài viết…' : 'Tìm kiếm';
  return '<form class="search-form search-' + variant + '" action="chuyen-muc.html" role="search" aria-label="' +
    label + '">' + (isEnglish ? '<input type="hidden" name="lang" value="en">' : '') + '<label class="sr-only" for="search-' +
    variant + '">Từ khóa</label><div class="search-input">' + icon('search') +
    '<input id="search-' + variant + '" type="search" name="q" required value="' + escapeHtml(value) +
    '" placeholder="' + placeholder +
    '"></div><button type="submit" aria-label="Tìm kiếm">' + (isLookup ? 'Tìm kiếm' : icon('search')) + '</button></form>';
}

function header() {
  const links = [[aboutPage, 'Về chúng tôi', 'about'], ...sections.map(([key, label]) =>
    [categoryPage(key), label, key]), [feedbackPage, 'Phản ánh & Hỏi đáp', 'feedback']];
  const page = location.pathname.split('/').pop() || 'index.html';
  const currentUrl = page + location.search + location.hash;
  return '<div class="shell header-top">' + brand() +
    '<div class="header-tools"><div class="locale" aria-label="' + t('Ngôn ngữ', 'Language') + '">' +
    '<a lang="vi" hreflang="vi" href="' + escapeHtml(localizedUrl(currentUrl, false)) + '" aria-label="Tiếng Việt"' + (isEnglish ? '' : ' aria-current="true"') + '>VN</a>' +
    '<span aria-hidden="true">|</span><a lang="en" hreflang="en" href="' + escapeHtml(localizedUrl(currentUrl, true)) +
    '" aria-label="English"' + (isEnglish ? ' aria-current="true"' : '') + '>EN</a></div>' +
    '<button class="nav-toggle" type="button" aria-controls="primary-nav" aria-expanded="false">Menu</button>' + searchForm() + '</div></div>' +
    '<nav class="shell primary-nav" id="primary-nav" aria-label="Điều hướng chính">' +
    links.map(([href, label, key]) => {
      const current = (key === 'about' && isAboutPage) || (key === 'feedback' && isFeedbackPage) || (isSectionPage && key === currentSection);
      return '<a href="' + href + '"' + (current ? ' aria-current="page"' : '') + '>' + label + '</a>';
    }).join('') + '</nav>';
}

function footer() {
  return '<div class="shell footer-shell">' + brand() + '<div class="footer-columns">' +
    '<section><h2>Giấy phép</h2><p>Cơ quan chủ quản: Cục Xuất bản và Thư viện - Bộ Văn hóa, Thể thao và Du lịch</p>' +
    '<p>Chịu trách nhiệm nội dung: Cục trưởng Lưu Đình Phúc</p>' +
    '<p>Giấy phép thiết lập trang thông tin điện tử số 2811/GP-TTĐT do Cục PT-TH &amp; TTĐT - Bộ Thông tin và Truyền thông (nay là Cục Thông tin điện tử và Chuyển đổi số - Bộ Văn hóa, Thể thao và Du lịch) cấp ngày 07/01/2022.</p></section>' +
    '<section><h2>Thông tin liên hệ</h2><address><p>' + t('Địa chỉ: Số 10 phố Đường Thành, phường Hoàn Kiếm, ', 'Address: 10 Đường Thành Street, Hoàn Kiếm, ') +
    '<span class="place-name">' + t('Hà Nội.', 'Hanoi.') + '</span></p>' +
    '<p>Email: <a href="mailto:' + encodeURIComponent(email) + '">' + email + '</a></p>' +
    '<p>Hotline: <a href="tel:+84815666166">0815.666.166</a></p></address>' +
    '<nav class="footer-social" aria-label="' + t('Mạng xã hội của Cục', 'Follow the Authority') + '">' +
    '<a class="social-facebook" href="https://www.facebook.com/people/C%E1%BB%A5c-Xu%E1%BA%A5t-b%E1%BA%A3n-v%C3%A0-Th%C6%B0-vi%E1%BB%87n-B%E1%BB%99-V%C4%83n-h%C3%B3a-Th%E1%BB%83-thao-v%C3%A0-Du-l%E1%BB%8Bch/61595702319141/" target="_blank" rel="noopener noreferrer" aria-label="Facebook"></a>' +
    '<a class="social-youtube" href="https://www.youtube.com/@XuatbanThuvien" target="_blank" rel="noopener noreferrer" aria-label="YouTube"></a>' +
    '<a class="social-tiktok" href="https://www.tiktok.com/@xuatbanthuvien?is_from_webapp=1&amp;sender_device=pc" target="_blank" rel="noopener noreferrer" aria-label="TikTok"></a></nav></section></div>' +
    '<p class="copyright">© 2026 XB&amp;BQS - Mọi quyền được bảo lưu. Nghiêm cấm sao chép dưới mọi hình thức.</p></div>';
}

function sectionHeading(title, key) {
  return '<div class="section-heading"><h2>' + title + '</h2>' +
    (key ? '<a class="more" href="' + categoryPage(key) + '" aria-label="Xem thêm ' + title + '">Xem thêm ' + arrow + '</a>' : '') + '</div>';
}

function card(key, style = '', asset) {
  const item = articles[key];
  return '<article class="story-card ' + style + '"><a class="story-link" href="' + articlePage(key) + '">' +
    '<div class="story-image">' + (asset ? img(asset, '') : photo(item)) + '</div>' +
    '<div class="story-copy"><h3>' + item.title + '</h3>' + date(item) + '</div></a></article>';
}

function slideControls(label, extraClass = '') {
  return '<div class="slide-controls ' + extraClass + '" aria-label="' + label + '">' +
    '<button type="button" data-step="-1" aria-label="Mục trước">‹</button>' +
    '<button type="button" data-step="1" aria-label="Mục tiếp theo">›</button></div>';
}

const spotlightSlides = [
  [featured, 'conference', 'Đại biểu phát biểu tại hội nghị về xuất bản', '06/12/2026'],
  ['luat-xuat-ban', 'publishing', '', '06/12/2026'],
  ['bao-ve-ban-quyen', 'gallery', '', '07/12/2026'],
];

function spotlightCaption(index) {
  const [key, , , displayDate] = spotlightSlides[index];
  return '<h3><a href="' + articlePage(key) +
    '">' + articles[key].title + '</a></h3>' + date({ date: displayDate }) +
    '<a class="read-button" href="' + articlePage(key) + '">Đọc bài viết</a>';
}

function spotlightPhoto(slot) {
  const [key, asset, alt] = spotlightSlides[(slot + spotlightSlides.length) % spotlightSlides.length];
  return '<a class="spotlight-photo" style="--spotlight-slot:' + slot + '" href="' + articlePage(key) + '"' +
    (slot ? ' inert aria-hidden="true"' : ' aria-current="true"') + '>' +
    img(asset, alt || articles[key].title, true) + '</a>';
}

function feedbackSection() {
  return '<div class="shell home-end"><section id="phan-anh" aria-labelledby="feedback-title">' +
    '<div class="section-heading"><h2 id="feedback-title">Phản ánh &amp; Hỏi đáp</h2></div>' +
    '<div class="feedback-grid"><a href="' + feedbackPage + '#gui-phan-anh">' +
    img('feedback-report') + '<span><strong>Gửi phản ánh</strong><small>Thông báo hành vi xâm phạm bản quyền</small></span></a>' +
    '<a href="' + feedbackPage + '#hoi-dap">' + img('feedback-question') +
    '<span><strong>Đặt câu hỏi</strong><small>Gửi thắc mắc cần được giải đáp</small></span></a></div></section>' +
    '<div id="gioi-thieu" class="ministry"><a href="https://bvhttdl.gov.vn/" target="_blank" rel="noopener noreferrer">' +
    img('ministry', 'Bộ Văn hóa, Thể thao và Du lịch') + '</a></div></div>';
}

const shieldSlides = ['bao-ve-ban-quyen', featured, 'sach-dien-tu-lau', 'luat-xuat-ban'];
function shieldSlide(active) {
  const key = shieldSlides[active];
  const article = articles[key];
  return '<a class="shield-image" href="' + articlePage(key) + '">' + photo(article) + '</a>' +
    '<div class="shield-copy"><div class="shield-caption" aria-live="polite"><h3><a href="' + articlePage(key) + '">' +
    article.title + '</a></h3>' + (article.excerpt ? '<p>' + article.excerpt + '</p>' : '') + date(article) + '</div>' +
    '<div class="shield-carousel"><div class="shield-thumbnails" id="shield-photos">' +
    shieldSlides.map((_, index) => (active + index + 1) % shieldSlides.length).slice(0, -1).map((index) => {
      const next = articles[shieldSlides[index]];
      return '<button type="button" data-shield-index="' + index + '" aria-label="' +
        escapeHtml(t('Xem bài ', 'Preview article ') + translate(next.title)) + '">' + photo(next) + '</button>';
    }).join('') + '</div><button class="shield-next photo-arrow" type="button" data-shield-index="' +
    ((active + 1) % shieldSlides.length) + '" aria-label="' + t('Bài tiếp theo', 'Next article') +
    '" aria-controls="shield-photos"></button></div></div>';
}

function home() {
  const numbers = [
    ['5.400', 'Xuất bản phẩm điện tử'],
    ['40', 'Nhà xuất bản tham gia xuất bản điện tử'],
    ['33,8%', 'Bản và lượt phát hành điện tử'],
    ['37 triệu', '37 triệu bản và lượt phát hành điện tử'],
    ['20–30%', 'Mức giảm doanh thu được một số đơn vị phản ánh do vi phạm bản quyền xuất bản phẩm điện tử.'],
  ];
  return '<section class="home-hero" id="ve-chung-toi"><div class="shell hero-inner"><div class="hero-content">' +
    '<h1>Xuất bản <em>&amp;</em><br>Bản quyền số</h1><p>Bảo vệ bản quyền – Kết nối tri thức</p>' +
    '<a href="' + aboutPage + '">Về chúng tôi <span aria-hidden="true"></span></a></div></div></section>' +
    '<section class="spotlight" aria-labelledby="spotlight-title"><div class="shell"><div class="section-heading"><h2 id="spotlight-title">Tiêu điểm</h2></div></div>' +
    '<figure class="spotlight-carousel" data-spotlight><div class="spotlight-viewport"><div class="spotlight-track">' +
    [-2, -1, 0, 1, 2].map(spotlightPhoto).join('') + '</div></div>' + slideControls('Chuyển bài tiêu điểm') +
    '<figcaption class="spotlight-current" aria-live="polite">' + spotlightCaption(0) + '</figcaption></figure></section>' +
    '<div class="shell home-sections"><section class="statistics"><h2>Những con số biết nói</h2><dl>' +
    numbers.map(([value, label]) => '<div><dt>' + value + '</dt><dd>' + label + '</dd></div>').join('') + '</dl></section>' +
    '<section>' + sectionHeading('Hành lang pháp lý', 'hanh-lang-phap-ly') + '<div class="legal-grid">' +
    card('luat-xuat-ban', 'filled large') + card('luu-dinh-phuc', 'filled') + card(featured, 'filled', 'speaker') +
    card('bao-ve-ban-quyen', 'filled', 'speaker') + card('luat-xuat-ban', 'filled', 'speaker') + '</div></section>' +
    '<section class="home-hot">' + sectionHeading('Điểm nóng', 'diem-nong') + '<div class="hot-grid">' +
    card('sach-dien-tu-lau', 'overlay large') + card('sach-dien-tu-lau', 'hot-middle', 'speaker') +
    card('sach-dien-tu-lau', 'hot-last', 'speaker') + '</div></section>' +
    '<section class="shield-section">' + sectionHeading('Lá chắn số', 'la-chan-so') + '<div class="shield-grid" data-shield>' +
    shieldSlide(0) + '</div></section>' +
    '<section class="expert-section" data-carousel><div class="section-heading"><h2><a href="' +
    categoryPage('goc-nhin-chuyen-gia') + '">Góc nhìn chuyên gia</a></h2></div>' +
    slideControls('Cuộn góc nhìn chuyên gia') + '<div class="expert-track" data-carousel-track>' +
    Array.from({ length: 4 }, () => '<a class="expert-card" href="' + articlePage('luu-dinh-phuc') + '">' +
      photo(articles['luu-dinh-phuc']) + '<div><p>' + t('Góc nhìn về xuất bản và bản quyền', 'Perspectives on publishing and copyright') + '</p>' +
    '<strong>' + t('Ông Lưu Đình Phúc<br>Cục trưởng Cục Xuất bản và Thư viện',
      'Lưu Đình Phúc<br>Director of the Authority of Publication and Library') + '</strong></div></a>').join('') +
    '</div></section></div>' +
    quoteOfTheDay() +
    feedbackSection();
}

function categoryFeature(key, label) {
  const item = articles[key];
  return '<article class="category-feature"><a href="' + articlePage(key) + '">' + photo(item, true) +
    '<div class="category-feature-copy"><h2>' + item.title + '</h2>' +
    (item.excerpt ? '<p>' + item.excerpt + '</p>' : '') +
    '<div class="feature-meta">' + date(item) + arrow + '</div></div></a>' +
    '<h1 class="category-ribbon">' + label + '</h1></article>';
}

function popular() {
  return '<aside class="popular"><h2 class="aside-title">Đọc nhiều nhất</h2><ol>' +
    Array.from({ length: 5 }, (_, index) => '<li><a href="' + articlePage(featured) + '"><span aria-hidden="true">0' +
      (index + 1) + '</span>' + featuredArticle.title + '</a></li>').join('') + '</ol></aside>';
}

function tags() {
  const labels = ['Bùi Hoàng Việt Anh', 'Bùi Hoàng Việt Anh', 'Bùi Hoàng Việt Anh', 'Bùi Hoàng Việt', 'Bùi Hoàng Việt',
    'Bùi Hoàng Việt Anh', 'Bùi Hoàng Việt Anh', 'Bùi Hoàng Việt', 'Bùi Hoàng Việt', 'Bùi Hoàng Việt Anh'];
  return '<aside class="trending"><h2 class="aside-title">Tags hot trend</h2><div class="tag-cloud">' +
    labels.map((label) => '<a href="' + searchPage(label) + '">#' + label + '</a>').join('') + '</div></aside>';
}

function category() {
  const label = sectionNames[currentSection];
  const isSpotlight = currentSection === 'tieu-diem';
  const lead = { 'diem-nong': 'sach-dien-tu-lau', 'la-chan-so': 'bao-ve-ban-quyen',
    'goc-nhin-chuyen-gia': 'luu-dinh-phuc' }[currentSection] || featured;
  document.title = label + ' | ' + siteName;
  const short = ['spotlight-brief-first', 'spotlight-brief-second'].map((asset) =>
    '<article class="brief-story"><a class="brief-image" href="' + articlePage(featured) + '">' +
    img(asset, featuredArticle.alt) +
    '</a><div><h2><a href="' + articlePage(featured) + '">' + featuredArticle.title + '</a></h2><p>' +
    featuredArticle.excerpt + '</p>' + date(featuredArticle) + '</div></article>'
  ).join('');
  return '<section class="shell category-shell feature-category' +
    (isSpotlight ? ' spotlight-category' : '') +
    '"><div class="category-opening">' + categoryFeature(lead, label) + '</div><div class="category-columns"><div class="brief-list">' + short +
    '</div>' + tags() + '</div><div class="category-columns"><div class="story-grid">' +
    Array.from({ length: 4 }, () => card(team)).join('') + '</div>' + popular() +
    '</div><div class="story-grid bottom-stories">' + Array.from({ length: 3 }, () => card(team)).join('') + '</div>' +
    (isLegalPage ? legalLibrary() : '') + '</section>';
}

const normalize = (value) => value.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replaceAll('đ', 'd');

const articleTranslations = {
  'ban-quyen-dien-tu': ['Preventing online copyright infringement of electronic publications',
    'In late September, Hanoi takes on a gentler rhythm as the weather cools and the leaves change. Around Hồ Gươm, Phan Đình Phùng and Hồ Tây, autumn brings a quieter pace to familiar parts of the capital.', 'Players and supporters celebrate at the Shopee Cup'],
  'trai-tim-do': ['Red hearts beat together in Singapore', '', 'Hanoi Police FC team photo'],
  'luat-xuat-ban': ['Revised Publishing Law paves the way for e-books', '', 'A publishing and distribution conference'],
  'sach-dien-tu-lau': ['Da Nang prosecutes three people over pirated e-books', '', 'Law enforcement officers at a meeting'],
  'bao-ve-ban-quyen': ['How can copyright be protected online?', 'Online copyright infringement is becoming more common, taking many forms and causing a range of harms.', 'A meeting about publishing and distribution'],
  'luu-dinh-phuc': ['Lưu Đình Phúc', 'Director of the Authority of Publication and Library.', 'Lưu Đình Phúc speaking at a conference'],
};
const englishCopy = new Map([
  [siteName, 'Publishing & Digital Copyright'], [agency, 'Authority of Publication and Library | Ministry of Culture, Sports and Tourism'],
  ['Về chúng tôi', 'About us'], ['Tiêu điểm', 'Spotlight'], ['Hành lang pháp lý', 'Legal Framework'], ['Điểm nóng', 'In the News'],
  ['Lá chắn số', 'Digital Shield'], ['Góc nhìn chuyên gia', 'Expert Perspectives'], ['Xuất bản', 'Publishing'], ['Bản quyền số', 'Digital Copyright'],
  ['Bảo vệ bản quyền – Kết nối tri thức', 'Protecting copyright, connecting knowledge'],
  ['Những con số biết nói', 'Publishing in numbers'], ['Xuất bản phẩm điện tử', 'Electronic publications'],
  ['Nhà xuất bản tham gia xuất bản điện tử', 'Publishers involved in digital publishing'],
  ['Bản và lượt phát hành điện tử', 'Digital copies and releases'], ['37 triệu', '37 million'],
  ['37 triệu bản và lượt phát hành điện tử', '37 million digital copies and releases'],
  ['Mức giảm doanh thu được một số đơn vị phản ánh do vi phạm bản quyền xuất bản phẩm điện tử.', 'Revenue decline reported by some organizations due to digital publication copyright infringement.'],
  ['Đọc bài viết', 'Read article'], ['Xem thêm', 'See more'], ['Đọc nhiều nhất', 'Most read'], ['Tags hot trend', 'Trending tags'],
  ['Phản ánh & Hỏi đáp', 'Reports & FAQs'], ['Gửi phản ánh', 'Report an issue'], ['Đặt câu hỏi', 'Ask a question'],
  ['Thông báo hành vi xâm phạm bản quyền', 'Report suspected copyright infringement'], ['Gửi thắc mắc cần được giải đáp', 'Find answers to common questions'],
  ['Giấy phép', 'License'], ['Thông tin liên hệ', 'Contact'],
  ['Cơ quan chủ quản: Cục Xuất bản và Thư viện - Bộ Văn hóa, Thể thao và Du lịch', 'Governing body: Authority of Publication and Library, Ministry of Culture, Sports and Tourism'],
  ['Chịu trách nhiệm nội dung: Cục trưởng Lưu Đình Phúc', 'Editorial responsibility: Director Lưu Đình Phúc'],
  ['Giấy phép thiết lập trang thông tin điện tử số 2811/GP-TTĐT do Cục PT-TH & TTĐT - Bộ Thông tin và Truyền thông (nay là Cục Thông tin điện tử và Chuyển đổi số - Bộ Văn hóa, Thể thao và Du lịch) cấp ngày 07/01/2022.', 'Website license No. 2811/GP-TTĐT, issued on 7 January 2022 by the competent authority under the Ministry of Information and Communications.'],
  ['Bộ Văn hóa, Thể thao và Du lịch', 'Ministry of Culture, Sports and Tourism'],
  ['© 2026 XB&BQS - Mọi quyền được bảo lưu. Nghiêm cấm sao chép dưới mọi hình thức.', '© 2026 XB&BQS. All rights reserved. Unauthorized reproduction is prohibited.'],
  ['Điều hướng chính', 'Main navigation'], ['Chuyển đến nội dung', 'Skip to content'], ['Trang chủ', 'Home'], ['Chuyên mục', 'Section'],
  ['Tìm kiếm', 'Search'], ['Từ khóa', 'Keyword'], ['Tìm kiếm bài viết', 'Search articles'],
  ['Nhập từ khóa, tên bài viết…', 'Enter a keyword or article title…'], ['Nhập từ khóa để tìm bài viết.', 'Enter a keyword to find articles.'],
  ['Không tìm thấy bài viết', 'Article not found'], ['Về trang chủ', 'Back to home'],
  ['Bài viết hiện có tiêu đề và ảnh từ bản thiết kế.', 'The design currently provides a headline and image for this article.'],
  ['Mục trước', 'Previous item'], ['Mục tiếp theo', 'Next item'],
  ['Chuyển bài tiêu điểm', 'Browse spotlight articles'], ['Cuộn góc nhìn chuyên gia', 'Browse expert perspectives'],
  ['Đại biểu phát biểu tại hội nghị về xuất bản', 'Delegate speaking at a publishing conference'],
]);
Object.entries(articles).forEach(([key, {title, excerpt, alt}]) => {
  const [headline, summary, description] = articleTranslations[key];
  englishCopy.set(title, headline);
  if (excerpt) englishCopy.set(excerpt, summary);
  englishCopy.set(alt, description);
});
const translate = (text) => t(text, englishCopy.get(text) ?? text);

function localize(root) {
  if (!isEnglish) return;
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  while (walker.nextNode()) {
    const node = walker.currentNode;
    const value = node.textContent.trim();
    if (englishCopy.has(value)) node.textContent = node.textContent.replace(value, englishCopy.get(value));
  }
  root.querySelectorAll('[alt],[aria-label],[placeholder]').forEach((element) => {
    ['alt', 'aria-label', 'placeholder'].forEach((attribute) => {
      const value = element.getAttribute(attribute);
      if (englishCopy.has(value)) element.setAttribute(attribute, englishCopy.get(value));
      else if (value?.startsWith('Xem thêm ')) element.setAttribute(attribute, 'See more in ' + translate(value.slice(9)));
      else if (value === siteName + ' – Trang chủ') element.setAttribute(attribute, 'Publishing & Digital Copyright – Home');
    });
  });
  root.querySelectorAll('a[href]').forEach((link) => {
    const href = link.getAttribute('href');
    if (!link.closest('.locale') && /^(index|chuyen-muc|ve-chung-toi|phan-anh-hoi-dap)\.html(?:[?#]|$)/.test(href)) {
      link.setAttribute('href', localizedUrl(href));
    }
  });
}

function search() {
  const query = params.get('q').trim();
  const terms = normalize(query).split(/\s+/);
  const results = query ? Object.entries(articles).filter(([key, item]) => {
    const text = normalize([item.title, item.excerpt || '', sectionNames[item.section],
      englishCopy.get(sectionNames[item.section]), ...articleTranslations[key].slice(0, 2), ...item.tags].join(' '));
    return terms.every((term) => text.includes(term.replace(/^#/, '')));
  }) : [];
  document.title = 'Tìm kiếm | ' + siteName;
  return '<section class="shell reading search-results"><h1>Tìm kiếm</h1>' + searchForm('lookup', query) +
    (query ? '<p role="status">' + results.length + t(' kết quả cho ', ' results for ') + '<strong>“' + escapeHtml(query) + '”</strong></p>' :
      '<p>Nhập từ khóa để tìm bài viết.</p>') +
    (results.length ? '<div class="story-grid bottom-stories">' + results.map(([key]) => card(key)).join('') +
      '</div>' : '') + '</section>';
}

function articlePageContent() {
  const key = params.get('bai');
  const item = Object.hasOwn(articles, key) ? articles[key] : null;
  if (!item) return '<section class="shell reading"><h1>Không tìm thấy bài viết</h1><a href="index.html">Về trang chủ</a></section>';
  document.title = item.title + ' | ' + siteName;
  return '<article class="shell reading detail"><a class="back" href="' + categoryPage(item.section) + '">‹ ' +
    sectionNames[item.section] + '</a><h1>' + item.title + '</h1>' + date(item) +
    '<figure>' + photo(item, true) + '</figure>' +
    (item.excerpt ? '<p>' + item.excerpt + '</p>' : '<p>Bài viết hiện có tiêu đề và ảnh từ bản thiết kế.</p>') + '</article>';
}

if (isLegalPage) document.body.dataset.section = currentSection;
document.querySelector('#site-header').innerHTML = header();
document.querySelector('#site-footer').innerHTML = footer();
main.innerHTML = isAboutPage ? '<h1 class="sr-only">' + t('Về chúng tôi', 'About us') + '</h1>' :
  isFeedbackPage ? feedbackPageContent() :
  !isCategory ? home() : params.has('q') ? search() : params.has('bai') ? articlePageContent() : category();
document.title = document.title.split(' | ').map(translate).join(' | ');
localize(document.body);
setupCopyrightAssistant();
wireLegalLibrary();
wireReport();
if (location.hash && /^#[\w-]+$/.test(location.hash)) document.querySelector(location.hash)?.scrollIntoView();
main.classList.add('page-enter');

const navToggle = document.querySelector('.nav-toggle');
navToggle.addEventListener('click', () => {
  const expanded = navToggle.getAttribute('aria-expanded') === 'true';
  navToggle.setAttribute('aria-expanded', String(!expanded));
  document.querySelector('#primary-nav').classList.toggle('is-open', !expanded);
});
document.querySelector('#primary-nav').addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && navToggle.getAttribute('aria-expanded') === 'true') {
    navToggle.click();
    navToggle.focus();
  }
});

const spotlight = document.querySelector('[data-spotlight]');
if (spotlight) {
  let active = 0;
  let offset = 0;
  let gesture = null;
  let suppressClick = false;
  let animation = 0;
  const viewport = spotlight.querySelector('.spotlight-viewport');
  const track = spotlight.querySelector('.spotlight-track');
  const panels = [...track.children];
  const current = spotlight.querySelector('.spotlight-current');
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const position = (index) => (index % spotlightSlides.length + spotlightSlides.length) % spotlightSlides.length;

  let distance = panels[3].offsetLeft - panels[2].offsetLeft;
  function paint(value, centerTilt = 1) {
    offset = value;
    track.style.transform = 'translate3d(' + offset + 'px, 0, 0)';
    panels.forEach((panel, index) => {
      const slot = index - 2;
      const relativePosition = slot + offset / distance;
      const depth = Math.min(Math.abs(relativePosition), 1) * (slot === 0 ? centerTilt : 1);
      panel.style.setProperty('--spotlight-tilt', -Math.sign(relativePosition) * 50 * depth + 'deg');
      panel.style.setProperty('--spotlight-scale-x', 1 - .66 * depth);
      panel.style.setProperty('--spotlight-scale-y', 1 - .26 * depth);
      panel.style.setProperty('--spotlight-origin', relativePosition < 0 ? 'right' : 'left');
    });
  }

  function finishSlide(step) {
    animation = 0;
    spotlight.classList.remove('is-settling');
    if (step) {
      active = position(active + step);
      panels.forEach((panel, index) => {
        const [key, asset, alt] = spotlightSlides[position(active + index - 2)];
        const image = panel.querySelector('img');
        panel.href = localizedUrl(articlePage(key));
        image.src = imagesPath + asset + '.webp';
        image.alt = translate(alt || articles[key].title);
      });
      current.innerHTML = spotlightCaption(active);
      localize(current);
    }
    paint(0);
  }

  function moveSpotlight(step, wasDragging = false) {
    if (animation) return;
    const startOffset = offset;
    const target = -step * distance;
    if (reducedMotion.matches || Math.abs(target - startOffset) < 1) {
      finishSlide(step);
      return;
    }
    const duration = Math.min(380, 165 + Math.abs(target - startOffset) * .18);
    const start = performance.now();
    spotlight.classList.add('is-settling');
    const animate = (now) => {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - (1 - progress) ** 3;
      paint(startOffset + (target - startOffset) * eased, wasDragging ? eased : 1);
      if (progress < 1) animation = requestAnimationFrame(animate);
      else finishSlide(step);
    };
    animation = requestAnimationFrame(animate);
  }

  paint(0);
  new ResizeObserver(() => {
    distance = panels[3].offsetLeft - panels[2].offsetLeft;
    paint(offset, gesture?.dragging ? 0 : 1);
  }).observe(viewport);
  spotlight.querySelectorAll('button[data-step]').forEach((button) =>
    button.addEventListener('click', () => moveSpotlight(Number(button.dataset.step)))
  );
  spotlight.addEventListener('keydown', (event) => {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    event.preventDefault();
    moveSpotlight(event.key === 'ArrowLeft' ? -1 : 1);
  });

  viewport.addEventListener('dragstart', (event) => event.preventDefault());
  viewport.addEventListener('pointerdown', (event) => {
    if (animation || !event.isPrimary || event.button !== 0) return;
    suppressClick = false;
    gesture = { pointerId: event.pointerId, x: event.clientX, y: event.clientY, dragging: false };
  });
  viewport.addEventListener('pointermove', (event) => {
    if (gesture?.pointerId !== event.pointerId) return;
    const dx = event.clientX - gesture.x;
    const dy = event.clientY - gesture.y;
    if (!gesture.dragging) {
      if (Math.abs(dy) > 8 && Math.abs(dy) > Math.abs(dx)) {
        gesture = null;
        return;
      }
      if (Math.abs(dx) < 8) return;
      gesture.dragging = true;
      suppressClick = true;
      viewport.setPointerCapture(event.pointerId);
      spotlight.classList.add('is-dragging');
    }
    paint(dx, 0);
  });
  const finishGesture = (event) => {
    if (gesture?.pointerId !== event.pointerId) return;
    const dx = event.clientX - gesture.x;
    const dragging = gesture.dragging;
    gesture = null;
    spotlight.classList.remove('is-dragging');
    if (!dragging) return;
    const changeSlide = event.type === 'pointerup' && Math.abs(dx) >= Math.min(110, distance * .2);
    const steps = changeSlide ? Math.max(1, Math.min(2, Math.round(Math.abs(dx) / distance))) : 0;
    moveSpotlight(-Math.sign(dx) * steps, true);
  };
  viewport.addEventListener('pointerup', finishGesture);
  viewport.addEventListener('pointercancel', finishGesture);
  viewport.addEventListener('lostpointercapture', (event) => {
    if (event.target === viewport) finishGesture(event);
  });
  viewport.addEventListener('pointerleave', (event) => {
    if (!gesture?.dragging) finishGesture(event);
  });
  spotlight.addEventListener('click', (event) => {
    if (!suppressClick || event.detail === 0 || !viewport.contains(event.target)) return;
    event.preventDefault();
    event.stopPropagation();
    suppressClick = false;
  }, { capture: true });
}

document.querySelectorAll('[data-carousel]').forEach((carousel) => {
  const track = carousel.querySelector('[data-carousel-track]');
  const [first, second] = track.children;
  carousel.querySelectorAll('button[data-step]').forEach((button) => button.addEventListener('click', () => {
    const distance = second.getBoundingClientRect().left - first.getBoundingClientRect().left;
    const behavior = matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth';
    const atEnd = track.scrollLeft >= track.scrollWidth - track.clientWidth - 2;
    if (atEnd && button.hasAttribute('data-wrap')) {
      track.scrollTo({ left: 0, behavior });
    } else {
      track.scrollBy({ left: distance * Number(button.dataset.step), behavior });
    }
  }));
});

const shield = document.querySelector('[data-shield]');
if (shield) {
  let activeShield = 0;
  let startSwipe;
  let ignoreShieldClick = false;
  const showShield = (index) => {
    activeShield = (index + shieldSlides.length) % shieldSlides.length;
    shield.innerHTML = shieldSlide(activeShield);
    localize(shield);
  };
  shield.addEventListener('click', (event) => {
    if (ignoreShieldClick && event.detail && event.target.closest('.shield-image')) {
      event.preventDefault();
      ignoreShieldClick = false;
      return;
    }
    const button = event.target.closest('[data-shield-index]');
    if (!button) return;
    const keepFocus = button.matches(':focus-visible');
    showShield(Number(button.dataset.shieldIndex));
    if (keepFocus) shield.querySelector('.shield-next').focus({preventScroll: true});
  });
  shield.addEventListener('pointerdown', (event) => {
    if (!event.isPrimary || !event.target.closest('.shield-image')) return;
    ignoreShieldClick = false;
    if (event.pointerType === 'touch' || event.pointerType === 'pen') {
      startSwipe = {x: event.clientX, y: event.clientY};
    }
  });
  shield.addEventListener('pointercancel', () => { startSwipe = null; });
  shield.addEventListener('pointerup', (event) => {
    if (!startSwipe) return;
    const dx = event.clientX - startSwipe.x;
    const dy = event.clientY - startSwipe.y;
    startSwipe = null;
    if (Math.abs(dx) < 48 || Math.abs(dx) <= Math.abs(dy)) return;
    ignoreShieldClick = true;
    showShield(activeShield - Math.sign(dx));
  });
  shield.addEventListener('keydown', (event) => {
    if (!['ArrowLeft', 'ArrowRight'].includes(event.key)) return;
    event.preventDefault();
    showShield(activeShield + (event.key === 'ArrowRight' ? 1 : -1));
    shield.querySelector('.shield-next').focus({preventScroll: true});
  });
}
