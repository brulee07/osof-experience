
(() => {
  const root = document.querySelector('#building');
  if (!root) return;
  const data = {
    care: [
      ["Observe","교사의 기록 업무 어려움을 직접 들었습니다.","교사와 학생이 수업 기록과 학생부 관리 과정의 어려움을 직접 이야기하며 프로젝트의 출발점을 확인했습니다.","./assets/scene03/care_observe.jpg","실제 사진"],
      ["Understand","교사와 함께 필요한 기능을 정리했습니다.","교사 연수 과정에서 기록 항목, 자료 공유 방식, 실제 사용 흐름을 함께 확인하고 필요한 기능을 구체화했습니다.","./assets/scene03/care_understand.jpg","실제 사진"],
      ["Build","요구사항을 바탕으로 앱을 구현했습니다.","출결과 관찰 기록을 저장하고 학기말 기록 작성에 활용할 수 있는 Students Care를 제작했습니다.","./assets/scene03/care_build.png","실제 제작물"],
      ["Improve","사용 의견을 반영해 기능을 개선했습니다.","초기 버전의 한계를 확인하고 사용 환경과 기록·공유 기능을 보완한 개선 자료를 제작했습니다.","./assets/scene03/care_improve.jpg","실제 제작물"],
      ["Share","지역 교사 연수로 현장에 공유했습니다.","지역 10개교 교사들이 직접 앱을 설치하고 사용해보는 연수에서 학생들이 실습과 활용을 지원했습니다.","./assets/scene03/care_share.jpg","실제 사진"]
    ],
    auto: [
      ["Observe","학교 현장의 운반 부담을 발견했습니다.","학교 주무관이 무거운 쓰레기 수레를 반복해 운반하는 일상에서 프로젝트가 시작되었습니다.","./assets/scene03/autotrash_observe_reconstruction.jpg","재현 이미지"],
      ["Understand","초기 카트의 구조와 구동 방식을 살폈습니다.","목재 카트의 프레임과 바퀴, 구동부 배치를 확인하며 실제 운반 차량으로 발전시키기 위한 구조를 검토했습니다.","./assets/scene03/auto_understand.jpg","실제 사진 편집본"],
      ["Build","실제 수레를 연결한 운반 차량을 제작했습니다.","제작한 차량에 학교 수레를 연결해 실제 쓰레기를 운반할 수 있는 프로토타입으로 구현했습니다.","./assets/scene03/auto_build.png","실제 사진"],
      ["Improve","3세대까지 주행 안정성을 개선했습니다.","세대를 거치며 조향, 주행 안정성, 자율주행 적용 과정에서 확인된 문제를 계속 보완했습니다.","./assets/scene03/auto_improve.png","실제 사진"],
      ["Share","졸업생과 재학생이 경험을 이어갔습니다.","졸업생과 재학생이 함께 차량을 점검하고 제작 경험을 나누며 프로젝트를 다음 세대로 연결했습니다.","./assets/scene03/auto_share.jpg","실제 사진"]
    ]
  };
  const image=root.querySelector('[data-s3-image]');
  const badge=root.querySelector('[data-s3-badge]');
  const project=root.querySelector('[data-s3-project]');
  const title=root.querySelector('[data-s3-title]');
  const text=root.querySelector('[data-s3-text]');
  const dna=[...root.querySelectorAll('[data-s3-dna]')];
  const buttons=[...root.querySelectorAll('[data-s3-step]')];
  const projectSwitchers=[...root.querySelectorAll('[data-s3-project-switch]')];

  let currentProject='care';
  let currentIndex=0;

  const render=(key,index)=>{
    const item=data[key][index];
    currentProject=key;
    currentIndex=index;

    projectSwitchers.forEach(button=>{
      const active=button.dataset.s3ProjectSwitch===key;
      button.classList.toggle('active',active);
      button.setAttribute('aria-pressed',String(active));
    });

    buttons.forEach(button=>{
      const active=button.dataset.project===key && Number(button.dataset.index)===index;
      button.classList.toggle('active',active);
      button.setAttribute('aria-pressed',String(active));
    });

    dna.forEach((button,i)=>{
      const active=i===index;
      button.classList.toggle('active',active);
      button.setAttribute('aria-pressed',String(active));
    });

    image.classList.add('changing');
    setTimeout(()=>{
      image.src=item[3];
      image.alt=item[1];
      badge.textContent=item[4];
      project.textContent=(key==='care'?'Students Care':'AutoTrash')+' · '+item[0];
      title.textContent=item[1];
      text.textContent=item[2];
      image.classList.remove('changing');
    },150);
  };

  buttons.forEach(button=>button.addEventListener('click',()=>{
    render(button.dataset.project,Number(button.dataset.index));
  }));

  dna.forEach(button=>button.addEventListener('click',()=>{
    render(currentProject,Number(button.dataset.index));
  }));

  projectSwitchers.forEach(button=>button.addEventListener('click',()=>{
    render(button.dataset.s3ProjectSwitch,currentIndex);
  }));

  render('care',0);

})();
