(() => {
  const chapters=[...document.querySelectorAll('[data-epilogue-chapter]')];
  if('IntersectionObserver' in window){
    const observer=new IntersectionObserver(entries=>{
      entries.forEach(entry=>{
        if(entry.isIntersecting && entry.intersectionRatio>.18){
          entry.target.classList.add('is-visible');
        }
      });
    },{threshold:[.12,.18,.3]});
    chapters.forEach(el=>observer.observe(el));
  }else{
    chapters.forEach(el=>el.classList.add('is-visible'));
  }

  const section=document.querySelector('.epilogue__memory-sequence');
  const stage=section?.querySelector('.epilogue__memory-sticky');
  if(!section || !stage) return;

  const archive=stage.querySelector('.memory-orbit__archive');
  const ticksWrap=stage.querySelector('.memory-orbit__ticks');
  const progressCount=stage.querySelector('.memory-orbit__progress-count');

  const memories=[
    ['2015','./assets/archive/2015_start.jpg','OSOF의 첫 시작.','작은 아이디어가 모여 첫 걸음을 내디뎠습니다.'],
    ['2016','./assets/archive/2016_dct.jpeg','배울 공간을 만들었습니다.','함께 실험하고 만들 수 있는 기반을 갖추기 시작했습니다.'],
    ['2016','./assets/archive/2016_studentscare.jpg','문제를 서비스로 만들었습니다.','Students Care를 통해 학교의 실제 문제를 해결했습니다.'],
    ['2017','./assets/archive/2017_share.jpg','배운 것을 나누었습니다.','프로젝트의 경험을 다른 사람과 공유하기 시작했습니다.'],
    ['2018','./assets/archive/2018_mentor.jpg','선배가 후배에게 돌아왔습니다.','먼저 경험한 학생이 다음 학생의 출발점을 도왔습니다.'],
    ['2019','./assets/archive/2019_auto1.png','움직이는 프로젝트가 시작됐습니다.','AutoTrash의 첫 세대를 만들며 새로운 문제에 도전했습니다.'],
    ['2020','./assets/archive/2020_auto2.jpg','다시 만들며 개선했습니다.','첫 시도의 한계를 확인하고 다음 세대로 이어갔습니다.'],
    ['2021','./assets/archive/2021_build.jpg','협업의 방식이 깊어졌습니다.','문제를 함께 이해하고 해결하는 문화가 자리 잡았습니다.'],
    ['2022','./assets/archive/2022_houston.jpg','처음 세계 무대에 섰습니다.','지역에서 시작한 경험이 Houston으로 이어졌습니다.'],
    ['2023','./assets/archive/2023_alumni.jpg','졸업생의 경험이 돌아왔습니다.','전공과 현장 경험이 다시 후배 프로젝트와 연결됐습니다.'],
    ['2024','./assets/archive/2024_japan.png','국경을 넘어 배움을 나눴습니다.','일본에서 기술과 프로젝트 문화를 교류했습니다.'],
    ['2024','./assets/archive/2024_auto3.png','AutoTrash는 다시 진화했습니다.','주행 안정성과 신뢰성을 높이는 다음 시도를 이어갔습니다.'],
    ['2025','./assets/archive/2025_wro.jpg','유럽으로 여정이 확장됐습니다.','WRO Slovenia에서 새로운 팀과 경험을 나눴습니다.'],
    ['2025','./assets/archive/2025_ftc.jpg','캐나다에서 다시 만났습니다.','FTC Premier Event에서 세계의 팀들과 협업했습니다.'],
    ['2025','./assets/archive/2025_futureroad.jpg','경험을 지역과 나눴습니다.','FutureRoad를 통해 여러 학교와 자율주행 경험을 공유했습니다.'],
    ['2025','./assets/archive/2025_irc.jpg','도전의 결과를 확인했습니다.','International Robot Contest에서 프로젝트의 성장을 보여주었습니다.'],
    ['2026','./assets/archive/2026_auto4.jpg','다음 세대의 기술을 시작했습니다.','Coral과 GNSS를 적용하며 더 안정적인 자율주행을 준비했습니다.'],
    ['2026','./assets/archive/2026_frc.jpg','다음 이야기가 이미 시작됐습니다.','Sydney의 새로운 무대에서도 다시 도전했습니다.']
  ];

  // Clockwise orbit, beginning near the upper-left and moving
  // across the top → right → bottom → left.
  const positions=[
    [27,12,12,8],[40,8,12,8],[54,8,12,8],[68,12,12,8],
    [80,20,12,8],[88,31,11,8],[91,44,11,8],[90,57,11,8],
    [84,70,12,8],[74,81,12,8],[61,87,12,8],[47,89,12,8],
    [34,87,12,8],[23,81,12,8],[15,70,11,8],[11,57,10,8],
    [11,43,10,8],[17,28,11,8]
  ];

  const status=document.createElement('aside');
  status.className='memory-orbit__status';
  status.innerHTML=`
    <span class="memory-orbit__status-kicker">EPILOGUE · LOOKING BACK</span>
    <div class="memory-orbit__status-count">
      <strong data-memory-current>01</strong><span>/ 18</span>
    </div>
    <div class="memory-orbit__status-line"><i data-memory-line></i></div>
    <div class="memory-orbit__status-copy">
      <strong data-memory-title>OSOF의 첫 시작.</strong>
      <p data-memory-copy>작은 아이디어가 모여 첫 걸음을 내디뎠습니다.</p>
    </div>
    <div class="memory-orbit__status-guide">
      <b><i></i> 진행 방법</b>
      <span>스크롤하거나 사진을 클릭해<br>18장의 기억을 살펴보세요.</span>
    </div>`;
  stage.querySelector('.memory-orbit').appendChild(status);

  const tiles=memories.map((memory,i)=>{
    const [year,src]=memory;
    const [x,y,w,h]=positions[i];
    const tile=document.createElement('figure');
    tile.className='memory-orbit__tile is-set';
    tile.tabIndex=0;
    tile.setAttribute('role','button');
    tile.setAttribute('aria-label',`${year} memory ${i+1}`);
    tile.style.left=x+'%';
    tile.style.top=y+'%';
    tile.style.width=w+'vw';
    tile.style.maxWidth=(w*17)+'px';
    tile.style.aspectRatio=`${w}/${h}`;
    tile.innerHTML=`
      <img src="${src}" alt="">
      <figcaption class="memory-orbit__tile-label">
        <b>${String(i+1).padStart(2,'0')}</b><span>${year}</span>
      </figcaption>`;
    archive.appendChild(tile);
    return tile;
  });

  const ticks=memories.map((_,i)=>{
    const tick=document.createElement('button');
    tick.type='button';
    tick.className='memory-orbit__tick';
    tick.setAttribute('data-memory-index',String(i));
    tick.setAttribute('aria-label',`${String(i+1).padStart(2,'0')}번째 기억`);
    tick.innerHTML=`<span>${String(i+1).padStart(2,'0')}</span><i></i>`;
    ticksWrap.appendChild(tick);
    return tick;
  });

  let activeIndex=-1;
  let clearTimer=null;

  function focusMemory(index, restart=true){
    index=Math.max(0,Math.min(memories.length-1,index));
    activeIndex=index;

    tiles.forEach((tile,i)=>{
      tile.classList.remove('is-active-memory');
      tile.setAttribute('aria-pressed',String(i===index));
    });

    // Restart CSS animation reliably.
    const active=tiles[index];
    void active.offsetWidth;
    active.classList.add('is-active-memory');

    ticks.forEach((tick,i)=>{
      tick.classList.toggle('is-done',i<=index);
      tick.classList.toggle('is-current',i===index);
    });

    const [year,src,title,copy]=memories[index];
    const current=String(index+1).padStart(2,'0');
    progressCount.textContent=current;
    status.querySelector('[data-memory-current]').textContent=current;
    status.querySelector('[data-memory-title]').textContent=title;
    status.querySelector('[data-memory-copy]').textContent=copy;
    status.querySelector('[data-memory-line]').style.width=`${((index+1)/memories.length)*100}%`;

    if(clearTimer) clearTimeout(clearTimer);
    clearTimer=setTimeout(()=>{
      active.classList.remove('is-active-memory');
    },1150);
  }

  tiles.forEach((tile,i)=>{
    tile.addEventListener('click',()=>focusMemory(i));
    tile.addEventListener('keydown',e=>{
      if(e.key==='Enter' || e.key===' '){
        e.preventDefault();
        focusMemory(i);
      }
    });
  });

  ticks.forEach((tick,i)=>{
    tick.addEventListener('click',()=>focusMemory(i));
  });

  function update(){
    const rect=section.getBoundingClientRect();
    const vh=innerHeight;
    const total=Math.max(1,section.offsetHeight-vh);

    if(rect.top>0){
      stage.classList.remove('is-fixed','is-ended');
    }else if(rect.bottom>vh){
      stage.classList.add('is-fixed');
      stage.classList.remove('is-ended');
    }else{
      stage.classList.remove('is-fixed');
      stage.classList.add('is-ended');
    }

    const p=Math.max(0,Math.min(1,-rect.top/total));
    const index=Math.min(memories.length-1,Math.floor(p*memories.length));

    if(index!==activeIndex) focusMemory(index);
  }

  let ticking=false;
  function requestUpdate(){
    if(ticking) return;
    ticking=true;
    requestAnimationFrame(()=>{
      update();
      ticking=false;
    });
  }

  focusMemory(0);
  update();
  addEventListener('scroll',requestUpdate,{passive:true});
  addEventListener('resize',requestUpdate);
})();

/* RC15.15 — Replay belongs to the true ending, not before Looking Back. */
document.querySelector('[data-epilogue-replay]')?.addEventListener('click', () => {
  window.scrollTo({top:0, behavior:'smooth'});
});
