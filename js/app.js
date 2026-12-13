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
    title: 'Luật Xuất bản sửa đổi tăng cường bảo vệ bản quyền trong kỷ nguyên AI',
    excerpt: 'Vừa qua, Quốc hội đã thông qua Luật sửa đổi, bổ sung một số điều của Luật Xuất bản với nhiều nội dung đáng chú ý về trách nhiệm khi ứng dụng trí tuệ nhân tạo (AI), bảo vệ quyền tác giả, quyền liên quan và đổi mới phương thức quản lý.',
    asset: 'publishing', alt: 'Hội nghị của Cục Xuất bản, In và Phát hành', date: articleDate,
    section: 'tieu-diem', tags: ['LuatXuatBan', 'BanQuyenSo', 'AITrongXuatBan', 'XuatBanDienTu', 'QuyenTacGia'],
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
  thumbsUp: '<path d="M7 10v12m8-16.1L14 10h5.8a2 2 0 0 1 1.9 2.6l-2.3 8a2 2 0 0 1-1.9 1.4H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h2.8a2 2 0 0 0 1.8-1.1L12 2a3.1 3.1 0 0 1 3 3.9Z"/>',
  flag: '<path d="M4 22V3m0 1c5-3 10 3 16 0v11c-6 3-11-3-16 0"/>',
};
const icon = (key) => '<svg class="icon" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + iconPaths[key] + '</svg>';
// Reserve space before the original article photograph loads.
const photoSizes = {
  'football-cup': [1280, 853], 'football-team': [768, 432], publishing: [1000, 750],
  enforcement: [1000, 648], speaker: [900, 599],
};
const img = (asset, alt = '', eager = false) =>
  '<img src="' + imagesPath + asset + '.webp" alt="' + escapeHtml(alt) + '"' + (eager ? ' fetchpriority="high"' : ' loading="lazy"') + ' decoding="async"' +
    (photoSizes[asset] ? ' width="' + photoSizes[asset][0] + '" height="' + photoSizes[asset][1] + '"' : '') + '>';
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
      const isArticleSection = isCategory && key === articles[params.get('bai')]?.section;
      const current = (key === 'about' && isAboutPage) || (key === 'feedback' && isFeedbackPage) ||
        (isSectionPage && key === currentSection) || isArticleSection;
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
  ['luat-xuat-ban', 'publishing', '', articleDate],
  ['bao-ve-ban-quyen', 'gallery', '', '07/12/2026'],
];

function spotlightCaption(index) {
  const [key, , , displayDate] = spotlightSlides[index];
  const headlines = spotlightSlides.map(([id], i) =>
    '<h3' + (index === i ? '' : ' inert') + '><a href="' + articlePage(id) + '">' + articles[id].title + '</a></h3>'
  ).join('');
  return '<div class="spotlight-headlines">' + headlines + '</div>' + date({ date: displayDate }) +
    '<a class="read-button" href="' + articlePage(key) + '">Đọc bài viết</a>';
}

function spotlightPhoto(slot) {
  const [key, asset, alt] = spotlightSlides[(slot + spotlightSlides.length) % spotlightSlides.length];
  return '<a class="spotlight-photo" style="--spotlight-slot:' + slot + '" href="' + articlePage(key) + '"' +
    (slot ? ' inert aria-hidden="true"' : ' aria-current="true"') + '>' +
    img(asset, alt || articles[key].title, !slot) + '</a>';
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

const shieldSlides = [
  { key: 'bao-ve-ban-quyen' },
  { key: featured, asset: 'digital-lock',
    summary: t('Phát hiện và ngăn chặn việc sao chép, phát tán xuất bản phẩm điện tử trái phép trên các nền tảng số.',
      'Detecting and preventing unauthorized copying and distribution of digital publications on online platforms.') },
  { key: 'sach-dien-tu-lau',
    summary: t('Vụ án tại Đà Nẵng đặt ra vấn đề bảo vệ quyền tác giả trước tình trạng kinh doanh sách điện tử lậu.',
      'The case in Da Nang highlights the challenges of protecting authors from e-book piracy.') },
  { key: 'luat-xuat-ban', asset: 'publishing-assembly' },
];

function shieldGallery() {
  const captions = shieldSlides.map(({key, summary}, index) => {
    const item = articles[key];
    return '<div class="shield-caption"' + (index ? ' inert' : '') + '><h3><a href="' + articlePage(key) + '">' +
      item.title + '</a></h3><p>' + (summary || item.excerpt) + '</p></div>';
  }).join('');
  // A second run of cards lets the last thumbnail advance without crossing the stage backwards.
  const cards = [...shieldSlides, ...shieldSlides].map(({key, asset}) =>
    '<a class="shield-card" href="' + articlePage(key) + '" inert>' + img(asset || articles[key].asset) +
    '<span>' + t('Đọc bài viết', 'Read article') + ' ›</span></a>'
  ).join('');
  const label = t('Bài tiếp theo', 'Next article');
  return '<div class="shield-stage"><div id="shield-cards">' + cards + '</div>' +
    '<button type="button" class="photo-arrow shield-next" title="' + label + '" aria-label="' + label +
    '" aria-controls="shield-cards"></button>' +
    '</div><div class="shield-captions" aria-live="polite" aria-atomic="true">' + captions + '</div>';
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
    '<section class="shield-section">' + sectionHeading('Lá chắn số', 'la-chan-so') +
    '<div class="shield-grid" data-shield role="group" aria-roledescription="' + t('Trình chiếu', 'Carousel') + '">' +
    shieldGallery() + '</div></section>' +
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
  const lead = { 'tieu-diem': 'luat-xuat-ban', 'diem-nong': 'sach-dien-tu-lau', 'la-chan-so': 'bao-ve-ban-quyen',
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
  'luat-xuat-ban': ['Revised Publishing Law strengthens copyright protection in the AI era',
    'The National Assembly has passed amendments to the Publishing Law. Key changes address responsibility for the use of artificial intelligence, copyright and related rights, and the administration of publishing.',
    'A publishing and distribution conference'],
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
  const isPublishingLaw = key === 'luat-xuat-ban';
  if (isPublishingLaw) document.body.classList.add('publishing-article');
  const content = isPublishingLaw ? renderPublishingLawArticle(item) :
    '<a class="back" href="' + categoryPage(item.section) + '">‹ ' +
    sectionNames[item.section] + '</a><h1>' + item.title + '</h1>' + date(item) +
    '<figure>' + photo(item, true) + '</figure>' +
    (item.excerpt ? '<p>' + item.excerpt + '</p>' : '<p>Bài viết hiện có tiêu đề và ảnh từ bản thiết kế.</p>');
  return '<article class="' + (isPublishingLaw ? 'editorial' : 'shell reading detail') + '">' + content +
    renderArticleComments(key, isPublishingLaw) + '</article>' + relatedArticles(key);
}

if (isLegalPage) document.body.dataset.section = currentSection;
document.querySelector('#site-header').innerHTML = header();
document.querySelector('#site-footer').innerHTML = footer();
main.innerHTML = isAboutPage ? aboutPageContent() :
  isFeedbackPage ? feedbackPageContent() :
  !isCategory ? home() : params.has('q') ? search() : params.has('bai') ? articlePageContent() : category();
document.title = document.title.split(' | ').map(translate).join(' | ');
localize(document.body);
if (!document.body.classList.contains('publishing-article')) setupCopyrightAssistant();
wireLegalLibrary();
wireReport();
const comments = main.querySelector('[data-article-comments]');
if (comments) setupArticleComments(comments);
if (location.hash && /^#[\w-]+$/.test(location.hash)) document.querySelector(location.hash)?.scrollIntoView();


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
  let pendingStep = 0;
  const viewport = spotlight.querySelector('.spotlight-viewport');
  const track = spotlight.querySelector('.spotlight-track');
  const panels = [...track.children];
  const current = spotlight.querySelector('.spotlight-current');
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const position = (index) => (index % spotlightSlides.length + spotlightSlides.length) % spotlightSlides.length;

  const mobile = matchMedia('(max-width: 760px)');
  const headlines = current.querySelectorAll('h3');
  const readButton = current.querySelector('.read-button');
  const slideDate = current.querySelector('time');
  let dragFrame = 0;
  let pendingOffset = 0;
  let distance = panels[3].offsetLeft - panels[2].offsetLeft;
  const lastTilt = [];
  function paint(value) {
    offset = value;
    track.style.transform = 'translate3d(' + offset + 'px, 0, 0)';
    if (mobile.matches || !distance) return;
    panels.forEach((panel, index) => {
      const relativePosition = index - 2 + offset / distance;
      // Only the two panels crossing the centre change perspective during a step.
      const tilt = Math.max(-1, Math.min(1, relativePosition));
      if (tilt === lastTilt[index]) return;
      lastTilt[index] = tilt;
      const depth = Math.abs(tilt);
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
      headlines.forEach((heading, index) => { heading.inert = index !== active; });
      const [key, , , displayDate] = spotlightSlides[active];
      readButton.href = localizedUrl(articlePage(key));
      slideDate.textContent = displayDate;
      slideDate.dateTime = displayDate.split(' ').at(-1).split('/').reverse().join('-');
    }
    paint(0);
    if (pendingStep) {
      const next = pendingStep;
      pendingStep = 0;
      moveSpotlight(next);
    }
  }

  function moveSpotlight(step) {
    if (gesture?.dragging) return;
    if (animation) {
      pendingStep = step;
      return;
    }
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
      paint(startOffset + (target - startOffset) * eased);
      if (progress < 1) animation = requestAnimationFrame(animate);
      else finishSlide(step);
    };
    animation = requestAnimationFrame(animate);
  }

  paint(0);
  new ResizeObserver(() => {
    distance = panels[3].offsetLeft - panels[2].offsetLeft;
    paint(offset);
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
    pendingOffset = Math.max(-2 * distance, Math.min(2 * distance, dx));
    if (!dragFrame) dragFrame = requestAnimationFrame(() => {
      dragFrame = 0;
      paint(pendingOffset);
    });
  });
  const finishGesture = (event) => {
    if (gesture?.pointerId !== event.pointerId) return;
    const dx = event.clientX - gesture.x;
    const dragging = gesture.dragging;
    gesture = null;
    spotlight.classList.remove('is-dragging');
    if (!dragging) return;
    cancelAnimationFrame(dragFrame);
    dragFrame = 0;
    const changeSlide = event.type === 'pointerup' && Math.abs(dx) >= Math.min(110, distance * .2);
    const steps = changeSlide ? Math.max(1, Math.min(2, Math.round(Math.abs(dx) / distance))) : 0;
    moveSpotlight(-Math.sign(dx) * steps);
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
  const cards = [...shield.querySelectorAll('.shield-card')];
  const captions = shield.querySelectorAll('.shield-caption');
  const next = shield.querySelector('.shield-next');
  const stage = shield.querySelector('.shield-stage');
  let active = 0;
  let gesture;
  let ignoreClick = false;

  function showShield(index) {
    active = Math.max(0, index);
    const current = active % shieldSlides.length;
    captions.forEach((caption, i) => { caption.inert = i !== current; });
    cards.forEach((card, i) => {
      // Keep one outgoing card and two incoming previews around the large image.
      const slot = (i - active % cards.length + cards.length + 3) % cards.length - 3;
      const visible = slot >= 0 && slot <= 2;
      card.inert = !visible;
      card.dataset.slot = slot;
      if (!visible) return;
      const title = translate(articles[shieldSlides[i % shieldSlides.length].key].title);
      card.title = title;
      card.setAttribute('aria-label', (slot ? t('Xem trước', 'Preview') : t('Đọc bài viết', 'Read article')) + ': ' + title);
      card.setAttribute('aria-current', String(slot === 0));
      card.setAttribute('role', slot ? 'button' : 'link');
    });
  }

  showShield(0);
  next.addEventListener('click', () => showShield(active + 1));
  stage.addEventListener('click', event => {
    const card = event.target.closest('.shield-card');
    if (!card) return;
    if (ignoreClick && event.detail) {
      event.preventDefault();
      ignoreClick = false;
      return;
    }
    const step = Number(card.dataset.slot);
    if (!step || event.ctrlKey || event.metaKey || event.shiftKey) return;
    event.preventDefault();
    showShield(active + step);
  });
  stage.addEventListener('dragstart', event => event.preventDefault());
  stage.addEventListener('pointerdown', event => {
    ignoreClick = false;
    if (!event.isPrimary || event.button !== 0 || !event.target.closest('.shield-card')) return;
    gesture = {id: event.pointerId, x: event.clientX, y: event.clientY};
  });
  stage.addEventListener('pointercancel', () => { gesture = null; });
  stage.addEventListener('pointerup', event => {
    if (gesture?.id !== event.pointerId) return;
    const dx = event.clientX - gesture.x;
    const dy = event.clientY - gesture.y;
    gesture = null;
    if (Math.abs(dx) < 40 || Math.abs(dx) <= Math.abs(dy)) return;
    ignoreClick = true;
    if (dx < 0) showShield(active + 1);
  });
  shield.addEventListener('keydown', event => {
    if (event.key === ' ' && event.target.matches('.shield-card[role="button"]')) {
      event.preventDefault();
      event.target.click();
      return;
    }
    if (event.key !== 'ArrowRight') return;
    event.preventDefault();
    showShield(active + 1);
    shield.querySelector('.shield-card[data-slot="0"]').focus({preventScroll: true});
  });
}
