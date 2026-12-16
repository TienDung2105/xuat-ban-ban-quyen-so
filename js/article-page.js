const englishPublishingStory = {
  intro: [
    'On 24 August 2026, 472 of the 475 National Assembly deputies who took part in the vote supported the amendments to the Publishing Law. Before the vote, Minister of Culture, Sports and Tourism Lâm Thị Phương Thanh presented the report on feedback and revisions to the draft.',
    'After more than thirteen years under the Publishing Law, the amendments address practical problems and changes in technology, publishing formats and distribution.',
  ],
  sections: [
    {
      title: 'AI and copyright in publishing',
      paragraphs: [
        'The amendments set out responsibilities for organizations and individuals that use AI in publishing. AI tools now play a role in many stages, from writing and translation to editing, design and digital production.',
        'The new provisions strengthen copyright and related rights online and clarify how the Publishing Law interacts with intellectual property legislation.',
        'The law also assigns responsibilities to intermediary services and digital platforms within its scope. These include identification, data retention and handling unlawful content when requested by competent authorities.',
        'These provisions are relevant to e-books, audiobooks and other digital publications distributed across platforms.',
      ],
    },
    {
      title: 'Digital administration and legal deposit',
      paragraphs: [
        'The law retains the principle that the State does not censor works before publication. Certain works and documents subject to closer oversight follow a separate appraisal procedure.',
        'For these categories, publishers appraise manuscripts before registering their publishing plans. The supervising body reviews the results and approves the plan. After legal deposit, the Ministry of Culture, Sports and Tourism appraises the publication before distribution, subject to the prescribed exemptions.',
        'Publishers retain their authority to decide what to publish and remain legally responsible for that decision. The law also requires publishers to submit legal deposits at least ten days before distribution. Electronic publications are submitted through the digital deposit system.',
        'Changes to administrative procedures and data systems aim to simplify publishing and the import of publications.',
      ],
    },
    {
      title: 'Developing the publishing sector',
      paragraphs: [
        'The law recognizes publishing as a cultural activity and an economic and technology sector that contributes to the cultural industries and national knowledge infrastructure.',
        'Development priorities include information systems, specialist databases, electronic publishing and AI applications, alongside policies supporting copyright, translation and reading.',
        'The amendments take effect on 1 March 2027. The rules on printing publications for export in Clause 21 of Article 1 take effect on 1 January 2029.',
      ],
    },
  ],
};

function photoCaption(text) {
  text = translate(text);
  // Separate the credit from the description even when both fit on one line.
  const parts = text.trim().replace(/\s+\./g, '.').replace(/Nguồn:\s*/g, 'Nguồn: ')
    .split(/\s+(?=\(?Nguồn:|\(Ảnh[: ])/);
  return parts.map(part => '<span class="caption-part">' + escapeHtml(part) + '</span>').join(' ');
}

function renderBlock(block) {
  if (typeof block === 'string') {
    const text = escapeHtml(block);
    return '<p>' + (block.startsWith('Phóng viên:') ? '<strong>' + text + '</strong>' : text) + '</p>';
  }
  if (block.heading) return '<h2>' + escapeHtml(block.heading) + '</h2>';
  if (block.image) {
    return '<figure><button type="button" class="open-photo" aria-haspopup="dialog">' +
      '<span class="sr-only">' + t('Phóng to ảnh', 'Enlarge image') + ' </span>' + img(block.image, block.caption) +
      '</button><figcaption>' + photoCaption(block.caption) + '</figcaption></figure>';
  }
  return '<table>' + block.table.map((row, i) => {
    const cell = i ? 'td' : 'th';
    return '<tr>' + row.map(value => '<' + cell + '>' + escapeHtml(value) + '</' + cell + '>').join('') + '</tr>';
  }).join('') + '</table>';
}

function renderArticle(item, key) {
  let blocks = item.body;
  if (isEnglish && key === 'luat-xuat-ban') {
    blocks = [...englishPublishingStory.intro, {image: item.asset, caption: 'Minister Lâm Thị Phương Thanh addresses the National Assembly.'},
      ...englishPublishingStory.sections.flatMap(section => [{heading: section.title}, ...section.paragraphs])];
  }
  const videos = [];
  const references = (item.refs || []).map(url => {
    const source = new URL(url);
    const isVideo = source.origin === 'https://www.facebook.com' && source.pathname === '/watch/' &&
      /^\d+$/.test(source.searchParams.get('v'));
    if (isVideo) {
      const params = new URLSearchParams({href: url, show_text: 'false', autoplay: 'false', width: '720'});
      videos.push('<iframe class="article-video" title="' + escapeHtml('Video – ' + item.title) +
        '" src="https://www.facebook.com/plugins/video.php?' + escapeHtml(params.toString()) +
        '" allow="fullscreen; picture-in-picture; encrypted-media" allowfullscreen></iframe>');
    }
    return '<a href="' + escapeHtml(url) + '" target="_blank" rel="noopener noreferrer">' +
      (isVideo ? t('Xem video trên Facebook', 'Watch on Facebook') : source.hostname) + '</a>';
  });
  return '<header><h1>' + escapeHtml(item.title) + '</h1><div class="editorial-meta"><a href="' +
    categoryPage(item.section) + '">' + sectionNames[item.section] + '</a>' + credit(item) + '</div></header>' +
    '<div class="editorial-copy"><p class="editorial-lead">' + escapeHtml(item.excerpt) + '</p>' +
    blocks.map(renderBlock).join('') + videos.join('') +
    (references.length ? '<p class="editorial-source">' + references.join(' · ') + '</p>' : '') + '</div>' +
    '<section class="editorial-keywords"><h2>' + t('Từ khóa', 'Keywords') + '</h2><ul>' +
    item.tags.map(tag => '<li><a href="' + searchPage('#' + tag) + '">#' + escapeHtml(tag) + '</a></li>').join('') + '</ul></section>';
}

function setupArticleShare(comments) {
  const header = comments.closest('article').querySelector('header');
  const title = header.querySelector('h1').textContent.trim();
  const base = /^(localhost|127\.0\.0\.1|\[::1\])$/.test(location.hostname) || location.protocol === 'file:'
    ? 'https://tiendung2105.github.io/xuat-ban-ban-quyen-so/' : location.href;
  const url = new URL(localizedUrl(articlePage(comments.dataset.articleComments)), base).href;
  const link = encodeURIComponent(url);
  const subject = encodeURIComponent(title);
  const row = document.createElement('div');
  row.className = 'article-share';
  row.setAttribute('role', 'group');
  row.setAttribute('aria-label', t('Chia sẻ bài viết', 'Share article'));
  const status = document.createElement('span');
  status.setAttribute('role', 'status');

  function control(key, label, action) {
    const button = document.createElement(typeof action === 'string' ? 'a' : 'button');
    button.title = label;
    button.setAttribute('aria-label', label);
    button.innerHTML = icon(key);
    if (typeof action === 'string') {
      button.href = action;
      if (action.startsWith('https:')) {
        button.target = '_blank';
        button.rel = 'noopener noreferrer';
      }
    } else {
      button.type = 'button';
      button.addEventListener('click', action);
    }
    row.append(button);
  }

  let timer;
  function notice(message) {
    clearTimeout(timer);
    status.textContent = message;
    timer = setTimeout(() => { status.textContent = ''; }, 3500);
  }
  async function copyLink() {
    try {
      await navigator.clipboard.writeText(url);
      notice(t('Đã sao chép liên kết', 'Link copied'));
    } catch {
      window.prompt(t('Sao chép liên kết bài viết', 'Copy article link'), url);
    }
  }
  control('facebook', t('Chia sẻ lên Facebook', 'Share on Facebook'), 'https://www.facebook.com/sharer/sharer.php?u=' + link);
  control('telegram', t('Chia sẻ qua Telegram', 'Share via Telegram'), 'https://t.me/share/url?url=' + link + '&text=' + subject);
  control('mail', t('Gửi qua email', 'Send by email'), 'mailto:?subject=' + subject + '&body=' + link);
  control('link', t('Sao chép liên kết', 'Copy link'), copyLink);
  if (navigator.share) {
    control('share', t('Chia sẻ qua ứng dụng khác', 'Share via other apps'), async () => {
      try {
        await navigator.share({title, url});
      } catch (error) {
        if (error.name !== 'AbortError') notice(t('Hãy dùng nút sao chép liên kết.', 'Use the copy link button.'));
      }
    });
  }
  control('comment', t('Viết ý kiến', 'Write a comment'), () => {
    comments.scrollIntoView({block: 'center'});
    comments.querySelector('textarea').focus({preventScroll: true});
  });
  row.append(status);
  header.append(row);
}

function setupPhotoViewer(article) {
  const photos = [...article.querySelectorAll('.open-photo')];
  if (!photos.length) return;
  const viewer = document.createElement('dialog');
  viewer.className = 'photo-viewer';
  viewer.setAttribute('aria-label', t('Ảnh trong bài viết', 'Article photos'));
  viewer.innerHTML = `
    <div class="photo-toolbar">
      <div class="photo-nav" ${photos.length === 1 ? 'hidden' : ''}>
        <button type="button" aria-label="${t('Ảnh trước', 'Previous photo')}">‹</button>
        <span></span>
        <button type="button" aria-label="${t('Ảnh sau', 'Next photo')}">›</button>
      </div>
      <button type="button" class="photo-close" autofocus aria-label="${t('Đóng', 'Close')}">×</button>
    </div>
    <div class="photo-stage"><button type="button"><img alt=""></button></div>
    <p aria-live="polite"></p>`;
  document.body.append(viewer);
  const stage = viewer.querySelector('.photo-stage');
  const zoom = stage.querySelector('button');
  const image = zoom.querySelector('img');
  const caption = viewer.querySelector('p');
  const [prev, next] = viewer.querySelectorAll('.photo-nav button');
  let current = 0;

  function setZoom(enlarged, x = .5, y = .5) {
    zoom.classList.toggle('enlarged', enlarged);
    zoom.setAttribute('aria-label', enlarged ? t('Thu nhỏ', 'Zoom out') : t('Phóng to', 'Zoom in'));
    stage.scrollLeft = zoom.offsetWidth * x - stage.clientWidth / 2;
    stage.scrollTop = zoom.offsetHeight * y - stage.clientHeight / 2;
  }
  function show(index) {
    current = (index + photos.length) % photos.length;
    const source = photos[current].querySelector('img');
    image.onload = () => {
      zoom.style.setProperty('--ratio', image.naturalWidth / image.naturalHeight);
      setZoom(false);
    };
    image.alt = source.alt;
    image.src = source.src;
    caption.replaceChildren(...photos[current].nextElementSibling.cloneNode(true).childNodes);
    caption.scrollTop = 0;
    viewer.querySelector('.photo-nav span').textContent = (current + 1) + ' / ' + photos.length;
  }
  photos.forEach((button, index) => button.addEventListener('click', () => {
    viewer.showModal();
    show(index);
  }));
  zoom.onclick = event => {
    const rect = image.getBoundingClientRect();
    const enlarged = !zoom.classList.contains('enlarged');
    if (!event.detail) return setZoom(enlarged);
    setZoom(enlarged, (event.clientX - rect.left) / rect.width, (event.clientY - rect.top) / rect.height);
  };
  prev.onclick = () => show(current - 1);
  next.onclick = () => show(current + 1);
  viewer.onkeydown = event => {
    if (photos.length === 1 || zoom.classList.contains('enlarged')) return;
    if (event.key === 'ArrowLeft') prev.click();
    if (event.key === 'ArrowRight') next.click();
  };
  viewer.querySelector('.photo-close').onclick = () => viewer.close();
  viewer.onclick = event => {
    if (event.target === stage || event.target === viewer) viewer.close();
  };
}

function renderArticleComments(key, showExample) {
  const exampleNote = showExample ? t('Bình luận của Phương Nguyễn là dữ liệu mẫu. ', 'Phương Nguyễn’s comment is an example. ') : '';
  return '<section class="editorial-comments" data-article-comments="' + escapeHtml(key) + '"' +
    (showExample ? ' data-comment-example' : '') + ' aria-labelledby="editorial-comments-title"><h2 id="editorial-comments-title">' +
    t('Ý kiến', 'Comments') + '</h2>' + commentForm() +
    '<p class="comment-local-note">' + exampleNote + t('Tương tác được lưu trên trình duyệt này.', 'Your interactions are saved in this browser.') +
    '</p><p class="sr-only" role="status" data-comment-status></p><ul class="comment-list" data-comment-list></ul></section>';
}

function commentForm(replyId = '') {
  const label = replyId ? t('Viết câu trả lời', 'Write a reply') : t('Chia sẻ ý kiến của bạn...', 'Share your thoughts…');
  return '<form class="comment-form" data-comment-form data-reply-to="' + replyId + '"><label><span class="sr-only">' +
    label + '</span><textarea required rows="1" maxlength="1000" placeholder="' + label + '"></textarea></label>' +
    '<button type="submit">' + t('Gửi', 'Post') + '</button></form>';
}

function setupArticleComments(container) {
  if (!container) return;
  const storageKey = 'publication-comments:' + container.dataset.articleComments;
  const list = container.querySelector('[data-comment-list]');
  const status = container.querySelector('[data-comment-status]');
  const showExample = container.hasAttribute('data-comment-example');
  const examples = Array.from({length: showExample ? 6 : 0}, (_, index) => ({
    id: index ? 'example-' + index : 'example', liked: false, replies: [],
  }));
  const isSample = id => examples.some(sample => sample.id === id);
  let comments = [...examples];
  let storageAvailable = true;
  try {
    const stored = JSON.parse(localStorage.getItem(storageKey) || 'null');
    if (Array.isArray(stored)) {
      comments = stored.filter((comment) => comment && typeof comment.id === 'string' &&
        Array.isArray(comment.replies) && (isSample(comment.id) ||
        typeof comment.message === 'string' && Number.isFinite(Date.parse(comment.created))));
      // Keep existing reactions when upgrading from the single sample comment.
      comments.push(...examples.filter(sample => !comments.some(comment => comment.id === sample.id)));
    }
  } catch {
    storageAvailable = false;
  }
  const save = () => {
    try {
      localStorage.setItem(storageKey, JSON.stringify(comments));
    } catch {
      storageAvailable = false;
    }
    if (!storageAvailable) {
      container.querySelector('.comment-local-note').textContent =
        t('Ý kiến chỉ lưu trong lần mở trang này.', 'Comments are kept for this visit only.');
    }
  };
  const timestamp = new Intl.DateTimeFormat(t('vi-VN', 'en-GB'), {dateStyle: 'short', timeStyle: 'short'});
  function render() {
    list.innerHTML = comments.map(({id, message, created, liked, flagged, replies}) => {
      const key = escapeHtml(id);
      const isExample = isSample(id);
      const author = isExample ? 'Phương Nguyễn' : t('Bạn', 'You');
      const text = isExample
        ? t('Đúng là vấn đề nhức nhối trong ngành mà không thể giải quyết một sớm một chiều', 'This is a pressing issue for the sector and one that cannot be solved overnight.')
        : message;
      const likeCount = (isExample ? 28 : 0) + Number(Boolean(liked));
      return '<li class="editorial-comment" data-comment-id="' + key +
        '"><span class="comment-avatar" aria-hidden="true"></span><div><strong>' + author + '</strong>' +
        (isExample ? '<span class="comment-time">' + t('10 phút trước', '10 minutes ago') + '</span>' :
          '<time class="comment-time" datetime="' + escapeHtml(created) + '">' + timestamp.format(new Date(created)) + '</time>') +
        '<p>' + escapeHtml(text) + '</p><div class="comment-actions">' +
        '<div class="comment-reactions"><button type="button" data-comment-action="like" aria-pressed="' + Boolean(liked) + '">' +
        icon('thumbsUp') + t('Thích', 'Like') + '</button><span class="comment-like-count">' + icon('thumbsUp') +
        '<span class="sr-only">' + t('Lượt thích: ', 'Likes: ') + '</span><span data-like-count>' + likeCount + '</span></span></div>' +
        '<button type="button" data-comment-action="reply" aria-expanded="false">' + t('Trả lời', 'Reply') +
        '</button><button type="button" data-comment-action="flag" aria-pressed="' + Boolean(flagged) + '" aria-label="' +
        t('Đánh dấu bình luận trên trình duyệt này', 'Flag comment in this browser') + '">' + icon('flag') + '</button>' +
        '</div><div data-comment-reply hidden>' + commentForm(key) + '</div>' +
        ((replies || []).length ? '<ul class="comment-replies">' + replies.map((reply) => '<li><strong>' +
          t('Bạn', 'You') + '</strong><p>' + escapeHtml(reply) + '</p></li>').join('') + '</ul>' : '') + '</div></li>';
    }).join('');
  }
  container.addEventListener('submit', (event) => {
    const form = event.target.closest('[data-comment-form]');
    if (!form) return;
    event.preventDefault();
    const input = form.querySelector('textarea');
    const message = input.value.trim();
    if (!message) return;
    const parent = comments.find(({id}) => id === form.dataset.replyTo);
    if (parent) parent.replies.push(message);
    else comments.unshift({id: Date.now().toString(36) + Math.random().toString(36).slice(2, 8),
      message, created: new Date().toISOString(), liked: false, replies: []});
    form.reset();
    save();
    render();
    status.textContent = parent ? t('Đã lưu câu trả lời.', 'Reply saved.') : t('Đã lưu ý kiến.', 'Comment saved.');
    if (parent) list.querySelectorAll('[data-comment-id]').forEach((row) => {
      if (row.dataset.commentId === parent.id) row.querySelector('[data-comment-action="reply"]').focus();
    });
  });
  list.addEventListener('click', (event) => {
    const button = event.target.closest('[data-comment-action]');
    if (!button) return;
    const row = button.closest('[data-comment-id]');
    const comment = comments.find(({id}) => id === row.dataset.commentId);
    if (button.dataset.commentAction === 'like') {
      comment.liked = !comment.liked;
      save();
      button.setAttribute('aria-pressed', String(comment.liked));
      row.querySelector('[data-like-count]').textContent = (isSample(comment.id) ? 28 : 0) + Number(comment.liked);
    } else if (button.dataset.commentAction === 'flag') {
      comment.flagged = !comment.flagged;
      save();
      button.setAttribute('aria-pressed', String(comment.flagged));
    } else {
      const reply = row.querySelector('[data-comment-reply]');
      reply.hidden = !reply.hidden;
      button.setAttribute('aria-expanded', String(!reply.hidden));
      if (!reply.hidden) reply.querySelector('textarea').focus();
    }
  });
  render();
}

function relatedArticles(key) {
  const current = articles[key];
  const keys = Object.keys(articles).filter(id => id !== key);
  keys.sort((a, b) => Number(articles[b].section === current.section) - Number(articles[a].section === current.section));
  const cards = keys.slice(0, 6).map(id => card(id));
  if (cards.length < 6) {
    cards.push('<a class="story-card story-link library-link" href="' + categoryPage('hanh-lang-phap-ly') +
      '#thu-vien"><div class="story-image">' + img('legal-publishing') + '</div><div class="story-copy"><h3>' +
      t('Tra cứu văn bản pháp luật', 'Search legal documents') + ' ' + arrow + '</h3></div></a>');
  }
  return '<section class="shell related-articles"><h2>' + t('Bạn có thể quan tâm', 'You may also like') +
    '</h2><div>' + cards.join('') + '</div></section>';
}
