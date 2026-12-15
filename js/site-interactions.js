const legalSymbols = {
  'legal-publishing': `
    <rect x="3" y="7" width="74" height="52" rx="5"/>
    <path fill="currentColor" d="M4 48h72v6q0 5-5 5H9q-5 0-5-5Z"/>
    <path d="M35 59 29 71h22l-6-12M40 42c-7-4-16-5-26-4V13h4m22 29c7-4 16-5 26-4V13h-4"/>
    <path d="M40 42V15q-9-5-22-4v23q13-1 22 8 9-9 22-8V11q-13-1-22 4"/>
    <path d="m24 18 10 2m-10 3 10 2m-10 3 10 2m22-12-10 2m10 3-10 2m10 3-10 2"/>`,
  'legal-copyright': `
    <path stroke-width="4.5" d="M13 26v36q0 4 4 4h22M32 7h23q4 0 4 4v31"/>
    <path fill="currentColor" stroke="none" d="M11 21 26 5v13q0 3-3 3Zm10 32 3-12 18-18 9 9-18 18Zm6-10-1 5 5-1Zm18-23 2-2q3-3 6 0l3 3q3 3 0 6l-2 2Z" fill-rule="evenodd"/>
    <circle cx="58" cy="60" r="14" fill="currentColor" stroke="none"/>
    <path d="m51 60 5 5 9-10" stroke="white" stroke-width="4"/>`,
  'legal-protection': `
    <path fill="currentColor" stroke="none" fill-rule="evenodd" d="M40 4 72 19Q70 61 40 76 10 61 8 19ZM40 11 15 23Q18 56 40 69 62 56 65 23ZM40 17 59 26Q56 52 40 62 24 52 21 26Z"/>
    <path d="m30 38 7 7 14-15" stroke="white" stroke-width="5"/>`,
  'legal-treaties': `
    <circle cx="39" cy="39" r="31"/>
    <ellipse cx="39" cy="39" rx="16" ry="31"/>
    <path d="M8 39h62M39 8v62M15 20q24 10 48 0M15 58q24-10 48 0"/>
    <path d="M10 55C-3 93 75 48 71 12" stroke="#f0f0f0" stroke-width="8"/>
    <path d="M10 55C-3 93 75 48 71 12"/>
    <path fill="currentColor" stroke="none" d="M62 5 77 10 68 18Z"/>`,
};

function legalIcon(name) {
  return '<svg viewBox="0 0 80 80" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.7" ' +
    'stroke-linejoin="round" stroke-linecap="round">' + legalSymbols[name] + '</svg>';
}

function legalLibrary() {
  return '<section class="lookup" id="thu-vien" aria-labelledby="lookup-title"><h2 id="lookup-title">' +
    t('Thư viện văn bản pháp luật', 'Legal document library') + '</h2><div class="lookup-body">' +
    '<form class="search-form search-lookup" id="legal-search" role="search"><label class="sr-only" for="legal-query">' +
    t('Tra cứu văn bản pháp luật', 'Search legal documents') + '</label><div class="search-input">' + icon('search') +
    '<input type="search" id="legal-query" placeholder="' + t('Nhập tên văn bản, số hiệu, từ khóa…', 'Enter a title, reference number or keyword…') +
    '"></div><button type="submit">' + t('Tìm kiếm', 'Search') + '</button></form></div><div class="lookup-links">' +
    legalGroups.map(({id, icon, label}) => '<button type="button" data-legal-group="' + id +
      '" aria-pressed="false" aria-controls="legal-results">' + legalIcon(icon) + '<span>' + t(...label) + '</span></button>').join('') +
    '</div><div class="legal-results" id="legal-results" tabindex="-1" hidden></div></section>';
}

function wireLegalLibrary() {
  const form = document.querySelector('#legal-search');
  if (!form) return;
  const input = form.querySelector('input');
  const results = document.querySelector('#legal-results');
  const buttons = [...document.querySelectorAll('[data-legal-group]')];
  let groupId = '';

  function showResults() {
    const terms = normalize(input.value).trim().split(/\s+/).filter(Boolean);
    const groups = legalGroups.filter(({id}) => !groupId || id === groupId);
    const tables = groups.map(({label, documents}) => {
      const rows = documents.filter((entry) => {
        const text = normalize([...label, ...entry.slice(0, 4)].join(' '));
        return terms.every((term) => text.includes(term));
      });
      if (!rows.length) return '';
      return '<table><caption>' + t(...label) + '</caption><thead><tr><th scope="col">#</th><th scope="col">' +
        t('Văn bản', 'Document') + '</th><th scope="col">' + t('Nội dung liên quan', 'Coverage') + '</th></tr></thead><tbody>' +
        rows.map(([vi, en, summaryVi, summaryEn, url], index) => '<tr><td>' + (index + 1) +
          '</td><th scope="row"><a href="' + url + '" target="_blank" rel="noopener noreferrer">' + t(vi, en) +
          '</a></th><td>' + t(summaryVi, summaryEn) + '</td></tr>').join('') + '</tbody></table>';
    }).join('');
    results.hidden = false;
    results.innerHTML = tables || '<p>' + t('Không tìm thấy văn bản phù hợp.', 'No matching documents.') + '</p>';
    results.focus();
  }

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    groupId = '';
    buttons.forEach((button) => button.setAttribute('aria-pressed', 'false'));
    showResults();
  });
  buttons.forEach((button) => button.addEventListener('click', () => {
    groupId = button.dataset.legalGroup;
    input.value = '';
    buttons.forEach((entry) => entry.setAttribute('aria-pressed', String(entry === button)));
    showResults();
  }));
}

function quoteOfTheDay() {
  const previous = history.state?.quoteIndex;
  const index = Number.isInteger(previous) && previous >= 0 ? (previous + 1) % dailyQuotes.length : 0;
  history.replaceState({...history.state, quoteIndex: index}, '');
  const [vi, en, author, roleVi, roleEn, [sourceName, sourceUrl], isParaphrase] = dailyQuotes[index];
  const text = t(vi, en);
  const passage = isParaphrase ? '<p class="quote-text">' + text + '</p>' :
    '<blockquote cite="' + sourceUrl + '">' + text + '</blockquote>';
  return '<figure class="book-quote daily-quote' + (text.length > 75 ? ' daily-quote-long' : '') + '"><div class="daily-quote-copy"><h2>' +
    t('Câu nói mỗi ngày', 'Quote of the day') + '</h2>' + passage +
    '</div><figcaption><strong>' + author + '</strong> · ' + t(roleVi, roleEn) +
    (isParaphrase ? ' · ' + t('Diễn giải', 'Paraphrase') : '') +
    ' · <a href="' + sourceUrl + '" target="_blank" rel="noopener noreferrer">' + sourceName + '</a></figcaption></figure>';
}

function feedbackPageContent() {
  const topics = [['Sách và xuất bản phẩm điện tử', 'Books and digital publications'], ['Bài viết và tài liệu', 'Articles and documents'],
    ['Hình ảnh và thiết kế', 'Images and design'], ['Âm thanh và video', 'Audio and video'], ['Khác', 'Other']];
  const mapAddress = encodeURIComponent('10 Đường Thành, Hoàn Kiếm, Hà Nội');
  const paths = {
    book: 'M12 6Q7 3 2 5V20Q7 18 12 21Q17 18 22 20V5Q17 3 12 6V21',
    link: 'M10 14L14 10M9 10L14 5A4 4 0 1 1 20 11L16 15M15 14L10 19A4 4 0 1 1 4 13L8 9',
    pen: 'M3 21L5 15L17 3L21 7L9 19ZM14 6L18 10',
    upload: 'M7 19H6A5 5 0 0 1 5 9A7 7 0 0 1 19 10A4.5 4.5 0 0 1 18 19H17M12 21V10M8 14L12 10L16 14',
    user: 'M16 8A4 4 0 1 1 8 8A4 4 0 1 1 16 8M4 21A8 7 0 0 1 20 21',
    mail: 'M2 4H22V20H2ZM2 5L12 13L22 5',
    reset: 'M3 4V10H9M3 10A9 9 0 1 1 4 17',
    send: 'M2 10L22 2L14 22L11 13ZM11 13L22 2'
  };
  const icon = key => `<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="${paths[key]}"/></svg>`;
  return `<div class="shell feedback-page">
    <section class="report-panel" id="gui-phan-anh" aria-labelledby="report-title">
      <div class="feedback-intro">
        <h1 id="report-title">${t('Gửi phản ánh','Report an issue')}</h1>
        <p>${t('Chung tay bảo vệ bản quyền nội dung số','Help protect copyright online')}</p>
        <div>${t('Hãy mô tả dấu hiệu xâm phạm bản quyền mà bạn phát hiện. Bạn có thể kiểm tra nội dung trước khi gửi qua email.', 'Describe the suspected copyright infringement. You can review your report before sending it by email.')}</div>
      </div>
      <form id="report-form">
        <fieldset>
          <legend><b>1</b>${t('Thông tin phản ánh','Report details')}</legend>
          <div class="report-grid">
            <label><span>${t('Loại nội dung vi phạm','Content type')} <em>(*)</em></span>
              <span class="report-control">${icon('book')}<select name="type" required>
                <option value="">${t('Chọn loại nội dung','Choose a content type')}</option>
                ${topics.map(topic => `<option value="${topic[0]}">${t(...topic)}</option>`).join('')}
              </select></span>
            </label>
            <label>${t('Đường dẫn liên quan (nếu có)','Related link (optional)')}
              <span class="report-control">${icon('link')}<input name="link" type="url" maxlength="300" placeholder="${t('Nhập đường dẫn…','Enter a URL…')}"></span>
            </label>
            <label class="report-full"><span>${t('Mô tả sự việc','Describe what happened')} <em>(*)</em></span>
              <span class="report-control">${icon('pen')}<textarea name="description" required maxlength="1000" rows="3" placeholder="${t('Mô tả chi tiết hành vi vi phạm…','Describe the suspected infringement…')}" aria-describedby="report-count"></textarea><small id="report-count">0/1000</small></span>
            </label>
            <label class="report-full">${t('Minh chứng (tùy chọn)','Supporting evidence (optional)')}
              <span class="report-evidence">${icon('upload')}
                <input type="file" name="evidence" accept=".jpg,.jpeg,.png,.pdf" aria-describedby="report-file-help">
                <span><span id="report-filename">${t('Kéo thả tệp vào đây hoặc <strong>chọn tệp</strong>','Drop a file here or <strong>choose a file</strong>')}</span>
                <small id="report-file-help">${t('Hỗ trợ JPG, PNG, PDF (tối đa 10 MB)','JPG, PNG, PDF (up to 10 MB)')}</small></span>
              </span>
            </label>
          </div>
        </fieldset>
        <fieldset>
          <legend><b>2</b>${t('Thông tin người gửi','Your details')}</legend>
          <div class="report-grid" id="report-contact">
            <label>${t('Họ và tên','Full name')}<span class="report-control">${icon('user')}<input name="name" maxlength="100" autocomplete="name" placeholder="${t('Nhập họ tên','Your name')}"></span></label>
            <label>${t('Email liên hệ','Contact email')}<span class="report-control">${icon('mail')}<input type="email" name="email" maxlength="254" autocomplete="email" placeholder="${t('Nhập email','Your email')}"></span></label>
            <label class="report-optional"><input type="checkbox" name="omit" aria-describedby="report-note">${t('Ẩn thông tin','Omit details')}</label>
          </div>
        </fieldset>
        <div class="report-actions">
          <button type="reset">${icon('reset')}${t('Đặt lại','Reset')}</button>
          <button type="submit">${icon('send')}${t('Soạn email phản ánh','Prepare report email')}</button>
        </div>
        <p id="report-status" role="status"></p>
        <div class="report-draft" hidden><label>${t('Nội dung email','Email draft')}
          <textarea readonly rows="7"></textarea></label><a class="tool-link" data-email-draft>${t('Mở ứng dụng email','Open email app')}</a>
        </div>
        <p id="report-note">${t('<strong>Lưu ý</strong> Khi ẩn thông tin, tên và email sẽ được bỏ khỏi nội dung thư. Người nhận vẫn thấy địa chỉ gửi.','<strong>Note</strong> Omitting details removes your name and email from the message body. The sending address remains visible.')}</p>
      </form>` +
    '</section><section class="feedback-faq" aria-labelledby="hoi-dap"><h2 id="hoi-dap">' +
    t('Câu hỏi thường gặp', 'Frequently asked questions') + '</h2>' +
    reportFaq.map(({question, answer}) => '<details><summary>' + t(...question) + '</summary><p>' +
      t(...answer) + '</p></details>').join('') +
    '</section><section class="feedback-map" aria-labelledby="map-title"><h2 id="map-title">' +
    t('Cục Xuất bản và Thư viện', 'Authority of Publication and Library') + '</h2><p>' +
    t('Số 10 phố Đường Thành, Hoàn Kiếm, Hà Nội', '10 Đường Thành Street, Hoàn Kiếm, Hanoi') +
    ' · <a href="tel:+842438285697">024 3828 5697</a></p><iframe loading="lazy" title="' +
    t('Bản đồ số 10 phố Đường Thành, Hà Nội', 'Map of 10 Đường Thành Street, Hanoi') +
    '" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen src="https://maps.google.com/maps?q=' +
    mapAddress + '&amp;output=embed"></iframe><p><a class="tool-link" href="https://www.google.com/maps/search/?api=1&amp;query=' +
    mapAddress + '" target="_blank" rel="noopener noreferrer">' + t('Mở trong Google Maps', 'Open in Google Maps') + '</a></p></section></div>';
}

function wireReport() {
  const form = document.querySelector('#report-form');
  if (!form) return;
  const {description, evidence, omit, name, email: contactEmail} = form.elements;
  const count = document.querySelector('#report-count');
  const status = document.querySelector('#report-status');
  const draft = form.querySelector('.report-draft');
  const draftText = draft.querySelector('textarea');
  const link = draft.querySelector('[data-email-draft]');
  const resetDraft = () => {
    draft.hidden = true;
    draftText.value = '';
    link.removeAttribute('href');
    status.textContent = '';
  };
  const fileLabel = form.querySelector('#report-filename');
  const filePrompt = fileLabel.innerHTML;
  const updateInputs = () => {
    if (evidence.files.length) fileLabel.textContent = evidence.files[0].name;
    else fileLabel.innerHTML = filePrompt;
    count.textContent = description.value.length + '/1000';
    name.disabled = contactEmail.disabled = omit.checked;
  };
  form.addEventListener('input', () => {
    resetDraft();
    updateInputs();
    description.setCustomValidity(description.value && !description.value.trim() ? t('Hãy mô tả sự việc.', 'Describe what happened.') : '');
    const file = evidence.files[0];
    evidence.setCustomValidity(file && (file.size > 10 * 1024 * 1024 || !/\.(jpe?g|png|pdf)$/i.test(file.name))
      ? t('Chọn tệp JPG, PNG hoặc PDF không quá 10 MB.', 'Choose a JPG, PNG or PDF file of up to 10 MB.') : '');
  });
  form.addEventListener('reset', () => {
    resetDraft();
    evidence.setCustomValidity('');
    description.setCustomValidity('');
    requestAnimationFrame(updateInputs);
  });
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const values = new FormData(form);
    const fields = [['Loại nội dung', 'type'], ['Đường dẫn', 'link'], ['Mô tả', 'description'], ['Họ tên', 'name'], ['Email liên hệ', 'email']];
    const body = fields.filter(([, key]) => values.get(key)?.trim())
      .map(([label, key]) => label + ': ' + values.get(key).trim()).join('\r\n');
    draftText.value = body;
    link.href = 'mailto:' + encodeURIComponent(email) + '?subject=' + encodeURIComponent('Phản ánh bản quyền') +
      '&body=' + encodeURIComponent(body);
    draft.hidden = false;
    status.textContent = evidence.files.length
      ? t('Bản nháp đã sẵn sàng. Hãy đính kèm minh chứng khi mở email.', 'Draft ready. Attach your evidence after opening your email app.')
      : t('Bản nháp đã sẵn sàng để bạn kiểm tra trước khi gửi.', 'Your draft is ready to review before sending.');
    draftText.focus();
  });
}

// Only a public Worker URL belongs here. The Gemini key stays on the server.
const copyrightWorkerUrl = 'https://xuat-ban-copyright-assistant.xuatbanbanquyenso2026.workers.dev/api/copyright';
const copyrightAssistantEndpoint = location.origin === 'http://127.0.0.1:8789'
  ? '/api/copyright' : ['https://tiendung2105.github.io', 'https://xuatbanbanquyenso.vercel.app'].includes(location.origin) ? copyrightWorkerUrl : '';

// Editorial answers link to the article they summarize, separately from official FAQ sources.
const articleTopics = [
  ['drm', ['drm', 'quản lý quyền kỹ thuật số', 'digital rights management']],
  ['watermark', ['watermark', 'thủy vân', 'dấu chìm', 'hình mờ', 'truy vết']],
  ['blockchain', ['blockchain', 'chuỗi khối'],
    'Blockchain có thể ghi lại thời điểm đăng ký thông tin và lịch sử giao dịch quyền. Bản ghi này hỗ trợ đối chiếu nguồn gốc, nhưng tự nó không ngăn được việc sao chép tệp.'],
  ['bia-sach-ai', ['bìa sách do ai', 'bìa sách bằng ai', 'bìa sách', 'bìa ai', 'ai làm bìa', 'ai tạo bìa', 'book cover'],
    'Khi dùng AI tạo bìa, hãy kiểm tra điều khoản sử dụng thương mại của công cụ, rà soát hình ảnh có thể trùng với tác phẩm khác và lưu bản nháp cùng các bước chỉnh sửa.'],
  ['giong-doc-ai', ['sách nói', 'giọng đọc', 'giọng nói', 'giọng ai', 'sách nói ai', 'ai đọc sách', 'sách nói dùng ai', 'ai voice'],
    'Với sách nói dùng giọng nhân tạo, cần xem riêng quyền khai thác tác phẩm gốc, điều khoản sử dụng giọng đọc của công cụ AI và quyền đối với bản ghi âm.'],
  ['du-lieu-ai', ['huấn luyện', 'dữ liệu ai', 'training data', 'đào tạo ai'],
    'Bài viết phân biệt việc mua sách để đọc với việc dùng nội dung sách làm dữ liệu huấn luyện AI. Những điểm cần kiểm tra gồm nguồn dữ liệu, mục đích sử dụng và việc chủ thể quyền có bảo lưu quyền sử dụng hay không.'],
  ['ai-viet-sach', ['ai viết', 'ai sáng tác', 'sách do ai viết', 'viết bằng ai', 'viết sách bằng ai', 'tác giả ai', 'chatgpt', 'ai là tác giả'],
    'Khi AI hỗ trợ viết sách, cần xác định phần sáng tạo trực tiếp của con người. Chỉ nhập câu lệnh chưa cho thấy người dùng đã sáng tạo phần nào. Bản thảo và lịch sử biên tập giúp làm rõ đóng góp đó.'],
  ['vilib', ['vilib', 'mượn sách điện tử', 'thư viện số việt nam'],
    'Theo mô hình ViLIB được giới thiệu trong bài, tác giả giữ bản quyền và được hưởng 25% từ mỗi lượt mượn sách có phí.'],
  ['tac-pham-mien-phi', ['miễn phí', 'ghi nguồn', 'trích dẫn', 'đăng lại', 'xin phép', 'free online'],
    'Đọc miễn phí và được phép đăng lại là hai việc khác nhau. Ghi nguồn không tự thay thế việc xin phép. Hãy xem giấy phép, phạm vi sử dụng và ngoại lệ có thể áp dụng.'],
  ['luat-su-giai-dap', ['nhóm kín', 'scan sách', 'chia sẻ ebook', 'chia sẻ pdf', 'chia sẻ sách', 'photo sách', 'phi thương mại'],
    'Theo luật sư trong bài, chia sẻ toàn bộ sách trong nhóm kín hoặc không thu tiền chưa đủ để kết luận việc chia sẻ được phép. Cần xem phạm vi cấp phép và ngoại lệ áp dụng.'],
  ['luat-su-giai-dap', ['bị đăng', 'bị sao chép', 'gỡ sách', 'bị phát tán', 'thu thập chứng cứ'],
    'Hãy lưu đường dẫn, ảnh chụp, thời điểm phát hiện, thông tin tài khoản đăng tải và tài liệu chứng minh quyền. Sau đó, chủ thể quyền có thể yêu cầu người đăng hoặc nền tảng gỡ nội dung.'],
  ['khung-tien-ban-quyen', ['tiền bản quyền', 'nhuận bút', 'tỷ lệ bản quyền', 'royalties'],
    'Bài viết có bảng tỷ lệ theo 14 thể loại sách và hướng dẫn cách tính riêng cho sách in và sách điện tử. Hãy đối chiếu loại sách và hình thức khai thác trước khi chọn tỷ lệ.'],
  ['phan-chia-quyen', ['phân chia', 'quyền sở hữu', 'hợp đồng', 'ai sở hữu', 'bản quyền thuộc về ai']],
  ['phat-hanh-ebook', ['phát hành sách điện tử', 'phát hành ebook', 'phát hành sách số'],
    'Bài viết hướng dẫn kiểm tra quyền phát hành bản điện tử, điều kiện của đơn vị phát hành, quy trình quản lý nội dung và nghĩa vụ lưu chiểu.'],
  ['cong-cu-tim-kiem', ['copyscape', 'google alerts', 'tìm nội dung', 'phát hiện sao chép'],
    'Bạn có thể dùng Copyscape để tìm nội dung trùng lặp và Google Alerts để theo dõi cụm từ đặc trưng. Hãy đối chiếu kết quả với bản gốc trước khi đề nghị gỡ bỏ.'],
  ['de-xuat-phat-ebook', ['phạt 20 triệu khi chia sẻ ebook', '20 triệu', 'phạt chia sẻ ebook'], 'Bài viết đề cập đến một đề xuất xử phạt. Không nên dùng con số trong tiêu đề làm mức phạt áp dụng cho một vụ việc cụ thể.'],
];

function exactFaq(query) {
  const text = normalize(query).replace(/\?$/, '');
  return copyrightFaq.find(({question}) => normalize(t(...question)).replace(/\?$/, '') === text);
}

function articleAnswer(query) {
  const clean = value => normalize(value).replace(/[^a-z0-9]+/g, ' ').trim();
  const text = ' ' + clean(query) + ' ';
  const titleMatch = Object.entries(articles).find(([, article]) => clean(article.title) === text.trim());
  let best = 0;
  let result;
  function consider(key, phrase, summary) {
    if (titleMatch && titleMatch[0] !== key) return;
    const term = clean(phrase);
    if (term.length > best && text.includes(' ' + term + ' ')) {
      best = term.length;
      result = {key, summary: summary || articles[key].excerpt};
    }
  }
  for (const [key, phrases, summary] of articleTopics) {
    for (const phrase of phrases) consider(key, phrase, summary);
  }
  if (!result && titleMatch) return {key: titleMatch[0], summary: titleMatch[1].excerpt};
  if (!result) {
    const words = new Set(text.trim().split(' ').filter(word => word.length > 1));
    const common = new Set('ban quyen xuat pham sach cua trong la gi co khong cho va ve toi the nao duoc mot ai'.split(' '));
    for (const [key, item] of Object.entries(articles)) {
      const terms = new Set(clean(item.title).split(' '));
      const hits = [...words].filter(word => !common.has(word) && terms.has(word));
      if (hits.length >= 2 && hits.length > best) {
        best = hits.length;
        result = {key, summary: item.excerpt};
      }
    }
  }
  return result;
}

function setupCopyrightAssistant() {
  const label = t('Trợ lý bản quyền', 'Copyright assistant');
  const endpoint = copyrightAssistantEndpoint;
  const prompt = endpoint ? t('Nhập câu hỏi của bạn', 'Ask a question') : t('Nhập câu hỏi về bản quyền', 'Enter a copyright question');
  let previous = '';
  document.body.insertAdjacentHTML('beforeend', '<div class="copyright-assistant"><section id="copyright-chat" class="copyright-chat" aria-labelledby="chat-title" hidden>' +
    '<header><h2 id="chat-title">' + label + '</h2><button type="button" data-close-chat aria-label="' + t('Đóng', 'Close') +
    '">×</button></header><div class="chat-log" role="log" aria-live="polite"><p class="chat-answer">' +
    (endpoint ? t('Xin chào! Bạn muốn hỏi gì hôm nay?', 'Hello! What would you like to ask today?')
      : t('Xin chào! Bạn cần tìm thông tin gì về bản quyền?', 'Hello! What would you like to know about copyright?')) +
    '</p><div class="chat-prompts">' + (isEnglish ? '' : ['DRM là gì?', 'AI viết sách, ai là tác giả?']
      .map(question => '<button type="button" data-question="article">' + question + '</button>').join('')) + [3, 4, 5].map((index) => '<button type="button" data-question="' + index + '">' +
      t(...copyrightFaq[index].question) + '</button>').join('') + '</div></div><p class="chat-note">' +
    (endpoint ? t('Chỉ để tham khảo. Gemini có thể dùng câu hỏi để cải thiện dịch vụ. Không nhập thông tin cá nhân hay bí mật.', 'General information only. Gemini may use questions to improve its services. Avoid private or personal details.')
      : t('Thông tin tham khảo, không phải tư vấn pháp lý chính thức.', 'For general information only. This is not official legal advice.')) +
    '</p><form><label for="chat-input" class="sr-only">' + prompt +
    '</label><input id="chat-input" maxlength="300" required placeholder="' + prompt +
    '"><button type="submit">' + t('Gửi', 'Send') + '</button></form></section>' +
    '<button class="assistant-toggle" type="button" aria-label="' + label +
    '" aria-expanded="false" aria-controls="copyright-chat">' + img('hero-contact', '', true) + '</button></div>');

  const panel = document.querySelector('#copyright-chat');
  const toggle = document.querySelector('.assistant-toggle');
  const input = panel.querySelector('input');
  const log = panel.querySelector('.chat-log');
  const buttons = [...panel.querySelectorAll('[data-question], button[type="submit"]')];
  const storageKey = 'xb-bqs:chat:v1:' + new URL('.', location.href).pathname;
  const prompts = log.querySelector('.chat-prompts');
  let turns = [];
  let pending = null;

  function saveSession() {
    try {
      sessionStorage.setItem(storageKey, JSON.stringify({turns, previous, open: !panel.hidden}));
    } catch {
      // Storage may be blocked or full. Keep the current page usable.
    }
  }
  function show(open, focus = true) {
    panel.hidden = !open;
    toggle.setAttribute('aria-expanded', String(open));
    if (open) log.scrollTop = log.scrollHeight;
    if (focus) {
      (open ? input : toggle).focus();
      saveSession();
    }
  }
  function addLine(text, className = 'chat-answer') {
    const line = document.createElement('p');
    line.className = className;
    line.textContent = text;
    log.append(line);
    return line;
  }
  function faqAnswer(entry, question) {
    const match = articleAnswer(question);
    if (match && !exactFaq(question)) {
      return {text: t('Theo bài viết trên trang: ', 'From our Vietnamese articles: ') + match.summary,
        url: localizedUrl(articlePage(match.key)), label: articles[match.key].title, breakLine: true};
    }
    const prefix = t('Từ mục hỏi đáp: ', 'From the FAQ: ');
    if (entry) return {text: prefix + t(...entry.answer), url: entry.source, label: t('Xem nguồn', 'View source')};
    return {text: prefix + t('Tôi chưa có câu trả lời phù hợp. Bạn có thể chọn một câu hỏi gợi ý hoặc xem trang',
      'I could not find a matching answer. Try a suggested question or visit'),
      url: localizedUrl('phan-anh-hoi-dap.html#hoi-dap'), label: t('Câu hỏi thường gặp', 'Frequently asked questions')};
  }
  function renderReply(turn) {
    if (turn.note) addLine(turn.note);
    if (turn.result) return displayAnswer(turn.result);
    if (!turn.reply) return false;
    const {text, url, label, breakLine} = turn.reply;
    const line = addLine(text);
    if (url && /^(https:\/\/|(?:chuyen-muc|phan-anh-hoi-dap)\.html[?#])/.test(url)) {
      const link = document.createElement('a');
      link.className = 'tool-link';
      link.href = url;
      link.textContent = label;
      if (url.startsWith('https://')) {
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
      }
      line.append(breakLine ? document.createElement('br') : ' ', link);
    }
    return true;
  }
  function restoreSession() {
    try {
      const saved = JSON.parse(sessionStorage.getItem(storageKey));
      if (!Array.isArray(saved?.turns)) return;
      while (prompts.nextSibling) prompts.nextSibling.remove();
      turns = saved.turns;
      previous = typeof saved.previous === 'string' ? saved.previous : '';
      for (const turn of turns) {
        addLine(turn.question, 'chat-question');
        renderReply(turn);
      }
      show(saved.open === true, false);
    } catch {
      // A disabled storage API or corrupt record must not break the chat.
    }
  }
  function sourceLink(source) {
    const link = document.createElement('a');
    link.href = source.url;
    if (link.origin !== location.origin) {
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
    }
    return link;
  }
  function displayAnswer(result) {
    if (typeof result.generalAnswer === 'string' && result.generalAnswer.trim()) {
      const answer = document.createElement('div');
      answer.className = 'chat-answer chat-ai-answer';
      const paragraph = document.createElement('p');
      paragraph.textContent = result.generalAnswer.trim();
      answer.append(paragraph);
      log.append(answer);
      return true;
    }
    const sources = new Map(result.sources.filter(({url}) => typeof url === 'string' && (url.startsWith('https://') || url.startsWith('http://127.0.0.1:8789/')))
      .map((source) => [source.id, source]));
    if (!sources.size) return false;
    const answer = document.createElement('div');
    answer.className = 'chat-answer chat-ai-answer';
    for (const passage of result.passages) {
      const paragraph = document.createElement('p');
      for (const part of passage) {
        if (typeof part.text !== 'string') continue;
        paragraph.append(part.text);
        const source = sources.get(part.ref);
        if (!source) continue;
        const link = sourceLink(source);
        link.className = 'tool-link chat-citation';
        link.textContent = '[' + source.id + ']';
        link.title = source.title;
        link.setAttribute('aria-label', t('Nguồn ', 'Source ') + source.id + ' · ' + source.title);
        paragraph.append(' ', link);
      }
      answer.append(paragraph);
    }
    if (!answer.querySelector('a') || !answer.textContent.trim()) return false;
    const list = document.createElement('ol');
    list.className = 'chat-sources';
    for (const source of sources.values()) {
      const item = document.createElement('li');
      const link = sourceLink(source);
      link.className = 'tool-link';
      link.textContent = source.title;
      item.append(link);
      list.append(item);
    }
    answer.append(list);
    log.append(answer);
    return true;
  }
  async function answer(question, entry) {
    if (pending) return;
    const turn = {question};
    turns.push(turn);
    addLine(question, 'chat-question');
    const greeting = normalize(question).replace(/[^a-z0-9]+/g, ' ').trim();
    if (/^(hello|hi|hey|alo|xin chao|chao)( (ban|bot|chatbot|gemini|ad|tro ly))?( nhe)?$/.test(greeting)) {
      previous = '';
      const text = endpoint
        ? t('Chào bạn! Mình có thể trả lời câu hỏi kiến thức chung hoặc giúp bạn tra cứu các bài viết về bản quyền. Bạn muốn hỏi gì?', 'Hi! I can answer general questions or help you find copyright articles. What would you like to know?')
        : t('Chào bạn! Mình có thể giúp bạn tra cứu các bài viết về bản quyền.', 'Hello! I can help you find copyright articles.');
      turn.reply = {text};
      renderReply(turn);
      saveSession();
      log.scrollTop = log.scrollHeight;
      return;
    }
    if (!endpoint || exactFaq(question) || /[\w.+-]+@[\w.-]+\.\w+|(?:\d[ .-]?){9,}/.test(question)) {
      previous = '';
      turn.reply = faqAnswer(entry, question);
      renderReply(turn);
      saveSession();
      log.scrollTop = log.scrollHeight;
      return;
    }

    const status = addLine(t('Đang tìm câu trả lời…', 'Finding an answer…'));
    log.scrollTop = log.scrollHeight;
    const controller = new AbortController();
    pending = controller;
    const timeout = setTimeout(() => controller.abort(), 30000);
    buttons.forEach(button => { button.disabled = true; });
    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({question, previous, language: t('vi', 'en')}),
        signal: controller.signal,
      });
      if (response.status === 429) {
        turn.note = t('Đã đến giới hạn tra cứu. Hãy thử lại sau một phút.', 'Search limit reached. Try again in a minute.');
      } else if (!response.ok) {
        throw new Error('Assistant unavailable');
      } else {
        const result = await response.json();
        if (pending !== controller) return;
        if (displayAnswer(result)) {
          turn.result = result;
          previous = question;
        } else {
          turn.note = t('Chưa đủ dữ liệu để trả lời bằng Gemini.', 'Insufficient information for Gemini to answer.');
        }
      }
    } catch {
      turn.note = t('Hiện chưa thể kết nối trợ lý AI.', 'The AI assistant is currently unavailable.');
    } finally {
      clearTimeout(timeout);
      if (pending === controller) {
        pending = null;
        status.remove();
        if (!turn.result) {
          previous = '';
          if (entry || articleAnswer(question)) turn.reply = faqAnswer(entry, question);
          renderReply(turn);
        }
        buttons.forEach(button => { button.disabled = false; });
        log.scrollTop = log.scrollHeight;
        saveSession();
      }
    }
  }
  restoreSession();
  window.addEventListener('pagehide', () => {
    if (!pending) return;
    pending.abort();
    pending = null;
    turns[turns.length - 1].note = t('Đã chuyển trang khi đang trả lời. Bạn có thể gửi lại câu hỏi.',
      'The page changed before the answer arrived. You can ask again.');
    buttons.forEach(button => { button.disabled = false; });
    saveSession();
  });
  window.addEventListener('pageshow', event => {
    if (event.persisted) restoreSession();
  });
  toggle.addEventListener('click', () => show(panel.hidden));
  panel.querySelector('[data-close-chat]').addEventListener('click', () => show(false));
  panel.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') show(false);
  });
  panel.querySelectorAll('[data-question]').forEach((button) => button.addEventListener('click', () =>
    answer(button.textContent, copyrightFaq[Number(button.dataset.question)])));
  panel.querySelector('form').addEventListener('submit', (event) => {
    event.preventDefault();
    const query = input.value.trim();
    if (!query || pending) return;
    const text = normalize(query);
    const exact = exactFaq(query);
    const matches = copyrightFaq.map((entry) => ({
      entry,
      score: Math.max(0, ...entry.keywords.filter((word) => text.includes(normalize(word))).map((word) => word.length)),
    })).sort((a, b) => b.score - a.score);
    answer(query, exact || (matches[0].score ? matches[0].entry : null));
    input.value = '';
  });
}
