function legalLibrary() {
  return '<section class="lookup" id="thu-vien" aria-labelledby="lookup-title"><h2 id="lookup-title">' +
    t('Thư viện văn bản pháp luật', 'Legal document library') + '</h2><div class="lookup-body">' +
    '<form class="search-form search-lookup" id="legal-search" role="search"><label class="sr-only" for="legal-query">' +
    t('Tra cứu văn bản pháp luật', 'Search legal documents') + '</label><div class="search-input">' + icon('search') +
    '<input type="search" id="legal-query" placeholder="' + t('Nhập tên văn bản, số hiệu, từ khóa…', 'Enter a title, reference number or keyword…') +
    '"></div><button type="submit">' + t('Tìm kiếm', 'Search') + '</button></form></div><div class="lookup-links">' +
    legalGroups.map(({id, icon, label}) => '<button type="button" data-legal-group="' + id +
      '" aria-pressed="false" aria-controls="legal-results">' + img(icon) + '<span>' + t(...label) + '</span></button>').join('') +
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
  return '<figure class="book-quote daily-quote"><div class="daily-quote-copy"><h2>' +
    t('Câu nói mỗi ngày', 'Quote of the day') + '</h2>' + passage +
    '</div><figcaption><strong>' + author + '</strong> · ' + t(roleVi, roleEn) +
    (isParaphrase ? ' · ' + t('Diễn giải', 'Paraphrase') : '') +
    ' · <a href="' + sourceUrl + '" target="_blank" rel="noopener noreferrer">' + sourceName + '</a></figcaption></figure>';
}

function feedbackPageContent() {
  const topics = [['Sách và xuất bản phẩm điện tử', 'Books and digital publications'], ['Bài viết và tài liệu', 'Articles and documents'],
    ['Hình ảnh và thiết kế', 'Images and design'], ['Âm thanh và video', 'Audio and video'], ['Khác', 'Other']];
  const mapAddress = encodeURIComponent('10 Đường Thành, Hoàn Kiếm, Hà Nội');
  return '<div class="shell feedback-page"><section class="feedback-intro"><h1>' + t('Phản ánh & Hỏi đáp', 'Reports & FAQs') +
    '</h1><p>' + t('Chung tay bảo vệ bản quyền nội dung số', 'Help protect copyright online') +
    '</p><nav aria-label="' + t('Trong trang', 'On this page') + '"><a href="#gui-phan-anh">' + t('Gửi phản ánh', 'Report an issue') +
    '</a><a href="#hoi-dap">' + t('Câu hỏi thường gặp', 'Frequently asked questions') + '</a></nav></section>' +
    '<section class="report-panel" aria-labelledby="gui-phan-anh"><h2 id="gui-phan-anh">' + t('Gửi phản ánh', 'Report an issue') +
    '</h2><p>' + t('Mô tả hành vi có dấu hiệu xâm phạm bản quyền để soạn email phản ánh.', 'Describe the suspected copyright infringement to prepare a report by email.') + '</p>' +
    '<form id="report-form"><fieldset><legend>' + t('Thông tin phản ánh', 'Report details') + '</legend><div class="report-grid">' +
    '<label>' + t('Loại nội dung (bắt buộc)', 'Content type (required)') + '<select name="type" required><option value="">' +
    t('Chọn loại nội dung', 'Choose a content type') + '</option>' + topics.map((topic) =>
      '<option value="' + topic[0] + '">' + t(...topic) + '</option>').join('') + '</select></label>' +
    '<label>' + t('Đường dẫn liên quan', 'Related link') + '<input name="link" type="url" maxlength="300" placeholder="https://…"></label>' +
    '<label class="report-full">' + t('Mô tả sự việc (bắt buộc)', 'Describe what happened (required)') +
    '<textarea name="description" required maxlength="1000" rows="5" aria-describedby="report-count"></textarea><small id="report-count">0/1000</small></label>' +
    '<label class="report-evidence report-full">' + t('Minh chứng (tùy chọn)', 'Supporting evidence (optional)') +
    '<input type="file" name="evidence" accept=".jpg,.jpeg,.png,.pdf" aria-describedby="report-file-help"><small id="report-file-help">' +
    t('JPG, PNG hoặc PDF (tối đa 10 MB). Đính kèm tệp trong ứng dụng email khi gửi.', 'JPG, PNG or PDF (up to 10 MB). Attach the file in your email app before sending.') +
    '</small></label></div></fieldset><fieldset><legend>' + t('Thông tin người gửi', 'Your details') + '</legend><div class="report-grid" id="report-contact">' +
    '<label>' + t('Họ và tên', 'Full name') + '<input name="name" maxlength="100" autocomplete="name"></label><label>' +
    t('Email liên hệ', 'Contact email') + '<input type="email" name="email" maxlength="254" autocomplete="email"></label></div>' +
    '<label class="report-optional"><input type="checkbox" name="omit"> ' + t('Không đưa tên và email liên hệ vào nội dung', 'Omit my name and contact email from the message') + '</label></fieldset>' +
    '<div class="report-actions"><button type="reset">' + t('Đặt lại', 'Reset') + '</button><button type="submit">' + t('Soạn email phản ánh', 'Prepare report email') +
    '</button></div><p id="report-status" role="status"></p><div class="report-draft" hidden><label>' + t('Nội dung email', 'Email draft') +
    '<textarea readonly rows="7"></textarea></label><a class="tool-link" data-email-draft>' + t('Mở ứng dụng email', 'Open email app') + '</a></div></form>' +
    '<p><a class="tool-link" href="' + officialFeedback + '" target="_blank" rel="noopener noreferrer">' +
    t('Mở biểu mẫu chính thức của Trung tâm Bản quyền số Việt Nam', 'Open the official Vietnam Digital Copyright Center form') +
    '</a></p></section><section class="feedback-faq" aria-labelledby="hoi-dap"><h2 id="hoi-dap">' +
    t('Câu hỏi thường gặp', 'Frequently asked questions') + '</h2>' +
    copyrightFaq.map(({question, answer, source}) => '<details><summary>' + t(...question) + '</summary><p>' +
      t(...answer) + ' ' + referenceLink(source) + '</p></details>').join('') +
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
  const updateInputs = () => {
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

function referenceLink(source) {
  return '<a class="tool-link" href="' + source + '" target="_blank" rel="noopener noreferrer">' + t('Xem nguồn', 'View source') + '</a>';
}

function setupCopyrightAssistant() {
  const label = t('Trợ lý bản quyền', 'Copyright assistant');
  const prompt = t('Nhập câu hỏi về bản quyền', 'Enter a copyright question');
  document.body.insertAdjacentHTML('beforeend', '<div class="copyright-assistant"><section id="copyright-chat" class="copyright-chat" aria-labelledby="chat-title" hidden>' +
    '<header><h2 id="chat-title">' + label + '</h2><button type="button" data-close-chat aria-label="' + t('Đóng', 'Close') +
    '">×</button></header><div class="chat-log" role="log" aria-live="polite"><p class="chat-answer">' +
    t('Xin chào! Bạn cần tìm thông tin gì về bản quyền?', 'Hello! What would you like to know about copyright?') +
    '</p><div class="chat-prompts">' + [3, 4, 5].map((index) => '<button type="button" data-question="' + index + '">' +
      t(...copyrightFaq[index].question) + '</button>').join('') + '</div></div><p class="chat-note">' +
    t('Thông tin tham khảo, không phải tư vấn pháp lý chính thức.', 'For general information only. This is not official legal advice.') +
    '</p><form><label for="chat-input" class="sr-only">' + prompt +
    '</label><input id="chat-input" maxlength="300" required placeholder="' + prompt +
    '"><button type="submit">' + t('Gửi', 'Send') + '</button></form></section>' +
    '<button class="assistant-toggle" type="button" aria-label="' + label +
    '" aria-expanded="false" aria-controls="copyright-chat">' + img('hero-contact', '', true) + '</button></div>');

  const panel = document.querySelector('#copyright-chat');
  const toggle = document.querySelector('.assistant-toggle');
  const input = panel.querySelector('input');
  const log = panel.querySelector('.chat-log');
  const show = (open) => {
    panel.hidden = !open;
    toggle.setAttribute('aria-expanded', String(open));
    (open ? input : toggle).focus();
  };
  function answer(question, entry) {
    const message = document.createElement('p');
    message.className = 'chat-question';
    message.textContent = question;
    log.append(message);
    log.insertAdjacentHTML('beforeend', '<p class="chat-answer">' + (entry
      ? t(...entry.answer) + ' ' + referenceLink(entry.source)
      : t('Tôi chưa có câu trả lời phù hợp. Bạn có thể chọn một câu hỏi gợi ý hoặc xem trang ',
          'I could not find a matching answer. Try a suggested question or visit ') + '<a class="tool-link" href="' +
        localizedUrl('phan-anh-hoi-dap.html#hoi-dap') + '">' + t('Câu hỏi thường gặp', 'Frequently asked questions') + '</a>.') + '</p>');
    log.scrollTop = log.scrollHeight;
  }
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
    if (!query) return;
    const text = normalize(query);
    const exact = copyrightFaq.find(({question}) => normalize(t(...question)).replace(/\?$/, '') === text.replace(/\?$/, ''));
    const matches = copyrightFaq.map((entry) => ({
      entry,
      score: Math.max(0, ...entry.keywords.filter((word) => text.includes(normalize(word))).map((word) => word.length)),
    })).sort((a, b) => b.score - a.score);
    answer(query, exact || (matches[0].score ? matches[0].entry : null));
    input.value = '';
  });
}
