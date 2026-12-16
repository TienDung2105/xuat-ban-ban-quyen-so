// SHA-256 prefixes of the exact Vietnamese text used to generate the bundled MP3s.
const narrationVersions = {
  "ban-quyen-dien-tu": "41105b5b3622",
  "manga-viet-nhat": "5bd223950c50",
  "thi-truong-sach-dien-tu": "3aaa88c4054c",
  "luat-xuat-ban": "15d53f165fe0",
  "van-hoa-sach-so": "06f8f48706fa",
  "vilib": "8ab6b76abe17",
  "hoc-lieu-so": "b333329c934b",
  "du-lieu-ai": "11d72acf9603",
  "nxb-giao-duc": "dfcb011d728f",
  "thu-nhap-tac-gia": "541302cc921f",
  "tac-pham-mien-phi": "976be7e79823",
  "bia-sach-ai": "ac31d16f6122",
  "ai-viet-sach": "ddc8172b2d97",
  "giong-doc-ai": "b953bea958c5",
  "khung-tien-ban-quyen": "53dd0524608d",
  "phat-hanh-ebook": "a0a3354178c4",
  "de-xuat-phat-ebook": "f1e56c0c8caa",
  "luat-xuat-ban-ky-nguyen-so": "0c620cd9b80e",
  "hanh-lang-xuat-ban": "49f05c63fc17",
  "phan-chia-quyen": "380c14d1be86",
  "sach-noi-lau": "2b56504f00fc",
  "sach-lau": "a653a7b906af",
  "nguoi-doc-sach-lau": "6ccc034c55d5",
  "manga-lau": "dff6705b1c13",
  "harry-potter": "3eaa9bc38034",
  "sach-dien-tu-lau": "5a7e00813fbd",
  "sach-lau-tren-san": "cede54497aa1",
  "hau-qua-vi-pham": "8db7973ff387",
  "xu-ly-43": "fccfbb8cefc4",
  "apple-ai": "de8a2d662ff3",
  "thu-doan-xam-pham": "9dab027b135a",
  "dau-hieu-phat-tan": "5aca2a4d3022",
  "bao-ve-ban-quyen": "865e9d5b11ab",
  "drm": "af97f556542f",
  "watermark": "3e9140ec116e",
  "blockchain": "dc6b0dc2e5cd",
  "nam-buoc-bao-ve": "a4cfba61dd46",
  "cong-cu-tim-kiem": "2de774d1f78c",
  "la-chan-xuat-ban": "1d7ebefb67c3",
  "cong-nghe-ban-quyen": "d04757afb37a",
  "thi-truong-ban-quyen": "81fdecd3c713",
  "la-chan-mem": "19a03d62e1b0",
  "kien-nghi-phap-luat": "fc78d50f43d5",
  "thach-thuc-xuat-ban": "216607a8c742",
  "quan-tri-chu-dong": "671520375794",
  "luat-su-giai-dap": "b7f041e3af0d",
  "suc-de-khang": "82b585fd9e86"
};

async function setupArticleAudio(article, key) {
  const parts = [article.querySelector('h1').textContent.trim()];
  const englishAudio = isEnglish;
  for (const node of article.querySelectorAll('.editorial-copy p:not(.editorial-source), .editorial-copy h2, .editorial-copy tr')) {
    parts.push(node.matches('tr') ? [...node.cells].map(cell => cell.textContent).join(', ') : node.textContent.trim());
  }

  const title = parts.length === 1 ? t('Nghe tiêu đề', 'Listen to headline') : t('Nghe bài viết', 'Listen to article');
  const player = document.createElement('div');
  player.className = 'article-audio';
  player.setAttribute('role', 'group');
  player.setAttribute('aria-label', title);
  player.innerHTML = `
    <button type="button" class="listen-toggle" disabled aria-label="${title}">
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4l13 8-13 8z"/></svg>
    </button>
    <div class="listen-controls">
      <strong>${title} <span>AI</span></strong>
      <select class="listen-voice" aria-label="${t('Giọng đọc','Voice')}"></select>
      <select class="listen-speed" aria-label="${t('Tốc độ đọc','Playback speed')}">
        ${[0.75,1,1.25,1.5,2].map(rate => `<option value="${rate}" ${rate === 1 ? 'selected' : ''}>${rate}×</option>`).join('')}
      </select>
    </div>
    <div class="listen-timeline">
      <span>0:00</span>
      <input type="range" min="0" max="1000" value="0" aria-label="${t('Tua bài đọc','Seek')}">
      <span>–:––</span>
    </div>
    <small role="status"></small>`;
  article.querySelector('header, :scope > time').after(player);
  const play = player.querySelector('button');
  const icon = play.querySelector('path');
  const voice = player.querySelector('.listen-voice');
  const speed = player.querySelector('.listen-speed');
  const bar = player.querySelector('input');
  const status = player.querySelector('small');
  const audio = new Audio();
  const synth = window.speechSynthesis;
  const words = parts.map(part => /[.!?]$/.test(part) ? part : part + '.').join(' ').split(/\s+/);
  const wordsPerSecond = englishAudio ? 2.6 : 4.2;
  const estimated = words.length / wordsPerSecond;
  let recorded = false;
  let playing = false;
  let fraction = 0;
  let timer;
  let speech;
  let voices = [];

  if (!englishAudio && narrationVersions[key] && window.crypto?.subtle) {
    const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(parts.join(' ')));
    const version = Array.from(new Uint8Array(digest, 0, 6), b => b.toString(16).padStart(2, '0')).join('');
    recorded = version === narrationVersions[key];
  }

  function updateVoices() {
    const selected = voice.value;
    const language = englishAudio ? 'en' : 'vi';
    voices = synth?.getVoices().filter(item => item.lang.toLowerCase().split(/[-_]/)[0] === language) || [];
    voice.replaceChildren();
    if (recorded) voice.add(new Option('Bản đọc tiếng Việt', 'mp3'));
    for (const item of voices) voice.add(new Option(item.name, item.voiceURI));
    if (!voice.length && synth && !englishAudio) voice.add(new Option('Tiếng Việt · Thiết bị', 'default'));
    if ([...voice.options].some(o => o.value === selected)) voice.value = selected;
    voice.disabled = voice.length < 2;
    play.disabled = bar.disabled = !voice.length;
    if (!voice.length) status.textContent = t('Không có giọng đọc phù hợp.', 'No English voice is installed. Enable an English text-to-speech voice in your device settings.');
    else status.textContent = '';
  }

  function clock(seconds) {
    const n = Math.floor(seconds);
    return Math.floor(n / 60) + ':' + String(n % 60).padStart(2, '0');
  }
  function progress(value) {
    fraction = Math.min(1, Math.max(0, value));
    const device = voice.value !== 'mp3';
    const duration = device ? estimated : audio.duration;
    bar.value = Math.round(fraction * 1000);
    bar.style.setProperty('--played', bar.value / 10 + '%');
    bar.previousElementSibling.textContent = clock(fraction * (duration || 0));
    bar.nextElementSibling.textContent = duration ? (device ? '≈' : '') + clock(duration) : '–:––';
    bar.setAttribute('aria-valuetext', bar.previousElementSibling.textContent + ' / ' + bar.nextElementSibling.textContent);
  }
  function setPlaying(active) {
    playing = active;
    icon.setAttribute('d', active ? 'M5 4h5v16H5zM14 4h5v16h-5z' : 'M7 4l13 8-13 8z');
    play.setAttribute('aria-label', active ? t('Tạm dừng', 'Pause') : title);
  }
  function stop() {
    clearInterval(timer);
    if (speech) {
      speech = null;
      synth.cancel();
    }
    audio.pause();
    setPlaying(false);
  }
  function failed() {
    stop();
    status.textContent = t('Không phát được giọng này. Hãy chọn giọng khác hoặc thử lại.', 'Playback failed. Choose another voice or try again.');
  }

  // Device voices do not supply a duration. Read short phrases and correct the estimate at each boundary.
  function say(start) {
    if (start >= words.length) {
      stop();
      progress(1);
      return;
    }
    let end = start;
    do { end++; } while (end < words.length && end - start < 35 && !/[.!?;:]$/.test(words[end - 1]));
    const utterance = new SpeechSynthesisUtterance(words.slice(start, end).join(' '));
    speech = utterance;
    utterance.lang = englishAudio ? 'en-US' : 'vi-VN';
    utterance.voice = voices.find(v => v.voiceURI === voice.value) || null;
    utterance.rate = Number(speed.value);
    utterance.onstart = () => {
      if (speech !== utterance) return;
      const begin = performance.now();
      timer = setInterval(() => {
        const elapsed = (performance.now() - begin) / 1000;
        progress(Math.min(end - .1, start + elapsed * wordsPerSecond * utterance.rate) / words.length);
      }, 150);
    };
    utterance.onend = () => {
      if (speech !== utterance) return;
      clearInterval(timer);
      progress(end / words.length);
      say(end);
    };
    utterance.onerror = () => { if (speech === utterance) failed(); };
    synth.speak(utterance);
  }
  function start() {
    status.textContent = '';
    if (fraction >= 1) progress(0);
    setPlaying(true);
    if (voice.value === 'mp3') {
      if (audio.duration) audio.currentTime = fraction * audio.duration;
      audio.playbackRate = Number(speed.value);
      audio.play().catch(error => { if (error.name !== 'AbortError' && voice.value === 'mp3') failed(); });
    } else {
      say(Math.floor(fraction * words.length));
    }
  }

  updateVoices();
  synth?.addEventListener('voiceschanged', updateVoices);
  audio.onloadedmetadata = () => {
    if (voice.value !== 'mp3') return;
    if (fraction) audio.currentTime = fraction * audio.duration;
    progress(fraction);
  };
  audio.ontimeupdate = () => {
    if (voice.value === 'mp3' && audio.duration && !bar.matches(':active')) progress(audio.currentTime / audio.duration);
  };
  audio.onended = () => { if (voice.value === 'mp3') { setPlaying(false); progress(1); } };
  audio.onerror = () => {
    const resume = playing && voice.value === 'mp3';
    recorded = false;
    updateVoices();
    progress(fraction);
    if (resume && synth) start();
  };
  if (recorded) {
    audio.preload = 'metadata';
    audio.src = 'assets/audio/' + key + '.mp3?v=' + narrationVersions[key];
  }
  progress(0);
  play.onclick = () => playing ? stop() : start();
  voice.onchange = () => {
    const resume = playing;
    stop();
    status.textContent = '';
    progress(fraction);
    if (resume) start();
  };
  speed.onchange = () => {
    audio.playbackRate = Number(speed.value);
    if (playing && speech) { stop(); start(); }
  };
  let resumeAfterSeek = false;
  bar.oninput = () => {
    if (playing && speech) {
      resumeAfterSeek = true;
      stop();
    }
    progress(Number(bar.value) / 1000);
    if (voice.value === 'mp3' && audio.duration) audio.currentTime = fraction * audio.duration;
  };
  bar.onchange = () => {
    if (resumeAfterSeek && fraction < 1) start();
    resumeAfterSeek = false;
  };
  window.addEventListener('pagehide', stop);
}
