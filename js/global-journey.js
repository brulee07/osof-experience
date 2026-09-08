
(() => {
  const root = document.querySelector('#global-journey');
  if (!root) return;

  const order = ['houston','chiba','slovenia','edmonton','sydney'];
  const data = {
    houston:{year:'2022',city:'Houston, USA',title:'FIRST Championship Houston',tagline:'The first world stage.',copy:'지역에서 시작한 프로젝트가 처음으로 세계 무대에 소개되었습니다.',event:'FIRST Championship',image:'./assets/archive/2022_houston.jpg',alt:'2022 FIRST Championship Houston 실제 사진',caption:'OSOF · Houston · 2022'},
    chiba:{year:'2024',city:'Chiba, Japan',title:'Korea–Japan STEM Exchange',tagline:'Technology became a shared language.',copy:'치바공업대학교에서 일본 학생들과 프로젝트와 문화를 함께 공유했습니다.',event:'Korea–Japan STEM Exchange',image:'./assets/archive/2024_japan.png',alt:'2024 한일 STEM 기술교류회 실제 사진',caption:'OSOF · Chiba · 2024'},
    slovenia:{year:'2025',city:'Slovenia',title:'WRO Slovenia',tagline:'The journey reached Europe.',copy:'유럽의 학생들과 로봇 프로젝트를 공유하며 국제적인 배움의 연결을 넓혔습니다.',event:'World Robot Olympiad',image:'./assets/archive/2025_wro.jpg',alt:'2025 WRO Slovenia 실제 사진',caption:'OSOF · Slovenia · 2025'},
    edmonton:{year:'2025',city:'Edmonton, Canada',title:'FTC Premier Event',tagline:'Teams met beyond borders.',copy:'세계 각국의 FTC 팀들과 프로젝트 경험과 팀 문화를 나누었습니다.',event:'FTC Premier Event',image:'./assets/archive/2025_ftc.jpg',alt:'2025 FTC Premier Event Canada 실제 사진',caption:'OSOF · Edmonton · 2025'},
    sydney:{year:'2026',city:'Sydney, Australia',title:'FRC Southern Cross Regional',tagline:'A new generation reached another world stage.',copy:'새로운 세대가 시드니의 세계 무대에서 또 다른 도전을 시작했습니다.',event:'FRC Southern Cross Regional',image:'./assets/archive/2026_frc.jpg',alt:'2026 FRC Southern Cross Regional 실제 사진',caption:'OSOF · Sydney · 2026'}
  };

  const fields = {
    year:root.querySelector('[data-global-year]'),
    city:root.querySelector('[data-global-city]'),
    title:root.querySelector('[data-global-title]'),
    tagline:root.querySelector('[data-global-tagline]'),
    copy:root.querySelector('[data-global-copy]'),
    event:root.querySelector('[data-global-event]'),
    image:root.querySelector('[data-global-image]'),
    caption:root.querySelector('[data-global-caption]')
  };

  const story = root.querySelector('.global-journey__story');
  const buttons = [...root.querySelectorAll('[data-global-button]')];
  const routes = [...root.querySelectorAll('[data-route]')];
  const nodes = [...root.querySelectorAll('[data-global-place]')];
  const closing = root.querySelector('[data-global-closing]');
  const climax = root.querySelector('[data-global-climax]');
  const replay = root.querySelector('[data-global-replay]');
  const progressCurrent = root.querySelector('[data-global-progress-current]');
  const progressBar = root.querySelector('[data-global-progress-bar]');

  let timer = null;
  let autoPlayed = false;

  const clearSequence = () => {
    if (timer) window.clearTimeout(timer);
    timer = null;
  };

  const updateNetwork = key => {
    const activeIndex = order.indexOf(key);
    buttons.forEach(button => {
      const active = button.dataset.globalButton === key;
      button.classList.toggle('active',active);
      button.setAttribute('aria-pressed',String(active));
    });
    routes.forEach(route => {
      const idx = order.indexOf(route.dataset.route);
      route.classList.toggle('is-reached',idx <= activeIndex);
      route.classList.toggle('is-active',route.dataset.route === key);
    });
    nodes.forEach(node => {
      const idx = order.indexOf(node.dataset.globalPlace);
      node.classList.toggle('is-reached',node.dataset.globalPlace === 'gwangju' || (idx >= 0 && idx <= activeIndex));
      node.classList.toggle('is-active',node.dataset.globalPlace === key);
    });
    closing?.classList.toggle('is-ready',activeIndex === order.length - 1);
    if (progressCurrent) progressCurrent.textContent = String(activeIndex + 1);
    if (progressBar) progressBar.style.width = `${((activeIndex + 1) / order.length) * 100}%`;
  };

  const render = (key,{manual=false}={}) => {
    const item = data[key];
    if (!item) return;
    if (manual) {
      clearSequence();
      climax?.classList.remove('is-visible');
      climax?.setAttribute('aria-hidden','true');
    }

    updateNetwork(key);
    story.classList.add('is-changing');

    window.setTimeout(() => {
      fields.year.textContent = item.year;
      fields.city.textContent = item.city;
      fields.title.textContent = item.title;
      fields.tagline.textContent = item.tagline;
      fields.copy.textContent = item.copy;
      fields.event.textContent = item.event;
      fields.image.src = item.image;
      fields.image.alt = item.alt;
      fields.caption.textContent = item.caption;
      story.classList.remove('is-changing');
    },300);
  };

  const showClimax = () => {
    routes.forEach(route => {
      route.classList.add('is-reached');
      route.classList.remove('is-active');
    });
    nodes.forEach(node => {
      node.classList.add('is-reached');
      node.classList.remove('is-active');
    });
    const gwangju = root.querySelector('[data-global-place="gwangju"]');
    gwangju?.classList.add('is-active');
    climax?.classList.add('is-visible');
    climax?.setAttribute('aria-hidden','false');
  };

  const playSequence = (startIndex=0) => {
    clearSequence();
    climax?.classList.remove('is-visible');
    climax?.setAttribute('aria-hidden','true');

    const step = index => {
      render(order[index]);
      const isLast = index === order.length - 1;
      timer = window.setTimeout(() => {
        if (isLast) {
          timer = window.setTimeout(showClimax,2300);
        } else {
          step(index + 1);
        }
      },3300);
    };
    step(startIndex);
  };

  buttons.forEach(button => button.addEventListener('click',() => render(button.dataset.globalButton,{manual:true})));
  nodes.forEach(node => node.addEventListener('click',() => {
    const key = node.dataset.globalPlace;
    if (key !== 'gwangju' && data[key]) render(key,{manual:true});
  }));
  replay?.addEventListener('click',() => playSequence(0));

  const autoTarget = root.querySelector('.global-journey__experience') || root;

  const startAutoOnce = () => {
    if (autoPlayed) return;
    autoPlayed = true;
    window.setTimeout(() => playSequence(0),700);
  };

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting && entry.intersectionRatio >= .10) {
          startAutoOnce();
        }
      });
    },{
      threshold:[0,.10,.20,.35],
      rootMargin:'0px 0px -10% 0px'
    });
    observer.observe(autoTarget);
  } else {
    const fallbackCheck = () => {
      const rect = autoTarget.getBoundingClientRect();
      if (rect.top < window.innerHeight * .85 && rect.bottom > window.innerHeight * .15) {
        startAutoOnce();
        window.removeEventListener('scroll', fallbackCheck);
      }
    };
    window.addEventListener('scroll', fallbackCheck, {passive:true});
    fallbackCheck();
  }

  /* Extra initial check for anchor jumps / already-visible sections. */
  window.setTimeout(() => {
    if (autoPlayed) return;
    const rect = autoTarget.getBoundingClientRect();
    if (rect.top < window.innerHeight * .85 && rect.bottom > window.innerHeight * .15) {
      startAutoOnce();
    }
  },350);

  render('houston');
})();


/* RC15.37 — clean handoff + top-card interaction */
(() => {
  const peek = document.querySelector('.global-journey__epilogue-peek');
  const memory = document.querySelector('.epilogue__chapter--memory');
  if (!peek || !memory) return;

  const update = () => {
    const vh = window.innerHeight || document.documentElement.clientHeight;
    const rect = memory.getBoundingClientRect();
    const active = rect.top < vh * 0.03;
    memory.classList.toggle('is-handoff-active', active);
    peek.classList.toggle('is-handing-off', active);
  };

  let raf = 0;
  const requestUpdate = () => {
    if (raf) return;
    raf = requestAnimationFrame(() => {
      update();
      raf = 0;
    });
  };

  window.addEventListener('scroll', requestUpdate, {passive:true});
  window.addEventListener('resize', requestUpdate);
  update();

  const cards = [...peek.querySelectorAll('figure')];
  const pulse = (card) => {
    cards.forEach(c => c.classList.remove('is-memory-pulse'));
    void card.offsetWidth;
    card.classList.add('is-memory-pulse');
    window.setTimeout(() => card.classList.remove('is-memory-pulse'), 620);
  };

  cards.forEach((card, i) => {
    card.tabIndex = 0;
    card.setAttribute('role','button');
    card.setAttribute('aria-label',`OSOF memory ${i+1}`);
    card.addEventListener('click',() => pulse(card));
    card.addEventListener('keydown',(e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        pulse(card);
      }
    });
  });
})();
