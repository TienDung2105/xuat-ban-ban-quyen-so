const siteName = 'Xuất bản & Bản quyền số';
const agency = 'Cục Xuất bản và Thư viện | Bộ Văn hóa, Thể thao và Du lịch';
const email = 'xuatban&banquyenso@gmail.com';
const aboutPage = 've-chung-toi.html';
const main = document.querySelector('main');
const params = new URLSearchParams(window.location.search);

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
  chat: '<path d="M20 15a2 2 0 0 1-2 2h-5l-5 4v-4H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h13a2 2 0 0 1 2 2Z"/><path d="M8 9h7m-7 4h4"/>',
};
const icon = (key) => '<svg class="icon" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + iconPaths[key] + '</svg>';
const img = (asset, alt = '', eager = false) =>
  '<img src="assets/' + asset + '.webp" alt="' + escapeHtml(alt) + '"' + (eager ? ' fetchpriority="high"' : ' loading="lazy"') + ' decoding="async">';
const photo = (article, eager = false) => img(article.asset, article.alt, eager);
const date = (article) => {
  const [day, month, year] = article.date.split(' ').at(-1).split('/');
  return '<time datetime="' + year + '-' + month + '-' + day + '">' + article.date + '</time>';
};
const isCategory = document.body.dataset.page === 'category';
const isAboutPage = document.body.dataset.page === 'about';
const isSectionPage = isCategory && !params.has('q') && !params.has('bai');
const isLegalPage = isSectionPage && currentSection === 'hanh-lang-phap-ly';
const featuredArticle = articles[featured];
const brand = () => '<a class="brand" href="index.html" aria-label="' + siteName + ' – Trang chủ">' +
  img('logo', '', true) + '<span><strong>' + siteName + '</strong><small>' + agency + '</small></span></a>';

function searchForm(variant = 'header', value = '') {
  const isLookup = variant === 'lookup';
  const legalLookup = isLegalPage && isLookup;
  const label = legalLookup ? 'Tra cứu văn bản pháp luật' : 'Tìm kiếm bài viết';
  const placeholder = legalLookup ? 'Nhập tên văn bản, số hiệu, từ khóa…' :
    isLookup ? 'Nhập từ khóa, tên bài viết…' : 'Tìm kiếm';
  return '<form class="search-form search-' + variant + '" action="chuyen-muc.html" role="search" aria-label="' +
    label + '"><label class="sr-only" for="search-' +
    variant + '">Từ khóa</label><div class="search-input">' + icon('search') +
    '<input id="search-' + variant + '" type="search" name="q" required value="' + escapeHtml(value) +
    '" placeholder="' + placeholder +
    '"></div><button type="submit" aria-label="Tìm kiếm">' + (isLookup ? 'Tìm kiếm' : icon('search')) + '</button></form>';
}

function header() {
  const links = [[aboutPage, 'Về chúng tôi', 'about'], ...sections.map(([key, label]) =>
    [categoryPage(key), label, key]), ['index.html#phan-anh', 'Phản ánh & Hỏi đáp']];
  return '<div class="shell header-top">' + brand() +
    '<div class="header-tools"><span class="locale" aria-label="Ngôn ngữ hiện tại: Tiếng Việt">VN <span aria-hidden="true">| EN</span></span>' +
    '<button class="nav-toggle" type="button" aria-controls="primary-nav" aria-expanded="false">Menu</button>' + searchForm() + '</div></div>' +
    '<nav class="shell primary-nav" id="primary-nav" aria-label="Điều hướng chính">' +
    links.map(([href, label, key]) => {
      const current = key === 'about' ? isAboutPage : isSectionPage && key === currentSection;
      return '<a href="' + href + '"' + (current ? ' aria-current="page"' : '') + '>' + label + '</a>';
    }).join('') + '</nav>';
}

function footer() {
  return '<div class="shell footer-shell">' + brand() + '<div class="footer-columns">' +
    '<section><h2>Giấy phép</h2><p>Cơ quan chủ quản: Cục Xuất bản và Thư viện - Bộ Văn hóa, Thể thao và Du lịch</p>' +
    '<p>Chịu trách nhiệm nội dung: Cục trưởng Lưu Đình Phúc</p>' +
    '<p>Giấy phép thiết lập trang thông tin điện tử số 2811/GP-TTĐT do Cục PT-TH &amp; TTĐT - Bộ Thông tin và Truyền thông (nay là Cục Thông tin điện tử và Chuyển đổi số - Bộ Văn hóa, Thể thao và Du lịch) cấp ngày 07/01/2022.</p></section>' +
    '<section><h2>Thông tin liên hệ</h2><address><p>Địa chỉ: Số 10 phố Đường Thành, phường Hoàn Kiếm, Hà Nội.</p>' +
    '<p>Email: <a href="mailto:' + encodeURIComponent(email) + '">' + email + '</a></p>' +
    '<p>Hotline: <a href="tel:+84815666166">0815.666.166</a></p></address>' +
    '<div class="footer-social">' + img('legal-social') +
    '<a href="https://www.facebook.com/thongtinvanhoathethaovadulich" target="_blank" rel="noopener noreferrer" aria-label="Facebook của Bộ Văn hóa, Thể thao và Du lịch"></a>' +
    '<a href="https://www.youtube.com/channel/UCueQ0oLpwJYec1UwAwzVBQQ" target="_blank" rel="noopener noreferrer" aria-label="YouTube của Cổng thông tin Bộ Văn hóa, Thể thao và Du lịch"></a></div></section></div>' +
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

function lookup() {
  const topics = [
    ['legal-publishing', ['Pháp luật về', 'hoạt động xuất bản'], 'Luật Xuất bản'],
    ['legal-copyright', ['Pháp luật về', 'quyền tác giả và', 'quyền liên quan'], 'Bản quyền'],
    ['legal-protection', ['Pháp luật về bảo vệ và', 'xử lý hành vi xâm phạm', 'bản quyền'], 'Xâm phạm bản quyền'],
    ['legal-treaties', ['Điều ước quốc tế về', 'quyền tác giả và', 'quyền liên quan'], 'Điều ước quốc tế'],
  ];
  return '<section class="lookup" aria-labelledby="lookup-title"><h2 id="lookup-title">Thư viện văn bản pháp luật</h2>' +
    '<div class="lookup-body">' + searchForm('lookup') + '</div><div class="lookup-links">' +
    topics.map(([asset, lines, term]) => '<a href="' + searchPage(term) + '">' + img(asset) + '<span class="lookup-label">' +
      lines.map((line) => '<span>' + line + '</span>').join(' ') + '</span></a>').join('') +
    '</div></section>';
}

function feedbackSection(isPage = false) {
  const heading = isPage ? 'h1' : 'h2';
  return '<div class="shell home-end' + (isPage ? ' about-page' : '') + '"><section id="phan-anh" aria-labelledby="feedback-title">' +
    '<div class="section-heading"><' + heading + ' id="feedback-title">Phản ánh &amp; Hỏi đáp</' + heading + '></div>' +
    '<div class="feedback-grid"><a href="mailto:' + encodeURIComponent(email) + '?subject=Phan%20anh%20ban%20quyen">' +
    img('feedback-report') + '<span><strong>Gửi phản ánh</strong><small>Thông báo hành vi xâm phạm bản quyền</small></span></a>' +
    '<a href="mailto:' + encodeURIComponent(email) + '?subject=Hoi%20dap%20ban%20quyen">' + img('feedback-question') +
    '<span><strong>Đặt câu hỏi</strong><small>Gửi thắc mắc cần được giải đáp</small></span></a></div></section>' +
    '<section id="gioi-thieu" class="ministry" aria-label="Bộ Văn hóa, Thể thao và Du lịch">' +
    img(isPage ? 'about-ministry' : 'ministry', 'Bộ Văn hóa, Thể thao và Du lịch') + '</section></div>';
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
    '<a href="' + aboutPage + '">Về chúng tôi <span aria-hidden="true">▶</span></a></div></div>' +
    '<a class="hero-contact" href="#phan-anh" aria-label="Phản ánh và hỏi đáp">' + icon('chat') + '</a></section>' +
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
    '<section class="shield-section">' + sectionHeading('Lá chắn số', 'la-chan-so') + '<div class="shield-grid">' +
    '<a class="shield-image" href="' + articlePage('bao-ve-ban-quyen') + '">' + photo(articles['bao-ve-ban-quyen']) + '</a>' +
    '<div class="shield-copy"><h3><a href="' + articlePage('bao-ve-ban-quyen') + '">' + articles['bao-ve-ban-quyen'].title +
    '</a></h3><p>' + articles['bao-ve-ban-quyen'].excerpt + '</p>' + date(articles['bao-ve-ban-quyen']) +
    '<div class="shield-carousel" data-carousel><div class="shield-thumbnails" id="shield-photos" data-carousel-track>' +
    '<a href="' + articlePage('bao-ve-ban-quyen') + '">' + img('gallery', 'Không gian trưng bày') +
    '</a><a href="' + articlePage(featured) + '">' + img('conference', 'Đại biểu phát biểu tại hội nghị') + '</a></div>' +
    '<button class="shield-next photo-arrow" type="button" data-step="1" data-wrap aria-label="Ảnh tiếp theo" aria-controls="shield-photos"></button></div>' +
    '</div></div></section>' +
    '<section class="expert-section" data-carousel><div class="section-heading"><h2><a href="' +
    categoryPage('goc-nhin-chuyen-gia') + '">Góc nhìn chuyên gia</a></h2></div>' +
    slideControls('Cuộn góc nhìn chuyên gia') + '<div class="expert-track" data-carousel-track>' +
    Array.from({ length: 4 }, () => '<a class="expert-card" href="' + articlePage('luu-dinh-phuc') + '">' +
      photo(articles['luu-dinh-phuc']) + '<div><p>Sapo sapo sapo sapo sapo<br> sapo sapo sapo sapo sapo</p>' +
      '<strong>Ông Lưu Đình Phúc -<br> Cục trưởng Cục Xuất bản<br> và Thư viện</strong></div></a>').join('') +
    '</div></section></div>' +
    '<figure class="book-quote"><blockquote><span class="sr-only">Một </span><span class="quote-number" aria-hidden="true">' +
    img('quote-number') + '</span><span class="quote-words"><span>cuốn sách là</span> giấc mơ mà bạn cầm trên tay.</span></blockquote>' +
    '<figcaption><strong>Neil Gaiman</strong><br>Nhà văn, tác giả người Anh</figcaption></figure>' +
    feedbackSection();
}

function categoryFeature(key, label, showArrow = true) {
  const item = articles[key];
  return '<article class="category-feature"><a href="' + articlePage(key) + '">' + photo(item, true) +
    '<div class="category-feature-copy"><h2>' + item.title + '</h2>' +
    (item.excerpt ? '<p>' + item.excerpt + '</p>' : '') +
    '<div class="feature-meta">' + date(item) + (showArrow ? arrow : '') + '</div></div></a>' +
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
  const compact = currentSection === 'diem-nong';
  const isSpotlight = currentSection === 'tieu-diem';
  const useFeatureLayout = isSpotlight || isLegalPage;
  const lead = { 'la-chan-so': 'bao-ve-ban-quyen', 'goc-nhin-chuyen-gia': 'luu-dinh-phuc' }[currentSection] || featured;
  document.title = label + ' | ' + siteName;
  if (compact) {
    return '<section class="shell category-shell compact"><div class="category-opening">' +
      '<span class="vertical-title" aria-hidden="true">' + label + '</span>' + categoryFeature(featured, label, false) +
      '<div class="compact-stories">' + [1, 2, 3].map((index) => card(featured, 'compact-card', 'hot-story-' + index)).join('') +
      '</div></div></section>';
  }
  const short = ['spotlight-brief-first', 'spotlight-brief-second'].map((asset) =>
    '<article class="brief-story"><a class="brief-image" href="' + articlePage(featured) + '">' +
    (useFeatureLayout ? img(asset, featuredArticle.alt) : photo(featuredArticle)) +
    '</a><div><h2><a href="' + articlePage(featured) + '">' + featuredArticle.title + '</a></h2><p>' +
    featuredArticle.excerpt + '</p>' + date(featuredArticle) + '</div></article>'
  ).join('');
  return '<section class="shell category-shell' + (useFeatureLayout ? ' feature-category' : '') +
    (isSpotlight ? ' spotlight-category' : '') +
    '"><div class="category-opening"><div class="vertical-title" aria-hidden="true">' +
    label + '</div>' + categoryFeature(lead, label) + '</div><div class="category-columns"><div class="brief-list">' + short +
    '</div>' + tags() + '</div><div class="category-columns"><div class="story-grid">' +
    Array.from({ length: 4 }, () => card(team)).join('') + '</div>' + popular() +
    '</div><div class="story-grid bottom-stories">' + Array.from({ length: 3 }, () => card(team)).join('') + '</div>' +
    (isLegalPage ? lookup() : '') + '</section>';
}

const normalize = (value) => value.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replaceAll('đ', 'd');

function search() {
  const query = params.get('q').trim();
  const terms = normalize(query).split(/\s+/);
  const results = query ? Object.entries(articles).filter(([, item]) => {
    const text = normalize([item.title, item.excerpt || '', sectionNames[item.section], ...item.tags].join(' '));
    return terms.every((term) => text.includes(term.replace(/^#/, '')));
  }) : [];
  document.title = 'Tìm kiếm | ' + siteName;
  return '<section class="shell reading search-results"><h1>Tìm kiếm</h1>' + searchForm('lookup', query) +
    (query ? '<p role="status">' + results.length + ' kết quả cho <strong>“' + escapeHtml(query) + '”</strong></p>' :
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
main.innerHTML = isAboutPage ? feedbackSection(true) :
  !isCategory ? home() : params.has('q') ? search() : params.has('bai') ? articlePageContent() : category();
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
        panel.href = articlePage(key);
        image.src = 'assets/' + asset + '.webp';
        image.alt = alt || articles[key].title;
      });
      current.innerHTML = spotlightCaption(active);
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
