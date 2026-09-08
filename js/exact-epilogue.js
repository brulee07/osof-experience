
(() => {
  const cards=[...document.querySelectorAll('.exact-memory')];
  if(!cards.length)return;
  const pulse=card=>{
    cards.forEach(c=>c.classList.remove('is-memory-pulse'));
    void card.offsetWidth;
    card.classList.add('is-memory-pulse');
    setTimeout(()=>card.classList.remove('is-memory-pulse'),620);
  };
  cards.forEach(card=>{
    card.addEventListener('click',()=>pulse(card));
    card.addEventListener('keydown',e=>{
      if(e.key==='Enter'||e.key===' '){e.preventDefault();pulse(card);}
    });
  });
})();
