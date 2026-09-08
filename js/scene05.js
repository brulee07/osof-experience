(() => {
  const root = document.querySelector('#try-again');
  if (!root) return;

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) entry.target.classList.add('is-visible');
      });
    }, { threshold: .22 });

    root.querySelectorAll('.scene05__reveal').forEach(node => observer.observe(node));
  } else {
    root.querySelectorAll('.scene05__reveal').forEach(node => node.classList.add('is-visible'));
  }

  const archiveData = {
    foundation: {
      range: '2015–2017',
      title: 'First Members',
      intro: '모든 시작은 작은 호기심에서 출발했습니다.',
      meta: '2015 ~ 2017',
      caption: '첫 번째 세대의 시작',
      events: [
        {id:'2015-start',year:'2015',category:'COMMUNITY',title:'OSOF 창설',description:'소프트웨어를 좋아하는 학생들이 모여 OSOF가 공식적으로 시작되었습니다.',image:'./assets/archive/2015_start.jpg',source:'사용자 제공 실제 사진',status:'approved',note:'연도·활동 매핑 확인'},
        {id:'2016-dct',year:'2016',category:'INFRASTRUCTURE',title:'DCT Lab 구축',description:'더 많은 학생이 함께 만들고 실험할 수 있는 공간을 구축했습니다.',image:'./assets/archive/2016_dct.jpeg',source:'사용자 제공 실제 사진',status:'approved',note:'기존 검증 완료'},
        {id:'2016-care',year:'2016',category:'PROJECT',title:'Students Care 개발 시작',description:'교사의 기록과 학생부 관리 부담을 해결하는 앱 개발을 시작했습니다.',image:'./assets/archive/2016_studentscare.jpg',source:'사용자 제공 실제 자료',status:'approved',note:'기존 검증 완료'},
        {id:'2017-share',year:'2017',category:'SHARING',title:'모두가 신나는 SW교실',description:'지역 초등학생을 대상으로 소프트웨어 교육 재능기부를 시작했습니다.',image:'./assets/archive/2017_share.jpg',source:'사용자 제공 실제 사진',status:'approved',note:'기존 검증 완료'}
      ]
    },
    mentors: {
      range: '2018–2021',
      title: 'First Mentors',
      intro: '먼저 경험한 학생이 다음 학생의 문제 해결을 돕기 시작했습니다.',
      meta: '2018 ~ 2021',
      caption: '멘토링 문화와 프로젝트의 정착',
      events: [
        {id:'2018-mentor',year:'2018',category:'PEOPLE',title:'졸업생 멘토링 정착',description:'졸업생이 후배 옆에서 코딩과 프로젝트 문제 해결을 함께 지원했습니다.',image:'./assets/archive/2018_mentor.jpg',source:'사용자 제공 실제 사진',status:'approved',note:'사용자가 2018 졸업생 멘토링 사진으로 확정'},
        {id:'2019-auto1',year:'2019',category:'PROJECT',title:'AutoTrash 1세대',description:'학교 현장의 수레 운반 문제를 해결하기 위한 첫 차량을 제작했습니다.',image:'./assets/archive/2019_auto1.png',source:'사용자 제공 실제 사진',status:'approved',note:'기존 검증 완료'},
        {id:'2020-auto2',year:'2020',category:'TECH',title:'AutoTrash 2세대',description:'고카트와 동키카를 결합해 자율주행 기술을 실제 차량으로 확장했습니다.',image:'./assets/archive/2020_auto2.jpg',source:'사용자 제공 실제 사진',status:'approved',note:'기존 검증 완료'},
        {id:'2021-culture',year:'2021',category:'COMMUNITY',title:'협업 문화의 정착',description:'선배가 후배들에게 아이디어를 제안하고 학생들이 질문과 토론을 통해 프로젝트를 함께 발전시키는 문화가 자리 잡았습니다.',image:'./assets/archive/2021_build.jpg',source:'협업.jpg',status:'approved',note:'사용자가 2021년 실제 협업 사진으로 확정'}
      ]
    },
    global: {
      range: '2022–2025',
      title: 'Alumni Return',
      intro: '졸업생의 경험이 다시 프로젝트로 돌아오며 지역을 넘어 세계로 확장되었습니다.',
      meta: '2022 ~ 2025',
      caption: 'From Local to Global',
      events: [
        {id:'2022-houston',year:'2022',category:'GLOBAL',title:'FIRST Championship Houston',description:'휴스턴 세계대회 OSOF 부스에서 국제 무대의 경험을 확장했습니다.',image:'./assets/archive/2022_houston.jpg',source:'20220422_170347 (1).jpg',status:'approved',note:'사용자가 실제 휴스턴 사진으로 확정'},
        {id:'2023-alumni',year:'2023',category:'PEOPLE',title:'졸업생 기술 협업 확대',description:'자율주행과 비전 분야를 전공한 졸업생이 후배 프로젝트에 다시 참여했습니다.',image:'./assets/archive/2023_alumni.jpg',source:'사용자 제공 실제 사진',status:'approved',note:'기존 사진은 2023 항목에만 사용'},
        {id:'2024-auto3',year:'2024',category:'PROJECT',title:'AutoTrash 3세대 개발',description:'주행 안정성과 신뢰성을 개선하고 졸업생과 공동 개발을 진행했습니다.',image:'./assets/archive/2024_auto3.png',source:'사용자 제공 실제 사진',status:'approved',note:'연도·프로젝트 확인'},
        {id:'2024-japan',year:'2024',category:'GLOBAL',title:'한일 STEM 기술교류회',description:'2024년 12월 21~22일 일본 치바공업대학교에서 일본 학생들과 기술 교류와 네트워크를 형성했습니다.',image:'./assets/archive/2024_japan.png',source:'사용자 제공 실제 사진',status:'approved',note:'일시·장소 사용자 확인'},
        {id:'2025-ftc',year:'2025',category:'GLOBAL',title:'FTC Premier Event · Canada',description:'캐나다에서 열린 FTC Premier Event에 참가해 해외 학생들과 교류했습니다.',image:'./assets/archive/2025_ftc.jpg',source:'1763108202832.jpg',status:'approved',note:'사용자가 실제 FTC Canada 사진으로 확정'},
        {id:'2025-wro',year:'2025',category:'GLOBAL',title:'WRO Slovenia',description:'WRO 슬로베니아 대회에 참가해 국제 무대에서 프로젝트를 공유했습니다.',image:'./assets/archive/2025_wro.jpg',source:'사용자 제공 실제 사진',status:'approved',note:'사용자가 사진 일치 확인'},
        {id:'2025-irc',year:'2025',category:'AWARD',title:'제20회 International Robot Contest',description:'1·2·3위를 석권하고 산업통상자원부장관상을 수상했습니다.',image:'./assets/archive/2025_irc.jpg',source:'!!award_certificate.jpg',status:'approved',note:'사용자가 실제 시상식 사진으로 확정'},
        {id:'2025-future',year:'2025',category:'COMMUNITY',title:'FutureRoad',description:'지역 8개교가 참여한 자율주행 경진대회를 운영했습니다.',image:'./assets/archive/2025_futureroad.jpg',source:'사용자 제공 실제 사진',status:'approved',note:'기존 검증 완료'}
      ]
    },
    next: {
      range: '2026–',
      title: 'Next Generation',
      intro: '이전 세대의 경험을 바탕으로 새로운 기술과 더 먼 무대에 다시 도전합니다.',
      meta: '2026 ~',
      caption: 'The Next Story',
      events: [
        {id:'2026-frc',year:'2026',category:'GLOBAL',title:'FRC Southern Cross Regional',description:'호주 시드니에서 열린 FRC Southern Cross Regional에 참가해 Rookie Award를 수상했습니다.',image:'./assets/archive/2026_frc.jpg',source:'사용자 제공 실제 사진',status:'approved',note:'대회명·도시 사용자 확인'},
        {id:'2026-auto4',year:'2026',category:'TECH',title:'AutoTrash 4세대',description:'Google Coral Edge TPU와 GNSS를 적용해 장거리 주행의 정밀도와 안정성을 높이고 있습니다.',image:'./assets/archive/2026_auto4.jpg',source:'사용자 제공 실제 사진',status:'approved',note:'진행 중 프로젝트'}
      ]
    }
  };

  window.OSOF_VERIFICATION_DATA = archiveData;

  const eraButtons = [...root.querySelectorAll('[data-era]')];
  const archiveEvents = root.querySelector('[data-archive-events]');
  const archiveRange = root.querySelector('[data-archive-range]');
  const archiveTitle = root.querySelector('[data-archive-title]');
  const archiveIntro = root.querySelector('[data-archive-intro]');
  const archiveMeta = root.querySelector('[data-archive-meta]');
  const archiveCaption = root.querySelector('[data-archive-caption]');

  if (!archiveEvents || !archiveRange || !archiveTitle || !archiveIntro || !archiveMeta || !archiveCaption) return;

  const escapeHTML = value => String(value)
    .replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
    .replaceAll('"','&quot;').replaceAll("'",'&#039;');

  const renderArchive = key => {
    const era = archiveData[key];
    if (!era) return;

    eraButtons.forEach(button => {
      const active = button.dataset.era === key;
      button.classList.toggle('active', active);
      button.setAttribute('aria-pressed', String(active));
    });

    archiveRange.textContent = era.range;
    archiveTitle.textContent = era.title;
    archiveIntro.textContent = era.intro;
    archiveMeta.textContent = era.meta;
    archiveCaption.textContent = era.caption;

    const saved = JSON.parse(localStorage.getItem('osofVerificationStatus') || '{}');

    archiveEvents.innerHTML = era.events.map((event,index) => {
      const status = saved[event.id] || event.status;
      return `
        <article class="scene05__archive-event is-visible verify-card verify-${status}"
          data-verify-id="${escapeHTML(event.id)}"
          data-verify-year="${escapeHTML(event.year)}"
          data-verify-activity="${escapeHTML(event.title)}"
          data-verify-photo="${escapeHTML(event.source)}"
          data-verify-source="${escapeHTML(event.source)}"
          data-verify-status="${escapeHTML(status)}"
          data-verify-note="${escapeHTML(event.note)}"
          style="--archive-delay:${index * 70}ms">
          <div class="verify-card__status" aria-label="검증 상태">${status}</div>
          <div class="scene05__archive-event-year">${escapeHTML(event.year)}</div>
          <div class="scene05__archive-event-copy">
            <small>${escapeHTML(event.category)}</small>
            <h4>${escapeHTML(event.title)}</h4>
            <p>${escapeHTML(event.description)}</p>
            <div class="verify-card__meta">
              <span>PHOTO: ${escapeHTML(event.source)}</span>
              <span>STATUS: ${escapeHTML(status.toUpperCase())}</span>
            </div>
          </div>
          <div class="scene05__archive-event-image">
            <img src="${escapeHTML(event.image)}" alt="${escapeHTML(event.title)} 관련 실제 사진" loading="lazy">
          </div>
        </article>
      `;
    }).join('');

    document.dispatchEvent(new CustomEvent('osofArchiveRendered'));
  };

  eraButtons.forEach(button => button.addEventListener('click', () => renderArchive(button.dataset.era)));
  window.OSOF_RENDER_ARCHIVE = renderArchive;
  renderArchive('foundation');
})();

(() => {
  const cycle = document.querySelector('.scene05__cycle');
  if (!cycle) return;

  if (!('IntersectionObserver' in window)) {
    cycle.classList.add('is-active');
    return;
  }

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting && entry.intersectionRatio > .12) {
        cycle.classList.add('is-active');
        observer.disconnect();
      }
    });
  }, { threshold:[.08,.12,.2] });

  observer.observe(cycle);
})();
