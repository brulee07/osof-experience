/* ============================================================
   OSOF 12 YEARS FILM SERIES — episode data & player controller
   To publish a scheduled episode, put its YouTube video ID in
   `videoId` (Korean narration) and/or `videoIdEn` (English
   narration) below (e.g. 'xxxxxxxxxxx'). The episode list,
   language badges, placeholder and main player switch
   automatically. Episodes with an empty `videoId` are shown as
   upcoming; when `videoIdEn` is filled the English Version tab
   and card badge light up and play that video.
   ============================================================ */
(() => {
  const EPISODES = [
    {
      no: '00',
      title: '[OSOF 12년] 00. PROLOGUE — 숫자 뒤에 사람이 있었다',
      shortTitle: 'PROLOGUE — 숫자 뒤에 사람이 있었다',
      description: '2015년부터 2026년까지 12년. 졸업생 97명, 프로젝트 143개, 수상 39건. 그 숫자 뒤에 있던 사람과 성장의 기록입니다.',
      duration: '1:23',
      cards: 5,
      releaseLabel: '12/16 19:00',
      releaseAt: '2026-12-16T19:00:00+09:00',
      videoId: 'FOL5noUks-8',
      videoIdEn: 'lX4wjeXOqkI'
    },
    {
      no: '01',
      title: '[OSOF 12년] 01. 아무것도 없었지만, 만들기 시작했다 (2015)',
      shortTitle: '아무것도 없었지만, 만들기 시작했다 (2015)',
      description: '2015년 3월 2일, 광덕고등학교의 한 빈 교실에서 소프트웨어에 관심 있는 학생들이 모였습니다. 배울 교재도, 로봇도, 정해진 목표도 없었지만 궁금하면 공부하고, 배우면 만들어 보고, 만들었으면 설명했습니다.',
      duration: '2:25',
      cards: 8,
      releaseLabel: '12/17 19:00',
      releaseAt: '2026-12-17T19:00:00+09:00',
      videoId: 'xavXuAqAFPA',
      videoIdEn: 'J7kyhoyDeQc'
    },
    {
      no: '02',
      title: '[OSOF 12년] 02. 우리가 만든 앱을 학교가 샀다 (2016)',
      shortTitle: '우리가 만든 앱을 학교가 샀다 (2016)',
      description: '2016년, 오소프 학생들은 교사의 출결과 관찰 기록 업무를 돕기 위해 StudentsCare를 만들었습니다. 그해 광덕고등학교가 이 프로그램을 구입하면서 프로젝트 반대편에 실제 사용자가 생겼습니다.',
      duration: '2:12',
      cards: 7,
      releaseLabel: '12/18 19:00',
      releaseAt: '2026-12-18T19:00:00+09:00',
      videoId: 'JEitnOEkPFg',
      videoIdEn: 'aOoOUk-p3oo'
    },
    {
      no: '03',
      title: '[OSOF 12년] 03. 기술은 누구를 위해 만드는가 (2017)',
      shortTitle: '기술은 누구를 위해 만드는가 (2017)',
      description: '2017년, 오소프 학생들은 역사적 문제와 소프트웨어를 연결해 ‘소녀의 꿈’을 만들었습니다. 기술을 먼저 고른 것이 아니라 문제를 먼저 바라본 뒤 자신들이 사용할 수 있는 기술을 선택했습니다.',
      duration: '2:26',
      cards: 8,
      releaseLabel: '12/19 19:00',
      releaseAt: '2026-12-19T19:00:00+09:00',
      videoId: 'EO43ymZIirs',
      videoIdEn: 'ZvKiwavwdAQ'
    },
    {
      no: '04',
      title: '[OSOF 12년] 04. 일곱 번째 도전 — FTC 2016–2022',
      shortTitle: '일곱 번째 도전 — FTC 2016–2022',
      description: '2016년부터 오소프 학생들은 FTC(FIRST Tech Challenge)에 도전했습니다. 해마다 학생이 바뀌었고, 바뀐 학생이 앞선 실패와 판단 위에서 다시 시작했습니다.',
      duration: '2:14',
      cards: 8,
      releaseLabel: '12/20 19:00',
      releaseAt: '2026-12-20T19:00:00+09:00',
      videoId: 'sOUp3Z_Gjkg',
      videoIdEn: 'GzokmMEXZhk'
    },
    {
      no: '05',
      title: '[OSOF 12년] 05. 졸업생은 떠나지 않았다 (2019–2026)',
      shortTitle: '졸업생은 떠나지 않았다 (2019–2026)',
      description: '2019년, 오소프 1기 졸업생이 학교로 돌아와 후배들과 ‘선배와 함께하는 SW 교실’을 열었습니다. 졸업생이 남긴 것은 완성된 로봇도, 정답도 아니었습니다.',
      duration: '2:12',
      cards: 7,
      releaseLabel: '12/21 19:00',
      releaseAt: '2026-12-21T19:00:00+09:00',
      videoId: 'uyStr26pz0E',
      videoIdEn: 'ex133F_erOM'
    },
    {
      no: '06',
      title: '[OSOF 12년] 06. 한 프로젝트, 여러 세대 — AutoTrash 2019–2026',
      shortTitle: '한 프로젝트, 여러 세대 — AutoTrash 2019–2026',
      description: '2019년 AutoTrash는 사람이 탈 수 있는 고카트 형태의 운반 장치에서 시작했습니다. 차는 바뀌었고 학생도 바뀌었지만, 프로젝트는 끝나지 않았습니다.',
      duration: '2:20',
      cards: 8,
      releaseLabel: '12/22 19:00',
      releaseAt: '2026-12-22T19:00:00+09:00',
      videoId: 'SlmMi4eyADM',
      videoIdEn: 'bG4kMhB209s'
    },
    {
      no: '07',
      title: '[OSOF 12년] 07. 작은 방에서 세계로 (2016–2026)',
      shortTitle: '작은 방에서 세계로 (2016–2026)',
      description: '2015년 오소프의 첫 무대는 빌린 교실과 복도였습니다. 세계는 처음부터 목적지가 아니었습니다. 더 높은 수준의 로봇과 다른 팀을 만나 다음 질문을 찾는 자리에 가까웠습니다.',
      duration: '2:00',
      cards: 7,
      releaseLabel: '12/23 19:00',
      releaseAt: '2026-12-23T19:00:00+09:00',
      videoId: 'kPKA3y-eSZI',
      videoIdEn: 'WPjflZZTWjc'
    },
    {
      no: '08',
      title: '[OSOF 12년] 08. 토요일에 학교로 오는 이유 (2016–2026)',
      shortTitle: '토요일에 학교로 오는 이유 (2016–2026)',
      description: '2016년 11월 20일, 오소프 학생들은 지역 초등학생을 모아 ‘모두가 즐거운 SW 교실’을 열었습니다. 배우던 학생은 가르치는 학생으로 역할을 바꿨습니다.',
      duration: '1:36',
      cards: 6,
      releaseLabel: '12/24 19:00',
      releaseAt: '2026-12-24T19:00:00+09:00',
      videoId: 'tjH1W5f9wdw',
      videoIdEn: 'F71f79JJu4k'
    },
    {
      no: '09',
      title: '[OSOF 12년] 09. 프로젝트가 계약서가 되다 (2026)',
      shortTitle: '프로젝트가 계약서가 되다 (2026)',
      description: '2026년, 오소프 학생들이 만든 결과물이 실제 제품 납품 계약으로 이어졌습니다. 자율주행 제품 AutoTrash 4.0과 테니스 로봇 KALI가 계약됐습니다.',
      duration: '2:18',
      cards: 8,
      releaseLabel: '12/25 19:00',
      releaseAt: '2026-12-25T19:00:00+09:00',
      videoId: 'skLWCO-3n18',
      videoIdEn: '6Y3-A1PaxHE'
    },
    {
      no: '10',
      title: '[OSOF 12년] 10. 우리가 만든 것은 로봇이 아니었다 (2015–2026)',
      shortTitle: '우리가 만든 것은 로봇이 아니었다 (2015–2026)',
      description: '12년 동안 143개의 프로젝트가 만들어졌고, 2026년까지 졸업생은 97명, 수상 기록은 39건입니다. 0기에서 12기까지 사람은 계속 바뀌었지만 행동은 이어졌습니다.',
      duration: '3:09',
      cards: 8,
      releaseLabel: '12/26 19:00',
      releaseAt: '2026-12-26T19:00:00+09:00',
      videoId: '19wLwaXe950',
      videoIdEn: 'b9zQorRuXTo'
    },
    {
      no: '11',
      title: '[OSOF 12년] 11. EPILOGUE — WE TRY AGAIN',
      shortTitle: 'EPILOGUE — WE TRY AGAIN',
      description: '믿음은 결과를 알고 하는 일이 아니라, 아직 결과가 없을 때 먼저 기회를 주는 것입니다. 그래서 오소프의 마지막 문장은 WE SUCCEEDED가 아니라 WE TRY AGAIN입니다.',
      duration: '2:35',
      cards: 8,
      releaseLabel: '12/27 19:00',
      releaseAt: '2026-12-27T19:00:00+09:00',
      videoId: 'UCvbENUsHos',
      videoIdEn: 'Z52df9QGix4'
    }
  ];

  const section = document.getElementById('film-series');
  if (!section) return;

  const stage = section.querySelector('[data-film-stage]');
  let frame = section.querySelector('[data-film-frame]');
  const buttons = [...section.querySelectorAll('[data-film-episode]')];
  if (!stage || !frame || !buttons.length) return;

  const els = {
    no: section.querySelector('[data-film-no]'),
    state: section.querySelector('[data-film-state]'),
    meta: section.querySelector('[data-film-meta]'),
    title: section.querySelector('[data-film-title]'),
    desc: section.querySelector('[data-film-desc]'),
    watch: section.querySelector('[data-film-watch]'),
    placeholderNo: section.querySelector('[data-film-placeholder-no]'),
    placeholderTitle: section.querySelector('[data-film-placeholder-title]'),
    placeholderDate: section.querySelector('[data-film-placeholder-date]'),
    langTabs: [...section.querySelectorAll('[data-film-lang]')],
    langBadge: section.querySelector('[data-film-lang-badge]'),
    list: section.querySelector('[data-film-list]'),
    loopBtn: section.querySelector('[data-film-loop]'),
    loopLabel: section.querySelector('[data-film-loop-label]'),
    loopState: section.querySelector('[data-film-loop-state]')
  };

  const LANG_LABEL = { ko: '🇰🇷 한국어 버전', en: '🇺🇸 English Version' };
  const LANG_SHORT = { ko: '한국어', en: 'English' };
  const LANG_FLAG = { ko: '🇰🇷', en: '🇺🇸' };
  let currentLang = 'ko';

  /* Small viewing tip in the now-playing info panel */
  const nowPanel = section.querySelector('.film-series__now');
  let hint = section.querySelector('.film-series__now-hint');
  if (nowPanel && !hint) {
    hint = document.createElement('p');
    hint.className = 'film-series__now-hint';
    hint.textContent = '전체 화면(⛶) 또는 ‘유튜브에서 보기’로도 감상할 수 있어요';
    nowPanel.appendChild(hint);
  }

  const WEEKDAYS = ['일', '월', '화', '수', '목', '금', '토'];
  const releaseText = ep => {
    const [month, day] = ep.releaseLabel.split(' ')[0].split('/');
    const time = ep.releaseLabel.split(' ')[1] || '';
    const d = new Date(`${ep.releaseAt.slice(0, 10)}T12:00:00Z`);
    const weekday = Number.isNaN(d.getTime()) ? '' : ` (${WEEKDAYS[d.getUTCDay()]})`;
    return `${Number(month)}월 ${Number(day)}일${weekday} ${time}`;
  };

  let current = 0;

  /* ---------- continuous loop playback state ---------- */
  const YT_ENDED = 0;
  let loopEnabled = false;
  let player = null;          // YT.Player instance once the IFrame API is ready
  let playerRequested = false;
  let playerReady = false;
  let pendingPlay = false;    // play requested before the IFrame API finished loading
  let pendingVideoId = '';    // video change requested before the player fired onReady
  let pendingAutoplay = false;
  let lastPlayerState = -1;
  let currentVideoId = frame.dataset.videoId || '';
  let lastEndedAt = 0;        // debounce so an ENDED seen by both the API and the bridge advances only once
  let endedVideoId = '';      // video whose ENDED signal was already handled
  let playedVideoId = '';     // video that actually reached a playing state

  const isHttp = /^https?:$/.test(window.location.protocol);
  const originQuery = () => (isHttp ? `&origin=${encodeURIComponent(window.location.origin)}` : '');

  const videoIdFor = (ep, lang) => (lang === 'en' ? ep.videoIdEn : ep.videoId) || '';
  const embedUrl = (videoId, autoplay) => {
    return `https://www.youtube.com/embed/${videoId}?rel=0&playsinline=1&enablejsapi=1${originQuery()}${autoplay ? '&autoplay=1' : ''}`;
  };

  /* Give the static iframe an `origin` parameter on page load so YouTube accepts
     enablejsapi messages/commands from this page (the markup cannot hard-code it). */
  function ensureOrigin() {
    if (!frame || frame.dataset.originFixed === '1' || !isHttp) return;
    frame.dataset.originFixed = '1';
    const src = frame.getAttribute('src') || '';
    if (!/youtube(-nocookie)?\.com\/embed\//.test(src)) return;
    if (/[?&]origin=/.test(src)) return;
    const sep = src.indexOf('?') >= 0 ? '&' : '?';
    frame.setAttribute('src', `${src}${sep}origin=${encodeURIComponent(window.location.origin)}`);
  }

  /* ---------- direct postMessage bridge to the YouTube embed ----------
     Runs even when https://www.youtube.com/iframe_api is slow or blocked, so a
     finished video still advances to the next episode. Speaks the embed's own
     widget postMessage protocol (listening / onReady / onStateChange / infoDelivery). */
  const YT_ORIGIN_RE = /^https:\/\/(www\.)?(youtube\.com|youtube-nocookie\.com)$/;
  let bridgeReady = false;

  function postToEmbed(payload) {
    if (!frame || !frame.isConnected) return;
    try {
      const win = frame.contentWindow;
      if (win) win.postMessage(JSON.stringify(payload), '*');
    } catch (err) {}
  }
  function postListening() {
    postToEmbed({ event: 'listening', id: 1, channel: 'widget' });
  }
  function postCommand(func, args) {
    postToEmbed({ event: 'command', func, args: args || [], id: 1, channel: 'widget' });
  }

  function attachFrameHandshake(iframe) {
    if (!iframe) return;
    iframe.addEventListener('load', () => {
      bridgeReady = false;
      postListening();
      window.setTimeout(postListening, 350);
      window.setTimeout(postListening, 1200);
    });
  }

  function notePlayerState(state) {
    lastPlayerState = state;
    if (state === 1 || state === 2 || state === 3) {
      playedVideoId = currentVideoId;
      endedVideoId = '';
    }
  }

  function isFromActiveFrame(event) {
    if (!frame) return false;
    try { return event.source === frame.contentWindow; } catch (err) { return false; }
  }

  function onEmbedMessage(event) {
    if (!event || !YT_ORIGIN_RE.test(event.origin || '')) return;
    if (!isFromActiveFrame(event)) return;
    let data = event.data;
    if (typeof data === 'string') {
      try { data = JSON.parse(data); } catch (err) { return; }
    }
    if (!data || typeof data !== 'object') return;
    if (data.event === 'onReady') {
      bridgeReady = true;
      /* Let the IFrame API's own onReady handle the request while an API player is starting. */
      if (pendingPlay && !playerRequested && !playerReady) {
        pendingPlay = false;
        postCommand('playVideo');
      }
      return;
    }
    if (data.event === 'onStateChange') {
      const state = Number(data.info);
      notePlayerState(state);
      if (state === YT_ENDED) handlePlayerEnded('onStateChange');
      return;
    }
    if (data.event === 'infoDelivery' && data.info && typeof data.info.playerState === 'number') {
      const state = data.info.playerState;
      notePlayerState(state);
      if (state === YT_ENDED) handlePlayerEnded('infoDelivery');
    }
  }

  /* Route a video request to the IFrame API player when it is ready, otherwise
     drive the static iframe through its URL (autoplay=1) and the postMessage bridge. */
  function applyVideo(videoId, autoplay, changed) {
    if (playerReady && player) {
      if (changed) {
        if (autoplay) player.loadVideoById(videoId);
        else player.cueVideoById(videoId);
      } else if (autoplay) {
        player.playVideo();
      } else if (lastPlayerState === YT_ENDED || lastPlayerState === 5) {
        /* Re-selecting a video that already ended (or is cued) starts it again. */
        player.playVideo();
      }
      return;
    }
    if (playerRequested && player) {
      /* Player is still starting; onReady() picks up the latest request. */
      pendingVideoId = videoId;
      pendingAutoplay = Boolean(autoplay) || (!changed && pendingAutoplay);
      return;
    }
    /* IFrame API not ready yet: control the static embed directly. */
    if (changed) {
      frame.dataset.videoId = videoId;
      frame.src = embedUrl(videoId, Boolean(autoplay));
      pendingPlay = Boolean(autoplay);
    } else if (autoplay) {
      pendingPlay = true;
      postCommand('playVideo');
    }
  }

  /* Indexes of publicly available episodes for the chosen language (ko / en). */
  function publishedIndexes(lang) {
    let pick = lang === 'en' ? 'en' : 'ko';
    if (pick === 'en' && !EPISODES.some(ep => ep.videoIdEn)) pick = 'ko';
    if (pick === 'ko' && !EPISODES.some(ep => ep.videoId) && EPISODES.some(ep => ep.videoIdEn)) pick = 'en';
    const list = [];
    EPISODES.forEach((ep, i) => { if (videoIdFor(ep, pick)) list.push(i); });
    return list;
  }

  function publishedRangeText(lang) {
    const list = publishedIndexes(lang);
    if (!list.length) return '';
    const first = EPISODES[list[0]].no;
    const last = EPISODES[list[list.length - 1]].no;
    return first === last ? first : `${first}–${last}`;
  }

  function syncLoopUI() {
    const list = publishedIndexes(currentLang);
    const range = publishedRangeText(currentLang);
    section.classList.toggle('is-looping', loopEnabled);
    if (!els.loopBtn) return;
    els.loopBtn.disabled = !list.length;
    els.loopBtn.classList.toggle('is-active', loopEnabled);
    els.loopBtn.setAttribute('aria-pressed', loopEnabled ? 'true' : 'false');
    if (range) {
      els.loopBtn.setAttribute('aria-label', loopEnabled
        ? `공개 편 연속 반복 재생 켜짐 (${range}). 누르면 끕니다`
        : `공개 편 연속 반복 재생 켜기 (${range})`);
    }
    if (els.loopLabel) {
      els.loopLabel.textContent = !list.length
        ? '연속 재생할 공개 편 없음'
        : loopEnabled ? `연속 반복 재생 중 (${range})` : `공개 편 연속 재생 (${range})`;
    }
    if (els.loopState) els.loopState.textContent = loopEnabled ? 'ON · 반복' : 'OFF';
  }

  function scrollListTo(index) {
    if (!els.list) return;
    const btn = buttons.find(b => Number(b.dataset.filmEpisode) === index);
    const item = btn && btn.closest('.film-series__item');
    if (!item) return;
    const lr = els.list.getBoundingClientRect();
    const ir = item.getBoundingClientRect();
    if (!lr.height) return;
    if (ir.top < lr.top) els.list.scrollTop += ir.top - lr.top - 8;
    else if (ir.bottom > lr.bottom) els.list.scrollTop += ir.bottom - lr.bottom + 8;
  }

  function syncList(activeIndex) {
    buttons.forEach(btn => {
      const i = Number(btn.dataset.filmEpisode);
      const ep = EPISODES[i];
      const item = btn.closest('.film-series__item');
      if (!ep || !item) return;
      const live = Boolean(ep.videoId);
      const liveEn = Boolean(ep.videoIdEn);
      item.classList.toggle('is-live', live);
      item.classList.toggle('is-upcoming', !live);
      item.classList.toggle('is-active', i === activeIndex);
      btn.setAttribute('aria-pressed', i === activeIndex ? 'true' : 'false');
      const badge = btn.querySelector('.film-series__ep-badge');
      if (badge) badge.textContent = live ? '공개 중' : '예정';
      const time = btn.querySelector('.film-series__ep-time');
      if (time) time.textContent = live ? `${ep.duration} · 카드 ${ep.cards}장` : ep.releaseLabel;

      /* Korean / English availability chips, side by side on every card */
      const meta = btn.querySelector('.film-series__ep-meta');
      if (meta) {
        let langs = meta.querySelector('.film-series__ep-langs');
        if (!langs) {
          langs = document.createElement('span');
          langs.className = 'film-series__ep-langs';
          meta.insertBefore(langs, meta.firstChild);
        }
        langs.textContent = '';
        [['ko', live], ['en', liveEn]].forEach(([lang, available]) => {
          const chip = document.createElement('span');
          chip.className = `film-series__ep-lang is-${lang} ${available ? 'is-on' : 'is-off'}`;
          chip.setAttribute('aria-label', `${LANG_SHORT[lang]} 버전 ${available ? '공개 중' : '예정'}`);
          const flag = document.createElement('span');
          flag.className = 'film-series__ep-lang-flag';
          flag.setAttribute('aria-hidden', 'true');
          flag.textContent = LANG_FLAG[lang];
          chip.appendChild(flag);
          chip.appendChild(document.createTextNode(LANG_SHORT[lang]));
          langs.appendChild(chip);
        });
      }
    });
  }

  function syncLangTabs(ep, live, activeLang) {
    els.langTabs.forEach(tab => {
      const lang = tab.dataset.filmLang;
      const has = lang === 'en' ? Boolean(ep.videoIdEn) : Boolean(ep.videoId);
      const isActive = live && has && activeLang === lang;
      tab.classList.toggle('is-active', isActive);
      tab.classList.toggle('is-unavailable', !has);
      tab.setAttribute('aria-selected', isActive ? 'true' : 'false');
      tab.disabled = !has;
      const note = tab.querySelector('.film-series__lang-note');
      if (note) note.textContent = has ? '' : '예정';
    });
  }

  function render(index, opts = {}) {
    const ep = EPISODES[index];
    if (!ep) return;
    current = index;
    const live = Boolean(ep.videoId);

    /* Keep the chosen language when this episode has it, otherwise fall back to any version that exists. */
    let activeLang = currentLang;
    if (activeLang === 'en' && !ep.videoIdEn) activeLang = 'ko';
    if (activeLang === 'ko' && !ep.videoId && ep.videoIdEn) activeLang = 'en';

    syncList(index);
    syncLangTabs(ep, live, activeLang);

    els.no.textContent = ep.no;
    els.title.textContent = ep.title;
    els.desc.textContent = ep.description;

    if (live) {
      const videoId = activeLang === 'en' ? ep.videoIdEn : ep.videoId;
      stage.classList.remove('is-upcoming');
      els.state.textContent = '공개 중';
      els.state.classList.remove('is-upcoming');
      els.meta.textContent = `${ep.duration} · 카드 ${ep.cards}장`;
      els.watch.hidden = false;
      els.watch.href = `https://www.youtube.com/watch?v=${videoId}`;
      const videoChanged = currentVideoId !== videoId;
      if (videoChanged) {
        currentVideoId = videoId;
        playedVideoId = '';
        endedVideoId = '';
        if (frame) frame.dataset.videoId = videoId;
      }
      applyVideo(videoId, Boolean(opts.autoplay), videoChanged);
      frame.title = `${ep.title}${activeLang === 'en' ? ' (English Version)' : ''}`;
      if (hint) hint.hidden = false;
      section.dataset.currentEpisode = ep.no;
      section.dataset.currentLang = activeLang;
      if (els.langBadge) els.langBadge.textContent = LANG_LABEL[activeLang];
      section.classList.remove('is-lang-en');
      if (activeLang === 'en') section.classList.add('is-lang-en');
    } else {
      stage.classList.add('is-upcoming');
      els.state.textContent = '예정';
      els.state.classList.add('is-upcoming');
      els.meta.textContent = `${ep.duration} · 카드 ${ep.cards}장 · ${ep.releaseLabel} 공개`;
      els.watch.hidden = true;
      if (hint) hint.hidden = true;
      els.placeholderNo.textContent = ep.no;
      els.placeholderTitle.textContent = ep.shortTitle;
      els.placeholderDate.textContent = `${releaseText(ep)} 공개 예정`;
      section.dataset.currentEpisode = ep.no;
      section.dataset.currentLang = activeLang;
      if (els.langBadge) els.langBadge.textContent = '공개 예정';
      section.classList.remove('is-lang-en');
      if (playerReady && player && typeof player.stopVideo === 'function') {
        try { player.stopVideo(); } catch (err) {}
      } else {
        postCommand('pauseVideo');
      }
    }
    syncLoopUI();
  }

  buttons.forEach(btn => {
    btn.addEventListener('click', () => {
      const index = Number(btn.dataset.filmEpisode);
      if (Number.isInteger(index) && EPISODES[index]) render(index, { autoplay: loopEnabled });
    });
  });

  els.langTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const lang = tab.dataset.filmLang;
      if (!lang || lang === currentLang) return;
      currentLang = lang;
      render(current, { autoplay: loopEnabled });
    });
  });

  if (els.loopBtn) {
    els.loopBtn.addEventListener('click', () => {
      loopEnabled = !loopEnabled;
      if (!loopEnabled) pendingPlay = false;
      syncLoopUI();
      if (!loopEnabled) return;
      const list = publishedIndexes(currentLang);
      if (!list.length) return;
      const target = list.includes(current) ? current : list[0];
      render(target, { autoplay: true });
      scrollListTo(target);
    });
  }

  /* ---------- auto-advance on ENDED (IFrame API + postMessage bridge) ---------- */
  function handlePlayerEnded(source) {
    if (!loopEnabled) return;
    const list = publishedIndexes(currentLang);
    if (!list.length) return;
    const now = Date.now();
    if (now - lastEndedAt < 1500) return; /* the API and the bridge both report the same ENDED */
    if (endedVideoId === currentVideoId) return; /* already advanced for this video */
    if (source === 'infoDelivery' && playedVideoId !== currentVideoId) return; /* ignore an idle state 0 */
    lastEndedAt = now;
    endedVideoId = currentVideoId;
    const pos = list.indexOf(current);
    const next = pos >= 0 ? list[(pos + 1) % list.length] : list[0];
    render(next, { autoplay: true });
    scrollListTo(next);
  }

  function abandonApiPlayer(host, container, staticFrame) {
    try { if (player && typeof player.destroy === 'function') player.destroy(); } catch (err) {}
    player = null;
    playerReady = false;
    playerRequested = false;
    if (host && host.parentElement) host.remove();
    if (staticFrame && !staticFrame.isConnected && container) container.appendChild(staticFrame);
    if (staticFrame) frame = staticFrame;
    /* Replay a request that arrived while the API player was still starting. */
    const wantId = pendingVideoId;
    const wantAutoplay = pendingAutoplay || pendingPlay;
    pendingVideoId = '';
    pendingAutoplay = false;
    pendingPlay = false;
    if (frame && frame.isConnected) {
      if (wantId && wantId !== currentVideoId) {
        currentVideoId = wantId;
        frame.dataset.videoId = wantId;
        frame.src = embedUrl(wantId, wantAutoplay);
        pendingPlay = wantAutoplay;
      } else if (wantAutoplay) {
        pendingPlay = true;
        postCommand('playVideo');
      }
    }
  }

  function initPlayer() {
    if (playerRequested || playerReady || !window.YT || typeof window.YT.Player !== 'function') return;
    const container = frame.parentElement;
    if (!container) return;
    playerRequested = true;

    /* Build the API player from a fresh element so YouTube appends its own iframe
       (with the matching `origin` parameter). The static iframe stays in place
       under it until the API fires onReady, so the postMessage bridge remains the
       working fallback whenever the IFrame API is slow, broken or blocked. */
    const host = document.createElement('div');
    container.appendChild(host);
    const staticFrame = frame;
    try {
      player = new window.YT.Player(host, {
        videoId: currentVideoId || undefined,
        playerVars: { rel: 0, playsinline: 1 },
        events: {
          onReady(event) {
            if (!player) return; /* this attempt was abandoned */
            player = event.target || player;
            playerReady = true;
            const liveFrame = typeof player.getIframe === 'function' ? player.getIframe() : null;
            if (liveFrame) {
              frame = liveFrame;
              frame.dataset.videoId = currentVideoId || '';
              const ep = EPISODES[current];
              if (ep) frame.title = `${ep.title}${section.dataset.currentLang === 'en' ? ' (English Version)' : ''}`;
              frame.setAttribute('allow', 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share');
              frame.setAttribute('allowfullscreen', '');
              frame.setAttribute('referrerpolicy', 'strict-origin-when-cross-origin');
            }
            if (staticFrame && staticFrame.isConnected && staticFrame !== frame) staticFrame.remove();
            const wantId = pendingVideoId || currentVideoId;
            const wantAutoplay = pendingAutoplay || pendingPlay;
            pendingVideoId = '';
            pendingAutoplay = false;
            pendingPlay = false;
            try {
              const loadedId = typeof player.getVideoData === 'function' ? (player.getVideoData() || {}).video_id : '';
              if (wantId && loadedId && loadedId !== wantId) {
                if (wantAutoplay) player.loadVideoById(wantId);
                else player.cueVideoById(wantId);
              } else if (wantAutoplay) {
                player.playVideo();
              }
            } catch (err) {}
          },
          onStateChange(event) {
            if (!player) return;
            notePlayerState(event.data);
            if (event.data === YT_ENDED) handlePlayerEnded('yt-api');
          },
          onError() {
            /* If the API player cannot start, hand control back to the static embed. */
            if (playerReady) return;
            abandonApiPlayer(host, container, staticFrame);
          }
        }
      });
    } catch (err) {
      abandonApiPlayer(host, container, staticFrame);
    }
    /* If the API player never becomes ready, give up on it and keep the bridge path. */
    window.setTimeout(() => {
      if (playerReady || playerRequested === false) return;
      abandonApiPlayer(host, container, staticFrame);
    }, 12000);
  }

  function ensureYouTubeApi() {
    if (window.YT && typeof window.YT.Player === 'function') { initPlayer(); return; }
    if (!section.dataset.ytHooked) {
      section.dataset.ytHooked = '1';
      const prev = window.onYouTubeIframeAPIReady;
      window.onYouTubeIframeAPIReady = function () {
        try { if (typeof prev === 'function') prev(); } catch (err) {}
        initPlayer();
      };
    }
    if (!document.querySelector('script[src*="youtube.com/iframe_api"]')) {
      const tag = document.createElement('script');
      tag.src = 'https://www.youtube.com/iframe_api';
      tag.async = true;
      document.head.appendChild(tag);
    }
    /* Safety net: pick up YT.Player even if the global callback was delayed or overwritten. */
    let tries = 0;
    const timer = window.setInterval(() => {
      tries += 1;
      if (playerReady || tries > 40) { window.clearInterval(timer); return; }
      if (!playerRequested && window.YT && typeof window.YT.Player === 'function') {
        window.clearInterval(timer);
        initPlayer();
      }
    }, 500);
  }

  window.addEventListener('message', onEmbedMessage);
  attachFrameHandshake(frame);
  ensureOrigin();
  /* 1-second handshake until the static embed answers onReady (and again after a src change). */
  window.setInterval(() => {
    if (playerReady && player) return; /* the IFrame API player manages its own iframe */
    if (bridgeReady) return;           /* the embed already acknowledged our listening handshake */
    if (!frame || !frame.isConnected) return;
    postListening();
  }, 1000);

  render(current);
  syncLoopUI();
  ensureYouTubeApi();

  /* Scroll reveal — armed only when JS is running, never leaves content hidden without JS */
  const reveals = [...section.querySelectorAll('.film-series__reveal')];
  const reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!('IntersectionObserver' in window) || reduceMotion) {
    reveals.forEach(el => el.classList.add('is-visible'));
  } else {
    section.classList.add('is-ready');
    const io = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: .08, rootMargin: '0px 0px -6% 0px' });
    reveals.forEach(el => io.observe(el));
  }
})();
